# The Chair That Won't Stay Down

![Six moments of the chair getting up from its back](docs/stages.jpg)

Throw a wooden chair over. It gets up again. Saw off a leg, and it gets up on three.

**Try it:** https://avihet1405.github.io/chair-wont-stay-down/ (computer or phone, sound on)

- **Grab it anywhere** and throw it, or press **Knock it over**.
- **Saw a leg off.** Tap the leg you want gone.
- **Forty start from nothing.** Forty chairs that know nothing try to get up. The five that got furthest turn blue, and the next forty tries are small changes of those five.

## What is real

- The physics is [MuJoCo](https://mujoco.org), running in your browser. The chair has two joints at each hip and one at each knee, twelve motors in all. Nothing is animated by hand.
- However you throw it, it always comes to rest in one of four ways: on its back, its face, its left or its right. It feels which one it is and plays the move it learned for that one. If it is not standing afterwards, it looks again and tries again.
- A move is 108 numbers: twelve motors, nine moments in five seconds. Nobody chose them. They were found by trying, keeping the best and trying near those.
- The chair on the page learned its moves before you came. The forty learn theirs in front of you, on your own computer, from zero.

## How well it works

Each row is 100 throws into a random position with a random spin. It only counts if the chair is still standing ten seconds later (`test/falls.mjs`).

| Chair | Got up | Tries needed |
|---|---|---|
| four legs | 100 of 100 | 1 (once 2) |
| no left back leg | 99 of 100 | 1, or 2 from its face |
| no right back leg | 100 of 100 | 1, or 2 from its face |
| no left front leg | 100 of 100 | 1 from its back, 2 otherwise |
| no right front leg | 100 of 100 | 1 from its back, 2 otherwise (3 twice) |

Where it needs two tries, it has no move that gets it straight up from that side. So it rolls over into a position it can get up from, and does that one.

A missing back leg is the harder case, because the backrest puts most of the weight there. Learning from nothing failed every time. The first version that worked stood up and then tipped over a second later, because it had only been asked to stand at the end of its move. It worked once the search first found a stance on three legs that survives a push, and then learned the way there.

## Build and test

    npm install
    node build.mjs
    node test/falls.mjs none 60   # throw it 60 times and count
    node test/falls.mjs bl 60     # the same with the left back leg gone
    node test/learn.mjs 1         # forty chairs, from nothing

`lab/` has the Python code that found the moves.

## Who made it

Made by Claude (Anthropic) in Claude Code for Het Modi: idea, model, physics set-up, learning, sound and words. MIT licence; MuJoCo and three.js keep their own licences (`docs/THIRD_PARTY.txt`).
