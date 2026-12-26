// lightbox.js — accessible, keyboard-friendly figure viewer.
import { t, esc } from "./i18n.js";

let items = [], index = 0, lastFocus = null, labels = {};
const $ = (id) => document.getElementById(id);

export function initLightbox() {
  const root = $("lightbox");
  root.addEventListener("click", (e) => {
    if (e.target.closest("[data-lb-close]")) close();
  });
  $("lb-prev").addEventListener("click", () => go(-1));
  $("lb-next").addEventListener("click", () => go(1));
  document.addEventListener("keydown", (e) => {
    if (root.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "Tab") trapFocus(e, root);
  });
  // swipe on touch devices
  let x0 = null;
  root.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

export function setLightboxLabels(ui) {
  labels = ui.lightbox;
  $("lb-close").textContent = `${t(labels.close)} ✕`;
  $("lb-original").textContent = t(labels.original);
  $("lb-prev").setAttribute("aria-label", t(labels.prev));
  $("lb-next").setAttribute("aria-label", t(labels.next));
  if (!$("lightbox").hidden) show();
}

/** list: [{src, caption, tag}] */
export function openLightbox(list, start = 0) {
  items = list; index = start;
  lastFocus = document.activeElement;
  const root = $("lightbox");
  root.hidden = false;
  document.body.classList.add("lb-open");
  show(true);
  $("lb-close").focus();
}

function show(enter = false) {
  const it = items[index];
  if (!it) return;
  const img = $("lb-img");
  img.src = it.src;
  img.alt = t(it.caption);
  $("lb-caption").innerHTML = `<span class="mono" style="opacity:.7">${esc(it.no || "")}</span> ${esc(t(it.caption))}`;
  $("lb-original").href = it.src;
  $("lb-count").textContent = items.length > 1 ? `${index + 1} / ${items.length}` : "";
  $("lb-prev").disabled = index === 0;
  $("lb-next").disabled = index === items.length - 1;
  $("lb-prev").style.visibility = $("lb-next").style.visibility = items.length > 1 ? "visible" : "hidden";
  const root = $("lightbox");
  root.classList.remove("is-entering");
  void root.offsetWidth; // restart animation
  root.classList.add("is-entering");
}

function go(d) {
  const n = index + d;
  if (n < 0 || n >= items.length) return;
  index = n;
  show();
}

function close() {
  $("lightbox").hidden = true;
  document.body.classList.remove("lb-open");
  $("lb-img").removeAttribute("src");
  lastFocus?.focus?.();
}

function trapFocus(e, root) {
  const f = [...root.querySelectorAll("button:not([disabled]), a[href]")].filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
