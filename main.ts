import * as fs from "fs";
import * as path from "path";

// Your Cat's Name and Why It's Called That: One Line — run309.
// Chosen concept (Neon High V6, 234 chars): the tortie named Pyrex after
// shattering Grandma's 1974 green Pyrex dish on Thanksgiving Eve 2019.
// Single line, name + real reason, concrete date/object/event per judge brief.
const ENTRY =
  "My tortie is named Pyrex after Thanksgiving Eve 2019, when she climbed the upper cabinets to dodge my uncle's beagle and shoved Grandma's 1974 green Pyrex dish onto the tile. While we swept glass, she licked mushroom soup off one paw.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-280`);
}
console.log(`entry.txt: ${text.length} chars`);
