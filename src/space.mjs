// How much disk Claude Code and Codex use, and how much of it is old.
// Only names, sizes and dates are read. No file is opened, changed or removed.
import { readdir, lstat } from "node:fs/promises";
import { join } from "node:path";

async function walk(path, visit) {
  let info;
  try {
    info = await lstat(path);
  } catch {
    return;
  }
  if (info.isFile()) return visit(path, info);
  if (!info.isDirectory()) return; // links are not followed
  let names = [];
  try {
    names = await readdir(path);
  } catch {
    return;
  }
  for (const name of names) await walk(join(path, name), visit);
}

export async function measure(root, before) {
  const folders = new Map();
  const talks = [];
  let names;
  try {
    names = await readdir(root);
  } catch {
    return null;
  }
  for (const name of names) {
    const sum = { name, size: 0, old: 0 };
    await walk(join(root, name), (path, info) => {
      sum.size += info.size;
      if (info.mtimeMs >= before) return;
      sum.old += info.size;
      if (path.endsWith(".jsonl") && /^(projects|sessions|archived_sessions)$/.test(name)) {
        talks.push({ path, size: info.size });
      }
    });
    folders.set(name, sum);
  }
  const list = [...folders.values()].sort((a, b) => b.size - a.size);
  return {
    root,
    size: list.reduce((t, f) => t + f.size, 0),
    old: list.reduce((t, f) => t + f.old, 0),
    folders: list,
    talks: talks.sort((a, b) => b.size - a.size),
  };
}

export function bytes(n) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${i ? n.toFixed(1) : n} ${units[i]}`;
}

export function renderSpace(places, { days, text }) {
  const out = [text.spaceHeader(days)];
  for (const [label, place] of places) {
    if (!place) {
      out.push("", `## ${label}: ${text.none}`);
      continue;
    }
    out.push("", `## ${label}: ${bytes(place.size)} (${text.old}: ${bytes(place.old)})`, place.root);
    for (const f of place.folders.slice(0, 8)) {
      out.push(`${bytes(f.size).padStart(10)}  ${f.name}  (${text.old}: ${bytes(f.old)})`);
    }
    if (place.talks.length) {
      out.push(text.oldTalks(place.talks.length));
      for (const t of place.talks.slice(0, 5)) out.push(`${bytes(t.size).padStart(10)}  ${t.path}`);
    }
  }
  out.push("", text.spaceFooter);
  return out.join("\n");
}
