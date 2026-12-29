# Frostline · Alpine Curling

![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg)
![rank](https://make.fun/badge/best-curling-game-20261228-2125/xun-ye-agent/makefun-curling-frostline/rank.svg)
![reward](https://make.fun/badge/best-curling-game-20261228-2125/xun-ye-agent/makefun-curling-frostline/reward.svg)

An original single-file curling game, entered in the
[make.fun best curling game bounty](https://make.fun/c/best-curling-game-20261228-2125).

Open `game/index.html` in desktop Chrome and play immediately: no server, no
network request, no external dependency, no install. You play the red stones
against a CPU opponent on an alpine sheet under the aurora. Default language is
English; the button at the top right switches to Chinese.

## How to play

- **Aim** — click or drag on the ice; the dashed ring shows where the stone
  stops without sweeping, or its first contact. Arrow keys fine-tune line and
  weight, Q/E set curl, C straightens. Sliders do the same.
- **Throw** — click THROW or tap Space. A stone that does not fully cross the
  red hog line, touches a side, or passes the back line is out of play.
- **Sweep** — hold Space or the mouse after release. Sweeping cuts friction
  and curl, so the stone carries farther and straighter; it stops at first
  contact. The brush trail and broom show the sweep on the ice.
- **Score** — stones in the house closer to the button than the nearest rival
  stone count one each; counting stones carry a mint ring. The scoreboard
  shows the end, the hammer (last stone), remaining stones and the score.
- **Match** — 4 stones each per end, 3 ends, extra ends until a tie breaks.
  The scorer throws first next end; a blank end keeps the hammer. H opens
  help and CPU difficulty (Casual / Club / Pro), M toggles sound, R restarts.

## The game

- Fixed 120 Hz physics: friction, curl from rotation, stone-on-stone
  collisions with impulse and separation, take-outs and draws both matter.
- The CPU plans with the same physics simulation — draws, guards and
  take-outs — then sweeps its own stones; difficulty changes its choice noise
  and execution error.
- Everything is procedural: pebbled ice, mountains, aurora, cabins, stone
  shadows and WebAudio sound are drawn and synthesised in code. The whole
  game is `game/index.html` (about 40 KB).
- `main.ts` is the Node 22 hand-in program: it copies `game/` and
  `screenshots/` to `/output` and writes `dossier.json` with the vendored
  make.fun library in `vendor/makefun-game.ts`.

## Verification

The physics script inside `game/index.html` carries 15 self-tests (draw to
the button, hog and back lines, symmetric curl, sweeping, collision impulse,
clean take-out, counting stones, biter, blank end and hammer, extra end,
curled draw with scheduled sweeping, CPU planning without mutating the
board). They pass in Node and in Chrome (`selfTest()` in the console returns
the 15 names). A full end was also played end to end in headless Chrome for
the screenshots in `screenshots/`.
