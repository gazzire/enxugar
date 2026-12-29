#!/usr/bin/env node
// Read-only: no network, no AI calls, no file is changed.
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { inventory } from "./src/inventory.mjs";
import { usage } from "./src/usage.mjs";
import { render, summarize } from "./src/report.mjs";
import { pickLang, TEXT } from "./src/lang.mjs";

const args = process.argv.slice(2);
const flag = args.indexOf("--lang");
const lang = pickLang(flag >= 0 ? args.splice(flag, 2)[1] ?? "" : undefined);
const HELP = TEXT[lang].usage;
if (args.includes("--help")) {
  console.log(HELP);
  process.exit(0);
}
let days = 30;
const at = args.indexOf("--days");
if (at >= 0) days = Number(args.splice(at, 2)[1]);
if (!(days > 0) || args.length > 1 || args[0]?.startsWith("-")) {
  console.error(HELP);
  process.exit(1);
}

const project = resolve(args[0] ?? ".");
const custom = process.env.CLAUDE_CONFIG_DIR;
const configDir = custom ?? join(homedir(), ".claude");
const stateFile = join(custom ?? homedir(), ".claude.json");

const installed = inventory({ configDir, stateFile, project });
const use = await usage({ configDir, since: Date.now() - days * 864e5 });
console.log(render(summarize(installed, use), { days, project, files: use.files, problems: installed.problems, lang }));
