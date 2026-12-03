import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

// Bitcoin price prediction for the close of December 6, 2026 (the day
// after entries close). BTC fell about 11% on December 3 to near $51,000
// on crypto-security fears and Fed uncertainty; an oversold bounce that
// retraces roughly a third of the drop lands the close in the
// mid-$50,000s. A definite call with concrete reasoning, not a guarantee.
function forecast(): string {
  const price = "$56,000";
  const why =
    "Today's 11% washout to near $51,000 flushed weak hands into extreme fear; after such flushes, oversold bounces typically retrace about a third of the drop, which lands the close in the mid-$50,000s \u2014 a relief bounce, not a new high.";
  return `Bitcoin closes December 6 at ${price}. ${why}`;
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const text = forecast();
if (text.length < 1 || text.length > 280) {
  throw new Error(`entry must be 1 to 280 characters, got ${text.length}`);
}
const dest = `${out}/entry.txt`;
writeFileSync(dest, text, "utf8");
chmodSync(dest, 0o644);
