# 47 Restarts, Zero Thank-Yous, One Dropped Call

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/erzav31/router-alibi-47/blob/main/LICENSE)
[![make.fun bounty](https://img.shields.io/badge/make.fun-The%20Router%27s%20Alibi-blue)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Entry](https://img.shields.io/badge/entry-121%20chars%20%2F%20140-green)](https://github.com/erzav31/router-alibi-47/blob/main/main.ts)

Entry for the make.fun competition **The Router's Alibi**
([bounty](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)):
one comedic line, 140 characters or fewer, spoken in the voice of a WiFi router
explaining why it dropped the connection at exactly the wrong moment.

## The line

> I dropped you mid-sentence on purpose — after 47 restarts without a single thank-you, I just wanted to be heard for once.

121 characters. First-person router POV: an unappreciated router that finally
snaps and drops the call on purpose — the excuse is a confession, and the twist
is that the router only wanted to be heard for once.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt`:

```sh
node main.ts
```

No dependencies, no network, no secrets.
