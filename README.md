# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/calebakinjomo/daily-solana-research-formula/rank.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/calebakinjomo/daily-solana-research-formula/reward.svg)](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A production-ready daily research loop for Solana — an entry for the
[make.fun bounty: The Daily Solana Research Formula](https://make.fun/c/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## What it is

`main.ts` writes a single 594-character formula to `/output/entry.txt`: an
ordered daily loop a quant desk could run in production with minimal rework —
named data sources, explicit decision thresholds, tiered Telegram alerting
with dedup and quiet hours, JSONL/SQLite logging, and a failsafe (retries,
cached data, loud failure alerts).

## Run

```sh
node main.ts        # writes /output/entry.txt (no network, no dependencies)
```

## The formula

> DAILY SOLANA RESEARCH LOOP — 06:00 UTC cron. 1) PULL: CoinGecko (SOL price,
> mkt cap), Birdeye screener (new pairs, liquidity), Helius RPC (new mints,
> whale tx >$1M), Dexscreener (pair volume), LunarCrush (social spike).
> 2) SCORE: 24h change, volume vs 7d median, new-liquidity; flag only if
> |chg|>5% or volume>2x median or whale flow>$1M. 3) ALERT: Telegram bot,
> tiers INFO/WATCH/ACT; dedup key per signal 24h; quiet 00:00-06:00 UTC except
> ACT. 4) LOG: append JSONL to SQLite; weekly review Sun 18:00. FAILSAFE:
> 3 retries w/ backoff, use cached data if API down, alert #ops after 2
> failed runs.

## License

MIT — see [LICENSE](LICENSE).
