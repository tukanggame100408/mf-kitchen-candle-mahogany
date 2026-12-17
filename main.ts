import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `Mahogany Teakwood Inspired Candle (8 oz jar)
Wax: 200 g soy wax (GB 464). Wick: CD-12, about 0.35 g, trimmed to 6 mm. Fragrance: 12 g (6%) of a mahogany teakwood inspired oil built on the public notes: mahogany, black teakwood, dark oak, frosted lavender.
1. Melt the wax in a double boiler to 80 C.
2. Let it cool to 65 C, add the oil and stir 30 seconds.
3. Pour at 60 C into a clean, warmed jar and centre the wick with a holder.
4. Leave to set 2 hours.
Cure 5 to 7 days before the first burn.
Safety: burn on a heat-safe surface, never leave it unattended, trim the wick to 6 mm each burn.`;

const OUT = "/output/entry.txt";

const len = ENTRY.length;
if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty (whitespace only)");
}
if (len > 1000) {
  throw new Error(`entry text too long: ${len} chars (max 1000)`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, { encoding: "utf8" });
