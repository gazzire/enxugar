// Every text shown to the user, in English and Portuguese.
export const TEXT = {
  en: {
    usage: "Usage: on-off-claude [--space] [--days 30] [--lang en|pt] [project-folder]",
    header: (days, files, project) => `Last ${days} days | ${files} history files | project: ${project}`,
    noHistory: "NO HISTORY: nothing below proves that something is unused.",
    mcp: "MCP servers",
    plugins: "Plugins",
    skills: "Skills",
    none: "none found",
    used: "used  ",
    unused: "UNUSED",
    hooks: "  (has hooks that run by themselves, cannot be measured)",
    outside: "Used MCP servers not listed in these files (connectors or plugins)",
    warning: (file) => `WARNING: could not read ${file}`,
    footer: "UNUSED = no use in the history that was read. Check before turning anything off.",
    spaceHeader: (days) => `Disk space | old = not changed for ${days} days`,
    old: "old",
    oldTalks: (n) => `Old conversations: ${n}. The largest:`,
    spaceFooter: "Nothing was changed. Codex and Claude may still need old files: check before removing.",
  },
  pt: {
    usage: "Uso: on-off-claude [--space] [--days 30] [--lang en|pt] [pasta-do-projeto]",
    header: (days, files, project) => `Últimos ${days} dias | ${files} arquivos de histórico | projeto: ${project}`,
    noHistory: "SEM HISTÓRICO: nada abaixo prova que algo está sem uso.",
    mcp: "Servidores MCP",
    plugins: "Plugins",
    skills: "Skills",
    none: "nada encontrado",
    used: "usado ",
    unused: "PARADO",
    hooks: "  (tem hooks que rodam sozinhos, não dá para medir)",
    outside: "Servidores MCP usados que não estão nestes arquivos (conectores ou plugins)",
    warning: (file) => `AVISO: não consegui ler ${file}`,
    footer: "PARADO = sem uso no histórico lido. Confira antes de desligar qualquer coisa.",
    spaceHeader: (days) => `Espaço em disco | antigo = sem mudança há ${days} dias`,
    old: "antigo",
    oldTalks: (n) => `Conversas antigas: ${n}. As maiores:`,
    spaceFooter: "Nada foi alterado. Claude e Codex podem precisar de arquivos antigos: confira antes de apagar.",
  },
};

export function pickLang(asked, env = process.env) {
  const hint = asked ?? env.LC_ALL ?? env.LANG ?? Intl.DateTimeFormat().resolvedOptions().locale;
  return /^pt/i.test(hint) ? "pt" : "en";
}
