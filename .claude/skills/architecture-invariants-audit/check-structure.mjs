// Mechanical structural checks for every diagram in portfolio-manifest.json.
// Run from the repo root:  node .claude/skills/architecture-invariants-audit/check-structure.mjs
// Read-only. Exit code 1 if any check fails. Semantic invariants still need human/agent review.
import fs from "node:fs";

const manifest = JSON.parse(fs.readFileSync("portfolio-manifest.json", "utf8"));
const reference = fs.readFileSync("architecture-reference.md", "utf8");
const knownD = new Set(reference.match(/^\| D-\d+ /gm)?.map((s) => s.slice(2, 6).trim()) ?? []);
const idsIn = (text) => new Set(text.match(/D-\d+/g) ?? []);
const problems = [];
const fail = (d, msg) => problems.push(`${d.number} ${d.id}: ${msg}`);

for (const d of manifest.diagrams) {
  let j;
  try {
    j = JSON.parse(fs.readFileSync(d.source, "utf8"));
  } catch (e) {
    fail(d, `cannot read ${d.source}: ${e.message}`);
    continue;
  }
  if (j.meta?.visual_preset !== "blueprint") fail(d, `meta.visual_preset is "${j.meta?.visual_preset}", expected "blueprint"`);
  if (!["showcase", "standard"].includes(j.meta?.quality_profile)) fail(d, `unexpected quality_profile "${j.meta?.quality_profile}"`);
  if (j.meta?.quality_profile !== d.validation?.declaredProfile) fail(d, `quality_profile ${j.meta?.quality_profile} != manifest declaredProfile ${d.validation?.declaredProfile}`);
  if (j.diagram_type !== d.archifyType) fail(d, `diagram_type ${j.diagram_type} != manifest archifyType ${d.archifyType}`);

  const cards = j.cards ?? [];
  if (cards[0]?.title !== "Scope" || cards[0]?.dot !== "cyan") fail(d, `first card must be Scope (cyan), found "${cards[0]?.title}" (${cards[0]?.dot})`);
  if (cards[1]?.title !== "Open items" || cards[1]?.dot !== "amber") fail(d, `second card must be Open items (amber), found "${cards[1]?.title}" (${cards[1]?.dot})`);

  const inCard = idsIn((cards[1]?.items ?? []).join("\n"));
  const inManifest = new Set(d.unresolvedDecisions ?? []);
  for (const id of inCard) if (!inManifest.has(id)) fail(d, `${id} is in the Open items card but not in manifest unresolvedDecisions`);
  for (const id of inManifest) if (!inCard.has(id)) fail(d, `${id} is in manifest unresolvedDecisions but not in the Open items card`);
  for (const id of [...inCard, ...inManifest]) if (!knownD.has(id)) fail(d, `${id} is not defined in architecture-reference.md §10.3`);
  for (const id of inManifest) if (!(id in manifest.decisions)) fail(d, `${id} missing from manifest decisions`);

  for (const f of [d.html, d.source.replace(/\.json$/, ".delivery.json"), `${d.source.replace(/[^/\\]+$/, "")}README.md`]) {
    if (!fs.existsSync(f)) fail(d, `missing ${f}`);
  }
}

for (const id of Object.keys(manifest.decisions)) {
  if (!(id in manifest.decisionOwners)) problems.push(`${id}: no proposed responder in manifest decisionOwners`);
  if (!knownD.has(id)) problems.push(`${id}: in manifest decisions but not in architecture-reference.md §10.3`);
}
for (const id of knownD) if (!(id in manifest.decisions)) problems.push(`${id}: in architecture-reference.md §10.3 but not in manifest decisions`);

if (problems.length) {
  console.error(`${problems.length} structural problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`OK: ${manifest.diagrams.length} diagrams, ${Object.keys(manifest.decisions).length} decisions — structure consistent.`);
