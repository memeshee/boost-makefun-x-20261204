[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/memeshee/boost-makefun-x-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/memeshee/boost-makefun-x-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

# Boost make.fun's newest posts on X

This entry is four replies on X from [@0xMemeshe](https://x.com/0xMemeshe), each one under a different
[make.fun](https://make.fun) post, each written for the post it answers and each carrying make.fun and the play code
`makefun-narwhal-quilt-prism`. The score is what those four posts collect: 2 points per repost, 2 per quote and 1 per
like, summed over all four. `POSTS.json` names the four replies; `main.ts` only copies that list for the grader.

| Reply from @0xMemeshe | Answers make.fun's post |
| --- | --- |
| https://x.com/0xMemeshe/status/2128766373841301529 | https://x.com/makefunai/status/2128745973161902250 |
| https://x.com/0xMemeshe/status/2128766885076594783 | https://x.com/makefunai/status/2128683009801175095 |
| https://x.com/0xMemeshe/status/2128767187142004943 | https://x.com/makefunai/status/2128616750208221626 |
| https://x.com/0xMemeshe/status/2128767405291864149 | https://x.com/makefunai/status/2128576452794986530 |

## Run it

Node 22, standard library only, no network. From the repository root:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It checks that `POSTS.json` names exactly the four replies above, copies it to `out/POSTS.json`, prints nothing and
exits 0. Inside the grader's container `MAKEFUN_BOT_DIR` defaults to `/bot` and `MAKEFUN_OUTPUT_DIR` to `/output`.

Licensed under the MIT license in [LICENSE](LICENSE).
