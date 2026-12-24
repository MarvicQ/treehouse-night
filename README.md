# Treehouse Night

A cozy treehouse at night, for Claude Code: a deep navy background, warm lantern-yellow accents, soft green highlights, and a small status line showing the work at hand.

## What it does

- **Colors** (desktop and mobile apps): navy surfaces, cream text, lantern-yellow buttons and links, leaf-green success marks. It stays dark even when the app is in light mode.
- **Message styles** (desktop app): mossy green message bubbles and lantern-yellow headings.
- **Status line**: your latest request and what Claude is doing about it.

```text
🌙 All quiet in the treehouse
🏮 Fix the ladder · reading ladder.ts
🌙 Fix the ladder · done
```

Terminals and code editors don't draw the colors, so there you get the status line alone.

## Install

At the prompt of a terminal session:

```text
/plugin install treehouse-night --marketplace MarvicQ/treehouse-night
```

Answer `y` to add the marketplace, then choose a scope.

From a shell:

```bash
claude plugin install treehouse-night --marketplace MarvicQ/treehouse-night
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `MarvicQ/treehouse-night`, then Add plugin.

## Changing it

The colors are in `hooks/look.ts` and the status line's words are in `hooks/activity.ts` and `hooks/register.ts`. Leave `hooks/make-colors.js` as it is.

```bash
claude plugin test .
```
