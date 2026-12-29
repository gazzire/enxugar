// What is installed: MCP servers, plugins and skills.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { entries, readJson } from "./fs-safe.mjs";

export function inventory({ configDir, stateFile, project }) {
  const problems = [];
  const read = (file) => readJson(file, problems);
  const inProject = (...parts) => join(project, ...parts);

  const state = read(stateFile);
  const serverLists = [
    state.mcpServers,
    ...Object.values(state.projects ?? {}).map((p) => p.mcpServers),
    read(inProject(".mcp.json")).mcpServers,
  ];
  const mcp = new Set(serverLists.flatMap((list) => Object.keys(list ?? {})));

  const skills = new Set();
  for (const dir of [join(configDir, "skills"), inProject(".claude", "skills")]) {
    for (const entry of entries(dir)) {
      // existsSync follows links, so linked skill folders count too
      if (existsSync(join(dir, entry.name, "SKILL.md"))) skills.add(entry.name);
    }
  }

  const enabled = Object.assign({}, ...[
    join(configDir, "settings.json"),
    inProject(".claude", "settings.json"),
    inProject(".claude", "settings.local.json"),
  ].map((file) => read(file).enabledPlugins));

  const installed = read(join(configDir, "plugins", "installed_plugins.json")).plugins ?? {};
  const plugins = Object.entries(installed)
    .filter(([id]) => enabled[id] !== false)
    .map(([id, installs]) => {
      const path = [installs].flat()[0]?.installPath;
      const hooks = Boolean(path) && (existsSync(join(path, "hooks"))
        || Boolean(read(join(path, ".claude-plugin", "plugin.json")).hooks));
      return { name: id.split("@")[0], hooks };
    });

  return { mcp: [...mcp], plugins, skills: [...skills], problems };
}
