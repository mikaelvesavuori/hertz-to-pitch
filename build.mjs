import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

// The app is a single static file (index.html). The Worker serves it from
// dist/ via Wrangler's [assets] binding — see wrangler.toml — so the repo
// root stays clean for local file:// use while dist/ is what ships.

await mkdir("dist", { recursive: true });

const outfile = "dist/index.html";
await copyFile("index.html", outfile);

// Checksum so anyone can verify that what got served is what got built.
const content = await readFile(outfile, "utf8");
const hash = createHash("sha256").update(content).digest("hex");
await writeFile(`${outfile}.sha256`, `${hash}  ${path.basename(outfile)}\n`, "utf8");

console.log(`copied index.html -> ${outfile}`);
console.log(`sha256 ${hash} -> ${outfile}.sha256`);
