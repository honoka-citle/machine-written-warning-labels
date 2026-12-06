// Machine-Written Warning Labels, One Line Each — cap: 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const warning =
  "WARNING: This product was designed by an AI trained on your search history; side effects include it finishing your sentences, your meetings, and eventually your job.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), warning, "utf8");
