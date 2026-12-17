#!/usr/bin/env node
// Deploy a zero-build static site to Cloudflare Pages from a clean staging copy.
// Wrangler Pages ignores .gitignore/.cfignore/.assetsignore, so config and repo
// files are removed from the upload instead of being served publicly.
//
// Usage:
//   node scripts/deploy-static-pages.mjs --source aqua-pc-parts --project aquapcparts
//   node scripts/deploy-static-pages.mjs --source redirect-portal --project aquapc3dportal

import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const readArg = (name) => {
  const index = args.indexOf(name);
  return index === -1 ? null : args[index + 1] ?? null;
};

const source = resolve(readArg("--source") ?? ".");
const project = readArg("--project");
const branch = readArg("--branch") ?? "main";

if (!project) {
  console.error("Missing --project <pages-project-name>.");
  process.exit(1);
}

const EXCLUDED_NAMES = new Set([
  ".git",
  ".wrangler",
  ".firebase",
  ".firebaserc",
  "node_modules",
  "__test",
  ".temp",
  ".DS_Store",
  ".gitignore",
  ".cfignore",
  ".assetsignore",
  "wrangler.toml",
  "wrangler.jsonc",
  "firebase.json",
  "firebase-blueprint.json",
  "firestore.rules",
  "firestore.indexes.json",
  "README.md",
]);

const shouldCopy = (srcPath) => {
  const name = basename(srcPath);
  return !EXCLUDED_NAMES.has(name) && !name.endsWith(".log");
};

const stage = mkdtempSync(resolve(tmpdir(), `aqua-pages-${project}-`));
const wrangler = resolve("node_modules/wrangler/bin/wrangler.js");

try {
  cpSync(source, stage, { recursive: true, filter: shouldCopy });
  console.log(`Staged ${source} -> ${stage}`);

  const result = spawnSync(
    process.execPath,
    [wrangler, "pages", "deploy", ".", "--project-name", project, "--branch", branch, "--commit-dirty=true"],
    { cwd: stage, stdio: "inherit" },
  );

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
  }
} finally {
  rmSync(stage, { recursive: true, force: true });
}
