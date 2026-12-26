// render.js — pure view layer: data → HTML strings. No content lives here.
import { t, esc, rich } from "./i18n.js";

const ICON = {
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
  cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
};

const NAV = ["about", "methodology", "projects", "stack", "contact"];

export function renderNav(data) {
  return NAV.map((id) => `<a href="#${id}" data-nav="${id}">${esc(t(data.ui.nav[id]))}</a>`).join("");
}

export function renderHero(data) {
  const p = data.profile, ui = data.ui;
  const alt = t(p.altName);
  const cv = p.cv
    ? `<a class="qlink" href="${esc(p.cv)}" target="_blank" rel="noopener">${ICON.cv}<span>CV</span></a>`
    : `<span class="qlink is-muted" title="${esc(t(ui.cvOnRequest))}">${ICON.cv}<span>${esc(t(ui.cvOnRequest))}</span></span>`;
  return `
  <div class="hero-grid">
    <img class="avatar" src="${esc(p.avatar)}" alt="${esc(t(p.name))}" width="188" height="188" />
    <div class="hero-main">
      <h1 class="hero-name">${esc(t(p.name))}${alt ? `<span class="alt">${esc(alt)}</span>` : ""}</h1>
      <p class="hero-role">${esc(t(p.position))} · <span class="aff">${esc(t(p.affiliation))}</span></p>
      <p class="hero-bio">${rich(p.bio)}</p>
      ${p.seeking ? `<p class="hero-seeking">${esc(t(p.seeking))}</p>` : ""}
      <div class="label-sm">${esc(t(ui.interests))}</div>
      <div class="pills">
        ${p.interests.map((i) => `<span class="pill" data-tone="${esc(i.tone || "navy")}"><span class="dot"></span>${esc(t(i.label))}${i.keys ? `<span class="keys">${esc(i.keys)}</span>` : ""}</span>`).join("")}
      </div>
      <div class="quick-links">
        <a class="qlink" href="mailto:${esc(p.email)}">${ICON.mail}<span>Email</span><span class="addr">${esc(p.email)}</span></a>
        <a class="qlink" href="${esc(p.github)}" target="_blank" rel="noopener">${ICON.github}<span>GitHub</span></a>
        ${cv}
      </div>
    </div>
  </div>
  <div class="glance" aria-label="${esc(t(ui.glance))}">
    <div class="label-sm" style="margin-top:0">${esc(t(ui.glance))}</div>
    <div class="glance-grid">
      ${data.highlights.map((h) => `<div class="glance-item"><div class="v">${esc(h.value)}</div><div class="l">${rich(h.label)}</div></div>`).join("")}
    </div>
  </div>`;
}

function sectionHead(num, title, sub) {
  return `<div class="section-head reveal"><span class="num">${num}</span><h2>${esc(title)}</h2></div>${sub ? `<p class="section-sub reveal">${esc(sub)}</p>` : ""}`;
}

export function renderMethodology(data) {
  const s = data.ui.sections;
  return `${sectionHead("01", t(s.methodology), t(s.methodologySub))}
  <div class="method-grid">
    ${data.methodology.map((m, i) => `
      <article class="method-card reveal" style="transition-delay:${i * 70}ms">
        <div class="idx">0${i + 1}</div>
        <h3>${esc(t(m.title))}</h3>
        <p>${rich(m.body)}</p>
      </article>`).join("")}
  </div>`;
}

/* ---------- Projects ---------- */
export function renderFigure(project, idx, data, pIndex) {
  const f = project.figures[idx];
  const ui = data.ui;
  const fno = `Fig. ${pIndex + 1}.${idx + 1}`;
  const cap = `<figcaption><span class="fno">${fno}</span>${esc(t(f.caption))}</figcaption>`;
  if (f.pending || !f.src) {
    return `<figure>
      <div class="placeholder" role="img" aria-label="${esc(t(ui.pendingFigure))}">
        <span class="ftag">${esc(t(f.tag))}</span>
        <div>${ICON.chart}<div class="ph-title">${esc(t(ui.pendingFigure))}</div><div class="ph-sub">${esc(t(f.caption))}</div></div>
      </div>
      ${cap}</figure>`;
  }
  return `<figure>
    <button type="button" class="frame" data-zoom="${esc(project.id)}" data-index="${idx}" aria-label="${esc(t(ui.enlarge))}: ${esc(t(f.tab))}">
      <span class="ftag" data-kind="${esc(f.kind || "")}">${esc(t(f.tag))}</span>
      <img src="${esc(f.src)}" alt="${esc(t(f.caption))}" decoding="async" />
      <span class="zoom-hint">${esc(t(ui.enlarge))} ⤢</span>
    </button>
    ${cap}</figure>`;
}

function renderTable(tb, ui) {
  const from = tb.numericFrom ?? Infinity;
  const head = tb.columns.map((c, i) => `<th class="${i >= from ? "num" : ""}" scope="col">${esc(t(c))}</th>`).join("");
  const body = tb.rows.map((r) => {
    const cls = r.pending ? "pending" : r.tone || "";
    const cells = r.cells.map((c, i) => {
      const isNum = i >= from;
      let v = t(c);
      if (r.pending && isNum && v === "") v = "—";
      const codeCell = /^[a-z0-9_]+$/.test(v) && v.includes("_");
      return `<td class="${isNum ? "num" : codeCell ? "code" : ""}">${rich(v)}</td>`;
    });
    if (r.pending) cells[cells.length - 1] = `<td class="num"><span class="chip-pending">${esc(t(ui.pendingRow))}</span></td>`;
    return `<tr class="${cls}">${cells.join("")}</tr>`;
  }).join("");
  return `<div class="table-block">
    ${tb.title ? `<div class="t-title">${esc(t(tb.title))}</div>` : ""}
    <div class="table-scroll"><table class="data"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
    ${tb.note ? `<div class="t-note">${rich(tb.note)}</div>` : ""}
  </div>`;
}

function renderDetails(p, data) {
  const d = p.details || {};
  const ui = data.ui;
  const parts = [];
  if (d.notice) parts.push(`<div class="notice">${rich(d.notice)}</div>`);
  if (d.formula) parts.push(`<div><div class="formula-label">${esc(t(d.formula.label))}</div><div class="formula">${esc(d.formula.text)}</div></div>`);
  if (d.setup) parts.push(`<div><h4>${esc(t(ui.setup))}</h4><dl class="kv">${d.setup.map((s) => `<dt>${esc(t(s.k))}</dt><dd>${esc(t(s.v))}</dd>`).join("")}</dl></div>`);
  (d.tables || []).forEach((tb) => parts.push(renderTable(tb, ui)));
  if (d.findings?.length) {
    parts.push(`<div><h4>${esc(t(ui.keyFindings))}</h4><div class="findings">${d.findings.map((f) => `
      <div class="finding"><h5>${esc(t(f.title))}</h5><p>${rich(f.body)}</p></div>`).join("")}</div></div>`);
  }
  return parts.join("");
}

export function renderProject(p, i, data, state) {
  const ui = data.ui;
  const st = state[p.id] || { fig: 0, open: false };
  const links = (p.links || []).map((l) => l.type === "private"
    ? `<span class="link-private">${ICON.lock}${esc(t(l.label))}</span>`
    : `<a class="qlink" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`).join("");
  return `
  <article class="project reveal${st.open ? " is-open" : ""}" id="p-${esc(p.id)}" data-project="${esc(p.id)}">
    <div class="project-head">
      <div class="project-title">
        <div class="pidx">P${i + 1}</div>
        <h3>${esc(p.title)}</h3>
        <p class="sub">${esc(t(p.subtitle))}</p>
        <div class="project-meta">${esc(t(p.meta))}</div>
      </div>
      <span class="status" data-kind="${esc(p.status.kind)}">${esc(t(p.status.label))}</span>
    </div>
    <div class="badges">
      ${p.badges.map((b) => `<span class="badge" data-tone="${esc(b.tone || "navy")}"><span class="v">${esc(b.value)}</span><span class="l">${esc(t(b.label))}</span></span>`).join("")}
    </div>
    <div class="project-body">
      <div class="project-text">
        <p>${rich(p.summary)}</p>
        <ul>${p.highlights.map((h) => `<li>${rich(h)}</li>`).join("")}</ul>
      </div>
      <div class="viewer">
        <div class="tabs" role="tablist" aria-label="${esc(t(ui.figures))}">
          ${p.figures.map((f, k) => `<button type="button" role="tab" class="tab${f.pending || !f.src ? " is-pending" : ""}" data-fig-tab="${esc(p.id)}" data-index="${k}" aria-selected="${k === st.fig}">${esc(t(f.tab))}</button>`).join("")}
        </div>
        <div class="figure-slot" data-figure-slot="${esc(p.id)}">${renderFigure(p, st.fig, data, i)}</div>
      </div>
    </div>
    <div class="project-foot">
      <button type="button" class="btn-expand" data-toggle-details="${esc(p.id)}" aria-expanded="${st.open}" aria-controls="d-${esc(p.id)}">
        <span>${esc(t(st.open ? ui.hideDetails : ui.showDetails))}</span>${ICON.chevron}
      </button>
      <div>${links}</div>
    </div>
    <div class="details-wrap" id="d-${esc(p.id)}"><div class="details-inner"><div class="details-content">${renderDetails(p, data)}</div></div></div>
  </article>`;
}

export function renderProjects(data, state) {
  const s = data.ui.sections;
  return `${sectionHead("02", t(s.projects), t(s.projectsSub))}${data.projects.map((p, i) => renderProject(p, i, data, state)).join("")}`;
}

export function renderStack(data) {
  const s = data.ui.sections;
  return `${sectionHead("03", t(s.stack))}
  <div class="stack-table reveal">
    ${data.stack.map((g) => `
      <div class="stack-row">
        <div class="g">${esc(t(g.group))}</div>
        <div class="items">${g.items.map((it) => `<span class="chip">${esc(t(it))}</span>`).join("")}
          ${g.note ? `<div class="stack-note">→ ${esc(t(g.note))}</div>` : ""}
        </div>
      </div>`).join("")}
  </div>`;
}

export function renderFooter(data) {
  const p = data.profile, ui = data.ui;
  const year = (data.meta.lastUpdated || "").slice(0, 4) || new Date().getFullYear();
  return `<div class="container">
    <div class="footer-grid">
      <div class="contact">
        <span>${esc(t(ui.nav.contact))}:</span>
        <a href="mailto:${esc(p.email)}" class="mono">${esc(p.email)}</a>
        <a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>
      </div>
      <div>${esc(t(ui.lastUpdated))}: <span class="mono">${esc(data.meta.lastUpdated)}</span></div>
    </div>
    <div class="footer-small">© ${esc(year)} ${esc(t(p.name))} · ${esc(t(ui.builtWith))}</div>
  </div>`;
}
