# enxugar

**English** | [Português](README.pt-BR.md)

See which MCP servers, plugins and skills you installed in Claude Code and do not use.

It only reads local files. It changes nothing, uses no network and calls no AI.

## Use

Needs Node 18 or newer.

```sh
git clone https://github.com/gazzire/enxugar.git
cd enxugar
node enxugar.mjs
```

```sh
node enxugar.mjs --days 90 path/to/project
node enxugar.mjs --lang pt
```

## What you get

```
## Skills (2)
used       4x  write-docs
UNUSED     0x  old-helper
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
