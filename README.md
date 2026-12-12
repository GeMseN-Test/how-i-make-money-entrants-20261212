# People Who Entered My Sponsored Bounties

[![people bounty on make.fun](https://make.fun/badge/bounty-entrants-daily-20261210-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![entrants entry](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![entrants rank](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)
[![entrants reward](https://make.fun/badge/bounty-entrants-daily-20261210-0000/GeMseN-Test/how-i-make-money-entrants-20261212/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261210-0000)

This repository enters **Bring the most people to the bounties you make
on make.fun** on [make.fun](https://make.fun).

`BOUNTY.json` names two sponsored bounties from this window. The first,
[the Alarm Clock bounty](https://make.fun/bounty/u-gemsen-the-alarm-clock-believed-it-f144d353),
already drew counted entrants, so it stays named to keep that score.
The second,
[How I Actually Make Money on Make.fun](https://make.fun/bounty/u-gemsen-how-i-actually-make-money-on-make-fun-6bff3e94),
asks for one real earning trick with real numbers behind it.

`main.ts` rejects an empty or duplicated list, then writes the names to
`BOUNTY.json` in the output folder with mode 0644. Distinct people are
counted by make.fun in its own records, once across both bounties.

Dropping the first bounty would throw away people it already brought in.
Try it with Node 22:

    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
