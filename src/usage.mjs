// What was used: counted from the local session history.
import { createReadStream, statSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { entries } from "./fs-safe.mjs";

function* historyFiles(dir, since) {
  for (const entry of entries(dir)) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* historyFiles(path, since);
    else if (entry.name.endsWith(".jsonl") && statSync(path).mtimeMs >= since) yield path;
  }
}

const bump = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);

function countTool(use, block) {
  const input = block.input ?? {};
  if (block.name.startsWith("mcp__")) bump(use.mcp, block.name.split("__")[1]);
  else if (block.name === "Skill" && input.skill) bump(use.skill, String(input.skill));
  else if (["Agent", "Task"].includes(block.name) && String(input.subagent_type).includes(":")) {
    bump(use.agent, String(input.subagent_type).split(":")[0]);
  }
}

export async function usage({ configDir, since }) {
  const use = { files: 0, mcp: new Map(), skill: new Map(), agent: new Map() };
  const seen = new Set();
  for (const file of historyFiles(join(configDir, "projects"), since)) {
    use.files++;
    for await (const line of createInterface({ input: createReadStream(file), crlfDelay: Infinity })) {
      let record;
      try { record = JSON.parse(line); } catch { continue; }
      if (record?.timestamp && Date.parse(record.timestamp) < since) continue;
      const content = record?.message?.content;
      if (record?.type === "assistant" && Array.isArray(content)) {
        for (const block of content) {
          if (block.type !== "tool_use" || seen.has(block.id)) continue;
          seen.add(block.id);
          countTool(use, block);
        }
      } else if (record?.type === "user" && typeof content === "string" && content.startsWith("<command-")) {
        // slash commands typed by hand
        const typed = content.match(/<command-name>\/?([\w:-]+)<\/command-name>/);
        if (typed) bump(use.skill, typed[1]);
      }
    }
  }
  return use;
}
