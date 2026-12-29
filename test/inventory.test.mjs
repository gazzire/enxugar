import { test } from "node:test";
import assert from "node:assert/strict";
import { inventory } from "../src/inventory.mjs";
import { fixture } from "./fixture.mjs";

test("lists servers, skills and enabled plugins", () => {
  const found = inventory(fixture({
    "state.json": { mcpServers: { a: {} }, projects: { x: { mcpServers: { b: {} } } } },
    "project/.mcp.json": { mcpServers: { c: {} } },
    "config/skills/write/SKILL.md": "",
    "config/skills/not-a-skill/readme.txt": "",
    "config/settings.json": { enabledPlugins: { "off@m": false } },
    "config/plugins/installed_plugins.json": { plugins: { "on@m": [{}], "off@m": [{}] } },
  }));
  assert.deepEqual(found.mcp.sort(), ["a", "b", "c"]);
  assert.deepEqual(found.skills, ["write"]);
  assert.deepEqual(found.plugins, [{ name: "on", hooks: false }]);
});

test("reports a broken file instead of failing", () => {
  const found = inventory(fixture({ "state.json": "{ broken" }));
  assert.deepEqual(found.mcp, []);
  assert.equal(found.problems.length, 1);
});
