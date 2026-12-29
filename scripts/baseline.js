// Lists the web-features whose id or name has every word given, with whether
// each is Baseline and the first Safari on iOS with it: pnpm baseline drag drop
import { features } from "web-features";

const words = process.argv.slice(2).map((word) => word.toLowerCase());
if (!words.length) {
  console.error("Usage: pnpm baseline <words>");
  process.exit(1);
}

function status({ baseline, baseline_low_date, baseline_high_date }) {
  if (baseline === "high") {
    return `Baseline, widely available since ${baseline_high_date}`;
  }
  if (baseline === "low") {
    return `Baseline, newly available since ${baseline_low_date}`;
  }
  return "not Baseline";
}

const found = Object.entries(features).filter(([id, feature]) => {
  const text = `${id} ${feature.name}`.toLowerCase();
  return feature.kind === "feature" && words.every((w) => text.includes(w));
});
for (const [id, feature] of found) {
  const safari = feature.status.support.safari_ios ?? "none";
  console.log(
    `${id}: ${feature.name}, ${status(feature.status)}, iOS Safari: ${safari}`,
  );
}
if (!found.length) console.log("No matching features.");
