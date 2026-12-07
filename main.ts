// Christmas Day Bitcoin Call — entry writer.
// Writes the forecast text to /output/entry.txt (UTF-8, 1-800 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin is $47,000 on 7 Dec after a violent week: it fell from $52,853 to $42,000 on 4 Dec, " +
  "then squeezed 15.9% off the $40,833 low to $47,314 on 6 Dec, liquidating $174M of shorts in four hours. " +
  "The bounce lacks a spot bid: US ETFs lost $1.8B over five sessions to 4 Dec, a fifth straight week of outflows, " +
  "and Binance funding is -0.001% per 8h, so no long crowding and no squeeze fuel left. " +
  "A Fed hike is 97% priced for 9 Dec and the 10-year sits at 5.07%, capping risk into year-end, " +
  "but RSI 24 and Fear & Greed 6 mark extreme oversold. " +
  "Call: $48,000 on Christmas Day, range $44,000-$52,000, 55% confidence. " +
  "Wrong if weekly ETF outflows top $500M again or BTC closes below $42,000.";

mkdirSync("/output", { recursive: true });

// Gate guard: the entry must be 1-800 chars of non-whitespace UTF-8 text,
// matching the competition gate. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  console.error(`entry.txt would be ${ENTRY.length} chars; gate requires 1-800 non-whitespace chars`);
  process.exit(1);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
