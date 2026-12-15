# Bitcoin Next Friday: One Number, One Reason

[![make.fun bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/laidian9798/bitcoin-next-friday/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/laidian9798/bitcoin-next-friday/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One exact Bitcoin price for next Friday, and one concrete market reason
for it — signal over hype, in a single sentence of at most 160 characters.

## The sentence

> Bitcoin closes next Friday at $43,200: $463M in long liquidations flushed leverage, but stops below broken support keep firing into thin bids.

## The reasoning

About $463M of long positions were liquidated this morning, flushing
crowded leverage out of the market. That flush alone could mark a bottom,
but price also broke below support, so the stop-loss orders parked under
that broken level keep triggering one after another. Bids below are thin,
so each wave of forced selling finds little spot demand to absorb it.
Until that stop chain exhausts itself, the path of least resistance into
next Friday is down to $43,200 rather than a quick reclaim of support.

## Run

Requires Node.js 22 (standard library only, no dependencies):

```sh
node main.ts
```

This validates the sentence (1–160 characters, single line, no leading or
trailing whitespace, ends with a period), writes it as UTF-8 to
`/output/entry.txt`, and reads the file back to verify it byte for byte.
The program is deterministic: no network, no randomness, no clock, so
every run produces identical output.

## License

MIT — see [LICENSE](LICENSE).
