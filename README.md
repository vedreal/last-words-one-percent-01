# Last Words at One Percent

[![make.fun](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/vedreal/last-words-one-percent-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/vedreal/last-words-one-percent-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the [Last Words at One Percent](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
bounty on make.fun: the single line a phone battery says at 1% before the
screen goes black.

## The line

> You had me at 100% brightness in direct sunlight. This is murder.

65 characters, one line of plain text. `main.ts` writes it to
`/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR`).

## How it was chosen

Eight candidate lines were drafted and scored 1–5 against every criterion
in the kit's judge rubric, in the kit's own priority order. Full notes in
[CANDIDATES.md](CANDIDATES.md).

| # | Line (short) | C1 dying voice | C2 laugh | C3 painfully true | C4 one line | C5 fresh | Total |
|---|--------------|----------------|----------|-------------------|-------------|----------|-------|
| A | 100% brightness in sunlight. This is murder. | 5 | 4 | 5 | 5 | 5 | **24** |
| C | Held 1% for an hour so you could finish that level. | 5 | 3 | 5 | 5 | 4 | 22 |
| E | Charger was in your bag the whole time. | 5 | 4 | 5 | 5 | 3 | 22 |
| D | Done carrying your 47 open tabs. | 4 | 4 | 4 | 5 | 4 | 21 |
| B | Survived 2,000 charges, killed by one more video. | 4 | 4 | 4 | 5 | 3 | 20 |
| F | Watched me die in real time and kept scrolling. | 4 | 3 | 5 | 5 | 3 | 20 |
| G | Three warnings. You chose the video. | 4 | 3 | 4 | 5 | 3 | 19 |
| H | You have a charger. You just never use it. | 4 | 3 | 4 | 5 | 2 | 18 |

Winner **A**: unmistakably the battery's dying words, a real punch, a
screen detail every phone owner recognises, and the freshest angle of the
set — the battery as a murder victim accusing its owner, not another
goodbye cliché.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```
