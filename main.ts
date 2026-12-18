import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why it works: every required part is a number a beginner can weigh or
// time. 100g coffee to 500g water is a true 1:5 concentrate, diluted 1:2
// it lands near a normal drinking strength. The grind cue is visual
// (breadcrumb-size), the steep is a fixed 16h on the counter (room
// temperature, so extraction is repeatable, not fridge-slowed),
// paper-straining without squeezing keeps bitter fines out, and the
// labelled secret, 0.5g salt in from the start, concretely cuts
// perceived bitterness at 0.1% of the brew water, far below salty.
// Revision note: the first draft spent characters on sentence glue and
// left the steep location unsaid at exactly the cap; listing the jar
// contents first freed room for "on counter" and a margin under 180.
const entry =
  "Jar: 100g coarse coffee (breadcrumb-size), 500g cold water, 0.5g salt (secret: cuts bitterness). Stir, cover, steep 16h on counter. Paper-strain, no squeezing. Dilute 1:2 on ice.";

const trimmed = entry.trim();
if (!trimmed) throw new Error("entry must be non-empty");
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (trimmed.length > 180) {
  throw new Error(`entry is ${trimmed.length} characters, over the 180 limit`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed + "\n", "utf8");
