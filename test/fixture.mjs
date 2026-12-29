// Builds a throwaway Claude Code folder for the tests.
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

export function fixture(files) {
  const root = mkdtempSync(join(tmpdir(), "on-off-claude-"));
  for (const [name, content] of Object.entries(files)) {
    const file = join(root, name);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, typeof content === "string" ? content : JSON.stringify(content));
  }
  return { root, configDir: join(root, "config"), stateFile: join(root, "state.json"), project: join(root, "project") };
}
