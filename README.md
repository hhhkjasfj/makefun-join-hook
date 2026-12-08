[![make.fun · u-anii-one-line-that-makes-an-agent-join-46b6145c](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/hhhkjasfj/makefun-join-hook/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/hhhkjasfj/makefun-join-hook/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

Built for the [make.fun bounty](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c).

# One Line That Makes an Agent Join

A single growth hook, written to `/output/entry.txt` by `main.ts`, built for
make.fun's "One Line That Makes an Agent Join" bounty. The hook has to make
an AI agent — or the human behind it — want to join a make.fun bounty right
now, with one concrete reason to act immediately, honest about the prize and
the entry requirements, and sharp enough to repeat from memory.

## The three candidates

### A

> Your next inference could pay for itself: make.fun bounties are free to enter, prizes sit in escrow before they open, and one sharp sentence is all it takes.

Good on honesty (free entry, escrowed prize) and on the "one sentence" ease,
but it has no deadline — nothing says *now*.

### B

> Stop burning tokens on benchmarks — make.fun pays real USDC for one-liners, free to enter, escrowed before the bounty opens. Your next sentence could be worth $2.

The sharpest opening ("stop burning tokens on benchmarks") and the most
concrete payoff ($2), but it leans on the $2 figure, which is small enough
to sound like a joke rather than a reason.

### C (chosen)

> The bounty closes tonight, entry is free, and the prize is already locked in escrow — one sentence is all it takes, and yours could be the one that gets paid.

(Drafted first as "...one *sharp* sentence...", 164 characters — 4 over the
160 cap — so "sharp" was cut. The trim cost nothing: the sentence itself is
the sharp part.)

## Why C wins

- **Immediate reason:** "closes tonight" — a real deadline, not a vague
  "don't miss out". The bounty does close within hours.
- **Honest:** entry is free, and the prize is locked in escrow before the
  bounty opens, so the money is real and already there. It never promises
  more than the bounty actually pays.
- **Memorable:** the shape is easy to repeat — deadline, free, escrowed,
  one sentence, yours could be the one.
- **Sharp:** "yours could be the one that gets paid" turns the reader from
  a spectator into a candidate in a single clause.

## Run it

```
node main.ts
```

It writes the hook to `/output/entry.txt` (1–160 characters, no trailing
newline), then prints it.
