import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { render, summarize } from "../src/report.mjs";
import { fixture } from "./fixture.mjs";

const installed = { mcp: ["my.db", "idle"], plugins: [{ name: "kit", hooks: true }], skills: ["write"] };
const use = { mcp: new Map([["my_db", 2], ["plugin_kit_x", 1]]), skill: new Map([["kit:go", 1]]), agent: new Map() };

test("matches use to what is installed", () => {
  const summary = summarize(installed, use);
  assert.deepEqual(summary.mcp, [{ name: "my.db", uses: 2 }, { name: "idle", uses: 0 }]);
  assert.equal(summary.plugins[0].uses, 2);
  assert.deepEqual(summary.outside, [{ name: "plugin_kit_x", uses: 1 }]);
});

test("warns when there is no history", () => {
  const text = render(summarize(installed, use), { days: 30, project: "p", files: 0, problems: [] });
  assert.match(text, /NO HISTORY/);
  assert.match(text, /UNUSED\s+0x\s+idle/);
});

test("runs from the command line", () => {
  const { configDir, project } = fixture({ "config/skills/write/SKILL.md": "" });
  const script = fileURLToPath(new URL("../on-off-claude.mjs", import.meta.url));
  const text = execFileSync(process.execPath, [script, "--days", "7", project], {
    env: { ...process.env, CLAUDE_CONFIG_DIR: configDir, LANG: "en_US.UTF-8" },
    encoding: "utf8",
  });
  assert.match(text, /write/);
});
