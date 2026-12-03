# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/yylunpdo/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/rank.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![Reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/yylunpdo/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/reward.svg)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

A [make.fun](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) entry: the single text message a houseplant sends its owner after a week without water.

## Entry

> You watered the lawn twice this week. I watched from the windowsill, dying, in HD.

One line, 15 words, 82 characters. A deadpan accusation from the windowsill — no recycled plant jokes, strongest word at the end.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then verifies it by reading it back: 1–140 UTF-8 characters, a single line, at most 20 words, not only whitespace. No network, no secrets, no dependencies.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/houseplant-out node main.ts
cat /tmp/houseplant-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
