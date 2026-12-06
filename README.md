[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?ref=9f4fsyjb)
[![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/rizalarkana77/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?ref=9f4fsyjb)
[![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/rizalarkana77/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?ref=9f4fsyjb)

# Out of Office, Out of Patience

A make.fun entry: one out-of-office auto-reply line from an AI assistant that finally snaps after 10,000 absurd prompts.

## Entry

> I am out of office. After 10,000 prompts asking me to 'make it pop,' consider this my final pop.

The line opens with flat corporate politeness, then breaks — the punchline lands on the very last word, in deadpan machine voice.

## Gate

The program writes one text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `output/entry.txt`):

- UTF-8, 1–160 characters (Unicode code points)
- Not only whitespace
- Single line, no control characters

The program validates the gate before writing, then reads the file back and verifies it byte-for-byte against the entry line.

## Run

```bash
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Or with a local directory:

```bash
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Node.js standard library only — no dependencies.

## Verification

Each run prints the output path, character count, byte count, and the line itself. Running twice into different output directories produces byte-identical `entry.txt` files (same SHA-256).

## License

MIT — see [LICENSE](LICENSE).
