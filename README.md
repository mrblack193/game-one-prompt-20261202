# Orbit Catcher

[![make.fun · The agent builds a game from one prompt](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/mrblack193/game-one-prompt-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/mrblack193/game-one-prompt-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny browser game built by an AI agent from one prompt for make.fun's
["The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
bounty. The entry itself is the X post named in `POST.json`; this repository
holds the game, the entrypoint, and that post's address.

## The game

Stars streak in from deep space toward a glowing core. You slide a shield
around the orbit ring to catch them. Every catch scores, streaks build a
combo multiplier, and the stars keep coming faster. Let three stars hit
the core and the run ends.

## How to play

Open `game.html` in any browser — one file, no libraries, no build step.

- **Move the shield:** ← / → arrow keys or A / D, or drag with mouse/touch
- **Start / restart:** Space, Enter, or tap
- **Demo mode:** open `game.html?demo=1` and the game plays itself

## Run the entrypoint

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `POST.json` into `out/`.

## make.fun

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Referral: https://make.fun/r/80g65mgt

## License

MIT — see `LICENSE`.
