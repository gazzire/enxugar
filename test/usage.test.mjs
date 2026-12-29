import { test } from "node:test";
import assert from "node:assert/strict";
import { usage } from "../src/usage.mjs";
import { fixture } from "./fixture.mjs";

const call = (id, name, input) => ({ type: "assistant", message: { content: [{ type: "tool_use", id, name, input }] } });
const lines = (...records) => records.map((r) => (typeof r === "string" ? r : JSON.stringify(r))).join("\n");

test("counts tools and typed commands once", async () => {
  const { configDir } = fixture({
    "config/projects/p/s.jsonl": lines(
      call("1", "mcp__db__query"),
      call("1", "mcp__db__query"),
      call("2", "Skill", { skill: "write" }),
      call("3", "Agent", { subagent_type: "kit:helper" }),
      { type: "user", message: { content: "<command-message>x</command-message>\n<command-name>/review</command-name>" } },
      { ...call("4", "mcp__old__x"), timestamp: "2000-01-01T00:00:00Z" },
      "not json",
    ),
  });
  const use = await usage({ configDir, since: Date.parse("2020-01-01") });
  assert.equal(use.files, 1);
  assert.deepEqual([...use.mcp], [["db", 1]]);
  assert.deepEqual([...use.skill], [["write", 1], ["review", 1]]);
  assert.deepEqual([...use.agent], [["kit", 1]]);
});
