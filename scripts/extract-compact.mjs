#!/usr/bin/env node
// One-off/refresh extraction of the CSKT-Montana Water Compact booklet PDF into
// reference/compact-bluebook/pages.json (one entry per PDF page). Needs poppler's `pdftotext` on PATH.
//   node scripts/extract-compact.mjs
// The generator (generate-portfolio.mjs) builds docs/compact-bluebook.html from pages.json; it never runs pdftotext.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "reference", "compact-bluebook");
const pdf = path.join(dir, "CSKT-Montana-Water-Compact-booklet.pdf");
const raw = execFileSync("pdftotext", ["-enc", "UTF-8", "-layout", pdf, "-"], { maxBuffer: 1 << 28 }).toString("utf8");
const chunks = raw.split("\f");
if (chunks.at(-1).trim() === "") chunks.pop();

const dedent = (t) => {
  const lines = t.replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, ""));
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
};
// Printed page label: a bare number / roman numeral on the first or last non-empty line,
// optionally after an "Appendix x.y (n)" running footer.
const labelOf = (t) => {
  const lines = t.split("\n").map((l) => l.trim()).filter(Boolean);
  for (const l of [lines.at(-1), lines[0]]) {
    const m = l?.match(/(?:^|\s)(\d{1,3}|[ivx]{1,5})$/i);
    if (m && (l === m[1] || /^Appendix [\d.]+(?: \(\d+\))?\s+\S+$/.test(l) || /^\S+\s+Appendix/.test(l))) return m[1].toLowerCase();
  }
  return "";
};
const pages = chunks.map((c, i) => {
  const text = dedent(c);
  return { n: i + 1, label: labelOf(text), text };
});
fs.writeFileSync(path.join(dir, "pages.json"), JSON.stringify({ source: path.basename(pdf), extractedWith: "pdftotext -layout", pages }, null, 1) + "\n");
console.log(`${pages.length} pages; labelled ${pages.filter((p) => p.label).length}; empty ${pages.filter((p) => !p.text).length}`);
