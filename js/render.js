// render.js — pure view layer modeling luost26/academic-homepage (Layout 1).
import { t, esc, rich } from "./i18n.js";

const ICON = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l4 2.2v6.1L12 21l7-3.7v-6.1l2-1.1V17h2V9L12 3zm6.8 6L12 12.7 5.2 9 12 5.3 18.8 9zM17 16l-5 2.7L7 16v-3.7l5 2.7 5-2.7V16z"/></svg>',
  cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L19.5 8H15zM8 13h8v1.6H8V13zm0 3.5h8v1.6H8v-1.6zM8 9.5h4v1.6H8V9.5z"/></svg>',
  cap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zm-7 9.2V16l7 3.8 7-3.8v-3.8L12 16l-7-3.8z"/></svg>',
  rss: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.2" cy="17.8" r="2.2"/><path d="M4 11v2.6a6.4 6.4 0 0 1 6.4 6.4H13a9 9 0 0 0-9-9zm0-7v2.6A13.4 13.4 0 0 1 17.4 20H20A16 16 0 0 0 4 4z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.4 2.9 6 6.6.9-4.8 4.7 1.1 6.6L12 17.5l-5.8 3.1 1.1-6.6-4.8-4.7 6.6-.9L12 2.4z"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83zM3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/></svg>',
};

const NAV_ITEMS = [
  { id: "about", href: "#top", key: "home" },
  { id: "news", href: "#news", key: "news" },
  { id: "projects", href: "#projects", key: "projects" },
];

export function renderNav(data) {
  return NAV_ITEMS.map(
    (item) => `<a class="nav-link" href="${item.href}" data-nav="${item.id}">${esc(t(data.ui.nav[item.key]))}</a>`
  ).join("");
}

export function renderSidebar(data) {
  const p = data.profile;
  const ui = data.ui;
  const emailShown = p.emailDisplay || p.email;
  const socials = [];

  if (p.scholar) {
    socials.push(`<a class="social-link" href="${esc(p.scholar)}" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar">${ICON.scholar}</a>`);
  }
  if (p.github) {
    socials.push(`<a class="social-link" href="${esc(p.github)}" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">${ICON.github}</a>`);
  }
  if (p.email) {
    socials.push(`<a class="social-link" href="mailto:${esc(p.email)}" title="Email" aria-label="Email">${ICON.mail}</a>`);
  }
  if (p.cv) {
    socials.push(`<a class="social-link" href="${esc(p.cv)}" target="_blank" rel="noopener" title="${esc(t(ui.links.cv))}" aria-label="${esc(t(ui.links.cv))}">${ICON.cv}</a>`);
  } else {
    socials.push(`<span class="social-link is-muted" title="${esc(t(ui.links.cvOnRequest))}" aria-label="${esc(t(ui.links.cvOnRequest))}">${ICON.cv}</span>`);
  }

  return `
  <div class="card profile-card">
    <img class="profile-avatar" src="${esc(p.avatar)}" alt="${esc(t(p.name))}" width="207" height="207" />
    <h4 class="profile-name">${esc(t(p.name))}</h4>
    <p class="profile-meta">${esc(t(p.position))}</p>
    <p class="profile-meta">${esc(t(p.affiliation))}</p>
    ${p.email ? `<a class="profile-email" href="mailto:${esc(p.email)}">${esc(emailShown)}</a>` : ""}
    <div class="profile-socials">${socials.join("")}</div>
  </div>`;
}

export function renderAbout(data) {
  const paras = Array.isArray(data.profile.bio) ? data.profile.bio : [data.profile.bio];
  return `
  <h2 class="about-heading">${esc(t(data.ui.sections.about))}</h2>
  <div class="about-bio">
    ${paras.map((p) => `<p>${rich(p)}</p>`).join("")}
  </div>`;
}

export function renderEducation(data) {
  const s = data.ui.sections;
  const hasHonors = Array.isArray(data.honors) && data.honors.length > 0;

  const eduHtml = `
  <div>
    <h6 class="sub-heading">${esc(t(s.education))}</h6>
    <ul class="edu-list">
      ${data.education.map((e) => `
        <li class="edu-item">
          ${e.logo
            ? `<img class="edu-logo" src="${esc(e.logo)}" alt="" />`
            : `<span class="edu-logo" aria-hidden="true">${ICON.cap}</span>`}
          <div class="edu-body">
            <div class="edu-school">${esc(t(e.school))}</div>
            ${e.dept ? `<div class="edu-dept">${esc(t(e.dept))}</div>` : ""}
            <div class="edu-row">
              <span>${esc(t(e.degree))}</span>
              <span class="edu-date">${esc(t(e.date))}</span>
            </div>
          </div>
        </li>`).join("")}
    </ul>
    ${hasHonors ? `
      <div class="edu-extra-block">
        <h6 class="sub-heading">${esc(t(s.honors))}</h6>
        <ul class="compact-list">
          ${data.honors.map((h) => `
            <li><div class="honor-row"><span>${rich(h.title)}</span><span class="honor-date">${esc(t(h.date))}</span></div></li>`).join("")}
        </ul>
      </div>` : ""}
  </div>`;

  const skillsHtml = `
  <div>
    <h6 class="sub-heading">${esc(t(s.skills))}</h6>
    <ul class="compact-list">
      ${data.skills.map((sk) => `
        <li><strong>${esc(t(sk.label))}:</strong> <span class="skill-detail">${esc(t(sk.detail))}</span></li>`).join("")}
    </ul>
  </div>`;

  return `<div class="edu-grid">${eduHtml}${skillsHtml}</div>`;
}

function renderBadge(b) {
  const tone = b.tone === "success" ? "badge-success" : b.tone === "secondary" ? "badge-secondary" : "badge-info";
  return `<span class="badge-pill ${tone}">${esc(t(b.text))}</span>`;
}

export function renderNews(data) {
  const groups = [];
  const map = new Map();
  for (const item of data.news || []) {
    const yr = String(item.year || "");
    if (!map.has(yr)) {
      const g = { year: yr, items: [] };
      map.set(yr, g);
      groups.push(g);
    }
    map.get(yr).items.push(item);
  }
  return `
  <div class="card-header">
    <h6>${ICON.rss}<span>${esc(t(data.ui.sections.news))}</span></h6>
  </div>
  <div class="news-body">
    ${groups.map((g) => `
      <div class="news-year-group">
        <div class="news-year">${esc(g.year)}</div>
        <div class="news-items">
          ${g.items.map((it) => `
            <div class="news-row">
              <div>${rich(it.text)}${it.badge ? renderBadge(it.badge) : ""}</div>
              <div class="news-date">${esc(t(it.date))}</div>
            </div>`).join("")}
        </div>
      </div>`).join("")}
  </div>`;
}

export function renderFigure(project, idx, data, pIndex) {
  const f = project.figures[idx];
  const d = data.ui.details;
  const fno = `Fig. ${pIndex + 1}.${idx + 1}`;
  const cap = `<figcaption><span class="fig-no">${fno}</span>${esc(t(f.caption))}</figcaption>`;
  if (f.pending || !f.src) {
    return `<figure>
      <div class="fig-placeholder" role="img" aria-label="${esc(t(d.pendingFigure))}">
        <span class="fig-tag">${esc(t(f.tag))}</span>
        <div>
          <div class="fig-ph-title">${esc(t(d.pendingFigure))}</div>
          <div class="fig-ph-sub">${esc(t(f.caption))}</div>
        </div>
      </div>
      ${cap}</figure>`;
  }
  return `<figure>
    <button type="button" class="fig-frame" data-zoom="${esc(project.id)}" data-index="${idx}" aria-label="${esc(t(d.enlarge))}: ${esc(t(f.tab))}">
      <span class="fig-tag">${esc(t(f.tag))}</span>
      <img src="${esc(f.src)}" alt="${esc(t(f.caption))}" decoding="async" />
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
    if (r.pending) cells[cells.length - 1] = `<td class="num"><span class="chip-pending">${esc(t(ui.details.pendingRow))}</span></td>`;
    return `<tr class="${cls}">${cells.join("")}</tr>`;
  }).join("");
  return `<div class="table-block">
    ${tb.title ? `<div class="t-title">${esc(t(tb.title))}</div>` : ""}
    <div class="table-scroll"><table class="data"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
    ${tb.note ? `<div class="t-note">${rich(tb.note)}</div>` : ""}
  </div>`;
}

function renderDetailsContent(p, pIndex, data, st) {
  const ui = data.ui;
  const d = p.details || {};
  const parts = [];

  if (p.figures?.length) {
    parts.push(`
      <div>
        <div class="details-heading">${esc(t(ui.details.figures))}</div>
        <div class="fig-tabs" role="tablist" aria-label="${esc(t(ui.details.figures))}">
          ${p.figures.map((f, k) => `<button type="button" role="tab" class="fig-tab${f.pending || !f.src ? " is-pending" : ""}" data-fig-tab="${esc(p.id)}" data-index="${k}" aria-selected="${k === st.fig}">${esc(t(f.tab))}</button>`).join("")}
        </div>
        <div class="fig-box" data-figure-slot="${esc(p.id)}">${renderFigure(p, st.fig, data, pIndex)}</div>
      </div>`);
  }

  if (p.highlights?.length) {
    parts.push(`
      <div>
        <div class="details-heading">${esc(t(ui.details.highlights))}</div>
        <ul class="details-bullets">${p.highlights.map((h) => `<li>${rich(h)}</li>`).join("")}</ul>
      </div>`);
  }

  if (d.notice) {
    parts.push(`<div class="details-notice">${rich(d.notice)}</div>`);
  }

  if (d.formula) {
    parts.push(`
      <div>
        <div class="details-heading">${esc(t(d.formula.label))}</div>
        <div class="details-formula">${esc(d.formula.text)}</div>
      </div>`);
  }

  if (d.setup?.length) {
    parts.push(`
      <div>
        <div class="details-heading">${esc(t(ui.details.setup))}</div>
        <dl class="setup-dl">${d.setup.map((s) => `<dt>${esc(t(s.k))}</dt><dd>${esc(t(s.v))}</dd>`).join("")}</dl>
      </div>`);
  }

  for (const tb of d.tables || []) {
    parts.push(renderTable(tb, ui));
  }

  if (d.findings?.length) {
    parts.push(`
      <div>
        <div class="details-heading">${esc(t(ui.details.keyFindings))}</div>
        <div class="findings-list">
          ${d.findings.map((f) => `<div class="finding-item"><strong class="finding-title">${esc(t(f.title))}</strong>${rich(f.body)}</div>`).join("")}
        </div>
      </div>`);
  }

  return parts.join("");
}

export function renderProjects(data, state) {
  const ui = data.ui;
  const items = data.projects.map((p, i) => {
    const st = state[p.id] || { fig: p.coverIndex ?? 0, open: false };
    const coverIdx = p.coverIndex ?? 0;
    const cover = p.figures[coverIdx] || p.figures.find((f) => f.src && !f.pending);
    const readyCount = p.figures.filter((f) => f.src && !f.pending).length;

    const links = [];
    links.push(
      `<button type="button" class="pub-link-btn" data-toggle-details="${esc(p.id)}" aria-expanded="${st.open}" aria-controls="d-${esc(p.id)}">[${esc(t(st.open ? ui.links.detailsHide : ui.links.detailsShow))}]</button>`
    );
    if (readyCount > 0) {
      links.push(
        `<button type="button" class="pub-link-btn" data-zoom="${esc(p.id)}" data-index="${coverIdx}">[${esc(t(ui.links.figures))} (${readyCount})]</button>`
      );
    }
    for (const l of p.links || []) {
      if (l.type === "private") {
        links.push(`<span class="pub-link-muted">[${esc(t(l.label || ui.links.codePrivate))}]</span>`);
      } else if (l.href) {
        links.push(`<a href="${esc(l.href)}" target="_blank" rel="noopener">[${esc(t(l.label))}]</a>`);
      }
    }

    return `
    <article class="pub-item" id="p-${esc(p.id)}" data-project="${esc(p.id)}">
      <div class="pub-row">
        <div>
          ${cover?.src ? `
            <button type="button" class="pub-thumb-btn" data-zoom="${esc(p.id)}" data-index="${coverIdx}" aria-label="${esc(t(ui.details.enlarge))}: ${esc(t(p.title))}">
              <img class="pub-thumb" src="${esc(cover.src)}" alt="${esc(t(cover.caption))}" />
            </button>` : ""}
        </div>
        <div class="pub-content">
          <h5 class="pub-title">${esc(t(p.title))}</h5>
          <p class="pub-meta">${esc(t(p.meta))}</p>
          <p class="pub-venue"><em>${esc(t(p.venue))}</em>${(p.badges || []).map(renderBadge).join("")}</p>
          <p class="pub-abstract">${rich(p.summary)}</p>
          <p class="pub-links">${links.join("")}</p>
        </div>
      </div>
      <div class="pub-details" id="d-${esc(p.id)}"${st.open ? "" : " hidden"}>
        ${renderDetailsContent(p, i, data, st)}
      </div>
    </article>`;
  }).join("");

  return `
  <div class="card-header">
    <h6>${ICON.star}<span>${esc(t(ui.sections.projects))}</span></h6>
    <span class="card-header-hint">${esc(t(ui.sections.projectsHint))}</span>
  </div>
  <div>${items}</div>`;
}

export function renderFooter(data) {
  const f = data.ui.footer;
  return `
  <div class="container-lg footer-inner">
    <div><em>${esc(t(f.lastUpdated))} ${esc(data.meta.lastUpdated)}</em></div>
    <div>
      <a class="footer-credit" href="https://github.com/luost26/academic-homepage" target="_blank" rel="noopener">
        ${ICON.ruler}<span>${esc(t(f.credit))}</span>
      </a>
    </div>
  </div>`;
}
