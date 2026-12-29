// Crosses what is installed with what was used.

// Claude Code replaces special characters with "_" in MCP tool names.
const toolName = (name) => name.replace(/[^A-Za-z0-9_-]/g, "_");
const total = (map, match) => [...map].reduce((sum, [key, n]) => sum + (match(key) ? n : 0), 0);

export function summarize(installed, use) {
  const bySize = (a, b) => b.uses - a.uses || a.name.localeCompare(b.name);
  const mcp = installed.mcp.map((name) => ({ name, uses: use.mcp.get(toolName(name)) ?? 0 }));
  const plugins = installed.plugins.map(({ name, hooks }) => ({
    name,
    hooks,
    uses: total(use.skill, (k) => k.startsWith(`${name}:`))
      + total(use.mcp, (k) => k.startsWith(`plugin_${toolName(name)}_`))
      + (use.agent.get(name) ?? 0),
  }));
  const skills = installed.skills.map((name) => ({ name, uses: use.skill.get(name) ?? 0 }));
  const known = new Set(installed.mcp.map(toolName));
  const outside = [...use.mcp].filter(([name]) => !known.has(name)).map(([name, uses]) => ({ name, uses }));
  return { mcp: mcp.sort(bySize), plugins: plugins.sort(bySize), skills: skills.sort(bySize), outside: outside.sort(bySize) };
}

export function render(summary, { days, project, files, problems }) {
  const out = [`Last ${days} days | ${files} history files | project: ${project}`];
  if (!files) out.push("", "NO HISTORY: nothing below proves that something is unused.");
  const section = (title, rows) => {
    out.push("", `## ${title} (${rows.length})`);
    if (!rows.length) out.push("none found");
    for (const row of rows) {
      const note = row.hooks ? "  (has hooks that run by themselves, cannot be measured)" : "";
      out.push(`${row.uses ? "used  " : "UNUSED"}  ${String(row.uses).padStart(4)}x  ${row.name}${note}`);
    }
  };
  section("MCP servers", summary.mcp);
  section("Plugins", summary.plugins);
  section("Skills", summary.skills);
  if (summary.outside.length) {
    out.push("", "## Used MCP servers not listed in these files (connectors or plugins)");
    for (const row of summary.outside) out.push(`${String(row.uses).padStart(12)}x  ${row.name}`);
  }
  for (const file of problems) out.push("", `WARNING: could not read ${file}`);
  out.push("", "UNUSED = no use in the history that was read. Check before turning anything off.");
  return out.join("\n");
}
