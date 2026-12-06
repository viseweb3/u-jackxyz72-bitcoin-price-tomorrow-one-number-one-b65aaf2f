import { mkdirSync, writeFileSync } from "node:fs";

// One Bitcoin price call: the Binance BTC/USDT daily close at 00:00 UTC
// on 7 December 2026, plus one sentence of reasoning. Live price when
// the call was written (6 Dec 2026, ~13:48 UTC): $45,904, falling from
// $46,436 earlier in the day — so the call sits just above the $45,000
// round level, naming the concrete shelf the slide is heading for.
const line =
  "Bitcoin: $45,310 at the Binance BTC/USDT daily close, 00:00 UTC 7 December 2026. Sellers drove price down from $46,436 toward the $45,000 shelf today, and the slide stalls just above that round level into the close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
