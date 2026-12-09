// Minimal Markdown -> HTML renderer for this repository's documentation (no dependencies).
// Supports: ATX headings (GitHub-style ids), paragraphs, fenced code, tables, nested ul/ol,
// blockquotes, horizontal rules, and inline code, bold, italic, and links.
// Not a general Markdown implementation; extend it only when a document needs more.

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const slugify = (text) => text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s/g, "-");

// opts.link(href) -> rewritten href (resolves .md links to rendered pages and relocates other paths)
export function renderMarkdown(src, opts = {}) {
  const link = opts.link || ((h) => h);
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const headings = [];
  const seen = new Map();

  const inline = (raw) => {
    const codes = [];
    let s = raw.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
    s = esc(s);
    const imgs = [];
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => { imgs.push(`<img src="${esc(link(src.replace(/&amp;/g, "&")))}" alt="${alt}" loading="lazy">`); return `\u0001${imgs.length - 1}\u0001`; });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
      const h = link(href.replace(/&amp;/g, "&"));
      const external = /^[a-z][a-z0-9+.-]*:/i.test(h);
      return `<a href="${esc(h)}"${external ? ' rel="noopener"' : ""}>${text}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, "$1<em>$2</em>");
    s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => imgs[+i]);
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  };

  const cells = (row) => row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
  const isTableSep = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l) && l.includes("-");
  const listMatch = (l) => /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(l);

  function list(i, indent) {
    const ordered = /\d+\./.test(listMatch(lines[i])[2]);
    const first = parseInt(listMatch(lines[i])[2], 10);
    let out = ordered ? (first > 1 ? `<ol start="${first}">` : "<ol>") : "<ul>";
    while (i < lines.length) {
      const m = listMatch(lines[i]);
      if (!m || m[1].length < indent) break;
      if (m[1].length > indent) { // nested list belongs to the previous item
        const [html, next] = list(i, m[1].length);
        out = out.replace(/<\/li>$/, "") + html + "</li>";
        i = next; continue;
      }
      let text = m[3];
      i++;
      while (i < lines.length && lines[i].trim() && !listMatch(lines[i]) && /^\s+\S/.test(lines[i])) text += " " + lines[i++].trim();
      out += `<li>${inline(text)}</li>`;
    }
    return [out + `</${ordered ? "ol" : "ul"}>`, i];
  }

  let html = "";
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }

    const fence = /^```\s*([\w-]*)/.exec(l);
    if (fence) {
      const buf = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]); i++) buf.push(lines[i]);
      i++;
      html += `<pre><code${fence[1] ? ` class="lang-${esc(fence[1])}"` : ""}>${esc(buf.join("\n"))}</code></pre>`;
      continue;
    }
    const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l);
    if (h) {
      const level = h[1].length, plain = h[2].replace(/`/g, "");
      let id = slugify(plain);
      const n = seen.get(id) || 0; seen.set(id, n + 1);
      if (n) id += `-${n}`;
      headings.push({ level, id, text: plain.replace(/\*\*|\[|\]\([^)]*\)/g, "") });
      html += `<h${level} id="${esc(id)}">${inline(h[2])}<a class="anchor" href="#${esc(id)}" aria-label="Link to this section">#</a></h${level}>`;
      i++; continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(l)) { html += "<hr>"; i++; continue; }
    if (l.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = cells(l);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) rows.push(cells(lines[i++]));
      html += `<div class="tablewrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
        rows.map((r) => `<tr>${head.map((_, k) => `<td>${inline(r[k] ?? "")}</td>`).join("")}</tr>`).join("") + "</tbody></table></div>";
      continue;
    }
    if (/^>/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      html += `<blockquote>${buf.map((b) => `<p>${inline(b)}</p>`).join("")}</blockquote>`;
      continue;
    }
    if (listMatch(l)) { const [out, next] = list(i, listMatch(l)[1].length); html += out; i = next; continue; }

    const buf = [l.trim()];
    for (i++; i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>)/.test(lines[i]) && !listMatch(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])); i++) buf.push(lines[i].trim());
    html += `<p>${inline(buf.join(" "))}</p>`;
  }
  return { html, headings };
}
