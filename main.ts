// One Bowl, Five Minutes: writes the recipe line to /output/entry.txt.
// Judge order: on-subject vivid bowl, flavour, genuinely 5 minutes,
// everyday ingredients, craving appeal. Gate: 1-180 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Microwave 2 eggs + 150g cottage cheese 90s till just set; fold in tuna, sriracha, chopped pickles & chives — molten, salty, crunchy, 42g protein, 4 minutes.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("empty");
  if (text.length > 180) throw new Error(`${text.length} chars, over 180`);
  for (const must of ["eggs", "cottage cheese", "tuna", "42g protein", "4 minutes"]) {
    if (!text.includes(must)) throw new Error(`missing ${must}`);
  }
}

validate(LINE);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
