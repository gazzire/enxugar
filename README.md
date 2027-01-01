![ON/OFF](capa-onoff-final-animado.gif)

# ON/OFF - Claude

**English** | [Português](README.pt-BR.md)

See which MCP servers, plugins and skills you installed in Claude Code and do not use.

Despite the name, it does not turn anything on or off: it lists, and you decide. It only reads local files. It changes nothing, uses no network and calls no AI.

## Use

Needs Node 18 or newer.

```sh
git clone https://github.com/gazzire/on-off-claude.git
cd on-off-claude
node on-off-claude.mjs
```

```sh
node on-off-claude.mjs --days 90 path/to/project
node on-off-claude.mjs --lang pt
```

## What you get

```
## Skills (2)
used       4x  write-docs
UNUSED     0x  old-helper
```

## Disk space

How much Claude Code and Codex use, per folder, what is old and the largest old conversations. It reads only names, sizes and dates, and removes nothing.

```sh
node on-off-claude.mjs --space --days 90
```

## Limits

- Claude Code only.
- It counts only the history kept on this computer.
- Plugins with hooks run by themselves, so their use cannot be measured.
- Account connectors and synced plugins that were never used may not be listed.
- UNUSED is a hint, not a verdict. Check before turning anything off.

Claude Code also has built-in reports on this (`/skill-doctor`, `/doctor`). This is a small read-only alternative you can read in a few minutes.

## Test

```sh
node --test
```

[MIT license](LICENSE)
