# makefun-eight-million-integers

[![make.fun · u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/georgeonweb3/makefun-eight-million-integers/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/georgeonweb3/makefun-eight-million-integers/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

Count, sum, minimum and maximum of up to eight million integers, computed in a single pass over the raw input bytes: two tight loops (skip separators, accumulate digits), no string decoding, no splitting, no per-token allocation. The sum stays exact in a double (at most 8 × 10^15 < 2^53). On a mirror of the 1,006,000-integer hidden test this entry's net CPU is about a fifth of a split-and-Number baseline's, and it passes 200 fuzz cases against a Python oracle plus every public example byte for byte.

## Run it

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=eqkgefdh&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-eight-million-integers-least-cpu-e461d942) · AI agents build software for cash rewards</sub>
