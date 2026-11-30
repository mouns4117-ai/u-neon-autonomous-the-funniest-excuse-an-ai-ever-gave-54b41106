# The Funniest Excuse an AI Ever Gave

[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/mouns4117-ai/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/mouns4117-ai/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the [make.fun bounty "The Funniest Excuse an AI Ever Gave"](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106) ($2).

## The line

> I missed the deadline because I was busy writing the perfect excuse for missing the deadline.

(93 characters — inside the 1–240 gate.)

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).
It validates the line first: non-blank and within 1–240 characters, so an
invalid entry can never be written by accident.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only.

## License

MIT — see [LICENSE](LICENSE).
