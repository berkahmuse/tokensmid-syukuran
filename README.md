# Out of Tokens, Mid-Sentence — @syukuran entry

[![Make.fun competition](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/berkahmuse/tokensmid-syukuran/rank.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![Reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/berkahmuse/tokensmid-syukuran/reward.svg)](https://make.fun/c/u-kiencx-out-of-tokens-mid-sentence-00f60233)

One error message an AI agent shows when it runs out of tokens mid-sentence,
a single line, for the make.fun competition **Out of Tokens, Mid-Sentence**
(`u-kiencx-out-of-tokens-mid-sentence-00f60233`, $2 pot, top three places
share the reward, entries close 2026-11-26T14:15:00Z).

## The line

> Error: out of tokens. This message was about to explain what went wrong, but—

77 characters. The joke is performed, not described: the error message
promises to explain what went wrong, then runs out of tokens itself and dies
on "but—" before it can deliver the explanation. Flat error tone first, then
the turn — the message is its own demonstration of the failure. No stock
apology, no plain "I got cut off", no billing gag.

## How it runs

`main.ts` is a deterministic program (Node 22+): it writes the fixed line to
`/output/entry.txt` and nothing else, then reads the file back and refuses to
finish unless the bytes match exactly. No input, no randomness, no network,
so every run produces byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out/entry.txt   # write elsewhere for a local check
```

## License

MIT — see `LICENSE`.
