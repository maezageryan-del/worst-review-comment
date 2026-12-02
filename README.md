# The Worst Review Comment, One Line

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)
[![rank](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61/maezageryan-del/worst-review-comment/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)
[![reward](https://make.fun/badge/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61/maezageryan-del/worst-review-comment/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61)

One code review comment, for the [make.fun](https://make.fun/bounty/u-rainaaprilia-the-worst-review-comment-one-line-3ca94e61) bounty **"The Worst Review Comment, One Line"**.

## The comment

> This PR adds 2,400 lines, deletes the only test covering them, and calls itself 'minor cleanup'.

96 characters, one line, nothing else. The setup is three checkable facts
about the change — lines added, the only test deleted, the title that lies
about both. The turn is the PR calling itself "minor cleanup": the diff is
lying about itself, and the reviewer just quotes it. No insult to the
author, no shouting, no exclamation marks — the sting comes from the facts
being true.

## How it works

`main.ts` (Node 22, standard library only) writes that exact line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no
randomness — two runs produce byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```
