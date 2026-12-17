// Remove Pages-only files before uploading the same build as a Worker.
// Pages needs _worker.js (advanced mode) and _routes.json; Workers static
// assets would expose them, so strip them from the Worker upload.
import { rmSync } from "node:fs";

const assets = ".open-next/assets";

for (const name of ["_worker.js", "_routes.json"]) {
  rmSync(`${assets}/${name}`, { recursive: true, force: true });
}

for (const name of [
  "functions",
  "wrangler.jsonc",
  "wrangler.toml",
  ".firebase",
  ".firebaserc",
  "firebase.json",
  "firebase-blueprint.json",
  "firestore.rules",
  "firestore.indexes.json",
]) {
  rmSync(`${assets}/aqua-pc-parts/${name}`, { recursive: true, force: true });
}

console.log("Worker assets cleaned.");
