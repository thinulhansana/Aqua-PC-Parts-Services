#!/usr/bin/env node
// Rotate the admin passcode for the main site (D1) and/or standalone storefront (KV).
// The new passcode is generated once, saved to .admin-passcode.txt (gitignored),
// and never printed by this script.
//
// Usage:
//   node scripts/set-admin-passcode.mjs --current <old-passcode> \
//     --url https://aquapcservices.pages.dev/api/catalog \
//     --url https://aquapcparts.shop/api/catalog

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

const args = process.argv.slice(2);
const values = (name) => {
  const out = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === name && args[i + 1]) out.push(args[i + 1]);
  }
  return out;
};

const current = values("--current")[0];
const urls = values("--url");

if (!current || urls.length === 0) {
  console.error("Usage: node scripts/set-admin-passcode.mjs --current <old-passcode> --url <catalog-api> [...]");
  process.exit(1);
}

const passFile = ".admin-passcode.txt";
let next = existsSync(passFile) ? readFileSync(passFile, "utf8").trim() : "";
if (!next) {
  next = randomBytes(18).toString("base64url");
  writeFileSync(passFile, `${next}\n`, { mode: 0o600 });
  console.log(`Generated new passcode and saved it to ${passFile}.`);
} else {
  console.log(`Using existing passcode from ${passFile}.`);
}

let failed = false;

for (const url of urls) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Passcode": current,
      },
      body: JSON.stringify({
        action: "change-passcode",
        passcode: current,
        newPasscode: next,
      }),
    });
    const data = await response.json().catch(() => ({}));
    console.log(`${url} -> HTTP ${response.status}${data.message ? ` (${data.message})` : ""}`);
    if (!response.ok) failed = true;
  } catch (error) {
    console.error(`${url} -> request failed: ${error.message}`);
    failed = true;
  }
}

process.exit(failed ? 1 : 0);
