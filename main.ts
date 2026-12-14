import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "Tiny Holiday: Second-Coffee Monday — celebrate by making one extra cup, drinking it by a window, and calling that your first meeting with the week.";
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
