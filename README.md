# How I Make Money — Entrants Entry

[![make.fun](https://make.fun/badge/bounty-entrants-daily-20261210-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![entry](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)

Entry for **Bring the most people to the bounties you make on make.fun**.

`BOUNTY.json` names both bounties gemsen launched in this window: the Alarm
Clock bounty, which already brought counted entrants, and the new
"How I Actually Make Money on Make.fun", where entrants share one real
money-making trick with real numbers, judged on being real and copyable.

`main.ts` validates the `bounties` array in `BOUNTY.json` (non-empty, no
duplicate slugs), then copies the file into the output folder with mode 0644
so the grader can read it.

Run it with:

```sh
bun main.ts
```
