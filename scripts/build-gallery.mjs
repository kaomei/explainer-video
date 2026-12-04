#!/usr/bin/env node
/**
 * explainer-video · scripts/build-gallery.mjs
 * Builds the standalone, subpath-safe 60fps Interactive GitHub Pages Showcase into `docs/`.
 * Rewrites `/core/runtime/` and `/node_modules/three/` imports into relative paths under `docs/`
 * so every single style plays live at 60fps on `https://<user>.github.io/explainer-video/`!
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const DOCS_DIR = path.join(REPO_ROOT, "docs");

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, ent.name);
    const d = path.join(dest, ent.name);
    if (ent.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

export function buildGallerySite() {
  const styles = loadAllStyles();
  const stations = groupByStation(styles);

  fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.writeFileSync(path.join(DOCS_DIR, ".nojekyll"), "", "utf-8");
  const logoSrc = path.join(REPO_ROOT, "assets/logo.svg");
  if (fs.existsSync(logoSrc)) fs.copyFileSync(logoSrc, path.join(DOCS_DIR, "logo.svg"));

  // 1. Copy runtime & Three.js into docs/runtime and docs/vendor
  copyDirRecursive(path.join(REPO_ROOT, "core/runtime"), path.join(DOCS_DIR, "runtime"));
  fs.mkdirSync(path.join(DOCS_DIR, "vendor"), { recursive: true });
  const threeSrc = path.join(REPO_ROOT, "node_modules/three/build/three.module.js");
  const threeCore = path.join(REPO_ROOT, "node_modules/three/build/three.core.js");
  if (fs.existsSync(threeSrc)) fs.copyFileSync(threeSrc, path.join(DOCS_DIR, "vendor/three.module.js"));
  if (fs.existsSync(threeCore)) fs.copyFileSync(threeCore, path.join(DOCS_DIR, "vendor/three.core.js"));

  // 2. Copy animated WebP cards if built
  const cardsSrc = path.join(REPO_ROOT, "assets/readme/cards");
  if (fs.existsSync(cardsSrc)) {
    copyDirRecursive(cardsSrc, path.join(DOCS_DIR, "cards"));
  }

  // 3. Copy and rewrite each style's demo HTML so relative imports work on any subpath
  const demosOut = path.join(DOCS_DIR, "demos");
  fs.mkdirSync(demosOut, { recursive: true });

  const enrichedStyles = styles.map((s) => {
    const srcHtml = path.join(REPO_ROOT, "styles", s.id, "demo/index.html");
    const srcStyleMd = path.join(REPO_ROOT, "styles", s.id, "STYLE.md");
    const outStyleDir = path.join(demosOut, s.id);
    fs.mkdirSync(outStyleDir, { recursive: true });

    if (fs.existsSync(srcHtml)) {
      let html = fs.readFileSync(srcHtml, "utf-8");
      html = html
        .replace(/from\s+["']\/core\/runtime\//g, 'from "../../runtime/')
        .replace(/from\s+["']\/node_modules\/three\/build\/three\.module\.js["']/g, 'from "../../vendor/three.module.js"');
      fs.writeFileSync(path.join(outStyleDir, "index.html"), html, "utf-8");
    }

    const styleMd = fs.existsSync(srcStyleMd) ? fs.readFileSync(srcStyleMd, "utf-8") : "";
    const hasCard = fs.existsSync(path.join(DOCS_DIR, "cards", `${s.id}.webp`));
    return { ...s, styleMd, hasCard };
  });

  // 4. Write catalog JS data
  const dataJs = `window.EXPLAINER_GALLERY_DATA = ${JSON.stringify({ stations, styles: enrichedStyles }, null, 2)};\n`;
  fs.writeFileSync(path.join(DOCS_DIR, "styles-data.js"), dataJs, "utf-8");

  // 5. Write interactive Gallery index.html
  const indexHtml = buildGalleryHtml();
  fs.writeFileSync(path.join(DOCS_DIR, "index.html"), indexHtml, "utf-8");

  console.log(`Built GitHub Pages live gallery in docs/ (${enrichedStyles.length} live demos).`);
}

function buildGalleryHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explainer Video Studio — 32 Pure-Code Motion Graphics Styles (MIT)</title>
  <link rel="icon" type="image/svg+xml" href="./logo.svg" />
  <meta name="description" content="Open-source AI Agent Skill & Plugin for Google Antigravity, Claude Code & Codex. 32 pure-code motion graphics & YouTube explainer video styles (16:9 & 9:16, $0 image API cost, MIT)." />
  <style>
    :root[data-theme="dark"] {
      --bg: #070a11;
      --surface: #0f1522;
      --surface-hover: #161f33;
      --border: rgba(148, 163, 184, 0.16);
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-bg: rgba(56, 189, 248, 0.12);
      --btn-primary: #0284c7;
    }
    :root[data-theme="light"] {
      --bg: #f6f4ef;
      --surface: #ffffff;
      --surface-hover: #fcfbf9;
      --border: rgba(15, 23, 42, 0.12);
      --text: #0f172a;
      --muted: #475569;
      --accent: #0284c7;
      --accent-bg: rgba(2, 132, 199, 0.1);
      --btn-primary: #0f172a;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      background: color-mix(in srgb, var(--bg) 82%, transparent);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 17px;
      letter-spacing: -0.02em;
    }
    .pill-badge {
      font-size: 11.5px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--accent-bg);
      color: var(--accent);
      border: 1px solid color-mix(in srgb, var(--accent) 32%, transparent);
    }
    .top-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ghost-btn {
      padding: 7px 12px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .hero {
      max-width: 1280px;
      margin: 0 auto;
      padding: 48px 24px 28px;
      text-align: center;
    }
    .hero h1 {
      font-size: clamp(32px, 5vw, 56px);
      font-weight: 900;
      letter-spacing: -0.035em;
      line-height: 1.08;
      margin: 14px 0 14px;
    }
    .hero p {
      max-width: 760px;
      margin: 0 auto 24px;
      font-size: 17px;
      line-height: 1.6;
      color: var(--muted);
    }
    .controls {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .search-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .search-input {
      width: min(540px, 100%);
      padding: 12px 18px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 14px;
      outline: none;
    }
    .search-input:focus { border-color: var(--accent); }
    .station-tabs {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 6px;
      justify-content: flex-start;
    }
    .tab {
      white-space: nowrap;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .tab.active {
      background: var(--text);
      color: var(--bg);
      border-color: var(--text);
    }
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 8px 24px 72px;
    }
    .station-section {
      margin-bottom: 44px;
    }
    .station-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
      margin-bottom: 18px;
    }
    .station-head h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 18px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      cursor: pointer;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: var(--accent);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
    }
    .thumb-wrap {
      position: relative;
      aspect-ratio: 16 / 9;
      background: #090d16;
      overflow: hidden;
    }
    .thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .play-pill {
      position: absolute;
      bottom: 10px;
      right: 10px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(8, 12, 20, 0.82);
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .card-body {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }
    .card-title { font-weight: 800; font-size: 16px; }
    .card-slug {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11.5px;
      color: var(--muted);
    }
    .card-desc {
      font-size: 13px;
      color: var(--muted);
      line-height: 1.5;
      flex: 1;
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 6px;
    }
    .swatches { display: flex; gap: 5px; }
    .swatch-dot {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      border: 1px solid rgba(128,128,128,0.35);
    }
    .copy-mini {
      padding: 5px 11px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .copy-mini:hover { background: var(--accent-bg); border-color: var(--accent); }

    /* Live 60fps Cinema Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(3, 6, 12, 0.82);
      backdrop-filter: blur(10px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: min(1140px, 100%);
      max-height: 92vh;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 32px 90px rgba(0,0,0,0.65);
    }
    .modal-header {
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .modal-stage {
      width: 100%;
      height: min(62vh, 600px);
      background: #06080d;
      border: none;
    }
    .modal-bottom {
      padding: 16px 20px;
      border-top: 1px solid var(--border);
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
    }
    .prompt-box {
      flex: 1;
      min-width: 260px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--bg);
      border: 1px solid var(--border);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12.5px;
      color: var(--text);
    }
    .primary-btn {
      padding: 10px 18px;
      border-radius: 10px;
      border: none;
      background: var(--btn-primary);
      color: #ffffff;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <span>🎬 explainer-video</span>
      <span class="pill-badge" id="top-badge">32 Styles · 100% MIT · $0 API</span>
    </div>
    <div class="top-actions">
      <button class="ghost-btn" id="lang-btn" type="button">中文 / EN</button>
      <button class="ghost-btn" id="theme-btn" type="button">☀ / ☾</button>
      <a class="ghost-btn" href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">⭐ GitHub Repo</a>
    </div>
  </header>

  <section class="hero">
    <span class="pill-badge" id="hero-kicker">BUILT FOR GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR</span>
    <h1 id="hero-title">32 Pure-Code Explainer Styles.<br/>Zero Image API Tax.</h1>
    <p id="hero-sub">Click any card to play its live 60fps deterministic animation right in your browser, switch between 16:9 YouTube and 9:16 Shorts in real time, and copy the one-line agent prompt.</p>
  </section>

  <section class="controls">
    <div class="search-row">
      <input class="search-input" id="search" type="text" placeholder="Search 32 styles: vox, dan koe, 3d globe, finance, bento, map, tier list..." />
    </div>
    <div class="station-tabs" id="tabs"></div>
  </section>

  <main class="container" id="catalog"></main>

  <div class="modal-backdrop" id="modal-bg">
    <div class="modal">
      <div class="modal-header">
        <div>
          <strong id="m-title" style="font-size:17px;"></strong>
          <span id="m-slug" class="card-slug" style="margin-left:8px;"></span>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="ghost-btn" id="m-16" type="button">16:9 YouTube</button>
          <button class="ghost-btn" id="m-9" type="button">9:16 Shorts</button>
          <button class="ghost-btn" id="m-close" type="button">✕ Close</button>
        </div>
      </div>
      <iframe class="modal-stage" id="m-frame" title="Live 60fps Style Preview"></iframe>
      <div class="modal-bottom">
        <div class="prompt-box" id="m-prompt"></div>
        <button class="primary-btn" id="m-copy" type="button">Copy Agent Prompt</button>
      </div>
    </div>
  </div>

  <script src="./styles-data.js"></script>
  <script>
    const DATA = window.EXPLAINER_GALLERY_DATA || { stations: [], styles: [] };
    const state = { lang: "en", station: "all", query: "", activeStyle: null, modalAspect: "16:9" };

    function promptFor(s, aspect = "16:9") {
      if (state.lang === "zh") {
        return \`使用 explainer-video 技能的 "\${s.id}"（\${s.titleZh}）风格，生成一支 \${aspect} 画幅的纯代码动画讲解视频，主题：\${s.demoTitleZh}（含配音对齐字幕与 -14 LUFS 音效）。\`;
      }
      return \`Make a \${aspect} explainer video in the "\${s.id}" (\${s.titleEn}) style about: \${s.demoTitleEn}.\`;
    }

    function render() {
      const zh = state.lang === "zh";
      document.getElementById("hero-title").innerHTML = zh
        ? "32 套纯代码高定讲解动效<br/>0 抽卡费 · MIT 商用免费"
        : "32 Pure-Code Explainer Styles.<br/>Zero Image API Tax.";
      document.getElementById("hero-sub").textContent = zh
        ? "点击任意卡片直接在浏览器 60fps 实时运行纯代码动画，一键切换 16:9 横屏与 9:16 竖屏，复制口令交给 Google Antigravity / Claude Code / Codex 直接出片。"
        : "Click any card to play its live 60fps deterministic animation right in your browser, switch between 16:9 YouTube and 9:16 Shorts in real time, and copy the one-line agent prompt.";

      // Tabs
      const tabs = document.getElementById("tabs");
      tabs.innerHTML = "";
      const allTab = document.createElement("button");
      allTab.className = "tab" + (state.station === "all" ? " active" : "");
      allTab.textContent = zh ? \`全部站台 (\${DATA.styles.length})\` : \`All Stations (\${DATA.styles.length})\`;
      allTab.onclick = () => { state.station = "all"; render(); };
      tabs.appendChild(allTab);

      DATA.stations.forEach((st) => {
        const b = document.createElement("button");
        b.className = "tab" + (state.station === st.id ? " active" : "");
        b.textContent = \`\${st.id.slice(0, 2)} · \${zh ? st.titleZh : st.titleEn}\`;
        b.onclick = () => { state.station = st.id; render(); };
        tabs.appendChild(b);
      });

      const q = state.query.trim().toLowerCase();
      const root = document.getElementById("catalog");
      root.innerHTML = "";

      DATA.stations.forEach((st) => {
        if (state.station !== "all" && state.station !== st.id) return;
        const matched = DATA.styles.filter((s) => {
          if (s.station !== st.id) return false;
          if (!q) return true;
          return [s.id, s.titleEn, s.titleZh, s.taglineEn, s.taglineZh, ...(s.bestForEn || []), ...(s.bestForZh || [])]
            .join(" ")
            .toLowerCase()
            .includes(q);
        });
        if (!matched.length) return;

        const sec = document.createElement("section");
        sec.className = "station-section";
        sec.innerHTML = \`
          <div class="station-head">
            <h2>\${st.id.slice(0, 2)} · \${zh ? st.titleZh : st.titleEn}</h2>
            <span class="card-slug">\${matched.length} styles</span>
          </div>
          <div class="grid"></div>
        \`;
        const grid = sec.querySelector(".grid");

        matched.forEach((s) => {
          const card = document.createElement("article");
          card.className = "card";
          const imgHtml = s.hasCard
            ? \`<img src="./cards/\${s.id}.webp" alt="\${s.titleEn}" loading="lazy" />\`
            : \`<div style="width:100%;height:100%;background:\${(s.palette && s.palette[0]) || '#0f172a'}"></div>\`;
          card.innerHTML = \`
            <div class="thumb-wrap">
              \${imgHtml}
              <span class="play-pill">▶ Live 60fps</span>
            </div>
            <div class="card-body">
              <div class="card-top">
                <span class="card-title">\${zh ? s.titleZh : s.titleEn}</span>
                <span class="card-slug">\${s.id}</span>
              </div>
              <div class="card-desc">\${zh ? s.taglineZh : s.taglineEn}</div>
              <div class="card-footer">
                <div class="swatches">
                  \${(s.palette || []).map((c) => \`<span class="swatch-dot" style="background:\${c}"></span>\`).join("")}
                </div>
                <button class="copy-mini" type="button">\${zh ? "复制口令" : "Copy Prompt"}</button>
              </div>
            </div>
          \`;

          card.querySelector(".copy-mini").onclick = (ev) => {
            ev.stopPropagation();
            navigator.clipboard.writeText(promptFor(s));
            ev.target.textContent = zh ? "✓ 已复制" : "✓ Copied";
            setTimeout(() => { ev.target.textContent = zh ? "复制口令" : "Copy Prompt"; }, 1400);
          };
          card.onclick = () => openModal(s);
          grid.appendChild(card);
        });

        root.appendChild(sec);
      });
    }

    function openModal(style) {
      state.activeStyle = style;
      state.modalAspect = "16:9";
      updateModal();
      document.getElementById("modal-bg").classList.add("open");
    }

    function updateModal() {
      const s = state.activeStyle;
      if (!s) return;
      const zh = state.lang === "zh";
      document.getElementById("m-title").textContent = zh ? s.titleZh : s.titleEn;
      document.getElementById("m-slug").textContent = s.id;
      document.getElementById("m-frame").src = \`./demos/\${s.id}/index.html?aspect=\${encodeURIComponent(state.modalAspect)}\`;
      document.getElementById("m-prompt").textContent = promptFor(s, state.modalAspect);
    }

    document.getElementById("m-close").onclick = () => {
      document.getElementById("modal-bg").classList.remove("open");
      document.getElementById("m-frame").src = "about:blank";
    };
    document.getElementById("modal-bg").onclick = (e) => {
      if (e.target.id === "modal-bg") document.getElementById("m-close").click();
    };
    document.getElementById("m-16").onclick = () => { state.modalAspect = "16:9"; updateModal(); };
    document.getElementById("m-9").onclick = () => { state.modalAspect = "9:16"; updateModal(); };
    document.getElementById("m-copy").onclick = (e) => {
      navigator.clipboard.writeText(document.getElementById("m-prompt").textContent);
      e.target.textContent = "✓ Copied!";
      setTimeout(() => { e.target.textContent = "Copy Agent Prompt"; }, 1500);
    };
    document.getElementById("lang-btn").onclick = () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      render();
      if (document.getElementById("modal-bg").classList.contains("open")) updateModal();
    };
    document.getElementById("theme-btn").onclick = () => {
      const root = document.documentElement;
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    };
    document.getElementById("search").oninput = (e) => {
      state.query = e.target.value;
      render();
    };

    render();
  </script>
</body>
</html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildGallerySite();
}
