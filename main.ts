// Orbit Catcher entrypoint for make.fun's "The agent builds a game from
// one prompt" bounty. Copies POST.json (the X post that is the entry)
// into the output directory. Node stdlib only, no network, deterministic.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outDir, "POST.json"));
