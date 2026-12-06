import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const occasion = "For my daughter's tenth birthday";
const premise = "we were the Moon's first covers since Apollo 17";
const meal = "grey dust in a crater";
const service = "serving ourselves";
const bill = "with the rocket itemized on the check";
const turn = "but when she covered Earth with her thumb";
const verdict = "I almost forgave the prices";

const review = `${occasion}, ${premise}, ${service} ${meal}, ${bill}—${turn}, ${verdict}.`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), review, "utf8");
