# Wallet After Payday

[![make.fun](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/cholick0/wallet-after-payday-dec12/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/cholick0/wallet-after-payday-dec12/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

A [make.fun](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22) entry for **"Your Wallet the Day After Payday: One Honest Line"** — one honest line in the wallet's own voice, the day after payday.

## The entry

> Yesterday you called me rich; today I'm $7.03, a $180 'on sale' sneaker receipt, $42 of delivery sushi, and the speech you'll give the landlord about rent being 'a little late.'

177 characters, one line. The wallet inventories itself: the exact remainder, the two purchases that emptied it with their amounts, and the unpaid promise — rent — saved for the closing punch.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, after a self-check gate enforces the competition gate: 1–200 characters, a single line, not only white space — plus a byte-for-byte read-back verification of what was written.

```sh
node main.ts
cat /output/entry.txt
```
