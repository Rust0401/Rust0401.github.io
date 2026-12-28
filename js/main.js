// main.js — bootstraps data, i18n, nav scroll-spy, project drawers, figure tabs & lightbox.
import data from "../data/site-data.js";
import { initLang, getLang, setLang, t } from "./i18n.js";
import {
  renderNav,
  renderSidebar,
  renderAbout,
  renderEducation,
  renderNews,
  renderProjects,
  renderFigure,
  renderFooter,
} from "./render.js";
import { initLightbox, setLightboxLabels, openLightbox } from "./lightbox.js";

const $ = (id) => document.getElementById(id);

const projectState = Object.fromEntries(
  data.projects.map((p) => [p.id, { fig: p.coverIndex ?? 0, open: false }])
);

let spyObserver = null;

function updateMeta() {
  document.title = t(data.meta.title);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t(data.meta.description));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", t(data.meta.title));
  $("menu-toggle").textContent = t(data.ui.menu);
  const langBtn = $("lang-toggle");
  langBtn.textContent = getLang() === "zh" ? "EN" : "中文";
  langBtn.setAttribute("aria-label", getLang() === "zh" ? "Switch to English" : "切换到中文");
}

function setupScrollSpy() {
  if (spyObserver) spyObserver.disconnect();
  const sections = ["about", "news", "projects"].map((id) => $(id)).filter(Boolean);
  const navLinks = [...document.querySelectorAll("#site-nav a[data-nav]")];
  const setActive = (id) => {
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
  };
  if (!("IntersectionObserver" in window) || !sections.length) {
    setActive("about");
    return;
  }
  const visible = new Map();
  spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      let best = null;
      let bestScore = 0;
      for (const s of sections) {
        const sc = visible.get(s.id) || 0;
        if (sc > bestScore) {
          best = s.id;
          bestScore = sc;
        }
      }
      if (best) setActive(best);
    },
    { threshold: [0, 0.2, 0.5], rootMargin: "-70px 0px -45% 0px" }
  );
  sections.forEach((s) => spyObserver.observe(s));
  setActive("about");
}

function renderAll() {
  updateMeta();
  $("brand").textContent = t(data.profile.name);
  $("site-nav").innerHTML = renderNav(data);
  $("sidebar").innerHTML = renderSidebar(data);
  $("about").innerHTML = renderAbout(data);
  $("education").innerHTML = renderEducation(data);
  $("news").innerHTML = renderNews(data);
  $("projects").innerHTML = renderProjects(data, projectState);
  $("footer").innerHTML = renderFooter(data);
  setLightboxLabels(data.ui);
  setupScrollSpy();
}

function bindEvents() {
  // Language switcher
  $("lang-toggle").addEventListener("click", () => {
    setLang(getLang() === "zh" ? "en" : "zh");
    renderAll();
  });

  // Mobile menu toggle
  const menuBtn = $("menu-toggle");
  const collapse = $("navbar-collapse");
  menuBtn.addEventListener("click", () => {
    const open = !collapse.classList.contains("is-open");
    collapse.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  collapse.addEventListener("click", (e) => {
    if (e.target.closest("a") || e.target.closest("#lang-toggle")) {
      collapse.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Project interactions: figure tabs, lightbox zoom, details drawer
  $("projects").addEventListener("click", (e) => {
    const tab = e.target.closest("button[data-fig-tab]");
    if (tab) {
      const pid = tab.dataset.figTab;
      const idx = Number(tab.dataset.index);
      const pIndex = data.projects.findIndex((p) => p.id === pid);
      const project = data.projects[pIndex];
      if (!project) return;
      projectState[pid].fig = idx;
      const card = tab.closest(".pub-item");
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
      const open = !projectState[pid].open;
      projectState[pid].open = open;
      const panel = $(`d-${pid}`);
      if (panel) panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = `[${t(open ? data.ui.links.detailsHide : data.ui.links.detailsShow)}]`;
    }
  });
}

function boot() {
  initLang(data.meta.defaultLang);
  initLightbox();
  renderAll();
  bindEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
