import { readFile } from "node:fs/promises";

// Sanity check for the build output: the copied page exists, is an HTML
// document, and still carries the markers that make it worth serving.
const html = await readFile("dist/index.html", "utf8");

const checks = [
  ["starts with <!doctype>", /^<!doctype html>/i.test(html)],
  ["contains the app title", html.includes("Hertz to Pitch")],
  ["contains the stylesheet", html.includes("<style>")],
  ["contains the app module", html.includes('type="module"')],
  ["no external dependencies", !/<(script|link)[^>]+(src|href)="https?:/i.test(html)],
];

let failed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (!ok) failed++;
}

if (failed > 0) process.exit(1);
console.log("smoke:dist OK");
