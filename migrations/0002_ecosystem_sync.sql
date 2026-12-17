CREATE TABLE IF NOT EXISTS kv_store (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS workshop_tickets (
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
);

