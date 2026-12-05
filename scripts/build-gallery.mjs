#!/usr/bin/env node
/**
 * explainer-video · scripts/build-gallery.mjs
 * Builds the English-first, Western editorial design-engineering showcase (`docs/`)
 * inspired by Linear, Vercel, Stripe Press, and Criterion Collection.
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

  // 2. Copy animated WebP cards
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

  // 5. Write Gallery index.html
  const indexHtml = buildGalleryHtml(enrichedStyles.length, stations.length);
  fs.writeFileSync(path.join(DOCS_DIR, "index.html"), indexHtml, "utf-8");

  console.log(`Built editorial gallery in docs/ (${enrichedStyles.length} styles across ${stations.length} categories).`);
}

function buildGalleryHtml(styleCount, catCount) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explainer Video — Motion graphics, written in code</title>
  <link rel="icon" type="image/svg+xml" href="./logo.svg" />
  <meta name="description" content="${styleCount} deterministic film and explainer video styles for Google Antigravity, Claude Code, Codex, and Cursor. Native 16:9 and 9:16, MIT License." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root[data-theme="dark"] {
      --bg: #09090b;
      --bg-elevated: #111113;
      --bg-hover: #18181b;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(255, 255, 255, 0.18);
      --fg: #fafafa;
      --fg-secondary: #a1a1aa;
      --fg-muted: #71717a;
      --pill-active-bg: #fafafa;
      --pill-active-fg: #09090b;
      --code-bg: #0e0e11;
    }
    :root[data-theme="light"] {
      --bg: #f6f5f1;
      --bg-elevated: #ffffff;
      --bg-hover: #efede7;
      --border: rgba(20, 20, 19, 0.09);
      --border-strong: rgba(20, 20, 19, 0.22);
      --fg: #141413;
      --fg-secondary: #575651;
      --fg-muted: #8a8881;
      --pill-active-bg: #141413;
      --pill-active-fg: #f6f5f1;
      --code-bg: #efeee9;
    }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: var(--bg);
      color: var(--fg);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
      font-feature-settings: "cv02", "cv03", "cv04", "cv11";
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    a { color: inherit; text-decoration: none; }
    button, input { font-family: inherit; }

    /* Top Navigation */
    .nav {
      height: 56px;
      border-bottom: 1px solid var(--border);
      padding: 0 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1440px;
      margin: 0 auto;
    }
    .nav-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .wordmark {
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.02em;
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .wordmark-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--fg);
      display: inline-block;
    }
    .nav-meta {
      font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
      font-size: 11.5px;
      color: var(--fg-muted);
      padding-left: 14px;
      border-left: 1px solid var(--border);
    }
    .nav-right {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .nav-btn {
      height: 30px;
      padding: 0 11px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--fg-secondary);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
    }
    .nav-btn:hover {
      color: var(--fg);
      border-color: var(--border-strong);
      background: var(--bg-elevated);
    }

    /* Compact Editorial Hero — keeps film grid visible above the fold */
    .hero {
      max-width: 1440px;
      margin: 0 auto;
      padding: 44px 32px 36px;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
      gap: 48px;
      align-items: end;
      border-bottom: 1px solid var(--border);
    }
    .hero > div { min-width: 0; }
    @media (max-width: 960px) {
      .hero { grid-template-columns: minmax(0, 1fr); gap: 24px; padding: 32px 20px 28px; }
      .nav { padding: 0 20px; }
      .nav-meta { display: none; }
    }
    .eyebrow {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--fg-muted);
      margin-bottom: 14px;
    }
    .hero h1 {
      margin: 0 0 14px;
      font-size: clamp(34px, 4.2vw, 54px);
      font-weight: 600;
      letter-spacing: -0.035em;
      line-height: 1.04;
    }
    .hero h1 em {
      font-family: "Instrument Serif", Georgia, "Times New Roman", serif;
      font-style: italic;
      font-weight: 400;
      letter-spacing: -0.01em;
      padding-right: 4px;
    }
    .hero-lead {
      margin: 0;
      max-width: 640px;
      font-size: 15px;
      line-height: 1.6;
      color: var(--fg-secondary);
    }
    .quickstart-box {
      background: var(--code-bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .qs-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      color: var(--fg-muted);
    }
    .qs-cmd {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      line-height: 1.55;
      color: var(--fg);
      overflow-x: auto;
      white-space: nowrap;
    }
    .qs-cmd span { color: var(--fg-muted); user-select: none; }

    /* Single Sticky Filter Bar */
    .filter-bar-wrap {
      position: sticky;
      top: 0;
      z-index: 30;
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      background: color-mix(in srgb, var(--bg) 86%, transparent);
      border-bottom: 1px solid var(--border);
    }
    .filter-bar {
      max-width: 1440px;
      margin: 0 auto;
      padding: 10px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    @media (max-width: 960px) {
      .filter-bar { padding: 10px 20px; flex-direction: column; align-items: stretch; }
    }
    .tabs {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .tabs::-webkit-scrollbar { display: none; }
    .tab {
      white-space: nowrap;
      height: 30px;
      padding: 0 12px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--fg-secondary);
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: color 0.14s ease, background 0.14s ease;
    }
    .tab:hover { color: var(--fg); background: var(--bg-hover); }
    .tab.active {
      background: var(--pill-active-bg);
      color: var(--pill-active-fg);
      font-weight: 600;
    }
    .tab-count {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 10.5px;
      opacity: 0.65;
    }
    .search-wrap {
      position: relative;
      display: flex;
      align-items: center;
      min-width: 230px;
    }
    .search-input {
      width: 100%;
      height: 30px;
      padding: 0 28px 0 11px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--fg);
      font-size: 12.5px;
      outline: none;
      transition: border-color 0.14s ease;
    }
    .search-input::placeholder { color: var(--fg-muted); }
    .search-input:focus { border-color: var(--border-strong); }
    .kbd-hint {
      position: absolute;
      right: 8px;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 10.5px;
      color: var(--fg-muted);
      border: 1px solid var(--border);
      border-radius: 4px;
      padding: 0 5px;
      line-height: 16px;
      pointer-events: none;
    }

    /* Main Film Grid */
    .main {
      max-width: 1440px;
      margin: 0 auto;
      padding: 32px 32px 96px;
    }
    @media (max-width: 960px) { .main { padding: 24px 20px 72px; } }
    .section {
      margin-bottom: 56px;
    }
    .section-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .section-title-group {
      display: flex;
      align-items: baseline;
      gap: 12px;
      flex-wrap: wrap;
    }
    .section-num {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      color: var(--fg-muted);
    }
    .section-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .section-sub {
      font-size: 13px;
      color: var(--fg-muted);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 30px 24px;
    }
    @media (max-width: 1120px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 680px)  { .grid { grid-template-columns: 1fr; } }

    .film-card {
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .frame {
      position: relative;
      aspect-ratio: 16 / 9;
      border-radius: 8px;
      overflow: hidden;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      transition: border-color 0.18s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .film-card:hover .frame {
      border-color: var(--border-strong);
      transform: translateY(-2px);
    }
    .frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .hover-badge {
      position: absolute;
      right: 10px;
      bottom: 10px;
      padding: 4px 9px;
      border-radius: 5px;
      background: rgba(9, 9, 11, 0.82);
      backdrop-filter: blur(8px);
      color: #fafafa;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      opacity: 0;
      transform: translateY(3px);
      transition: opacity 0.16s ease, transform 0.16s ease;
    }
    .film-card:hover .hover-badge {
      opacity: 1;
      transform: translateY(0);
    }
    .meta-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .meta-left {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
    }
    .film-num {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11.5px;
      color: var(--fg-muted);
      flex-shrink: 0;
    }
    .film-title {
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--fg);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .copy-inline {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      color: var(--fg-muted);
      background: transparent;
      border: none;
      padding: 2px 0;
      cursor: pointer;
      flex-shrink: 0;
      transition: color 0.14s ease;
    }
    .film-card:hover .copy-inline { color: var(--fg); }
    .film-tagline {
      margin: 0;
      font-size: 13px;
      line-height: 1.48;
      color: var(--fg-secondary);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* Footer */
    .footer {
      border-top: 1px solid var(--border);
      padding: 28px 32px;
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 12.5px;
      color: var(--fg-muted);
    }

    /* Screening Room Modal */
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(5, 5, 7, 0.84);
      backdrop-filter: blur(14px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .backdrop.open { display: flex; }
    .dialog {
      width: min(1160px, 96vw);
      height: min(840px, 92vh);
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 32px 96px rgba(0, 0, 0, 0.72);
    }
    .dialog-top {
      height: 52px;
      padding: 0 18px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .dialog-title-wrap {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 0;
    }
    .dialog-title {
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
    }
    .dialog-slug {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11.5px;
      color: var(--fg-muted);
    }
    .seg-group {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .seg-btn {
      height: 28px;
      padding: 0 10px;
      border-radius: 5px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--fg-secondary);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
    }
    .seg-btn:hover { color: var(--fg); border-color: var(--border-strong); }
    .seg-btn.active {
      background: var(--pill-active-bg);
      color: var(--pill-active-fg);
      border-color: var(--pill-active-bg);
    }
    .stage-area {
      flex: 1;
      position: relative;
      background: #050507;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .stage-iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #050507;
    }
    .stage-video {
      max-width: 100%;
      max-height: 100%;
      display: none;
      background: #000;
    }
    .stage-spec {
      display: none;
      width: 100%;
      height: 100%;
      overflow-y: auto;
      padding: 28px 36px;
      background: var(--bg);
      color: var(--fg-secondary);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12.5px;
      line-height: 1.65;
      white-space: pre-wrap;
    }
    .dialog-bottom {
      padding: 12px 18px;
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--bg);
    }
    .prompt-input {
      flex: 1;
      height: 36px;
      padding: 0 12px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--fg);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      outline: none;
    }
    .prompt-input:focus { border-color: var(--border-strong); }
    .action-btn {
      height: 36px;
      padding: 0 16px;
      border-radius: 6px;
      border: none;
      background: var(--pill-active-bg);
      color: var(--pill-active-fg);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <header class="nav">
    <div class="nav-left">
      <a class="wordmark" href="./">
        <span class="wordmark-dot"></span>
        <span>explainer-video</span>
      </a>
      <span class="nav-meta" id="nav-meta">${styleCount} styles · 16:9 &amp; 9:16 · MIT</span>
    </div>
    <div class="nav-right">
      <button class="nav-btn" id="lang-btn" type="button">中文</button>
      <button class="nav-btn" id="theme-btn" type="button">Light</button>
      <a class="nav-btn" href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
  </header>

  <section class="hero">
    <div>
      <div class="eyebrow" id="hero-eyebrow">OPEN-SOURCE SKILL FOR GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR</div>
      <h1 id="hero-h1">Motion graphics, <em>written in code.</em></h1>
      <p class="hero-lead" id="hero-lead">Fifty deterministic film and explainer styles for your coding agent — from 3D hardware launches and spatial interfaces to newsprint investigations, university chalkboards, and raymarched shaders.</p>
    </div>
    <div class="quickstart-box">
      <div class="qs-top">
        <span id="qs-label">QUICKSTART</span>
        <button class="copy-inline" id="qs-copy" type="button">Copy</button>
      </div>
      <div class="qs-cmd" id="qs-cmd"><span>$ </span>git clone https://github.com/kaomei/explainer-video &amp;&amp; agy plugin install ./explainer-video</div>
    </div>
  </section>

  <div class="filter-bar-wrap">
    <div class="filter-bar">
      <div class="tabs" id="tabs"></div>
      <div class="search-wrap">
        <input class="search-input" id="search" type="text" placeholder="Filter styles..." />
        <span class="kbd-hint">/</span>
      </div>
    </div>
  </div>

  <main class="main" id="catalog"></main>

  <footer class="footer">
    <span id="footer-left">explainer-video · Released under the MIT License.</span>
    <span><a href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">github.com/kaomei/explainer-video ↗</a></span>
  </footer>

  <div class="backdrop" id="modal-bg">
    <div class="dialog">
      <div class="dialog-top">
        <div class="dialog-title-wrap">
          <span class="dialog-title" id="m-title"></span>
          <span class="dialog-slug" id="m-slug"></span>
        </div>
        <div class="seg-group">
          <button class="seg-btn" id="m-mp4" type="button" style="display:none;">Sound Film</button>
          <button class="seg-btn" id="m-16" type="button">16:9</button>
          <button class="seg-btn" id="m-9" type="button">9:16</button>
          <button class="seg-btn" id="m-spec" type="button">STYLE.md</button>
          <button class="seg-btn" id="m-close" type="button">Esc</button>
        </div>
      </div>
      <div class="stage-area">
        <iframe class="stage-iframe" id="m-frame" title="Live 60fps Preview"></iframe>
        <video class="stage-video" id="m-video" controls playsinline></video>
        <pre class="stage-spec" id="m-spec-view"></pre>
      </div>
      <div class="dialog-bottom">
        <input class="prompt-input" id="m-prompt" type="text" spellcheck="false" />
        <button class="action-btn" id="m-copy" type="button">Copy prompt</button>
      </div>
    </div>
  </div>

  <script src="./styles-data.js"></script>
  <script>
    const DATA = window.EXPLAINER_GALLERY_DATA || { stations: [], styles: [] };
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    // Strictly English-first by default for international presentation
    const state = {
      lang: urlLang === "zh" ? "zh" : "en",
      station: "all",
      query: "",
      activeStyle: null,
      modalMode: "16:9",
      mp4Url: null,
    };

    const CATEGORY_SUBS = {
      "01-product-launch": {
        en: "SaaS walkthroughs, 3D hardware reveals, launch reels, and repository ship videos.",
        zh: "桌面与移动端三维实机揭幕、空间界面导览与开源发布短片。",
      },
      "02-viral-shorts": {
        en: "Beat-synced typography, thread breakdowns, rankings, and annual data recaps.",
        zh: "节拍撞色排印、长帖对话拆解、动态排名与年度数据盘点。",
      },
      "03-ai-tech": {
        en: "Multi-agent topologies, code diffs, frosted CLI demos, and frontier benchmarks.",
        zh: "多智能体协同拓扑、代码性能演进、终端演示与模型评测。",
      },
      "04-documentary": {
        en: "Halftone newsprint, evidence corkboards, archival dossiers, and synchronized timelines.",
        zh: "报刊网点剪贴、调查证据板、解密档案与多画面同步时间轴。",
      },
      "05-finance-maps": {
        en: "Institutional quant desks, maritime corridors, cashflow flywheels, and macro cycles.",
        zh: "量化行情终端、跨洋航道海图、桑基现金流与宏观经济齿轮。",
      },
      "06-science-3d": {
        en: "Raymarched shaders, 3D silicon teardowns, LiDAR surveys, and cellular microscopy.",
        zh: "黑洞引力透镜着色器、三维芯片拆解、激光点云与显微视野。",
      },
      "07-courses-books": {
        en: "University chalkboards, sketchnotes, 3D hardcover book notes, and visual essays.",
        zh: "大学课堂彩色粉笔板书、四格手绘笔记、三维精装拆书与视觉随笔。",
      },
      "08-creative-brand": {
        en: "Liquid wavefields, cut-paper stop motion, Swiss grids, pixel quests, and pitch boards.",
        zh: "流体干涉着色器、多层剪纸定格、瑞士国际主义网格与战术复盘。",
      },
    };

    function promptFor(s, aspect = "16:9") {
      if (state.lang === "zh") {
        return \`用 explainer-video 的 \${s.id}（\${s.titleZh}）风格制作一支 \${aspect} 短片，主题：\${s.demoTitleZh}\`;
      }
      return \`Make a \${aspect} film in the \${s.titleEn} (\${s.id}) style about: \${s.demoTitleEn}\`;
    }

    function render() {
      const zh = state.lang === "zh";
      document.documentElement.lang = zh ? "zh-CN" : "en";
      document.getElementById("lang-btn").textContent = zh ? "EN" : "中文";
      document.getElementById("hero-eyebrow").textContent = zh
        ? "开源智能体影像技能  ·  适配 GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR"
        : "OPEN-SOURCE SKILL FOR GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX · CURSOR";
      document.getElementById("hero-h1").innerHTML = zh
        ? "动态影像，<em>由代码书写。</em>"
        : "Motion graphics, <em>written in code.</em>";
      document.getElementById("hero-lead").textContent = zh
        ? \`为编程智能体打造的 \${DATA.styles.length} 种确定性短片与讲解风格——涵盖三维硬件发布、空间毛玻璃界面、报刊调查档案、大学黑板推演与实时片元着色器。选定风格、输入文稿，直接导出 1080p 成片。\`
        : \`Fifty deterministic film and explainer styles for your coding agent — from 3D hardware launches and spatial interfaces to newsprint investigations, university chalkboards, and raymarched shaders.\`;
      document.getElementById("search").placeholder = zh ? "搜索风格或关键词..." : "Filter styles...";

      // Tabs
      const tabs = document.getElementById("tabs");
      tabs.innerHTML = "";
      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "tab" + (state.station === "all" ? " active" : "");
      allBtn.innerHTML = \`<span>\${zh ? "全部" : "All"}</span><span class="tab-count">\${DATA.styles.length}</span>\`;
      allBtn.onclick = () => { state.station = "all"; render(); };
      tabs.appendChild(allBtn);

      DATA.stations.forEach((st) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "tab" + (state.station === st.id ? " active" : "");
        b.innerHTML = \`<span>\${zh ? st.titleZh : st.titleEn}</span><span class="tab-count">\${st.styles.length}</span>\`;
        b.onclick = () => { state.station = st.id; render(); };
        tabs.appendChild(b);
      });

      // Catalog Sections
      const q = state.query.trim().toLowerCase();
      const root = document.getElementById("catalog");
      root.innerHTML = "";

      DATA.stations.forEach((st, idx) => {
        if (state.station !== "all" && state.station !== st.id) return;
        const matched = DATA.styles.filter((s) => {
          if (s.station !== st.id) return false;
          if (!q) return true;
          return [s.id, s.titleEn, s.titleZh, s.taglineEn, s.taglineZh, ...(s.tech || []), ...(s.bestForEn || [])]
            .join(" ")
            .toLowerCase()
            .includes(q);
        });
        if (!matched.length) return;

        const sub = CATEGORY_SUBS[st.id] ? (zh ? CATEGORY_SUBS[st.id].zh : CATEGORY_SUBS[st.id].en) : "";
        const sec = document.createElement("section");
        sec.className = "section";
        sec.id = st.id;
        sec.innerHTML = \`
          <div class="section-header">
            <div class="section-title-group">
              <span class="section-num">\${String(idx + 1).padStart(2, "0")}</span>
              <h2 class="section-title">\${zh ? st.titleZh : st.titleEn}</h2>
              <span class="section-sub">\${sub}</span>
            </div>
            <span class="section-num">\${matched.length}</span>
          </div>
          <div class="grid"></div>
        \`;
        const grid = sec.querySelector(".grid");

        matched.forEach((s) => {
          const card = document.createElement("article");
          card.className = "film-card";
          const imgHtml = s.hasCard
            ? \`<img src="./cards/\${s.id}.webp" alt="\${s.titleEn}" loading="lazy" />\`
            : \`<div style="width:100%;height:100%;background:#111113"></div>\`;
          const durStr = \`0:\${String(s.duration || 20).padStart(2, "0")}\`;
          card.innerHTML = \`
            <div class="frame">
              \${imgHtml}
              <span class="hover-badge">▶ \${zh ? "实时预览" : "Preview"} · \${durStr}</span>
            </div>
            <div class="meta-row">
              <div class="meta-left">
                <span class="film-num">\${String(s.order).padStart(2, "0")}</span>
                <span class="film-title">\${zh ? s.titleZh : s.titleEn}</span>
              </div>
              <button class="copy-inline" type="button">\${zh ? "复制指令" : "Copy prompt"}</button>
            </div>
            <p class="film-tagline">\${zh ? s.taglineZh : s.taglineEn}</p>
          \`;

          card.querySelector(".copy-inline").onclick = (ev) => {
            ev.stopPropagation();
            navigator.clipboard.writeText(promptFor(s));
            ev.target.textContent = zh ? "已复制" : "Copied";
            setTimeout(() => { ev.target.textContent = zh ? "复制指令" : "Copy prompt"; }, 1400);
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
      document.getElementById("m-prompt").value = promptFor(style, "16:9");
      updateModal();
      document.getElementById("modal-bg").classList.add("open");

      const foundMp4 = await detectLocalMp4(style.id);
      if (foundMp4 && state.activeStyle && state.activeStyle.id === style.id) {
        state.mp4Url = foundMp4;
        const btn = document.getElementById("m-mp4");
        btn.textContent = state.lang === "zh" ? "有声样片" : "Sound Film";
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
      document.getElementById("m-spec").classList.toggle("active", state.modalMode === "spec");
      document.getElementById("m-copy").textContent = zh ? "复制指令" : "Copy prompt";

      const frame = document.getElementById("m-frame");
      const video = document.getElementById("m-video");
      const spec = document.getElementById("m-spec-view");

      if (state.modalMode === "mp4" && state.mp4Url) {
        frame.style.display = "none";
        frame.src = "about:blank";
        spec.style.display = "none";
        video.style.display = "block";
        video.src = state.mp4Url;
        video.play().catch(() => {});
      } else if (state.modalMode === "spec") {
        frame.style.display = "none";
        frame.src = "about:blank";
        video.pause();
        video.style.display = "none";
        spec.style.display = "block";
        spec.textContent = s.styleMd || "";
      } else {
        video.pause();
        video.removeAttribute("src");
        video.style.display = "none";
        spec.style.display = "none";
        frame.style.display = "block";
        const asp = state.modalMode === "9:16" ? "9:16" : "16:9";
        frame.src = \`./demos/\${s.id}/index.html?aspect=\${encodeURIComponent(asp)}\`;
        document.getElementById("m-prompt").value = promptFor(s, asp);
      }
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
    document.getElementById("m-spec").onclick = () => { state.modalMode = "spec"; updateModal(); };
    document.getElementById("m-copy").onclick = (e) => {
      navigator.clipboard.writeText(document.getElementById("m-prompt").value);
      e.target.textContent = state.lang === "zh" ? "已复制" : "Copied";
      setTimeout(() => { e.target.textContent = state.lang === "zh" ? "复制指令" : "Copy prompt"; }, 1400);
    };
    document.getElementById("qs-copy").onclick = (e) => {
      navigator.clipboard.writeText("git clone https://github.com/kaomei/explainer-video && agy plugin install ./explainer-video");
      e.target.textContent = state.lang === "zh" ? "已复制" : "Copied";
      setTimeout(() => { e.target.textContent = "Copy"; }, 1400);
    };
    document.getElementById("lang-btn").onclick = () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      render();
      if (document.getElementById("modal-bg").classList.contains("open")) updateModal();
    };
    document.getElementById("theme-btn").onclick = (e) => {
      const root = document.documentElement;
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      e.target.textContent = next === "dark" ? "Light" : "Dark";
    };
    document.getElementById("search").oninput = (e) => {
      state.query = e.target.value;
      render();
    };
    window.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        document.getElementById("search").focus();
      } else if (e.key === "Escape" && document.getElementById("modal-bg").classList.contains("open")) {
        document.getElementById("m-close").click();
      }
    });

    render();
  </script>
</body>
</html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  buildGallerySite();
}
