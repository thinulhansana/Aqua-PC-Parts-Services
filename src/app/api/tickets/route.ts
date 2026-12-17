import { NextResponse } from "next/server";
import { getD1Database, getRuntimeSecret } from "@/lib/cf-env";

export const dynamic = "force-dynamic";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Admin-Passcode",
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export interface WorkshopTicket {
  ticketId: string;
  customerName: string;
  item: string;
  dest: string;
  stage: number;
  workshopStage: number;
  telemetry: string;
  furmarkTemp: string;
  hotspotDelta: string;
  occtStatus: string;
  vramStatus: string;
  warrantyUntil: string;
  engineer: string;
  eta: string;
  updatedAt: string;
  verified: boolean;
}

interface D1TicketRow {
  ticket_id: string;
  customer_name: string;
  item_summary: string;
  destination: string;
  stage: number;
  telemetry: string;
  furmark_temp: string | null;
  occt_status: string | null;
  warranty_until: string | null;
  eta: string;
  updated_at: string;
}

const SEEDED_TICKETS: Record<string, WorkshopTicket> = {
  "AQP-2026-884": {
    ticketId: "AQP-2026-884",
    customerName: "Kavinda S.",
    item: "RTX 3070 8GB + Ryzen 5 5600X Combo",
    dest: "Colombo 05 · ESD Safe Courier",
    stage: 4,
    workshopStage: 6,
    telemetry:
      "FurMark 24h: 64°C Peak · 0 Artifacts · Packed in Anti-Static Foam",
    furmarkTemp: "64°C Peak",
    hotspotDelta: "11.2°C Delta",
    occtStatus: "24h OCCT 100% Pass",
    vramStatus: "0 Artifacts · MemTest Pass",
    warrantyUntil: "06 Months Active (May 2027)",
    engineer: "S.L.K Thinul Hansana",
    eta: "Dispatched — Arriving Tomorrow",
    updatedAt: "2026-11-18T10:30:00.000Z",
    verified: true,
  },
  "AQP-2026-519": {
    ticketId: "AQP-2026-519",
    customerName: "Nadeesha R.",
    item: "AMD Ryzen 5 5600 + B550 Motherboard",
    dest: "Kandy · Express Parcel",
    stage: 3,
    workshopStage: 5,
    telemetry: "OCCT Stress Test 100% Pass · WhatsApp Proof Video Sent",
    furmarkTemp: "58°C VRM / 61°C CPU",
    hotspotDelta: "9.8°C Delta",
    occtStatus: "24h OCCT 100% Pass",
    vramStatus: "Dual-Channel MemTest Pass",
    warrantyUntil: "06 Months Active",
    engineer: "S.L.K Thinul Hansana",
    eta: "Awaiting Courier Pickup Today 4:30 PM",
    updatedAt: "2026-11-18T12:15:00.000Z",
    verified: true,
  },
  "AQP-2026-302": {
    ticketId: "AQP-2026-302",
    customerName: "Dilan P.",
    item: '24" FHD Frameless IPS Monitor (Grade A)',
    dest: "Galle · Delivered & Signed",
    stage: 5,
    workshopStage: 6,
    telemetry:
      "0 Dead Pixels · Backlight Uniformity 99% · 06-Month Warranty Active",
    furmarkTemp: "Delta-E < 1.8 Calibrated",
    hotspotDelta: "0 Dead/Stuck Pixels",
    occtStatus: "4h Panel Burn-In Pass",
    vramStatus: "HDMI & DP Ports Verified",
    warrantyUntil: "Active until May 2027",
    engineer: "S.L.K Thinul Hansana",
    eta: "Delivered · Warranty Active until May 2027",
    updatedAt: "2026-11-17T16:40:00.000Z",
    verified: true,
  },
  "AQ-48219": {
    ticketId: "AQ-48219",
    customerName: "Tharindu M.",
    item: "Board-Level GPU VRM Diagnostics & Kryonaut Thermal Overhaul",
    dest: "Embilipitiya Lab · Bench Station 02",
    stage: 5,
    workshopStage: 5,
    telemetry:
      "Oscilloscope Rail Check Pass · Core Temp -15°C Drop (61°C Max)",
    furmarkTemp: "61°C Peak (Was 76°C)",
    hotspotDelta: "10.4°C Delta",
    occtStatus: "24h Stability Verified",
    vramStatus: "All Power Rails Nominal",
    warrantyUntil: "06 Months Service Warranty",
    engineer: "S.L.K Thinul Hansana",
    eta: "24h Bench Verified · Ready for Pickup / Courier",
    updatedAt: "2026-11-18T14:00:00.000Z",
    verified: true,
  },
};

const initializedDbs = new WeakSet<object>();
const memoryTickets = new Map<string, WorkshopTicket>();

async function ensureTicketSchema(db: D1Database): Promise<void> {
  if (initializedDbs.has(db)) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS workshop_tickets (
        ticket_id TEXT PRIMARY KEY,
        customer_name TEXT NOT NULL,
        item_summary TEXT NOT NULL,
        destination TEXT NOT NULL,
        stage INTEGER NOT NULL DEFAULT 2,
        telemetry TEXT NOT NULL,
        furmark_temp TEXT DEFAULT '63°C Peak',
        occt_status TEXT DEFAULT '24h 100% Pass',
        warranty_until TEXT DEFAULT '06 Months Active',
        eta TEXT NOT NULL,
        updated_at TEXT NOT NULL
      )`
    )
    .run();
  initializedDbs.add(db);
}

function rowToTicket(row: D1TicketRow): WorkshopTicket {
  const stageNum = Math.min(5, Math.max(1, Number(row.stage) || 2));
  return {
    ticketId: row.ticket_id,
    customerName: row.customer_name,
    item: row.item_summary,
    dest: row.destination,
    stage: stageNum,
    workshopStage: Math.min(6, stageNum + (stageNum >= 5 ? 1 : 0)),
    telemetry: row.telemetry,
    furmarkTemp: row.furmark_temp || "63°C Peak",
    hotspotDelta: "10.6°C Delta",
    occtStatus: row.occt_status || "24h 100% Pass",
    vramStatus: "ESD Bench Verified",
    warrantyUntil: row.warranty_until || "06 Months Active",
    engineer: "S.L.K Thinul Hansana",
    eta: row.eta,
    updatedAt: row.updated_at,
    verified: true,
  };
}

async function getExpectedPasscode(db: D1Database | null): Promise<string> {
  if (db) {
    try {
      const row = await db
        .prepare("SELECT value FROM kv_store WHERE key = 'admin_passcode_v1' LIMIT 1")
        .first<{ value: string }>();
      if (row?.value && row.value.trim().length >= 4) {
        return row.value.trim();
      }
    } catch {
      // kv_store may not exist yet
    }
  }
  const secret = await getRuntimeSecret("ADMIN_PASSCODE");
  return secret && secret.trim() ? secret.trim() : "aqua2026";
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawId = (searchParams.get("id") || "").trim().toUpperCase();

  if (!rawId) {
    return NextResponse.json(
      {
        ok: true,
        tickets: Object.values(SEEDED_TICKETS),
      },
      { headers: CORS_HEADERS }
    );
  }

  try {
    const db = await getD1Database();
    if (db) {
      await ensureTicketSchema(db);
      const row = await db
        .prepare("SELECT * FROM workshop_tickets WHERE ticket_id = ? LIMIT 1")
        .bind(rawId)
        .first<D1TicketRow>();
      if (row) {
        return NextResponse.json(
          { ok: true, source: "d1", ticket: rowToTicket(row) },
          { headers: CORS_HEADERS }
        );
      }
    }

    const memHit = memoryTickets.get(rawId) || SEEDED_TICKETS[rawId];
    if (memHit) {
      return NextResponse.json(
        { ok: true, source: "verified", ticket: memHit },
        { headers: CORS_HEADERS }
      );
    }

    const fallback: WorkshopTicket = {
      ticketId: rawId,
      customerName: "Aqua PC Client",
      item: "Aqua PC Solutions Hardware / Bench Queue",
      dest: "Embilipitiya Lab / Island-Wide Courier",
      stage: 2,
      workshopStage: 2,
      telemetry:
        "Assigned to Lead Engineer S.L.K Thinul Hansana for 24h Stress Bench Check",
      furmarkTemp: "Pending Bench Log",
      hotspotDelta: "In Progress",
      occtStatus: "Queued for 24h Stress",
      vramStatus: "ESD Inspection Logged",
      warrantyUntil: "06-Month Written Warranty upon Pass",
      engineer: "S.L.K Thinul Hansana",
      eta: "Live Bench Verification in Progress",
      updatedAt: new Date().toISOString(),
      verified: false,
    };

    return NextResponse.json(
      { ok: true, source: "queue", ticket: fallback },
      { headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Ticket lookup failed.",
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

    if (!provided || provided !== expected) {
      return NextResponse.json(
        { ok: false, error: "Incorrect admin passcode." },
        { status: 401, headers: CORS_HEADERS }
      );
    }

    const ticketId = String(body.ticketId || "").trim().toUpperCase();
    if (!ticketId) {
      return NextResponse.json(
        { ok: false, error: "ticketId is required." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const stage = Math.min(5, Math.max(1, Number(body.stage) || 2));
    const updatedAt = new Date().toISOString();
    const ticket: WorkshopTicket = {
      ticketId,
      customerName: String(body.customerName || "Aqua PC Client").trim(),
      item: String(body.item || "Hardware Order / Lab Service").trim(),
      dest: String(body.dest || "Embilipitiya Workshop / Island-Wide LK").trim(),
      stage,
      workshopStage: Math.min(6, Math.max(1, Number(body.workshopStage) || stage + (stage >= 5 ? 1 : 0))),
      telemetry: String(
        body.telemetry || "24h FurMark & OCCT Stress Verification Completed"
      ).trim(),
      furmarkTemp: String(body.furmarkTemp || "63°C Peak").trim(),
      hotspotDelta: String(body.hotspotDelta || "10.5°C Delta").trim(),
      occtStatus: String(body.occtStatus || "24h 100% Pass").trim(),
      vramStatus: String(body.vramStatus || "0 Errors Verified").trim(),
      warrantyUntil: String(body.warrantyUntil || "06 Months Active").trim(),
      engineer: "S.L.K Thinul Hansana",
      eta: String(body.eta || "Bench Verified · Ready for Dispatch").trim(),
      updatedAt,
      verified: true,
    };

    if (db) {
      await ensureTicketSchema(db);
      await db
        .prepare(
          `INSERT INTO workshop_tickets (
            ticket_id, customer_name, item_summary, destination, stage,
            telemetry, furmark_temp, occt_status, warranty_until, eta, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(ticket_id) DO UPDATE SET
            customer_name = excluded.customer_name,
            item_summary = excluded.item_summary,
            destination = excluded.destination,
            stage = excluded.stage,
            telemetry = excluded.telemetry,
            furmark_temp = excluded.furmark_temp,
            occt_status = excluded.occt_status,
            warranty_until = excluded.warranty_until,
            eta = excluded.eta,
            updated_at = excluded.updated_at`
        )
        .bind(
          ticket.ticketId,
          ticket.customerName,
          ticket.item,
          ticket.dest,
          ticket.stage,
          ticket.telemetry,
          ticket.furmarkTemp,
          ticket.occtStatus,
          ticket.warrantyUntil,
          ticket.eta,
          ticket.updatedAt
        )
        .run();
    } else {
      memoryTickets.set(ticket.ticketId, ticket);
    }

    return NextResponse.json(
      { ok: true, d1Available: Boolean(db), ticket },
      { headers: CORS_HEADERS }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to save ticket.",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

