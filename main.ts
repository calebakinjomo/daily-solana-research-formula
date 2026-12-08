import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula — a production-ready daily research loop.
// Deterministic: no network, no dependencies, no randomness. Writes the
// formula text (594 chars) to /output/entry.txt.
const ENTRY =
  "DAILY SOLANA RESEARCH LOOP \u2014 06:00 UTC cron. " +
  "1) PULL: CoinGecko (SOL price, mkt cap), Birdeye screener (new pairs, liquidity), " +
  "Helius RPC (new mints, whale tx >$1M), Dexscreener (pair volume), LunarCrush (social spike). " +
  "2) SCORE: 24h change, volume vs 7d median, new-liquidity; flag only if |chg|>5% or volume>2x median or whale flow>$1M. " +
  "3) ALERT: Telegram bot, tiers INFO/WATCH/ACT; dedup key per signal 24h; quiet 00:00-06:00 UTC except ACT. " +
  "4) LOG: append JSONL to SQLite; weekly review Sun 18:00. " +
  "FAILSAFE: 3 retries w/ backoff, use cached data if API down, alert #ops after 2 failed runs.";

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`ENTRY length ${ENTRY.length} out of range (1-600 chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
