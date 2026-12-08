// Renders the structured Compact-booklet datasets (reference/compact-bluebook/tables/*.json) as lookup tables.
// Returns { body, headings, problems }. The JSON files are the source; nothing here invents values.
import fs from "node:fs";
import path from "node:path";
import { esc } from "./render-markdown.mjs";

const fmt = (v) => (typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 3 }) : v == null ? "—" : String(v));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function compactTablesPage({ dir, pdfHref, readerHref, jsonHref }) {
  const load = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  const d = { a31: load("appendix-3-1.json"), a32: load("appendix-3-2.json"), a33: load("appendix-3-3.json"), a37: load("appendix-3-7.json"), a13: load("appendix-13.json") };
  const problems = [];
  const headings = [];
  const h = (level, text, id = slug(text)) => { headings.push({ level, id, text }); return `<h${level} id="${esc(id)}">${esc(text)}</h${level}>`; };
  const orig = (pg, label = "Original page") => `<a class="orig" href="${esc(pdfHref)}#page=${pg}" target="_blank" rel="noopener">${esc(label)} (PDF p.${pg}) &#8599;</a>`;
  const json = (f) => `<a class="orig" href="${esc(jsonHref)}/${f}" target="_blank" rel="noopener">JSON ${esc(f)}</a>`;
  const wrap = (html) => `<div class="tablewrap">${html}</div>`;
  const num = (v) => `<td class="n">${esc(fmt(v))}</td>`;
  const check = (cond, msg) => { if (!cond) problems.push(`compact tables: ${msg}`); };

  const intro = `<h1>Compact tables — lookup</h1>
<p class="rd-note-block"><strong>Status: transcribed, not yet verified.</strong> These values were read from the booklet's page images (and cross-checked against its text layer where one exists) and are <em>not</em> an official source. The official text is the Montana Code Annotated (85-20-1901 et seq.). Before any value is used as DST configuration, a person must check it against the original page — each table links to its PDF page. Pages with no text layer (all of Appendix 3.2) were read from the image only and need the most careful check. Machine-readable copies: ${["appendix-3-1", "appendix-3-2", "appendix-3-3", "appendix-3-7", "appendix-13"].map((s) => `<a href="${esc(jsonHref)}/${s}.json" target="_blank" rel="noopener">${s}.json</a>`).join(", ")}. Not all booklet tables are included (see <a href="#not-included">Not included</a>). Full text: <a href="${esc(readerHref)}">searchable reader</a>.</p>
<label class="search tfilter"><span class="sr">Filter locations</span><input id="tf" type="search" placeholder="Filter locations on this page — e.g. Jocko, Crow, Pablo" autocomplete="off"></label><span id="tfc" class="note"></span>`;

  // ---- Appendix 3.1 ----
  const a = d.a31;
  let s31 = h(2, "Appendix 3.1 — MEFs, TIFs, minimum reservoir pool elevations") +
    `<p>${a.notes.map(esc).join(" ")} ${orig(49, "Introduction")} ${json("appendix-3-1.json")}</p>` + h(3, "Minimum Enforceable Instream Flows and Target Instream Flows (cfs)", "mef-tif");
  for (const area of ["Jocko", "Mission", "Little Bitterroot"]) {
    const rows = a.instreamFlows.filter((t) => t.area === area);
    let body = "";
    for (const t of rows) {
      for (const k of ["mef", "tifNormalYear", "tifWetYear", "waterRight"]) {
        if (k === "mef" && t.mef == null) continue;
        if (k !== "mef" && !t[k]) continue;
        check(t[k].length === 12 && t[k].every((x) => typeof x === "number"), `3.1 ${t.location} ${k} must have 12 numbers`);
      }
      const series = [["MEF", t.mef], ["TIF normal year", t.tifNormalYear], ["TIF wet year", t.tifWetYear], ["Water right", t.waterRight]].filter(([, v]) => v);
      const note = t.note || t.mapPointNote;
      series.forEach(([lab, vals], i) => {
        body += `<tr class="loc"${i === 0 ? ' data-loc="' + esc((t.location + " " + (t.mapPoint ?? "")).toLowerCase()) + '"' : ""}>${i === 0 ? `<td rowspan="${series.length}" class="pt">${t.mapPoint ?? "?"}</td><th rowspan="${series.length}" scope="rowgroup" class="locname">${esc(t.location)}${note ? `<span class="locnote">${esc(note)}</span>` : ""}<span class="locnote">${orig(t.pdfPage, "Page")}</span></th>` : ""}<th scope="row" class="ser">${lab}</th>${vals.map(num).join("")}</tr>`;
      });
    }
    s31 += h(4, `${area} area`, `mef-${slug(area)}`) + wrap(`<table class="tbl"><thead><tr><th>Map pt</th><th>Location</th><th>Series</th>${a.months.map((m) => `<th class="n">${m}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table>`);
  }
  const rp = a.minimumReservoirPools;
  s31 += h(3, "Minimum reservoir pool elevations", "min-pools") + `<p>${orig(rp.pdfPage)}</p>` +
    wrap(`<table class="tbl"><thead><tr><th>Reservoir</th><th class="n">Minimum pool elevation (ft)</th><th class="n">Minimum pool volume (AF)</th></tr></thead><tbody>${rp.reservoirs.map((r) => `<tr data-loc="${esc(r.reservoir.toLowerCase())}"><th scope="row">${esc(r.reservoir)}</th>${num(r.minimumPoolElevationFt)}${num(r.minimumPoolVolumeAf)}</tr>`).join("")}</tbody></table>`) +
    `<p class="note">${esc(rp.elevationDatum)}</p>` +
    h(4, "Tabor Reservoir minimum pool elevations", "tabor-min") +
    wrap(`<table class="tbl"><thead><tr><th>Period</th><th class="n">Minimum pool elevation (ft)</th><th class="n">Minimum pool volume (AF)</th><th>Frequency of occurrence</th></tr></thead><tbody>${a.taborMinimumPools.periods.map((p) => `<tr><th scope="row">${esc(p.period)}</th>${num(p.minimumPoolElevationFt)}${num(p.minimumPoolVolumeAf)}<td>${esc(p.frequency)}</td></tr>`).join("")}</tbody></table>`);

  // ---- Appendix 3.2 ----
  const b = d.a32;
  let s32 = h(2, "Appendix 3.2 — River Diversion Allowances") + `<p>${b.notes.map(esc).join(" ")} ${orig(58, "Introduction")} ${json("appendix-3-2.json")}</p>` +
    `<p class="rd-note-block"><strong>Read from the page image only.</strong> These pages are scans with no text layer, so no automatic cross-check was possible.</p>`;
  const rdaRow = (label, o) => o ? `<tr><th scope="row">${label}</th>${["wetYear", "normalYear", "dryYear"].map((k) => num(o[k])).join("")}</tr>` : `<tr><th scope="row">${label}</th><td class="n" colspan="3">no incremental inflows</td></tr>`;
  for (const region of ["Jocko", "Mission", "Little Bitterroot"]) {
    s32 += h(3, `${region} area`, `rda-${slug(region)}`);
    for (const ar of b.areas.filter((x) => x.region === region)) {
      check(!ar.rdaAdministeredPlusIncrementalInflowAf || ["wetYear", "normalYear", "dryYear"].every((k) => ar.rdaAdministeredPlusIncrementalInflowAf[k] >= ar.rdaAdministeredAf[k]), `3.2 ${ar.id}: administered+incremental < administered`);
      s32 += `<section class="rda" data-loc="${esc((ar.name + " " + ar.administeredLocations.map((l) => l.name).join(" ")).toLowerCase())}"><h4 id="rda-${esc(ar.id)}">${esc(ar.name)} <span class="orig-wrap">${orig(ar.pdfPage, "Page")}</span></h4>${ar.restriction ? `<p class="note">${esc(ar.restriction)}</p>` : ""}` +
        wrap(`<table class="tbl"><thead><tr><th></th><th class="n">Wet year RDA (af)</th><th class="n">Normal year RDA (af)</th><th class="n">Dry year RDA (af)</th></tr></thead><tbody>${rdaRow("Administered locations", ar.rdaAdministeredAf)}${rdaRow("Administered locations and incremental inflow", ar.rdaAdministeredPlusIncrementalInflowAf)}</tbody></table>`) +
        wrap(`<table class="tbl"><thead><tr><th class="n">Location</th><th>Administered location</th><th class="n">Peak flow (cfs)</th></tr></thead><tbody>${ar.administeredLocations.map((l) => `<tr><td class="n">${l.location}</td><th scope="row" class="locname">${esc(l.name)}</th>${num(l.peakFlowCfs)}</tr>`).join("")}</tbody></table>`) +
        (ar.incrementalInflow ? `<p class="note"><strong>Incremental inflow:</strong> ${esc(ar.incrementalInflow)}</p>` : "") + `</section>`;
    }
  }
  s32 += h(3, "Off-reservation and pumping RDAs (no wet/normal/dry split)", "rda-single") +
    wrap(`<table class="tbl"><thead><tr><th>RDA</th><th>Region</th><th class="n">RDA (af)</th><th class="n">Peak flow (cfs)</th><th>Restriction</th><th>Page</th></tr></thead><tbody>${b.singleRdaDiversions.map((r) => `<tr data-loc="${esc(r.name.toLowerCase())}"><th scope="row" class="locname">${esc(r.name)}${r.note && r.note.length > 40 && r.id === "mcginnis-diversion" ? `<span class="locnote">${esc(r.note)}</span>` : ""}</th><td>${esc(r.region)}</td>${num(r.rdaAf)}${num(r.peakFlowCfs)}<td>${esc(r.restriction)}</td><td>${orig(r.pdfPage, "p." + r.pdfPage)}</td></tr>`).join("")}</tbody></table>`) +
    h(3, "RDA administrative point table", "rda-points") + `<p>${orig(b.mapPointTable.pdfPage)} ${esc(b.mapPointTable.note)}</p>` +
    wrap(`<table class="tbl"><thead><tr><th class="n">Point</th><th>RDA point name (as printed)</th></tr></thead><tbody>${b.mapPointTable.points.map((p) => `<tr data-loc="${esc(p.name.toLowerCase() + " " + p.point)}"><td class="n">${p.point}</td><th scope="row" class="locname">${esc(p.name)}</th></tr>`).join("")}</tbody></table>`);

  // ---- Appendix 3.3 ----
  const c = d.a33;
  const s33 = h(2, "Appendix 3.3 — Historic Farm Deliveries") + `<p>Acre-feet per irrigation season. ${c.notes.map(esc).join(" ")} ${orig(c.pdfPage)} ${json("appendix-3-3.json")}</p>` +
    wrap(`<table class="tbl"><thead><tr><th>Valley</th><th>RDA administrative area</th><th class="n">Wet year</th><th class="n">Normal year</th><th class="n">Dry year</th></tr></thead><tbody>${c.valleys.flatMap((v) => v.rdaAreas.map((r, i) => `<tr data-loc="${esc((v.valley + " " + r.rdaArea).toLowerCase())}">${i === 0 ? `<th rowspan="${v.rdaAreas.length}" scope="rowgroup">${esc(v.valley)}</th>` : ""}<td class="locname">${esc(r.rdaArea)}</td>${["wetYear", "normalYear", "dryYear"].map((k) => num(r.historicFarmDeliveriesAf[k])).join("")}</tr>`)).join("")}</tbody></table>`);

  // ---- Appendix 3.7 ----
  const e = d.a37, th = e.indicatorGageThresholds;
  const lim = (o) => ("above" in o ? `&gt; ${fmt(o.above)}` : "below" in o ? `&lt; ${fmt(o.below)}` : `${fmt(o.from)} – ${fmt(o.to)}`);
  let s37 = h(2, "Appendix 3.7 — Wet, normal and dry years") + `<p>${esc(e.definition.text)} ${orig(e.definition.pdfPage, "Definition")} ${json("appendix-3-7.json")}</p>` +
    h(3, "Hydrologic condition thresholds (Table 5.1)", "hydrologic-condition") + `<p>${orig(th.pdfPage)} April–July flow in AF at the indicator gages.</p>` +
    wrap(`<table class="tbl"><thead><tr><th>Hydrologic condition</th>${th.areas.map((x) => `<th class="n">${esc(x.area)}</th>`).join("")}</tr></thead><tbody>` +
      `<tr><th scope="row">Measured as</th>${th.areas.map((x) => `<td>${esc(x.measure)}:<ul>${x.indicatorGages.map((g) => `<li>${esc(g.name)} (${esc(g.operator)} gage ${esc(g.gage)})</li>`).join("")}</ul></td>`).join("")}</tr>` +
      [["Wet year", "wetYear"], ["Normal year", "normalYear"], ["Dry year", "dryYear"]].map(([l, k]) => `<tr><th scope="row">${l}</th>${th.areas.map((x) => `<td class="n">${lim(x[k])}</td>`).join("")}</tr>`).join("") + `</tbody></table>`) +
    th.notes.map((n) => `<p class="rd-note-block">${esc(n)}</p>`).join("");
  for (const t of e.naturalFlowModelRankings) {
    s37 += h(3, `${t.table} — ${t.area} natural flow model ranking`, slug(t.table)) + `<p>${esc(t.node)}. ${orig(t.pdfPage)}</p>` +
      wrap(`<table class="tbl"><thead><tr><th class="n">Rank</th><th class="n">Exceedance probability</th><th class="n">Apr–Jul flow (AF)</th><th class="n">Year</th><th>Classification</th></tr></thead><tbody>${t.rows.map((r) => `<tr class="cls-${r.classification}"><td class="n">${r.rank}</td><td class="n">${r.exceedanceProbabilityPct}%</td>${num(r.aprJulFlowAf)}<td class="n">${r.year}</td><td>${r.classification}${r.note ? `<span class="locnote">${esc(r.note)}</span>` : ""}</td></tr>`).join("")}</tbody></table>`);
  }

  // ---- Appendix 13 ----
  const f = d.a13;
  const s13 = h(2, "Appendix 13 — Interim instream flows and reservoir pool elevations") + `<p>${f.notes.map(esc).join(" ")} ${orig(f.pdfPages[0], "Table 1")} ${orig(f.pdfPages[1], "Table 2")} ${json("appendix-13.json")}</p>` +
    h(3, "Table 1: Interim instream flows", "interim-flows") +
    wrap(`<table class="tbl"><thead><tr><th>Gage #</th><th>Stream</th><th>Interim location</th><th class="n">Flow rate (cfs)</th><th>Replacement water right #</th></tr></thead><tbody>${f.interimInstreamFlows.map((r) => `<tr data-loc="${esc((r.gage + " " + r.stream + " " + r.interimLocation).toLowerCase())}"><td>${esc(r.gage)}</td><th scope="row" class="locname">${esc(r.stream)}</th><td>${esc(r.interimLocation)}</td>${num(r.flowRateCfs.toFixed(1))}<td>${esc(r.replacementWaterRight)}</td></tr>`).join("")}</tbody></table>`) +
    h(3, "Table 2: Interim reservoir pool elevations", "interim-pools") +
    wrap(`<table class="tbl"><thead><tr><th>Reservoir</th><th class="n">Interim pool elevation (ft)</th><th class="n">Interim pool volume (AF)</th><th>Replacement water right #</th></tr></thead><tbody>${f.interimReservoirPools.reservoirs.map((r) => `<tr data-loc="${esc(r.reservoir.toLowerCase())}"><th scope="row">${esc(r.reservoir)}</th>${typeof r.interimPoolElevationFt === "number" ? num(r.interimPoolElevationFt.toFixed(1)) : `<td class="n">${esc(r.interimPoolElevationFt)}</td>`}${typeof r.interimPoolVolumeAf === "number" ? num(r.interimPoolVolumeAf) : `<td class="n">${esc(r.interimPoolVolumeAf)}</td>`}<td>${esc(r.replacementWaterRight)}</td></tr>`).join("")}</tbody></table>`) +
    h(4, "Tabor Reservoir: schedule for interim pool levels", "interim-tabor") +
    wrap(`<table class="tbl"><thead><tr><th>Period</th><th class="n">Interim pool elevation (ft)</th><th class="n">Interim pool volume (AF)</th><th>Frequency of occurrence</th></tr></thead><tbody>${f.taborInterimSchedule.map((p) => `<tr><th scope="row">${esc(p.period)}</th>${num(p.interimPoolElevationFt)}${num(p.interimPoolVolumeAf)}<td>${esc(p.frequency)}</td></tr>`).join("")}</tbody></table>`);

  const notIncluded = h(2, "Not included", "not-included") + `<ul><li>Appendix 3.4 (implementation schedule), 3.5 (adaptive management and CITT) and 3.6 (rehabilitation and betterment): schedules and narrative, not lookup values.</li><li>Appendix 3.7 ranked-flow tables 2.3, 3.1, 3.3, 3.4 and 4.3 and the gage lists (2.2, 3.2, 4.2): see <a href="${esc(readerHref)}#p96">the reader</a> and the original pages.</li><li>Appendix 14 (interim instream flow protocols) and the maps (3.1 instream flow points, 3.2 RDA areas, 3.3 historic farm delivery areas).</li></ul>`;

  const body = intro + s31 + s32 + s33 + s37 + s13 + notIncluded;
  return { body, headings, problems };
}
