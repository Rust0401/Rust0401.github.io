// i18n.js — language state + safe inline rich-text helper.
const KEY = "lang";
let lang = "en";

export function initLang(defaultLang = "auto") {
  const q = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  const auto = (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  const pick = q || saved || (defaultLang === "auto" ? auto : defaultLang);
  lang = pick === "zh" ? "zh" : "en";
  applyDocLang();
  return lang;
}

export function getLang() { return lang; }

export function setLang(next) {
  lang = next === "zh" ? "zh" : "en";
  try { localStorage.setItem(KEY, lang); } catch (_) {}
  applyDocLang();
}

function applyDocLang() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}

export function t(v) {
  if (v == null) return "";
  if (typeof v === "string" || typeof v === "number") return String(v);
  return v[lang] ?? v.en ?? v.zh ?? "";
}

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ESC[c]); }

/** Safe inline markup: `code`, [label](href), **bold**, *italic*. */
export function rich(v) {
  let s = esc(t(v));
  const tokens = [];
  const stash = (html) => {
    tokens.push(html);
    return `\u0000${tokens.length - 1}\u0000`;
  };

  s = s.replace(/`([^`]+)`/g, (_, c) => stash(`<code>${c}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const ok = href.startsWith("#") || href.startsWith("https://") || href.startsWith("http://") || href.startsWith("mailto:");
    if (!ok) return label;
    const ext = href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
    return stash(`<a href="${href}"${ext}>${label}</a>`);
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<em>$2</em>");
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => tokens[+i]);
  return s;
}
