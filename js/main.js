// main.js — bootstraps data, state, i18n, theme, tabs, expanders, scroll-spy & lightbox.
import data from "../data/site-data.js";
import { initLang, getLang, setLang, t } from "./i18n.js";
import {
  renderNav,
  renderHero,
  renderMethodology,
  renderProjects,
  renderProject,
  renderFigure,
  renderStack,
  renderFooter,
} from "./render.js";
import { initLightbox, setLightboxLabels, openLightbox } from "./lightbox.js";

const $ = (id) => document.getElementById(id);

// Preserve UI state (active figure tab & details open/closed) across language toggles.
const projectState = Object.fromEntries(
  data.projects.map((p) => [p.id, { fig: 0, open: false }])
);

let revealObserver = null;
let spyObserver = null;

function applyTheme(theme, persist = false) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "dark" ? "#121315" : "#FAF9F6");
  if (persist) {
    try { localStorage.setItem("theme", next); } catch (_) {}
  }
}

function updateMeta() {
  document.title = t(data.meta.title);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t(data.meta.description));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", t(data.meta.title));
  $("theme-toggle").setAttribute("aria-label", t(data.ui.theme));
  $("menu-toggle").setAttribute("aria-label", t(data.ui.menu));
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === getLang()));
  });
}

function setupReveal() {
  if (revealObserver) revealObserver.disconnect();
  const nodes = [...document.querySelectorAll(".reveal")];
  if (!document.documentElement.classList.contains("motion") || !("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          revealObserver.unobserve(e.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
  );
  nodes.forEach((n) => {
    const r = n.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) n.classList.add("is-visible");
    else revealObserver.observe(n);
  });
}

function setupScrollSpy() {
  if (spyObserver) spyObserver.disconnect();
  const sections = ["about", "methodology", "projects", "stack", "contact"]
    .map((id) => $(id))
    .filter(Boolean);
  const navLinks = [...document.querySelectorAll("#site-nav a[data-nav]")];
  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
  };
  if (!("IntersectionObserver" in window) || !sections.length) return;
  const visible = new Map();
  spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      let best = null, bestScore = 0;
      for (const s of sections) {
        const sc = visible.get(s.id) || 0;
        if (sc > bestScore) { best = s.id; bestScore = sc; }
      }
      if (best) setActive(best);
    },
    { threshold: [0, 0.15, 0.4], rootMargin: "-64px 0px -45% 0px" }
  );
  sections.forEach((s) => spyObserver.observe(s));
  setActive("about");
}

function renderAll(preserveVisible = false) {
  updateMeta();
  $("brand").textContent = t(data.profile.name);
  const navHtml = renderNav(data);
  $("site-nav").innerHTML = navHtml;
  $("mobile-nav").innerHTML = navHtml;
  $("about").innerHTML = renderHero(data);
  $("methodology").innerHTML = renderMethodology(data);
  $("projects").innerHTML = renderProjects(data, projectState);
  $("stack").innerHTML = renderStack(data);
  $("contact").innerHTML = renderFooter(data);
  setLightboxLabels(data.ui);

  if (preserveVisible) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  } else {
    setupReveal();
  }
  setupScrollSpy();
}

function bindEvents() {
  // Language switcher
  document.querySelector(".lang-switch").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-lang]");
    if (!btn || btn.dataset.lang === getLang()) return;
    setLang(btn.dataset.lang);
    renderAll(true);
  });

  // Theme switcher
  $("theme-toggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark", true);
  });

  // Mobile nav toggle
  const menuBtn = $("menu-toggle");
  const mobileNav = $("mobile-nav");
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mobileNav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Project interactions (event delegation: figure tabs, zoom lightbox, details expander)
  $("projects").addEventListener("click", (e) => {
    const tab = e.target.closest("button[data-fig-tab]");
    if (tab) {
      const pid = tab.dataset.figTab;
      const idx = Number(tab.dataset.index);
      const pIndex = data.projects.findIndex((p) => p.id === pid);
      const project = data.projects[pIndex];
      if (!project) return;
      projectState[pid].fig = idx;
      const card = tab.closest(".project");
      card.querySelectorAll("button[data-fig-tab]").forEach((b) => {
        b.setAttribute("aria-selected", String(Number(b.dataset.index) === idx));
      });
      const slot = card.querySelector(`[data-figure-slot="${pid}"]`);
      if (slot) slot.innerHTML = renderFigure(project, idx, data, pIndex);
      return;
    }

    const zoom = e.target.closest("button[data-zoom]");
    if (zoom) {
      const pid = zoom.dataset.zoom;
      const clickedIdx = Number(zoom.dataset.index);
      const pIndex = data.projects.findIndex((p) => p.id === pid);
      const project = data.projects[pIndex];
      if (!project) return;
      const ready = project.figures
        .map((f, k) => ({ ...f, origIdx: k, no: `Fig. ${pIndex + 1}.${k + 1}` }))
        .filter((f) => !f.pending && f.src);
      const start = Math.max(0, ready.findIndex((f) => f.origIdx === clickedIdx));
      if (ready.length) openLightbox(ready, start);
      return;
    }

    const toggle = e.target.closest("button[data-toggle-details]");
    if (toggle) {
      const pid = toggle.dataset.toggleDetails;
      const card = toggle.closest(".project");
      const open = !projectState[pid].open;
      projectState[pid].open = open;
      card.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      const label = toggle.querySelector("span");
      if (label) label.textContent = t(open ? data.ui.hideDetails : data.ui.showDetails);
    }
  });
}

function boot() {
  initLang(data.meta.defaultLang);
  applyTheme(document.documentElement.getAttribute("data-theme") || "light", false);
  initLightbox();
  renderAll(false);
  bindEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
