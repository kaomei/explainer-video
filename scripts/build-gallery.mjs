#!/usr/bin/env node
/**
 * explainer-video · scripts/build-gallery.mjs
 * Builds the Scenario-First 60fps Interactive Showcase (`docs/`) for GitHub Pages & local preview.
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

  // 5. Write interactive Scenario-First Gallery index.html
  const indexHtml = buildGalleryHtml(enrichedStyles.length, stations.length);
  fs.writeFileSync(path.join(DOCS_DIR, "index.html"), indexHtml, "utf-8");

  console.log(`Built Scenario-First live gallery in docs/ (${enrichedStyles.length} styles across ${stations.length} scenario hubs).`);
}

function buildGalleryHtml(styleCount, hubCount) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explainer Video Studio — ${styleCount} Scenario-Driven 3D & Explainer Styles (MIT)</title>
  <link rel="icon" type="image/svg+xml" href="./logo.svg" />
  <meta name="description" content="Open-source AI Agent Skill & Plugin for Google Antigravity, Claude Code & Codex. ${styleCount} pure-code video styles organized across ${hubCount} real-world creator & launch scenarios (16:9 & 9:16, $0 API cost, MIT)." />
  <style>
    :root[data-theme="dark"] {
      --bg: #050810;
      --surface: #0d1322;
      --surface-2: #131c31;
      --border: rgba(148, 163, 184, 0.16);
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-bg: rgba(56, 189, 248, 0.14);
      --btn-primary: #0284c7;
    }
    :root[data-theme="light"] {
      --bg: #f6f4ee;
      --surface: #ffffff;
      --surface-2: #f1efe8;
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
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      background: color-mix(in srgb, var(--bg) 85%, transparent);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 900;
      font-size: 17px;
      letter-spacing: -0.02em;
    }
    .pill-badge {
      font-size: 11.5px;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 999px;
      background: var(--accent-bg);
      color: var(--accent);
      border: 1px solid color-mix(in srgb, var(--accent) 34%, transparent);
    }
    .top-actions { display: flex; align-items: center; gap: 8px; }
    .ghost-btn {
      padding: 7px 13px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .ghost-btn.active {
      background: var(--accent);
      color: #040812;
      border-color: var(--accent);
    }
    .ghost-btn.audio-ready {
      border-color: #10b981;
      color: #34d399;
      background: rgba(16, 185, 129, 0.14);
    }
    .ghost-btn.audio-ready.active {
      background: #10b981;
      color: #03140c;
    }
    .hero {
      max-width: 1380px;
      margin: 0 auto;
      padding: 38px 24px 20px;
      text-align: center;
    }
    .hero h1 {
      font-size: clamp(30px, 4.4vw, 52px);
      font-weight: 900;
      letter-spacing: -0.035em;
      line-height: 1.1;
      margin: 12px 0 12px;
    }
    .hero p {
      max-width: 840px;
      margin: 0 auto 20px;
      font-size: 16px;
      line-height: 1.58;
      color: var(--muted);
    }
    .controls {
      max-width: 1380px;
      margin: 0 auto;
      padding: 0 24px 22px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .search-row { display: flex; justify-content: center; }
    .search-input {
      width: min(620px, 100%);
      padding: 13px 20px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 14px;
      outline: none;
    }
    .search-input:focus { border-color: var(--accent); }

    /* Scenario Hub Visual Selector Grid */
    .scenario-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(225px, 1fr));
      gap: 10px;
    }
    .scenario-card {
      text-align: left;
      padding: 12px 14px;
      border-radius: 14px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
    }
    .scenario-card:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
    }
    .scenario-card.active {
      background: var(--accent-bg);
      border-color: var(--accent);
      box-shadow: 0 8px 24px rgba(2, 132, 199, 0.18);
    }
    .sc-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 800;
      font-size: 13.5px;
      margin-bottom: 4px;
    }
    .sc-sub {
      font-size: 11.5px;
      color: var(--muted);
      line-height: 1.35;
    }

    .container {
      max-width: 1380px;
      margin: 0 auto;
      padding: 6px 24px 76px;
    }
    .station-section { margin-bottom: 52px; }
    .station-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 18px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .station-head h2 {
      margin: 0;
      font-size: 23px;
      font-weight: 900;
      letter-spacing: -0.02em;
    }
    /* Larger, Cinema-Scale 2-to-3 Column Cards so high-density details pop! */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(365px, 1fr));
      gap: 22px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      overflow: hidden;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: var(--accent);
      box-shadow: 0 20px 44px rgba(0, 0, 0, 0.36);
    }
    .thumb-wrap {
      position: relative;
      aspect-ratio: 16 / 9;
      background: #080c16;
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
      left: 12px;
      top: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(6, 10, 20, 0.82);
      backdrop-filter: blur(8px);
      color: #7dd3fc;
      font-size: 11px;
      font-weight: 800;
      border: 1px solid rgba(125, 211, 252, 0.38);
    }
    .play-pill {
      position: absolute;
      right: 12px;
      bottom: 12px;
      padding: 5px 11px;
      border-radius: 999px;
      background: rgba(6, 10, 20, 0.86);
      color: #f8fafc;
      font-size: 11.5px;
      font-weight: 800;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    .card-body {
      padding: 16px 18px 16px;
      display: flex;
      flex-direction: column;
      gap: 9px;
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
      font-size: 16.5px;
      letter-spacing: -0.015em;
    }
    .card-slug {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      color: var(--muted);
    }
    .card-desc {
      font-size: 13px;
      line-height: 1.5;
      color: var(--muted);
    }
    .usecase-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: auto;
      padding-top: 4px;
    }
    .usecase-chip {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 6px;
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 10px;
      margin-top: 4px;
      border-top: 1px solid var(--border);
    }
    .swatches { display: flex; gap: 5px; }
    .swatch-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.35);
    }
    .copy-mini {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--text);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .copy-mini:hover { border-color: var(--accent); color: var(--accent); }

    /* Live Preview & Audio MP4 Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(3, 6, 12, 0.86);
      backdrop-filter: blur(14px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: min(1180px, 96vw);
      height: min(860px, 92vh);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.7);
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
    .modal-stage-wrap {
      flex: 1;
      position: relative;
      background: #04070d;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .modal-stage {
      width: 100%;
      height: 100%;
      border: none;
      background: #04070d;
    }
    .modal-video {
      max-width: 100%;
      max-height: 100%;
      display: none;
      background: #000;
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
      <span class="pill-badge" id="top-badge">${styleCount} Styles · ${hubCount} Scenarios · $0 API · MIT</span>
    </div>
    <div class="top-actions">
      <button class="ghost-btn" id="lang-btn" type="button">中文 / EN</button>
      <button class="ghost-btn" id="theme-btn" type="button">☀ / ☾</button>
      <a class="ghost-btn" href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">⭐ GitHub Repo</a>
    </div>
  </header>

  <section class="hero">
    <span class="pill-badge" id="hero-kicker">GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR</span>
    <h1 id="hero-title">Pick Your Use Case. Ship Studio-Grade Video in Code.</h1>
    <p id="hero-sub">50 high-impact pure-code 3D, spatial UI, documentary & educational video styles organized by real-world creator scenarios — native 16:9 & 9:16, zero image API cost.</p>
  </section>

  <section class="controls">
    <div class="search-row">
      <input class="search-input" id="search" type="text" placeholder="Search by scenario or style: SaaS launch, Product Hunt, X thread, Wrapped, chalkboard, 3D book, crime..." />
    </div>
    <div class="scenario-grid" id="scenarios"></div>
  </section>

  <main class="container" id="catalog"></main>

  <div class="modal-backdrop" id="modal-bg">
    <div class="modal">
      <div class="modal-header">
        <div>
          <strong id="m-title" style="font-size:17px;"></strong>
          <span id="m-slug" class="card-slug" style="margin-left:8px;"></span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="ghost-btn audio-ready" id="m-mp4" type="button" style="display:none;">🔊 有声成片 MP4</button>
          <button class="ghost-btn" id="m-16" type="button">16:9 YouTube</button>
          <button class="ghost-btn" id="m-9" type="button">9:16 Shorts</button>
          <button class="ghost-btn" id="m-close" type="button">✕ Close</button>
        </div>
      </div>
      <div class="modal-stage-wrap">
        <iframe class="modal-stage" id="m-frame" title="Live 60fps Style Preview"></iframe>
        <video class="modal-video" id="m-video" controls playsinline></video>
      </div>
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
    const state = { lang: defaultLang, station: "all", query: "", activeStyle: null, modalMode: "16:9", mp4Url: null };

    const SCENARIO_META = {
      "01-product-launch": { icon: "🚀", subEn: "3D MacBook/iPhone, Spatial SaaS, Product Hunt, GitHub Repo", subZh: "SaaS 空间导览 · 3D 笔记本/手机 · Product Hunt · 开源冲星" },
      "02-viral-shorts": { icon: "🔥", subEn: "Beat Stomp Type, Viral X Threads, Wrapped, Myth-Busters", subZh: "鼓点暴击字卡 · X 神帖实锤 · 年度 Wrapped · 辟谣反转榜" },
      "03-ai-tech": { icon: "🤖", subEn: "Multi-Agent Swarms, IDE Code Diffs, CLI Launch, LLM Arena", subZh: "多智能体并发 · 代码百倍提速 · CLI 终端 · 大模型跑分" },
      "04-documentary": { icon: "🕵️", subEn: "Vox Paper, True-Crime Corkboard, CIA UV Reveal, Split Heist", subZh: "Vox 剪报 · 软木板红线探案 · 绝密紫外线 · 三屏倒计时危机" },
      "05-finance-maps": { icon: "💰", subEn: "Bloomberg Quant, 3D Globe, Naval Chokepoints, Dalio Gears", subZh: "华尔街四屏量化 · 3D 地球 · 海峡声呐 · 达利欧经济齿轮" },
      "06-science-3d": { icon: "🪐", subEn: "GLSL Black Hole, 3D Chip Teardown, 18k LiDAR, Bio Cells", subZh: "GLSL 黑洞透镜 · 算力芯片爆炸图 · 两万点云 · 显微镜细胞" },
      "07-courses-books": { icon: "🎓", subEn: "MIT Full Chalkboard, RSA Comic, 3D Book Flip, Mindmap Tour", subZh: "MIT 满版粉笔课 · 四格手绘漫 · 3D 烫金拆书 · 发光思维导图" },
      "08-creative-brand": { icon: "🎨", subEn: "Liquid Shader, Papercraft Stop-Motion, Pixel RPG, Telestrator", subZh: "液态流光宣言 · 剪纸帆船定格 · 像素闯关 · 绿茵战术画笔" },
    };

    function promptFor(s, aspect = "16:9") {
      if (state.lang === "zh") {
        return \`使用 explainer-video 技能的 "\${s.id}"（\${s.titleZh}）风格，生成一支 \${aspect} 画幅的多镜头大片，主题：\${s.demoTitleZh}（含神经配音、词级字幕与 -14 LUFS 音效）。\`;
      }
      return \`Make a \${aspect} video in the "\${s.id}" (\${s.titleEn}) style about: \${s.demoTitleEn}.\`;
    }

    function render() {
      const zh = state.lang === "zh";
      document.getElementById("hero-title").innerHTML = zh
        ? \`按真实赚钱场景选模板 · 一句话纯代码直出大片\`
        : \`Pick Your Use Case. Ship Studio-Grade Video in Code.\`;
      document.getElementById("hero-sub").textContent = zh
        ? \`8 大高变现创作场景 × \${DATA.styles.length} 套满版高密度视觉模板（产品首发、爆款竖屏、AI 教程、罪案调查、财经沙盘、宇宙拆解、满版板书拆书）—— 0 抽卡费 · 原生 16:9 & 9:16 · MIT 免费商用。\`
        : \`\${DATA.styles.length} high-impact pure-code 3D, spatial UI, documentary & educational video styles organized across 8 real-world creator scenarios — native 16:9 & 9:16, zero image API cost.\`;

      // Scenario Hub Cards
      const scGrid = document.getElementById("scenarios");
      scGrid.innerHTML = "";
      const allCard = document.createElement("button");
      allCard.type = "button";
      allCard.className = "scenario-card" + (state.station === "all" ? " active" : "");
      allCard.innerHTML = \`
        <div class="sc-top"><span>✨ \${zh ? "全部 8 大应用场景" : "All 8 Creator Scenarios"}</span><span class="card-slug">\${DATA.styles.length}</span></div>
        <div class="sc-sub">\${zh ? "浏览全部 50 套满版高吸引力纯代码大片" : "Browse all 50 high-impact pure-code video styles"}</div>
      \`;
      allCard.onclick = () => { state.station = "all"; render(); };
      scGrid.appendChild(allCard);

      DATA.stations.forEach((st) => {
        const meta = SCENARIO_META[st.id] || { icon: "🎬", subEn: "", subZh: "" };
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "scenario-card" + (state.station === st.id ? " active" : "");
        btn.innerHTML = \`
          <div class="sc-top"><span>\${meta.icon} \${zh ? st.titleZh : st.titleEn}</span><span class="card-slug">\${st.styles.length}</span></div>
          <div class="sc-sub">\${zh ? meta.subZh : meta.subEn}</div>
        \`;
        btn.onclick = () => { state.station = st.id; render(); };
        scGrid.appendChild(btn);
      });

      const q = state.query.trim().toLowerCase();
      const root = document.getElementById("catalog");
      root.innerHTML = "";

      DATA.stations.forEach((st) => {
        if (state.station !== "all" && state.station !== st.id) return;
        const matched = DATA.styles.filter((s) => {
          if (s.station !== st.id) return false;
          if (!q) return true;
          return [s.id, s.titleEn, s.titleZh, s.taglineEn, s.taglineZh, ...(s.tech || []), ...(s.bestForEn || []), ...(s.bestForZh || [])]
            .join(" ")
            .toLowerCase()
            .includes(q);
        });
        if (!matched.length) return;

        const meta = SCENARIO_META[st.id] || { icon: "🎬", subEn: "", subZh: "" };
        const sec = document.createElement("section");
        sec.className = "station-section";
        sec.innerHTML = \`
          <div class="station-head">
            <h2>\${meta.icon} \${st.id.slice(0, 2)} · \${zh ? st.titleZh : st.titleEn}</h2>
            <span class="card-slug">\${zh ? meta.subZh : meta.subEn} · \${matched.length} 套</span>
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
          const useCases = (zh ? s.bestForZh : s.bestForEn) || [];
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
              <div class="usecase-row">
                \${useCases.slice(0, 2).map((u) => \`<span class="usecase-chip">🎯 \${u}</span>\`).join("")}
              </div>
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

    async function detectLocalMp4(styleId) {
      for (const suffix of ["16x9", "9x16"]) {
        const candidate = \`../out/showcase/\${styleId}-\${suffix}.mp4\`;
        try {
          const r = await fetch(candidate, { method: "HEAD" });
          if (r.ok) return candidate;
        } catch {}
      }
      return null;
    }

    async function openModal(style) {
      state.activeStyle = style;
      state.modalMode = "16:9";
      state.mp4Url = null;
      document.getElementById("m-mp4").style.display = "none";
      updateModal();
      document.getElementById("modal-bg").classList.add("open");

      const foundMp4 = await detectLocalMp4(style.id);
      if (foundMp4 && state.activeStyle && state.activeStyle.id === style.id) {
        state.mp4Url = foundMp4;
        const btn = document.getElementById("m-mp4");
        btn.textContent = state.lang === "zh" ? "🔊 播放有声成片 MP4" : "🔊 Play Voiced MP4";
        btn.style.display = "inline-block";
      }
    }

    function updateModal() {
      const s = state.activeStyle;
      if (!s) return;
      const zh = state.lang === "zh";
      document.getElementById("m-title").textContent = \`\${String(s.order).padStart(2, "0")} · \${zh ? s.titleZh : s.titleEn}\`;
      document.getElementById("m-slug").textContent = s.id;
      document.getElementById("m-16").classList.toggle("active", state.modalMode === "16:9");
      document.getElementById("m-9").classList.toggle("active", state.modalMode === "9:16");
      document.getElementById("m-mp4").classList.toggle("active", state.modalMode === "mp4");

      const frame = document.getElementById("m-frame");
      const video = document.getElementById("m-video");
      if (state.modalMode === "mp4" && state.mp4Url) {
        frame.style.display = "none";
        frame.src = "about:blank";
        video.style.display = "block";
        video.src = state.mp4Url;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.removeAttribute("src");
        video.style.display = "none";
        frame.style.display = "block";
        const asp = state.modalMode === "9:16" ? "9:16" : "16:9";
        frame.src = \`./demos/\${s.id}/index.html?aspect=\${encodeURIComponent(asp)}\`;
      }
      const promptAspect = state.modalMode === "9:16" ? "9:16" : "16:9";
      document.getElementById("m-prompt").textContent = promptFor(s, promptAspect);
    }

    document.getElementById("m-close").onclick = () => {
      document.getElementById("modal-bg").classList.remove("open");
      document.getElementById("m-frame").src = "about:blank";
      const v = document.getElementById("m-video");
      v.pause();
      v.removeAttribute("src");
    };
    document.getElementById("modal-bg").onclick = (e) => {
      if (e.target.id === "modal-bg") document.getElementById("m-close").click();
    };
    document.getElementById("m-16").onclick = () => { state.modalMode = "16:9"; updateModal(); };
    document.getElementById("m-9").onclick = () => { state.modalMode = "9:16"; updateModal(); };
    document.getElementById("m-mp4").onclick = () => { state.modalMode = "mp4"; updateModal(); };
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
