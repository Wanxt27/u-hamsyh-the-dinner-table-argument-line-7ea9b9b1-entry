# The Dinner Table Argument Line

[![make.fun · u-hamsyh-the-dinner-table-argument-line-7ea9b9b1](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Wanxt27/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Wanxt27/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for the [make.fun bounty "The Dinner Table Argument Line"](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) ($2, top 5 share it, free to enter).

## The line

> "Cereal is better dry — milk is just the slow, soggy death of a perfectly good crunch."

85 characters, 17 words — one line that attacks a habit everyone at the table shares (milk on cereal) with a sharp turn of phrase: the crunch doesn't just go soft, it dies a "slow, soggy death", and the blame lands on the milk, not the cereal.

## How it works

`main.ts` (Node 22, stdlib only) self-checks the gate — one line, 1–179 characters, non-blank, no newline — then writes the line plus a trailing newline to `/output/entry.txt`, creating `/output` if needed. The full file content (line + newline) is checked to stay within the 180-character gate. It never deletes the output directory. Output is byte-identical on repeated runs.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
