import { NextResponse } from "next/server";
import { getD1Database, getRuntimeSecret } from "@/lib/cf-env";

export const dynamic = "force-dynamic";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Passcode",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const CATALOG_KEY = "catalog_override_v1";
const PASSCODE_KEY = "admin_passcode_v1";

const initializedDbs = new WeakSet<object>();
const memoryKv = new Map<string, { value: string; updatedAt: string }>();

async function ensureKvSchema(db: D1Database): Promise<void> {
  if (initializedDbs.has(db)) return;
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS kv_store (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL)"
    )
    .run();
  initializedDbs.add(db);
}

async function kvGet(
  db: D1Database | null,
  key: string
): Promise<{ value: string; updatedAt: string } | null> {
  if (db) {
    await ensureKvSchema(db);
    const row = await db
      .prepare("SELECT value, updated_at FROM kv_store WHERE key = ? LIMIT 1")
      .bind(key)
      .first<{ value: string; updated_at: string }>();
    if (row) {
      return { value: row.value, updatedAt: row.updated_at };
    }
    return null;
  }
  return memoryKv.get(key) ?? null;
}

async function kvSet(
  db: D1Database | null,
  key: string,
  value: string
): Promise<string> {
  const updatedAt = new Date().toISOString();
  if (db) {
    await ensureKvSchema(db);
    await db
      .prepare(
        "INSERT INTO kv_store (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at"
      )
      .bind(key, value, updatedAt)
      .run();
  } else {
    memoryKv.set(key, { value, updatedAt });
  }
  return updatedAt;
}

async function kvDelete(db: D1Database | null, key: string): Promise<void> {
  if (db) {
    await ensureKvSchema(db);
    await db.prepare("DELETE FROM kv_store WHERE key = ?").bind(key).run();
  } else {
    memoryKv.delete(key);
  }
}

async function getExpectedPasscode(db: D1Database | null): Promise<string> {
  try {
    const stored = await kvGet(db, PASSCODE_KEY);
    if (stored?.value && stored.value.trim().length >= 4) {
      return stored.value.trim();
    }
  } catch {
    // Fallback to secret/default
  }
  const secret = await getRuntimeSecret("ADMIN_PASSCODE");
  return secret && secret.trim() ? secret.trim() : "";
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  try {
    const db = await getD1Database();
    const row = await kvGet(db, CATALOG_KEY);

    let catalog: unknown = null;
    if (row?.value) {
      try {
        catalog = JSON.parse(row.value);
      } catch {
        catalog = null;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        kvAvailable: Boolean(db),
        hasCloudData: Boolean(catalog),
        updatedAt: row?.updatedAt ?? null,
        catalog,
      },
      { headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to load catalog",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400, headers: CORS_HEADERS }
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  try {
    const db = await getD1Database();
    const expected = await getExpectedPasscode(db);
    const provided = String(
      request.headers.get("x-admin-passcode") || body.passcode || ""
    ).trim();

    if (!expected) {
      return NextResponse.json(
        { ok: false, error: "Admin passcode is not configured." },
        { status: 503, headers: CORS_HEADERS }
      );
    }

    if (!provided || provided !== expected) {
      return NextResponse.json(
        { ok: false, error: "Incorrect admin passcode." },
        { status: 401, headers: CORS_HEADERS }
      );
    }

    const action = typeof body.action === "string" ? body.action : "verify";

    if (action === "verify") {
      return NextResponse.json(
        { ok: true, kvAvailable: Boolean(db) },
        { headers: CORS_HEADERS }
      );
    }

    if (action === "save") {
      if (!body.catalog || typeof body.catalog !== "object") {
        return NextResponse.json(
          { ok: false, error: "Missing catalog payload." },
          { status: 400, headers: CORS_HEADERS }
        );
      }
      const updatedAt = await kvSet(
        db,
        CATALOG_KEY,
        JSON.stringify(body.catalog)
      );
      return NextResponse.json(
        { ok: true, kvAvailable: Boolean(db), updatedAt },
        { headers: CORS_HEADERS }
      );
    }

    if (action === "reset") {
      await kvDelete(db, CATALOG_KEY);
      return NextResponse.json(
        { ok: true, kvAvailable: Boolean(db) },
        { headers: CORS_HEADERS }
      );
    }

    if (action === "change-passcode") {
      const nextPass =
        typeof body.newPasscode === "string" ? body.newPasscode.trim() : "";
      if (nextPass.length < 4) {
        return NextResponse.json(
          { ok: false, error: "Passcode must be at least 4 characters." },
          { status: 400, headers: CORS_HEADERS }
        );
      }
      await kvSet(db, PASSCODE_KEY, nextPass);
      return NextResponse.json(
        { ok: true, kvAvailable: Boolean(db) },
        { headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: false, error: `Unsupported action: ${action}` },
      { status: 400, headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Catalog request failed.",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

