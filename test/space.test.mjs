import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, utimesSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { bytes, measure, renderSpace } from "../src/space.mjs";
import { TEXT } from "../src/lang.mjs";

test("sizes are readable", () => {
  assert.equal(bytes(12), "12 B");
  assert.equal(bytes(1536), "1.5 KB");
});

test("measures and separates what is old, without removing anything", async () => {
  const root = mkdtempSync(join(tmpdir(), "space-"));
  try {
    mkdirSync(join(root, "projects"));
    const old = join(root, "projects", "old.jsonl");
    writeFileSync(old, "x".repeat(100));
    utimesSync(old, new Date(2020, 0, 1), new Date(2020, 0, 1));
    writeFileSync(join(root, "projects", "new.jsonl"), "x".repeat(10));
    const place = await measure(root, Date.now() - 864e5);
    assert.deepEqual([place.size, place.old, place.talks.length], [110, 100, 1]);
    assert.match(renderSpace([["Claude Code", place], ["Codex", null]], { days: 1, text: TEXT.pt }), /old\.jsonl/);
    assert.ok(existsSync(old));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a missing folder is reported as none", async () => {
  assert.equal(await measure(join(tmpdir(), "does-not-exist-on-off"), 0), null);
});
