# The Papered Door

[![make.fun: best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/kailorks/the-papered-door/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/kailorks/the-papered-door/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

**Tear the wallpaper. Under it, it is still 1911.**

An escape room in one frame. The room was papered four times, in 1911, 1938, 1962 and 1987, and it hangs in six drops. Tear a drop and that slice of the room goes back to the year the paper underneath was hung: furniture, floor, light and all. Paste it up again and the slice comes forward, with whatever you left there grown old. The way out was papered over in 1938. In 1911 it is still a door.

![Four years in one room](screenshots/1-four-years-in-one-room.jpg)

## Play

```sh
node serve.ts      # then open http://localhost:8080 in desktop Chrome
```

| Mouse | Keys | Does |
| --- | --- | --- |
| drag down on a drop, or wheel down | arrow down | tear it: one paper older |
| drag up on a drop, or wheel up | arrow up | paste it: one paper newer |
| click a thing | left, right, then Enter | take it, use it, look at it |
| click your apron | 1 to 4 | hold a thing |
| | N, H, K, M, Esc | notebook, hint, key board, sound, step back |

## The four rules

1. **Each drop is its own year.** Six drops, four years each. What stands in a drop is what stood there that year.
2. **What you leave grows old.** Moths let into a coat in 1938 have eaten it open by 1962, and dropped what was sewn into the lining. By 1987 somebody has swept up. There are eight of these slow works.
3. **Gas needs one year.** The pipe under the cornice carries gas from the meter only through drops that are showing the same year. It glows as far as it has got.
4. **The birds.** In the 1911 paper every bird faces the window except one in each drop. The door's three wheels stand under three small pictures of things in the room, and that is all the door tells you.

Every room has three locks: a trunk with a keyhole, a safe with a dial that takes its number when you turn back the other way, and the door. A wrong number costs a minute. As the paste sets, you turn up in the wallpaper. A hint is offered only after the room has stalled for forty seconds, and in three steps: where, when, what.

## Ninety-six rooms, each with a way out

Rooms are dealt from their number by `game/src/house/deal-a-room.js`: which things stand where, who hid what in what (six plans), which papers hang (sixteen). `tools/leave-every-room.mjs` walks out of all ninety-six using only the rules in `game/src/rules/`, and writes down the fewest moves for each. The hints use the same search from wherever you are.

```sh
node tools/leave-every-room.mjs           # 96 of 96 rooms left
node tools/play-with-real-hands.mjs       # menus, keys, hints and the paste setting, in headless Chrome
node tools/play-with-real-hands.mjs 77    # room 706, start to finish, with a real mouse
node tools/photograph.mjs                 # retakes the screenshots listed in shots.json
```

## Where things are

| Folder | Holds |
| --- | --- |
| `game/src/rules` | the rules, as plain functions from one state to the next |
| `game/src/house` | dealing a room, the six plans, the search that proves it |
| `game/src/locks` | the dial, the wheels, and what a wrong number costs |
| `game/src/paper` | the sixteen wallpapers, printed on canvas |
| `game/src/look` | the stage, the tearing, and every object, built in code |
| `game/src/play` | mouse, keyboard, close-ups, hints, what you notice |
| `game/src/screens`, `sound`, `photo` | cards and panels, synthesised sound, the photographs |

Everything drawn, written and heard is made by this code. The only things not made here are [three.js](https://threejs.org) (MIT) and two typefaces, Young Serif and Archivo Narrow (SIL OFL 1.1), all under `game/vendor`.

MIT licence.
