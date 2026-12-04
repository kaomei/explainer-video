#!/usr/bin/env node
/**
 * explainer-video · scripts/build-gallery.mjs
 * Builds the standalone, subpath-safe 60fps Interactive GitHub Pages Showcase into `docs/`.
 * Rewrites `/core/runtime/` and `/node_modules/three/` imports into relative paths under `docs/`
 * so all 50 styles (2D, Three.js PBR 3D, GLSL Shaders, Hand-Drawn & Craft) play live at 60fps
 * on `https://<user>.github.io/explainer-video/` and locally!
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

  // 1. Copy runtime & Three.js into docs/runtime and docs/vendor (rewriting three-helpers.js relative path!)
  copyDirRecursive(path.join(REPO_ROOT, "core/runtime"), path.join(DOCS_DIR, "runtime"));
  fs.mkdirSync(path.join(DOCS_DIR, "vendor"), { recursive: true });
  const threeSrc = path.join(REPO_ROOT, "node_modules/three/build/three.module.js");
  const threeCore = path.join(REPO_ROOT, "node_modules/three/build/three.core.js");
  if (fs.existsSync(threeSrc)) fs.copyFileSync(threeSrc, path.join(DOCS_DIR, "vendor/three.module.js"));
  if (fs.existsSync(threeCore)) fs.copyFileSync(threeCore, path.join(DOCS_DIR, "vendor/three.core.js"));

  const threeHelpersInDocs = path.join(DOCS_DIR, "runtime/three-helpers.js");
  if (fs.existsSync(threeHelpersInDocs)) {
    const patched = fs
      .readFileSync(threeHelpersInDocs, "utf-8")
      .replace(/from\s+["']\/node_modules\/three\/build\/three\.module\.js["']/g, 'from "../vendor/three.module.js"');
    fs.writeFileSync(threeHelpersInDocs, patched, "utf-8");
  }

  // 2. Copy animated WebP cards if built
  const cardsSrc = path.join(REPO_ROOT, "assets/readme/cards");
  if (fs.existsSync(cardsSrc)) {
    fs.rmSync(path.join(DOCS_DIR, "cards"), { recursive: true, force: true });
    copyDirRecursive(cardsSrc, path.join(DOCS_DIR, "cards"));
  }

  // 3. Copy and rewrite each style's demo HTML so relative imports work on any subpath
  const demosOut = path.join(DOCS_DIR, "demos");
  fs.rmSync(demosOut, { recursive: true, force: true });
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
  const indexHtml = buildGalleryHtml(enrichedStyles.length, stations.length);
  fs.writeFileSync(path.join(DOCS_DIR, "index.html"), indexHtml, "utf-8");

  console.log(`Built GitHub Pages live gallery in docs/ (${enrichedStyles.length} live demos across ${stations.length} visual worlds).`);
}

function buildGalleryHtml(styleCount, worldCount) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explainer Video Studio — ${styleCount} Pure-Code 3D & Motion Styles (MIT)</title>
  <link rel="icon" type="image/svg+xml" href="./logo.svg" />
  <meta name="description" content="Open-source AI Agent Skill & Plugin for Google Antigravity, Claude Code & Codex. ${styleCount} pure-code 3D product launches, GLSL shaders, hand-drawn & YouTube explainer video styles (16:9 & 9:16, $0 image API cost, MIT)." />
  <style>
    :root[data-theme="dark"] {
      --bg: #060911;
      --surface: #0e1422;
      --surface-hover: #151e33;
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
      background: color-mix(in srgb, var(--bg) 84%, transparent);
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
      padding: 7px 13px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .ghost-btn.active {
      background: var(--accent);
      color: #040812;
      border-color: var(--accent);
    }
    .hero {
      max-width: 1320px;
      margin: 0 auto;
      padding: 44px 24px 24px;
      text-align: center;
    }
    .hero h1 {
      font-size: clamp(32px, 4.8vw, 56px);
      font-weight: 900;
      letter-spacing: -0.035em;
      line-height: 1.08;
      margin: 14px 0 14px;
    }
    .hero p {
      max-width: 820px;
      margin: 0 auto 22px;
      font-size: 16.5px;
      line-height: 1.6;
      color: var(--muted);
    }
    .controls {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0 24px 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .search-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
    }
    .search-input {
      width: min(560px, 100%);
      padding: 12px 18px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 14px;
      outline: none;
    }
    .search-input:focus { border-color: var(--accent); }
    .medium-pills {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .medium-pill {
      padding: 6px 13px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      color: var(--muted);
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .medium-pill.active {
      background: var(--accent-bg);
      color: var(--accent);
      border-color: var(--accent);
    }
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
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .tab.active {
      background: var(--text);
      color: var(--bg);
      border-color: var(--text);
    }
    .container {
      max-width: 1320px;
      margin: 0 auto;
      padding: 8px 24px 72px;
    }
    .station-section {
      margin-bottom: 48px;
    }
    .station-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 16px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .station-head h2 {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
      gap: 18px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .card:hover {
      transform: translateY(-3px);
      border-color: var(--accent);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.3);
    }
    .thumb-wrap {
      position: relative;
      aspect-ratio: 16 / 9;
      background: #0a0e17;
      overflow: hidden;
    }
    .thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .tech-badge {
      position: absolute;
      left: 10px;
      top: 10px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(8, 12, 22, 0.78);
      backdrop-filter: blur(8px);
      color: #7dd3fc;
      font-size: 10.5px;
      font-weight: 800;
      border: 1px solid rgba(125, 211, 252, 0.35);
      letter-spacing: 0.02em;
    }
    .play-pill {
      position: absolute;
      right: 10px;
      bottom: 10px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(8, 12, 22, 0.84);
      color: #f8fafc;
      font-size: 11px;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.2);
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
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .card-title {
      font-weight: 800;
      font-size: 15.5px;
      letter-spacing: -0.01em;
    }
    .card-slug {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--muted);
    }
    .card-desc {
      font-size: 12.8px;
      line-height: 1.48;
      color: var(--muted);
      flex: 1;
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 8px;
      border-top: 1px solid var(--border);
    }
    .swatches {
      display: flex;
      gap: 5px;
    }
    .swatch-dot {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.35);
    }
    .copy-mini {
      padding: 5px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text);
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .copy-mini:hover { border-color: var(--accent); color: var(--accent); }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(3, 6, 12, 0.84);
      backdrop-filter: blur(12px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: min(1140px, 96vw);
      height: min(840px, 92vh);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.65);
    }
    .modal-header {
      padding: 14px 20px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .modal-stage {
      flex: 1;
      width: 100%;
      border: none;
      background: #04070d;
    }
    .modal-bottom {
      padding: 14px 20px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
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
      <span class="pill-badge" id="top-badge">${styleCount} Styles · ${worldCount} Worlds · 100% MIT</span>
    </div>
    <div class="top-actions">
      <button class="ghost-btn" id="lang-btn" type="button">中文 / EN</button>
      <button class="ghost-btn" id="theme-btn" type="button">☀ / ☾</button>
      <a class="ghost-btn" href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">⭐ GitHub Repo</a>
    </div>
  </header>

  <section class="hero">
    <span class="pill-badge" id="hero-kicker">BUILT FOR GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR</span>
    <h1 id="hero-title">${styleCount} Pure-Code 3D & Explainer Films.<br/>Zero Image API Tax.</h1>
    <p id="hero-sub">From Three.js titanium laptop launches and raymarched GLSL black holes to dusty green chalkboards, Polaroid crime desks, and 9:16 kinetic Shorts — click any card to run live at 60fps.</p>
  </section>

  <section class="controls">
    <div class="search-row">
      <input class="search-input" id="search" type="text" placeholder="Search ${styleCount} styles: macbook 3d, blackhole, chalkboard, vox, lidar, vhs, tier list..." />
    </div>
    <div class="medium-pills" id="mediums"></div>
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
    const defaultLang = (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
    const state = { lang: defaultLang, station: "all", medium: "all", query: "", activeStyle: null, modalAspect: "16:9" };

    const MEDIUM_FILTERS = [
      { id: "all", en: "✨ All Styles", zh: "✨ 全部画风", match: () => true },
      { id: "3d", en: "🧊 Three.js 3D", zh: "🧊 Three.js 3D 空间", match: (s) => /three|3d|lidar|domino|macbook|iphone/i.test(s.id + " " + (s.tech || []).join(" ")) },
      { id: "shader", en: "🌈 GLSL Shaders", zh: "🌈 GLSL 着色器特效", match: (s) => /glsl|shader|aurora/i.test(s.id + " " + (s.tech || []).join(" ") + " " + s.taglineEn) },
      { id: "launch", en: "🚀 Product & SaaS Launch", zh: "🚀 产品与开源发布片", match: (s) => s.station === "01-launch" || /code-diff|arch-iso|social-thread/i.test(s.id) },
      { id: "craft", en: "✏️ Hand-Drawn & Tactile", zh: "✏️ 手绘粉笔/水彩/剪纸", match: (s) => s.station === "05-handdrawn" || /risograph|vox|corkboard/i.test(s.id) },
      { id: "retro", en: "🕹️ Retro, VHS & Pixel", zh: "🕹️ 复古 CRT/磁带/像素", match: (s) => s.station === "08-retro" },
      { id: "viral", en: "🔥 High-Retention Shorts", zh: "🔥 爆款竖屏与字卡", match: (s) => s.station === "09-minimal" || s.station === "10-viral" },
    ];

    function promptFor(s, aspect = "16:9") {
      if (state.lang === "zh") {
        return \`使用 explainer-video 技能的 "\${s.id}"（\${s.titleZh}）风格，生成一支 \${aspect} 画幅的多镜头纯代码大片，主题：\${s.demoTitleZh}（含神经配音、词级字幕与 -14 LUFS 音效）。\`;
      }
      return \`Make a \${aspect} multi-scene video in the "\${s.id}" (\${s.titleEn}) style about: \${s.demoTitleEn}.\`;
    }

    function render() {
      const zh = state.lang === "zh";
      document.getElementById("hero-title").innerHTML = zh
        ? \`\${DATA.styles.length} 套纯代码 3D 与高定大片<br/>0 抽卡费 · 10 大视觉世界 · MIT 商用免费\`
        : \`\${DATA.styles.length} Pure-Code 3D & Explainer Films.<br/>Zero Image API Tax.\`;
      document.getElementById("hero-sub").textContent = zh
        ? "涵盖 Three.js 钛金属笔记本/手机实机发布片、GLSL 黑洞着色器、激光雷达两万点云、软木板宝丽来探案、黑板粉笔手绘、多层剪纸定格与鼓点暴击字卡——点击任意卡片直接 60fps 实时运行，一键切换 16:9 / 9:16。"
        : "From Three.js titanium laptop launches and raymarched GLSL black holes to dusty green chalkboards, Polaroid crime desks, and 9:16 kinetic Shorts — click any card to run live at 60fps.";

      // Medium Quick Filters
      const medWrap = document.getElementById("mediums");
      medWrap.innerHTML = "";
      MEDIUM_FILTERS.forEach((mf) => {
        const b = document.createElement("button");
        b.className = "medium-pill" + (state.medium === mf.id ? " active" : "");
        b.textContent = zh ? mf.zh : mf.en;
        b.onclick = () => { state.medium = mf.id; state.station = "all"; render(); };
        medWrap.appendChild(b);
      });

      // Station Tabs
      const tabs = document.getElementById("tabs");
      tabs.innerHTML = "";
      const allTab = document.createElement("button");
      allTab.className = "tab" + (state.station === "all" ? " active" : "");
      allTab.textContent = zh ? \`全部世界 (\${DATA.styles.length})\` : \`All Worlds (\${DATA.styles.length})\`;
      allTab.onclick = () => { state.station = "all"; render(); };
      tabs.appendChild(allTab);

      DATA.stations.forEach((st) => {
        const b = document.createElement("button");
        b.className = "tab" + (state.station === st.id ? " active" : "");
        b.textContent = \`\${st.id.slice(0, 2)} · \${zh ? st.titleZh : st.titleEn}\`;
        b.onclick = () => { state.station = st.id; state.medium = "all"; render(); };
        tabs.appendChild(b);
      });

      const activeMedium = MEDIUM_FILTERS.find((m) => m.id === state.medium) || MEDIUM_FILTERS[0];
      const q = state.query.trim().toLowerCase();
      const root = document.getElementById("catalog");
      root.innerHTML = "";

      DATA.stations.forEach((st) => {
        if (state.station !== "all" && state.station !== st.id) return;
        const matched = DATA.styles.filter((s) => {
          if (s.station !== st.id) return false;
          if (!activeMedium.match(s)) return false;
          if (!q) return true;
          return [s.id, s.titleEn, s.titleZh, s.taglineEn, s.taglineZh, ...(s.tech || []), ...(s.bestForEn || []), ...(s.bestForZh || [])]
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
          const techTag = (s.tech && s.tech[0]) || "Pure Code";
          card.innerHTML = \`
            <div class="thumb-wrap">
              \${imgHtml}
              <span class="tech-badge">\${techTag}</span>
              <span class="play-pill">▶ \${s.duration || 20}s · 60fps</span>
            </div>
            <div class="card-body">
              <div class="card-top">
                <span class="card-title">\${String(s.order).padStart(2, "0")} · \${zh ? s.titleZh : s.titleEn}</span>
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
      document.getElementById("m-title").textContent = \`\${String(s.order).padStart(2, "0")} · \${zh ? s.titleZh : s.titleEn}\`;
      document.getElementById("m-slug").textContent = s.id;
      document.getElementById("m-16").classList.toggle("active", state.modalAspect === "16:9");
      document.getElementById("m-9").classList.toggle("active", state.modalAspect === "9:16");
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
