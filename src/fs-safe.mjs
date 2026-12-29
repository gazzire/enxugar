// Read-only helpers that never throw on a missing or broken file.
import { readFileSync, readdirSync } from "node:fs";

export function readJson(file, problems = []) {
  let text;
  try { text = readFileSync(file, "utf8"); } catch { return {}; }
  try { return JSON.parse(text.replace(/^\uFEFF/, "")) ?? {}; }
  catch { problems.push(file); return {}; }
}

export function entries(dir) {
  try { return readdirSync(dir, { withFileTypes: true }); } catch { return []; }
}
