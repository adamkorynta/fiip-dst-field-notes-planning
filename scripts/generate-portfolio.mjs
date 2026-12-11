#!/usr/bin/env node
// Generates index.html and diagrams.html from portfolio-manifest.json and syncs thumbnails.
// Plain Node (no dependencies). Run from anywhere:  node scripts/generate-portfolio.mjs [--check]
//   (default)  copy thumbnails from validation/captures/, write index.html, verify links
//   --check    verify manifest links and that index.html is current; write nothing
//   --impact <term> [--ids]  list every diagram JSON mentioning <term> (case-insensitive, text fields;
//              --ids also matches node/edge ids); write nothing
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { esc, renderMarkdown } from "./render-markdown.mjs";
import { compactReaderHtml } from "./compact-reader.mjs";
import { compactTablesPage } from "./compact-tables.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "portfolio-manifest.json"), "utf8"));
const at = (rel) => path.join(root, rel);

// ---- impact mode: where does a term appear across the diagram sources? ----
const impactAt = process.argv.indexOf("--impact");
if (impactAt > -1) {
  const term = process.argv[impactAt + 1];
  if (!term || term.startsWith("--")) { console.error("usage: --impact <term> [--ids]"); process.exit(2); }
  const withIds = process.argv.includes("--ids");
  const needle = term.toLowerCase();
  const skip = new Set(["output", "href", "parentHref", "from", "to", "type", "variant", "icon", "visual_preset", "quality_profile", "schema_version", "diagram_type"]);
  let hits = 0, files = 0;
  for (const d of manifest.diagrams) {
    const src = JSON.parse(fs.readFileSync(at(d.source), "utf8"));
    const found = [];
    (function walk(o, key, owner) {
      if (typeof o === "string") {
        if (skip.has(key) || (key === "id" && !withIds)) return;
        if (o.toLowerCase().includes(needle)) found.push({ where: owner, key, text: o });
      } else if (Array.isArray(o)) o.forEach((x) => walk(x, key, owner));
      else if (o && typeof o === "object") {
        const name = o.id ? (o.label ? `${o.id} (${o.label})` : o.id) : o.label || owner;
        for (const k of Object.keys(o)) walk(o[k], k, name);
      }
    })(src, "", "");
    if (!found.length) continue;
    files++; hits += found.length;
    console.log(`\n${d.number} ${d.title}  [${d.archifyType}]  ${d.source}`);
    for (const h of found) console.log(`  - ${h.where || "(diagram)"} · ${h.key}: ${h.text.replace(/\s+/g, " ").slice(0, 140)}`);
  }
  console.log(`\n${hits} match(es) in ${files} of ${manifest.diagrams.length} diagrams for "${term}".${hits ? " Update each, then re-finalize (see CLAUDE.md)." : ""}`);
  process.exit(0);
}

// ---- documentation pages: every Markdown doc is rendered to a themed HTML page under docs/ ----
const diagramDir = (d) => path.posix.dirname(d.source);
const pageOf = (mdRel) => /^diagrams\//.test(mdRel)
  ? `docs/diagrams/${path.posix.basename(path.posix.dirname(mdRel))}.html`
  : `docs/${path.posix.basename(mdRel, ".md")}.html`;
const fieldItems = (manifest.fieldNotes?.groups ?? []).flatMap((g) => g.items);
const mdDocs = [
  ...manifest.docs.map((x) => ({ md: x.path, label: x.label })),
  ...fieldItems.filter((x) => x.path.endsWith(".md")).map((x) => ({ md: x.path, label: x.label })),
  ...manifest.diagrams.map((d) => ({ md: `${diagramDir(d)}/README.md`, label: `${d.number} ${d.title} — notes` })),
];
const rel = (from, to) => path.posix.relative(path.posix.dirname(from), to) || ".";

// ---- thumbnails: Archify visual-check captures (1440x900 light), copied, never re-rendered ----
const copied = [];
if (!checkOnly) {
  for (const d of manifest.diagrams) {
    const stem = path.basename(d.html, ".html");
    const src = at(`${d.validation.captures}/${stem}.visual-check.1440x900.light.png`);
    if (fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(at(d.thumbnail)), { recursive: true });
      fs.copyFileSync(src, at(d.thumbnail));
      copied.push(d.thumbnail);
    }
  }
}

// ---- link verification ----
const problems = [];
const need = (rel, what) => { if (!fs.existsSync(at(rel))) problems.push(`${what}: missing ${rel}`); };
for (const d of manifest.diagrams) {
  need(d.source, `${d.id} source`);
  need(d.html, `${d.id} html`);
  need(d.thumbnail, `${d.id} thumbnail`);
  need(d.validation.receipt, `${d.id} receipt`);
  need(`${diagramDir(d)}/README.md`, `${d.id} diagram README`);
}
for (const doc of manifest.docs) need(doc.path, `doc ${doc.label}`);
for (const it of fieldItems) { need(it.path, `field notes ${it.label}`); if (it.thumbnail) need(it.thumbnail, `field notes thumbnail ${it.label}`); }
const book = manifest.compactBook;
if (book) { need(book.pdf, "compact booklet PDF"); need(book.pages, "compact booklet pages.json"); }
need("assets/styles.css", "stylesheet");
need("assets/favicon.png", "favicon");

// ---- rendering ----
const ICONS = {
  architecture: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="8.5" y="14" width="7" height="7" rx="1"/><path d="M6.5 10v2.5h11V10M12 12.5V14"/>',
  workflow: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="18" r="2"/><path d="M7 6h5a3 3 0 0 1 3 3v1M7 18h5a3 3 0 0 0 3-3v-1"/>',
  sequence: '<path d="M6 3v18M18 3v18"/><path d="M6 8h12M18 14H6M6 19h12" />',
  dataflow: '<ellipse cx="6" cy="6" rx="3" ry="2"/><path d="M3 6v4c0 1.1 1.3 2 3 2s3-.9 3-2V6"/><rect x="15" y="14" width="6" height="6" rx="1"/><path d="M9 9l6 6"/>',
  lifecycle: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12 16.5 6.5M7.5 12l9 5.5"/>',
};
const icon = (t) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[t] || ICONS.architecture}</svg>`;

const sectionOf = (cat) => manifest.sections.find((s) => s.title === cat);
const badge = (v) => {
  const showcase = v.declaredProfile === "showcase";
  const note = showcase ? "Passed Archify validate, deliver, check and browser-check at the showcase quality profile."
    : `Passed Archify validate, deliver, check and browser-check at the standard (dense) profile. Showcase profile: ${v.showcase.status}${v.showcase.note ? " — " + v.showcase.note : ""}`;
  return `<span class="badge ${showcase ? "ok" : "std"}" title="${esc(note)}">${showcase ? "Validated · showcase" : "Validated · standard"}</span>`;
};

const card = (d) => {
  const chips = d.unresolvedDecisions.map((id) => `<span class="chip" title="${esc(manifest.decisions[id] || id)}">${esc(id)}</span>`).join("");
  return `
      <article class="card" data-cat="${esc(sectionOf(d.category).id)}" data-search="${esc((d.number + " " + d.title + " " + d.description + " " + d.audience + " " + d.archifyType).toLowerCase())}">
        <a class="thumb" href="${esc(d.html)}" target="_blank" rel="noopener" aria-label="Open diagram ${esc(d.number)}: ${esc(d.title)}">
          ${icon(d.archifyType)}
          <img src="${esc(d.thumbnail)}" alt="Preview of ${esc(d.title)}" loading="lazy" onerror="this.remove()">
        </a>
        <div class="body">
          <div class="meta"><span class="num">${esc(d.number)}</span><span class="type">${icon(d.archifyType)}${esc(d.archifyType)}</span>${badge(d.validation)}</div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.description)}</p>
          <p class="aud"><strong>Audience</strong> ${esc(d.audience)}</p>
          ${chips ? `<p class="open"><strong>Open decisions</strong> ${chips}</p>` : ""}
          <div class="actions">
            <a class="btn primary" href="${esc(d.html)}" target="_blank" rel="noopener">Open interactive diagram</a>
            <a class="btn" href="${esc(pageOf(diagramDir(d) + "/README.md"))}">Notes</a>
            <a class="btn" href="${esc(d.source)}" target="_blank" rel="noopener">JSON source</a>
          </div>
        </div>
      </article>`;
};

const sections = manifest.sections.map((s) => {
  const ds = manifest.diagrams.filter((d) => d.category === s.title);
  return `
    <section id="${esc(s.id)}" class="group" data-group="${esc(s.id)}">
      <h3>${esc(s.title)}</h3>
      <p class="lead">${esc(s.description)}</p>
      <div class="grid">${ds.map(card).join("")}
      </div>
    </section>`;
}).join("");

const areaOf = (id) => manifest.areas.find((a) => a.id === id);
const filters = `<button type="button" class="f on" data-f="all">All</button>` +
  manifest.sections.map((s) => `<button type="button" class="f" data-f="${esc(s.id)}">${esc(s.title)}</button>`).join("");
const docCard = (href, label, blurb, ext) => `<li><a href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a><span>${esc(blurb)}</span></li>`;
const areaHead = (id, title = areaOf(id).title) => `<h2>${esc(title)}</h2>\n    <p class="lead">${esc(areaOf(id).blurb)}</p>`;
const docArea = (id, first = "") => `
  <section id="${id}" class="wrap docs area">
    ${areaHead(id)}
    <ul>${first}${manifest.docs.filter((x) => x.area === id).map((x) => docCard(pageOf(x.path), x.label, x.description)).join("")}</ul>${id === "project" ? `
    <p class="note">Diagrams open in a new tab; close it to return here. Validation badges reflect Archify's automated gates (${manifest.diagrams.length - nStd} diagrams at the showcase profile, ${nStd} at the standard profile for dense layouts); see the validation report for details and limitations. Thumbnails are Archify's own captures.</p>` : ""}
  </section>`;
const fieldLink = (x) => x.path.endsWith(".md") ? pageOf(x.path) : x.path;
const fieldItem = (x) => `<li>${x.thumbnail ? `<a class="fthumb" href="${esc(x.path)}" target="_blank" rel="noopener"><img src="${esc(x.thumbnail)}" alt="${esc(x.label)}" loading="lazy"></a>` : ""}<a href="${esc(fieldLink(x))}"${x.path.endsWith(".md") ? "" : ' target="_blank" rel="noopener"'}>${esc(x.label)}</a><span>${esc(x.description)}</span></li>`;
const fieldNotes = manifest.fieldNotes ? `
  <section id="field-notes" class="wrap docs area">
    ${areaHead("field-notes", manifest.fieldNotes.title)}
    <p class="note">${esc(manifest.fieldNotes.description)}</p>
    ${manifest.fieldNotes.groups.map((g, i) => i === 0
      ? `<ul>${g.items.map(fieldItem).join("")}</ul>`
      : `<details class="more"><summary>${esc(g.title)} <span>${g.items.length} item${g.items.length === 1 ? "" : "s"}</span></summary><ul>${g.items.map(fieldItem).join("")}</ul></details>`).join("")}
  </section>` : "";
const READER_PAGE = "docs/compact-bluebook.html";
const TABLES_PAGE = "docs/compact-tables.html";
const referenceSection = book ? `
  <section id="reference" class="wrap docs area">
    ${areaHead("reference", book.sectionTitle)}
    <p class="note"><strong>${esc(book.title)}.</strong> ${esc(book.description)}</p>
    <ul>
      ${docCard(READER_PAGE, `${book.title} — searchable reader`, book.readerBlurb)}
      ${docCard(TABLES_PAGE, `${book.title} — lookup tables`, book.tablesBlurb)}
      ${docCard(book.pdf, `${book.title} — original PDF`, book.pdfBlurb, true)}
    </ul>
  </section>` : "";
const nStd = manifest.diagrams.filter((d) => d.validation.declaredProfile === "standard").length;
const nDecisions = Object.keys(manifest.decisions).length;
const DIAGRAMS_PAGE = "diagrams.html";
const areaHref = (a) => a.id === "diagrams" ? DIAGRAMS_PAGE : `#${a.id}`;
const nav = manifest.areas.map((a) => `<a href="${esc(areaHref(a))}">${esc(a.short || a.title)}</a>`).join("");
const tileCount = { diagrams: `${manifest.diagrams.length} diagrams`, requirements: `${nDecisions} open decisions`, "field-notes": `${fieldItems.length} files` };
const tiles = manifest.areas.filter((a) => a.id !== "reference" || book).map((a) => `<li><a class="tile" href="${esc(areaHref(a))}"><strong>${esc(a.title)}</strong><span>${esc(a.blurb)}</span>${tileCount[a.id] ? `<em>${esc(tileCount[a.id])}</em>` : ""}</a></li>`).join("");

// Shared shell for the two root-level pages (landing page and diagram gallery).
const rootPage = ({ title, description, nav, main }) => `<!DOCTYPE html>
<!-- Generated by scripts/generate-portfolio.mjs from portfolio-manifest.json. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<script>try{var t=localStorage.getItem("fiip-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="stylesheet" href="assets/styles.css">
</head>
<body>
<header class="top">
  <div class="wrap bar">
    <a class="brand" href="index.html"><span class="mark" aria-hidden="true"></span>${esc(manifest.brand)}</a>
    <nav aria-label="Sections">${nav}</nav>
    <button type="button" id="theme" class="icon-btn" aria-label="Toggle light/dark theme">◐</button>
  </div>
</header>
<main id="top">
${main}
</main>
<footer class="wrap foot">Proposed architecture under development · GEI Consultants · Diagrams authored with Archify ${esc(manifest.archify.version)}</footer>
<script>
(function(){
  var d=document.documentElement,b=document.getElementById("theme");
  b.addEventListener("click",function(){var n=(d.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark"?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("fiip-theme",n)}catch(e){}});
  var q=document.getElementById("q");if(!q)return;
  var cards=[].slice.call(document.querySelectorAll(".card")),groups=[].slice.call(document.querySelectorAll(".group")),f="all";
  function apply(){var s=q.value.trim().toLowerCase(),n=0;
    cards.forEach(function(c){var ok=(f==="all"||c.dataset.cat===f)&&(!s||c.dataset.search.indexOf(s)>-1);c.hidden=!ok;if(ok)n++});
    groups.forEach(function(g){g.hidden=!g.querySelector(".card:not([hidden])")});
    document.getElementById("none").hidden=n>0}
  q.addEventListener("input",apply);
  [].forEach.call(document.querySelectorAll(".f"),function(x){x.addEventListener("click",function(){f=x.dataset.f;[].forEach.call(document.querySelectorAll(".f"),function(y){y.classList.toggle("on",y===x)});apply()})});
})();
</script>
</body>
</html>
`;

const html = rootPage({
  title: manifest.title, description: manifest.subtitle, nav,
  main: `  <section class="hero wrap">
    <p class="eyebrow">Project hub · Proposed, under development</p>
    <h1>${esc(manifest.title)}</h1>
    <p class="sub">${esc(manifest.subtitle)}</p>
    <p class="intro">${esc(manifest.introduction)}</p>
    <p class="status" role="note"><strong>Status.</strong> ${esc(manifest.status)}</p>
    <p class="links">
      <a class="btn primary" href="${DIAGRAMS_PAGE}">Browse ${manifest.diagrams.length} diagrams</a>
      <a class="btn" href="docs/decisions.html">Open decisions (${nDecisions})</a>
      <a class="btn" href="${pageOf("architecture-reference.md")}">Architecture reference</a>
    </p>
    <h2 class="sr">What is in this hub</h2>
    <ul class="tiles">${tiles}</ul>
  </section>

  ${docArea("requirements", docCard("docs/decisions.html", "Open decisions", "All unresolved decisions in one table: ID, description, who needs to answer, affected diagrams."))}

  ${docArea("engagement")}

  ${fieldNotes}

  ${referenceSection}

  ${docArea("project")}`,
});

// ---- side-by-side comparison pages (manifest.comparisons) ----
const comparisons = manifest.comparisons ?? [];
const byId = (id, ctx) => manifest.diagrams.find((d) => d.id === id) ?? (problems.push(`${ctx}: unknown diagram ${id}`), null);
const comparisonLinks = comparisons.length ? `<div class="compare-links">${comparisons.map((c) => `<a class="btn primary" href="${esc(c.page)}">${esc(c.title)}</a><span>${esc(c.blurb)}</span>`).join("")}</div>` : "";
const diagramsHtml = rootPage({
  title: `${areaOf("diagrams").title} — ${manifest.title}`, description: areaOf("diagrams").blurb,
  nav: `<a href="index.html">&larr; Hub</a>${manifest.sections.map((x) => `<a href="#${esc(x.id)}">${esc(x.title)}</a>`).join("")}`,
  main: `  <div class="wrap area">
    <p class="eyebrow">Proposed architecture</p>
    <h1>${esc(areaOf("diagrams").title)}</h1>
    <p class="lead">${esc(areaOf("diagrams").blurb)} Diagrams open in a new tab; close it to return here.</p>
    ${comparisonLinks}
    <div class="tools">
      <div class="filters" role="group" aria-label="Filter by section">${filters}</div>
      <label class="search"><span class="sr">Search diagrams</span><input id="q" type="search" placeholder="Search ${manifest.diagrams.length} diagrams…" autocomplete="off"></label>
    </div>${sections}
    <p id="none" class="none" hidden>No diagrams match.</p>
  </div>`,
});

// ---- render doc pages ----
const outputs = { "index.html": html, [DIAGRAMS_PAGE]: diagramsHtml };
const pageHtml = ({ md, label }) => {
  const out = pageOf(md);
  const link = (href) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("#")) return href;
    const [p, hash] = href.split("#");
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(md), decodeURI(p)));
    const isDoc = mdDocs.some((x) => x.md === target);
    if (!isDoc && !fs.existsSync(at(target))) problems.push(`${md}: link does not resolve: ${href}`);
    return rel(out, isDoc ? pageOf(target) : target) + (hash ? "#" + hash : "");
  };
  const { html: body, headings } = renderMarkdown(fs.readFileSync(at(md), "utf8"), { link });
  return docShell({ out, label, body, headings, from: md, srcnote: `Rendered from <a href="${rel(out, md)}">${esc(md)}</a>. Edit the Markdown file, then run <code>node scripts/generate-portfolio.mjs</code>.` });
};
function docShell({ out, label, body, headings, srcnote, from, script = "" }) {
  const toc = headings.filter((h) => h.level === 2 || h.level === 3)
    .map((h) => `<li class="l${h.level}"><a href="#${esc(h.id)}">${esc(h.text)}</a></li>`).join("");
  const up = rel(out, "index.html"), assets = rel(out, "assets");
  return `<!DOCTYPE html>
<!-- Generated by scripts/generate-portfolio.mjs from ${esc(from)}. Do not edit by hand. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(label)} — ${esc(manifest.title)}</title>
<script>try{var t=localStorage.getItem("fiip-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="icon" type="image/png" href="${assets}/favicon.png">
<link rel="stylesheet" href="${assets}/styles.css">
</head>
<body>
<header class="top">
  <div class="wrap wide bar">
    <a class="brand" href="${up}"><span class="mark" aria-hidden="true"></span>${esc(manifest.brand)}</a>
    <nav aria-label="Documentation"><a href="${up}">&larr; Hub</a><a href="${rel(out, "diagrams.html")}">Diagrams</a><a href="${up}#requirements">Requirements</a><a href="${up}#field-notes">Field notes</a><a href="${up}#reference">Reference</a></nav>
    <button type="button" id="theme" class="icon-btn" aria-label="Toggle light/dark theme">◐</button>
  </div>
</header>
<div class="wrap wide docpage">
  ${toc ? `<aside class="toc" aria-label="On this page"><p>On this page</p><ul>${toc}</ul></aside>` : ""}
  <main class="doc">
${body}
    <p class="srcnote">${srcnote}</p>
  </main>
</div>
<script>
(function(){var d=document.documentElement;document.getElementById("theme").addEventListener("click",function(){var n=(d.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark"?"light":"dark";d.dataset.theme=n;try{localStorage.setItem("fiip-theme",n)}catch(e){}})})();
</script>${script}
</body>
</html>
`;
}
for (const doc of mdDocs) if (fs.existsSync(at(doc.md))) outputs[pageOf(doc.md)] = pageHtml(doc);

// ---- compact booklet reader ----
if (book) {
  const { pages } = JSON.parse(fs.readFileSync(at(book.pages), "utf8"));
  outputs[READER_PAGE] = compactReaderHtml({
    book, pages, manifest,
    pdfHref: rel(READER_PAGE, book.pdf), indexHref: rel(READER_PAGE, "index.html"), assetsHref: rel(READER_PAGE, "assets"),
    imgDir: rel(READER_PAGE, "reference/compact-bluebook/pages"),
    imgPages: fs.existsSync(at("reference/compact-bluebook/pages")) ? fs.readdirSync(at("reference/compact-bluebook/pages")).map((f) => +(f.match(/^p(\d+)\.jpg$/) || [])[1]).filter(Boolean) : [],
    tablesHref: path.posix.basename(TABLES_PAGE),
  });
}

// ---- compact booklet lookup tables (from reference/compact-bluebook/tables/*.json) ----
if (book) {
  const t = compactTablesPage({ dir: at("reference/compact-bluebook/tables"), pdfHref: rel(TABLES_PAGE, book.pdf), readerHref: path.posix.basename(READER_PAGE), jsonHref: rel(TABLES_PAGE, "reference/compact-bluebook/tables") });
  problems.push(...t.problems);
  const filterScript = `
<script>
(function(){var q=document.getElementById("tf"),c=document.getElementById("tfc");
function apply(){var s=q.value.trim().toLowerCase(),n=0,all=document.querySelectorAll("[data-loc]");
  [].forEach.call(all,function(r){var ok=!s||r.dataset.loc.indexOf(s)>-1;r.hidden=!ok;if(ok)n++});
  [].forEach.call(document.querySelectorAll("table.tbl"),function(t){var any=t.querySelector("tbody tr:not([hidden])");t.closest(".tablewrap").hidden=!any&&!!s&&!!t.querySelector("[data-loc]")});
  c.textContent=s?n+" matching row"+(n===1?"":"s"):""}
q.addEventListener("input",apply)})();
</script>`;
  outputs[TABLES_PAGE] = docShell({
    out: TABLES_PAGE, label: "Compact tables", from: "reference/compact-bluebook/tables/*.json", headings: t.headings, body: t.body, script: filterScript,
    srcnote: `Generated from <code>reference/compact-bluebook/tables/*.json</code> by <code>scripts/compact-tables.mjs</code>. Edit the JSON (after checking the original page), then run <code>node scripts/generate-portfolio.mjs</code>.`,
  });
}

// ---- open decisions page: manifest.decisions + decisionOwners + each diagram's unresolvedDecisions ----
const DECISIONS_PAGE = "docs/decisions.html";
for (const id of Object.keys(manifest.decisions)) {
  if (!manifest.decisionOwners?.[id]) problems.push(`decisionOwners: no responder for ${id}`);
}
for (const d of manifest.diagrams) {
  for (const id of d.unresolvedDecisions) if (!manifest.decisions[id]) problems.push(`${d.id}: unknown decision ${id}`);
}
const decisionRows = Object.entries(manifest.decisions).map(([id, text]) => {
  const links = manifest.diagrams.filter((d) => d.unresolvedDecisions.includes(id))
    .map((d) => `<a href="${rel(DECISIONS_PAGE, d.html)}" target="_blank" rel="noopener" title="${esc(d.title)}">${esc(d.number)}</a>`).join(", ");
  return `<tr id="${esc(id)}"><td style="white-space:nowrap"><strong>${esc(id)}</strong></td><td>${esc(text)}</td><td>${esc(manifest.decisionOwners[id] || "")}</td><td>${links || "—"}</td></tr>`;
}).join("\n");
outputs[DECISIONS_PAGE] = docShell({
  out: DECISIONS_PAGE, label: "Open decisions", from: "portfolio-manifest.json", headings: [],
  body: `<h1>Open decisions</h1>
<p>${Object.keys(manifest.decisions).length} unresolved decisions. None has been answered; the diagrams show these items as proposed or TBD rather than assuming an outcome.</p>
<p><strong>Who needs to answer</strong> is a <em>proposed</em> responder inferred from organizational responsibilities (GEI develops the DST, FIIP is the intended owner, BIA develops and hosts Water Ticketing, CSKT and Aquatic Informatics manage and host AQUARIUS). It is to be confirmed with the project team.</p>
<div class="tablewrap"><table>
<thead><tr><th>ID</th><th>Decision</th><th>Who needs to answer (proposed)</th><th>Diagrams</th></tr></thead>
<tbody>
${decisionRows}
</tbody>
</table></div>`,
  srcnote: `Generated from <code>decisions</code> and <code>decisionOwners</code> in <code>portfolio-manifest.json</code> and each diagram's <code>unresolvedDecisions</code>. Edit the manifest, then run <code>node scripts/generate-portfolio.mjs</code>.`,
});

for (const c of comparisons) {
  const L = byId(c.left.diagram, c.id), R = byId(c.right.diagram, c.id);
  if (!L || !R) continue;
  const pane = (side, d) => `<section class="cmp-pane" aria-label="${esc(side.label)}">
  <h2>${esc(side.label)} <span>diagram ${esc(d.number)}</span></h2>
  <iframe src="${esc(rel(c.page, d.html))}" title="${esc(d.title)}" loading="lazy"></iframe>
  <p><a href="${esc(rel(c.page, d.html))}" target="_blank" rel="noopener">Open full size</a> &middot; <a href="${esc(pageOf(diagramDir(d) + "/README.md").replace(/^docs\//, ""))}">Notes</a></p>
</section>`;
  const rows = c.mapping.map(([l, r]) => `<tr><td>${esc(l)}</td><td>${esc(r)}</td></tr>`).join("");
  outputs[c.page] = docShell({
    out: c.page, label: c.title, from: "portfolio-manifest.json", headings: [],
    body: `<h1>${esc(c.title)}</h1>
<p>${esc(c.intro)}</p>
<div class="cmp">${pane(c.left, L)}${pane(c.right, R)}</div>
<h2>Step mapping</h2>
<div class="tablewrap"><table>
<thead><tr><th>${esc(c.left.label)}</th><th>${esc(c.right.label)}</th></tr></thead>
<tbody>${rows}</tbody>
</table></div>`,
    srcnote: `Generated from <code>comparisons</code> in <code>portfolio-manifest.json</code> and the two diagrams. Edit the manifest, then run <code>node scripts/generate-portfolio.mjs</code>.`,
  });
}

// ---- write (or, with --check, compare) ----
for (const [file, content] of Object.entries(outputs)) {
  if (checkOnly) {
    const current = fs.existsSync(at(file)) ? fs.readFileSync(at(file), "utf8") : "";
    if (current !== content) problems.push(`${file} is out of date (run without --check)`);
  } else {
    fs.mkdirSync(path.dirname(at(file)), { recursive: true });
    fs.writeFileSync(at(file), content);
  }
}

// Local hrefs/srcs in every generated page must be relative and resolve.
for (const [file, content] of Object.entries(outputs)) {
  for (const m of content.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
    const ref = m[1];
    if (/^[a-z][a-z0-9+.-]*:/i.test(ref)) { if (!file.includes("/")) problems.push(`non-relative link in ${file}: ${ref}`); }
    else if (!fs.existsSync(path.join(path.dirname(at(file)), decodeURI(ref.split("#")[0])))) problems.push(`${file} link does not resolve: ${ref}`);
  }
}

console.log(`${checkOnly ? "Checked" : "Generated"} index.html, diagrams.html + ${Object.keys(outputs).length - 2} doc pages — ${manifest.diagrams.length} diagrams${copied.length ? `, ${copied.length} thumbnails synced` : ""}`);
if (problems.length) {
  console.error(problems.map((p) => " - " + p).join("\n"));
  process.exit(1);
}
console.log("All manifest, index and doc-page links resolve.");
