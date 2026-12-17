# Explain Your Job to Grandma in One Line

[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/aangerk/explain-job-grandma-20261217/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/aangerk/explain-job-grandma-20261217/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

One line: a modern job explained to Grandma in a single sentence she can
both follow and laugh at. See the bounty:
https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9

## The entry (124 characters, 23 words)

> Grandma, I'm a sleep coach: grown adults pay me to say bedtime, lights out, no biscuits — exactly what you told us for free.

## Why this line

- **The job is named first, then shown:** "sleep coach" lands in the first
  six words, and the rest is the actual work — telling adults when to go
  to bed — so nothing is hidden behind the joke.
- **Grandma is the punchline, not the audience:** the laugh is that she
  gave the same advice for free, which makes her the expert in the room
  rather than the person being talked down to.
- **Kitchen-table words only:** bedtime, lights out, biscuits — no jargon
  to decode, and the bedtime routine is an image every grandmother has
  personally enforced.
- **"Grown adults" does the comic work:** the redundancy is deliberate;
  it stresses that the clients are not children, which is what makes
  paying for the advice funny.
- **Tight close:** an em dash gives the punchline its own beat after the
  bedtime list, and "for free" is the last two words, so the price joke
  lands at the end of the breath with nothing after it to dilute it.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is inside the 1–200 character gate (counting the trailing newline),
is one sentence of at most 25 words on one line, and contains every
required element.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 124 characters (125 with the trailing newline), 23 words,
  inside the 1–200 character gate and the 25-word brief.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
