import { NextResponse } from "next/server";
import { getD1Database, getRuntimeSecret } from "@/lib/cf-env";

export const dynamic = "force-dynamic";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Passcode",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

const META_CREDENTIALS_KEY = "meta_credentials_v1";
const PASSCODE_KEY = "admin_passcode_v1";
const GRAPH_BASE = "https://graph.facebook.com/v25.0";

const initializedDbs = new WeakSet<object>();
const memoryKv = new Map<string, { value: string; updatedAt: string }>();

interface MetaCredentials {
  accessToken: string;
  pageId: string;
  pageName: string;
  igUserId: string;
  updatedAt: string;
}

interface GraphErrorBody {
  error?: { message?: string };
}

interface GraphAccountsItem {
  id?: string;
  name?: string;
  access_token?: string;
  instagram_business_account?: { id?: string };
}

interface GraphAccountsResponse {
  data?: GraphAccountsItem[];
}

interface GraphNodeResponse {
  id?: string;
  name?: string;
  post_id?: string;
  status_code?: string;
  status?: string;
  instagram_business_account?: { id?: string };
}

interface PublishTargetResult {
  ok: boolean;
  pending?: boolean;
  id?: string;
  containerId?: string;
  state?: string;
  error?: string;
}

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
    return row ? { value: row.value, updatedAt: row.updated_at } : null;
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
  return secret && secret.trim() ? secret.trim() : "aqua2026";
}

async function getMetaCredentials(
  db: D1Database | null
): Promise<MetaCredentials | null> {
  const stored = await kvGet(db, META_CREDENTIALS_KEY);
  if (stored?.value) {
    try {
      const parsed = JSON.parse(stored.value) as Partial<MetaCredentials>;
      if (parsed.accessToken) {
        return {
          accessToken: parsed.accessToken,
          pageId: parsed.pageId || "",
          pageName: parsed.pageName || "Aqua PC Solutions",
          igUserId: parsed.igUserId || "",
          updatedAt: parsed.updatedAt || stored.updatedAt,
        };
      }
    } catch {
      // Ignore invalid JSON and try env fallback
    }
  }

  const accessToken = await getRuntimeSecret("META_PAGE_ACCESS_TOKEN");
  if (!accessToken) return null;

  return {
    accessToken,
    pageId: (await getRuntimeSecret("META_PAGE_ID")) || "",
    pageName: "Aqua PC Solutions",
    igUserId: (await getRuntimeSecret("META_IG_USER_ID")) || "",
    updatedAt: new Date().toISOString(),
  };
}

async function graphGet<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function graphPostForm<T extends GraphErrorBody>(
  url: string,
  params: Record<string, string>
): Promise<{ ok: boolean; status: number; data: T | null; error?: string }> {
  try {
    const body = new URLSearchParams(params);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const data = (await res.json().catch(() => null)) as T | null;
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        data,
        error: data?.error?.message || `Graph API HTTP ${res.status}`,
      };
    }
    return { ok: true, status: res.status, data };
  } catch (err) {
    return {
      ok: false,
      status: 500,
      data: null,
      error: err instanceof Error ? err.message : "Graph API network error",
    };
  }
}

async function checkIgContainerStatus(
  containerId: string,
  accessToken: string
): Promise<{ state: string; detail?: string }> {
  const res = await graphGet<GraphNodeResponse>(
    `${GRAPH_BASE}/${encodeURIComponent(containerId)}?fields=status_code,status&access_token=${encodeURIComponent(accessToken)}`
  );
  const code = (res?.status_code || "IN_PROGRESS").toUpperCase();
  if (code === "FINISHED" || code === "PUBLISHED") {
    return { state: code, detail: res?.status };
  }
  if (code === "ERROR" || code === "EXPIRED") {
    return {
      state: code,
      detail: res?.status || "Instagram video processing failed.",
    };
  }
  return { state: "IN_PROGRESS", detail: res?.status };
}

async function pollIgContainerReady(
  containerId: string,
  accessToken: string,
  maxAttempts = 2
): Promise<{ state: string; detail?: string }> {
  let status: { state: string; detail?: string } = { state: "IN_PROGRESS" };
  for (let i = 0; i < maxAttempts; i += 1) {
    status = await checkIgContainerStatus(containerId, accessToken);
    if (status.state !== "IN_PROGRESS") break;
    if (i < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, 2500));
    }
  }
  return status;
}

async function publishIgContainer(
  igUserId: string,
  containerId: string,
  accessToken: string
): Promise<{ ok: boolean; id?: string; error?: string }> {
  const res = await graphPostForm<GraphNodeResponse & GraphErrorBody>(
    `${GRAPH_BASE}/${encodeURIComponent(igUserId)}/media_publish`,
    { creation_id: containerId, access_token: accessToken }
  );
  return res.ok ? { ok: true, id: res.data?.id } : { ok: false, error: res.error };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  try {
    const db = await getD1Database();
    const creds = await getMetaCredentials(db);
    return NextResponse.json(
      {
        ok: true,
        connected: !!creds?.accessToken,
        pageId: creds?.pageId || "",
        pageName: creds?.pageName || "Aqua PC Solutions",
        igUserId: creds?.igUserId || "",
        updatedAt: creds?.updatedAt || null,
      },
      { headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error ? err.message : "Failed to inspect Meta status",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = (await request.json()) as unknown;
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
    const expectedPasscode = await getExpectedPasscode(db);
    const providedPasscode = String(
      request.headers.get("x-admin-passcode") || body.passcode || ""
    ).trim();

    if (!providedPasscode || providedPasscode !== expectedPasscode) {
      return NextResponse.json(
        { ok: false, error: "Incorrect admin passcode." },
        { status: 401, headers: CORS_HEADERS }
      );
    }

    const action = typeof body.action === "string" ? body.action : "connect";

    if (action === "connect") {
      const tokenInput =
        typeof body.accessToken === "string" ? body.accessToken.trim() : "";
      const pageIdInput =
        typeof body.pageId === "string" ? body.pageId.trim() : "";
      const igUserIdInput =
        typeof body.igUserId === "string" ? body.igUserId.trim() : "";
      const existing = await getMetaCredentials(db);
      const token = tokenInput || existing?.accessToken || "";

      if (!token) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please enter a Meta Page or User Access Token.",
          },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      let resolvedToken = token;
      let resolvedPageId = pageIdInput || existing?.pageId || "";
      let resolvedPageName = existing?.pageName || "Aqua PC Solutions";
      let resolvedIgUserId = igUserIdInput || existing?.igUserId || "";
      let verifiedWithGraph = false;

      const accounts = await graphGet<GraphAccountsResponse>(
        `${GRAPH_BASE}/me/accounts?fields=id,name,access_token,instagram_business_account&access_token=${encodeURIComponent(token)}`
      );

      if (accounts?.data?.length) {
        verifiedWithGraph = true;
        const matched =
          (pageIdInput
            ? accounts.data.find(
                (item) =>
                  item.id === pageIdInput ||
                  (item.name || "")
                    .toLowerCase()
                    .includes(pageIdInput.toLowerCase())
              )
            : undefined) || accounts.data[0];

        if (matched?.id) resolvedPageId = matched.id;
        if (matched?.name) resolvedPageName = matched.name;
        if (matched?.access_token) resolvedToken = matched.access_token;
        if (!igUserIdInput && matched?.instagram_business_account?.id) {
          resolvedIgUserId = matched.instagram_business_account.id;
        }
      } else {
        const me = await graphGet<GraphNodeResponse>(
          `${GRAPH_BASE}/me?fields=id,name,instagram_business_account&access_token=${encodeURIComponent(token)}`
        );
        if (me?.id) {
          verifiedWithGraph = true;
          if (!pageIdInput) resolvedPageId = me.id;
          if (me.name) resolvedPageName = me.name;
          if (!igUserIdInput && me.instagram_business_account?.id) {
            resolvedIgUserId = me.instagram_business_account.id;
          }
        }
      }

      if (resolvedPageId && !resolvedIgUserId) {
        const pageInfo = await graphGet<GraphNodeResponse>(
          `${GRAPH_BASE}/${encodeURIComponent(resolvedPageId)}?fields=id,name,instagram_business_account&access_token=${encodeURIComponent(resolvedToken)}`
        );
        if (pageInfo?.id) verifiedWithGraph = true;
        if (pageInfo?.name) resolvedPageName = pageInfo.name;
        if (pageInfo?.instagram_business_account?.id) {
          resolvedIgUserId = pageInfo.instagram_business_account.id;
        }
      }

      const saved: MetaCredentials = {
        accessToken: resolvedToken,
        pageId: resolvedPageId,
        pageName: resolvedPageName,
        igUserId: resolvedIgUserId,
        updatedAt: new Date().toISOString(),
      };

      await kvSet(db, META_CREDENTIALS_KEY, JSON.stringify(saved));

      return NextResponse.json(
        {
          ok: true,
          connected: true,
          pageId: saved.pageId,
          pageName: saved.pageName,
          igUserId: saved.igUserId,
          verifiedWithGraph,
          updatedAt: saved.updatedAt,
        },
        { headers: CORS_HEADERS }
      );
    }

    if (action === "finalize-video") {
      const existing = await getMetaCredentials(db);
      const token =
        (typeof body.accessToken === "string" && body.accessToken.trim()) ||
        existing?.accessToken ||
        "";
      const igUserId =
        (typeof body.igUserId === "string" && body.igUserId.trim()) ||
        existing?.igUserId ||
        "";
      const containerId =
        typeof body.containerId === "string" ? body.containerId.trim() : "";

      if (!token || !igUserId) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Meta token and Instagram Business Account ID are required to finalize a Reel.",
          },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      if (!containerId) {
        return NextResponse.json(
          { ok: false, error: "Instagram media container ID is required." },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const status = await pollIgContainerReady(containerId, token, 1);
      if (status.state === "ERROR" || status.state === "EXPIRED") {
        return NextResponse.json(
          {
            ok: false,
            error:
              status.detail ||
              `Instagram container ${status.state.toLowerCase()}. Create a new Reel and retry.`,
            state: status.state,
          },
          { status: 502, headers: CORS_HEADERS }
        );
      }

      if (status.state === "PUBLISHED") {
        return NextResponse.json(
          { ok: true, published: true, state: status.state, containerId },
          { headers: CORS_HEADERS }
        );
      }

      if (status.state !== "FINISHED") {
        return NextResponse.json(
          {
            ok: true,
            pending: true,
            state: status.state,
            containerId,
            message:
              "Instagram is still processing the Reel. Keep polling; containers stay valid for 24 hours.",
          },
          { headers: CORS_HEADERS }
        );
      }

      const published = await publishIgContainer(igUserId, containerId, token);
      return NextResponse.json(
        {
          ok: published.ok,
          published: published.ok,
          id: published.id,
          state: "PUBLISHED",
          containerId,
          error: published.error,
        },
        { status: published.ok ? 200 : 502, headers: CORS_HEADERS }
      );
    }

    if (action === "publish") {
      const existing = await getMetaCredentials(db);
      const token =
        (typeof body.accessToken === "string" && body.accessToken.trim()) ||
        existing?.accessToken ||
        "";
      const pageId =
        (typeof body.pageId === "string" && body.pageId.trim()) ||
        existing?.pageId ||
        "";
      const igUserId =
        (typeof body.igUserId === "string" && body.igUserId.trim()) ||
        existing?.igUserId ||
        "";

      if (!token) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Meta Access Token not connected yet. Connect your token first or use the Meta Business Suite Composer button.",
          },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const message = typeof body.message === "string" ? body.message.trim() : "";
      const link = typeof body.link === "string" ? body.link.trim() : "";
      const imageUrl =
        typeof body.imageUrl === "string" ? body.imageUrl.trim() : "";
      const videoUrl =
        typeof body.videoUrl === "string" ? body.videoUrl.trim() : "";
      const mediaType = body.mediaType === "video" ? "video" : "image";
      const platforms =
        body.platforms === "facebook" || body.platforms === "instagram"
          ? body.platforms
          : "both";

      if (mediaType === "video" && !videoUrl) {
        return NextResponse.json(
          {
            ok: false,
            error: "A public videoUrl is required for video/Reel publishing.",
          },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      if (!message && !imageUrl && !videoUrl) {
        return NextResponse.json(
          {
            ok: false,
            error: "Post caption, imageUrl, or videoUrl is required.",
          },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const fullCaption =
        !link || message.includes(link) ? message : `${message}\n\n${link}`;
      const results: {
        facebook?: PublishTargetResult;
        instagram?: PublishTargetResult;
      } = {};

      if (platforms === "facebook" || platforms === "both") {
        if (!pageId) {
          results.facebook = { ok: false, error: "Facebook Page ID is missing." };
        } else if (mediaType === "video" && videoUrl) {
          const fbRes = await graphPostForm<GraphNodeResponse & GraphErrorBody>(
            `${GRAPH_BASE}/${encodeURIComponent(pageId)}/videos`,
            { file_url: videoUrl, description: fullCaption, access_token: token }
          );
          results.facebook = fbRes.ok
            ? { ok: true, id: fbRes.data?.id }
            : { ok: false, error: fbRes.error };
        } else if (imageUrl) {
          const fbRes = await graphPostForm<GraphNodeResponse & GraphErrorBody>(
            `${GRAPH_BASE}/${encodeURIComponent(pageId)}/photos`,
            { url: imageUrl, caption: fullCaption, access_token: token }
          );
          results.facebook = fbRes.ok
            ? { ok: true, id: fbRes.data?.post_id || fbRes.data?.id }
            : { ok: false, error: fbRes.error };
        } else {
          const feedParams: Record<string, string> = {
            message,
            access_token: token,
          };
          if (link) feedParams.link = link;
          const fbRes = await graphPostForm<GraphNodeResponse & GraphErrorBody>(
            `${GRAPH_BASE}/${encodeURIComponent(pageId)}/feed`,
            feedParams
          );
          results.facebook = fbRes.ok
            ? { ok: true, id: fbRes.data?.id }
            : { ok: false, error: fbRes.error };
        }
      }

      if (platforms === "instagram" || platforms === "both") {
        if (!igUserId) {
          results.instagram = {
            ok: false,
            error:
              "Instagram Business Account ID is not linked/set. Ensure your IG Professional account is connected to your FB Page.",
          };
        } else if (mediaType === "video" && videoUrl) {
          const containerRes = await graphPostForm<
            GraphNodeResponse & GraphErrorBody
          >(`${GRAPH_BASE}/${encodeURIComponent(igUserId)}/media`, {
            media_type: "REELS",
            video_url: videoUrl,
            caption: fullCaption,
            share_to_feed: "true",
            access_token: token,
          });

          if (containerRes.ok && containerRes.data?.id) {
            const containerId = containerRes.data.id;
            const status = await pollIgContainerReady(containerId, token);
            if (status.state === "FINISHED") {
              const published = await publishIgContainer(
                igUserId,
                containerId,
                token
              );
              results.instagram = published.ok
                ? {
                    ok: true,
                    id: published.id,
                    containerId,
                    state: "PUBLISHED",
                  }
                : {
                    ok: false,
                    error: published.error,
                    containerId,
                    state: "FINISHED",
                  };
            } else if (
              status.state === "ERROR" ||
              status.state === "EXPIRED"
            ) {
              results.instagram = {
                ok: false,
                error:
                  status.detail ||
                  `Instagram container ${status.state.toLowerCase()}.`,
                containerId,
                state: status.state,
              };
            } else {
              results.instagram = {
                ok: false,
                pending: true,
                containerId,
                state: status.state,
                error:
                  "Instagram is still processing the Reel. Keep polling to publish automatically.",
              };
            }
          } else {
            results.instagram = {
              ok: false,
              error:
                containerRes.error || "Failed to create Instagram Reel container.",
            };
          }
        } else if (imageUrl) {
          const containerRes = await graphPostForm<
            GraphNodeResponse & GraphErrorBody
          >(`${GRAPH_BASE}/${encodeURIComponent(igUserId)}/media`, {
            image_url: imageUrl,
            caption: fullCaption,
            access_token: token,
          });
          if (containerRes.ok && containerRes.data?.id) {
            const pubRes = await graphPostForm<
              GraphNodeResponse & GraphErrorBody
            >(`${GRAPH_BASE}/${encodeURIComponent(igUserId)}/media_publish`, {
              creation_id: containerRes.data.id,
              access_token: token,
            });
            results.instagram = pubRes.ok
              ? { ok: true, id: pubRes.data?.id }
              : { ok: false, error: pubRes.error };
          } else {
            results.instagram = {
              ok: false,
              error:
                containerRes.error || "Failed to create IG media container.",
            };
          }
        } else {
          results.instagram = {
            ok: false,
            error:
              "Instagram Graph API requires a public Image URL (`imageUrl`) or video URL (`videoUrl`) to publish.",
          };
        }
      }

      const anyOk = !!(results.facebook?.ok || results.instagram?.ok);
      const anyPending = !!(
        results.facebook?.pending || results.instagram?.pending
      );

      return NextResponse.json(
        {
          ok: anyOk || anyPending,
          pending: anyPending,
          mediaType,
          results,
          error:
            anyOk || anyPending
              ? undefined
              : results.facebook?.error ||
                results.instagram?.error ||
                "Publishing failed.",
        },
        { status: anyOk || anyPending ? 200 : 502, headers: CORS_HEADERS }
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
        error:
          err instanceof Error ? err.message : "Meta publish request failed.",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

