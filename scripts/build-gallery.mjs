#!/usr/bin/env node
/**
 * explainer-video · scripts/build-gallery.mjs
 * Builds the Silicon Valley Design-Engineering Showcase (`docs/index.html`)
 * modeled after Framer Marketplace, Vercel Templates, Linear, and 21st.dev:
 * - Precision SVG iconography (zero emoji clutter)
 * - Split Hero with Tabbed CLI Switcher + Live 60fps Interactive Stage
 * - Sticky Left Sidebar Navigation + Continuous Zero-Gap Grid (desktop) / Sleek Pill Bar (narrow)
 * - 6px Machined Inset-Bezel Cards with zero redundant numbering
 * - macOS/Linear Segmented Controls in the Screening Room Modal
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

  for (const rtFile of ["runtime/three-helpers.js", "runtime/physical-world.js"]) {
    const absRt = path.join(DOCS_DIR, rtFile);
    if (fs.existsSync(absRt)) {
      const patched = fs
        .readFileSync(absRt, "utf-8")
        .replace(/from\s+["']\/node_modules\/three\/build\/three\.module\.js["']/g, 'from "../vendor/three.module.js"');
      fs.writeFileSync(absRt, patched, "utf-8");
    }
  }

  // 2. Copy animated WebP cards + README covers/station banners for global Pages/Camo delivery
  const cardsSrc = path.join(REPO_ROOT, "assets/readme/cards");
  if (fs.existsSync(cardsSrc)) {
    fs.rmSync(path.join(DOCS_DIR, "cards"), { recursive: true, force: true });
    copyDirRecursive(cardsSrc, path.join(DOCS_DIR, "cards"));
  }
  const readmeDocsDir = path.join(DOCS_DIR, "readme");
  fs.rmSync(readmeDocsDir, { recursive: true, force: true });
  fs.mkdirSync(readmeDocsDir, { recursive: true });
  for (const coverFile of ["cover-en-dark.webp", "cover-en-light.webp", "cover-zh-dark.webp", "cover-zh-light.webp"]) {
    const srcCover = path.join(REPO_ROOT, "assets/readme", coverFile);
    if (fs.existsSync(srcCover)) fs.copyFileSync(srcCover, path.join(readmeDocsDir, coverFile));
  }
  const stationsSrc = path.join(REPO_ROOT, "assets/readme/stations");
  if (fs.existsSync(stationsSrc)) {
    copyDirRecursive(stationsSrc, path.join(readmeDocsDir, "stations"));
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
        .replace(/["']\/node_modules\/three\/build\/three\.module\.js["']/g, '"../../vendor/three.module.js"');
      fs.writeFileSync(path.join(outStyleDir, "index.html"), html, "utf-8");
    }

    const styleMd = fs.existsSync(srcStyleMd) ? fs.readFileSync(srcStyleMd, "utf-8") : "";
    const hasCard = fs.existsSync(path.join(DOCS_DIR, "cards", `${s.id}.webp`));
    return { ...s, styleMd, hasCard };
  });

  // 3b. Copy trailer/index.html into docs/trailer/index.html if present
  const trailerSrc = path.join(REPO_ROOT, "trailer/index.html");
  if (fs.existsSync(trailerSrc)) {
    const trailerOutDir = path.join(DOCS_DIR, "trailer");
    fs.mkdirSync(trailerOutDir, { recursive: true });
    let tHtml = fs.readFileSync(trailerSrc, "utf-8");
    tHtml = tHtml
      .replace(/from\s+["']\/core\/runtime\//g, 'from "../runtime/')
      .replace(/from\s+["']\/node_modules\/three\/build\/three\.module\.js["']/g, 'from "../vendor/three.module.js"');
    fs.writeFileSync(path.join(trailerOutDir, "index.html"), tHtml, "utf-8");
  }

  // 4. Write catalog JS data
  const dataJs = `window.EXPLAINER_GALLERY_DATA = ${JSON.stringify({ stations, styles: enrichedStyles }, null, 2)};\n`;
  fs.writeFileSync(path.join(DOCS_DIR, "styles-data.js"), dataJs, "utf-8");

  // 5. Write Gallery index.html
  const indexHtml = buildGalleryHtml(enrichedStyles.length);
  fs.writeFileSync(path.join(DOCS_DIR, "index.html"), indexHtml, "utf-8");

  console.log(`Built Silicon Valley app-shell gallery in docs/ (${enrichedStyles.length} styles).`);
}

function buildGalleryHtml(styleCount) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Explainer Video — Code-driven motion graphics for AI agents</title>
  <link rel="icon" type="image/svg+xml" href="./logo.svg" />
  <meta name="description" content="${styleCount} deterministic film and motion-graphics templates for Google Antigravity, Claude Code, Codex, and Cursor. Native 16:9 and 9:16, MIT License." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root[data-theme="dark"] {
      --bg: #09090b;
      --bg-subtle: #0e0e11;
      --card: #111114;
      --card-hover: #16161a;
      --seg-bg: #141418;
      --seg-active: #27272d;
      --border: rgba(255, 255, 255, 0.075);
      --border-hover: rgba(255, 255, 255, 0.16);
      --ring: rgba(255, 255, 255, 0.04);
      --fg: #fafafa;
      --fg-secondary: #a1a1aa;
      --fg-muted: #71717a;
      --primary-bg: #fafafa;
      --primary-fg: #09090b;
      --dot: #10b981;
      --hero-glow: radial-gradient(ellipse 70% 50% at 50% -10%, rgba(120, 119, 198, 0.14), transparent);
    }
    :root[data-theme="light"] {
      --bg: #f8f7f4;
      --bg-subtle: #f1f0ec;
      --card: #ffffff;
      --card-hover: #fcfbf9;
      --seg-bg: #ebe9e3;
      --seg-active: #ffffff;
      --border: rgba(20, 20, 19, 0.085);
      --border-hover: rgba(20, 20, 19, 0.2);
      --ring: rgba(20, 20, 19, 0.03);
      --fg: #141413;
      --fg-secondary: #575651;
      --fg-muted: #8a8881;
      --primary-bg: #141413;
      --primary-fg: #f8f7f4;
      --dot: #059669;
      --hero-glow: radial-gradient(ellipse 70% 50% at 50% -10%, rgba(20, 20, 19, 0.04), transparent);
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
      overflow-x: hidden;
    }
    a { color: inherit; text-decoration: none; }
    button, input { font-family: inherit; }

    /* Sticky Floating Header */
    .topbar-wrap {
      position: sticky;
      top: 0;
      z-index: 50;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      background: color-mix(in srgb, var(--bg) 82%, transparent);
      border-bottom: 1px solid var(--border);
    }
    .topbar {
      max-width: 1400px;
      margin: 0 auto;
      height: 56px;
      padding: 0 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }
    .brand-mark {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      background: var(--primary-bg);
      color: var(--primary-fg);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .brand-tag {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      font-weight: 500;
      color: var(--fg-muted);
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .icon-btn {
      height: 32px;
      padding: 0 10px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg-secondary);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.15s ease;
    }
    .icon-btn:hover {
      color: var(--fg);
      border-color: var(--border-hover);
    }
    .gh-btn {
      height: 32px;
      padding: 0 12px;
      border-radius: 7px;
      background: var(--primary-bg);
      color: var(--primary-fg);
      font-size: 12px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: opacity 0.15s ease;
    }
    .gh-btn:hover { opacity: 0.9; }

    /* Split Studio Hero */
    .hero-section {
      background-image: var(--hero-glow);
      border-bottom: 1px solid var(--border);
    }
    .hero {
      max-width: 1400px;
      margin: 0 auto;
      padding: 48px 28px 44px;
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      gap: 44px;
      align-items: center;
    }
    .hero-copy { min-width: 0; }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 11px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--card);
      font-size: 12px;
      font-weight: 500;
      color: var(--fg-secondary);
      margin-bottom: 18px;
    }
    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--dot);
      box-shadow: 0 0 8px var(--dot);
    }
    .hero h1 {
      margin: 0 0 14px;
      font-size: clamp(32px, 3.8vw, 50px);
      font-weight: 600;
      letter-spacing: -0.035em;
      line-height: 1.06;
    }
    .hero h1 em {
      font-family: "Instrument Serif", Georgia, serif;
      font-style: italic;
      font-weight: 400;
      letter-spacing: -0.01em;
    }
    .hero-desc {
      margin: 0 0 24px;
      max-width: 540px;
      font-size: 15px;
      line-height: 1.6;
      color: var(--fg-secondary);
    }

    /* Shadcn / Vercel Tabbed CLI Box */
    .cli-card {
      max-width: 520px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
    .cli-tabs {
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 6px 8px;
      border-bottom: 1px solid var(--border);
      background: var(--bg-subtle);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .cli-tabs::-webkit-scrollbar { display: none; }
    .cli-tab {
      padding: 4px 10px;
      border-radius: 5px;
      border: none;
      background: transparent;
      color: var(--fg-muted);
      font-size: 11.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.14s ease;
    }
    .cli-tab:hover { color: var(--fg); }
    .cli-tab.active {
      background: var(--card);
      color: var(--fg);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
    }
    .cli-body {
      padding: 11px 12px 11px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .cli-code {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      color: var(--fg);
      white-space: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .cli-code::-webkit-scrollbar { display: none; }
    .cli-code .prompt-sym { color: var(--fg-muted); margin-right: 8px; user-select: none; }
    .copy-icon-btn {
      width: 28px;
      height: 28px;
      flex-shrink: 0;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--fg-secondary);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.14s ease;
    }
    .copy-icon-btn:hover { color: var(--fg); border-color: var(--border-hover); }

    /* Interactive Live Repo -> 3D Film Bar & Trailer Trigger */
    .repo-try-bar {
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-width: 520px;
    }
    .repo-input-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .repo-input-wrap {
      flex: 1;
      min-width: 190px;
      height: 36px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--card);
      display: flex;
      align-items: center;
      padding: 0 10px;
      gap: 7px;
      transition: border-color 0.15s ease;
    }
    .repo-input-wrap:focus-within { border-color: var(--border-hover); }
    .repo-gh-icon { color: var(--fg-muted); flex-shrink: 0; }
    .repo-input {
      flex: 1;
      min-width: 0;
      border: none;
      background: transparent;
      color: var(--fg);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      outline: none;
    }
    .repo-input::placeholder { color: var(--fg-muted); }
    .repo-go-btn {
      height: 36px;
      padding: 0 13px;
      border-radius: 8px;
      border: none;
      background: var(--primary-bg);
      color: var(--primary-fg);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 0.15s ease;
    }
    .repo-go-btn:hover { opacity: 0.9; }
    .trailer-btn {
      height: 36px;
      padding: 0 13px;
      border-radius: 8px;
      border: 1px solid var(--border-hover);
      background: var(--bg-subtle);
      color: var(--fg);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      transition: all 0.15s ease;
    }
    .trailer-btn:hover { background: var(--card-hover); border-color: var(--fg-muted); }
    .repo-presets {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 11px;
      color: var(--fg-muted);
    }
    .repo-chip {
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--fg-secondary);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .repo-chip:hover { color: var(--fg); border-color: var(--border-hover); background: var(--bg-subtle); }

    /* Right Hero Live 60fps Stage */
    .hero-stage-card {
      min-width: 0;
      border-radius: 14px;
      padding: 6px;
      background: var(--card);
      border: 1px solid var(--border);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28), 0 0 0 1px var(--ring);
    }
    .hero-stage-viewport {
      position: relative;
      aspect-ratio: 16 / 9;
      border-radius: 9px;
      overflow: hidden;
      background: #060609;
    }
    .hero-stage-viewport iframe {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
      pointer-events: none;
    }
    .hero-stage-bar {
      padding: 8px 6px 2px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .stage-pills {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .stage-pills::-webkit-scrollbar { display: none; }
    .stage-pill {
      padding: 4px 9px;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: var(--fg-muted);
      font-size: 11.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.14s ease;
    }
    .stage-pill:hover { color: var(--fg); }
    .stage-pill.active {
      background: var(--seg-bg);
      color: var(--fg);
    }
    .stage-expand {
      font-size: 11.5px;
      font-weight: 500;
      color: var(--fg-muted);
      background: transparent;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 6px;
    }
    .stage-expand:hover { color: var(--fg); }

    /* App-Shell Workspace: Left Sticky Sidebar + Right Continuous Grid */
    .workspace {
      max-width: 1400px;
      margin: 0 auto;
      padding: 32px 28px 96px;
      display: grid;
      grid-template-columns: 228px minmax(0, 1fr);
      gap: 36px;
      align-items: start;
    }
    .sidebar {
      position: sticky;
      top: 76px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .search-box {
      position: relative;
      display: flex;
      align-items: center;
    }
    .search-svg {
      position: absolute;
      left: 10px;
      color: var(--fg-muted);
      pointer-events: none;
    }
    .search-input {
      width: 100%;
      height: 34px;
      padding: 0 28px 0 32px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font-size: 12.5px;
      outline: none;
      transition: border-color 0.15s ease;
    }
    .search-input::placeholder { color: var(--fg-muted); }
    .search-input:focus { border-color: var(--border-hover); }
    .kbd-slash {
      position: absolute;
      right: 8px;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 10.5px;
      color: var(--fg-muted);
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      border-radius: 4px;
      padding: 0 5px;
      line-height: 16px;
      pointer-events: none;
    }
    .nav-group-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--fg-muted);
      padding: 0 10px;
      margin-bottom: 4px;
    }
    .side-nav {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .side-link {
      width: 100%;
      height: 33px;
      padding: 0 10px;
      border-radius: 7px;
      border: none;
      background: transparent;
      color: var(--fg-secondary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      text-align: left;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .side-link:hover {
      background: var(--bg-subtle);
      color: var(--fg);
    }
    .side-link.active {
      background: var(--seg-bg);
      color: var(--fg);
      font-weight: 600;
    }
    .side-count {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11px;
      color: var(--fg-muted);
    }

    /* Content Area Header & Continuous 3-Column Bezel Grid */
    .content-head {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
      min-height: 28px;
    }
    .content-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: -0.015em;
    }
    .content-sub {
      font-size: 13px;
      color: var(--fg-muted);
      margin-left: 10px;
      font-weight: 400;
    }
    .result-count {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11.5px;
      color: var(--fg-muted);
      flex-shrink: 0;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    /* Signature 6px Machined Inset-Bezel Card (Framer / 21st.dev style) */
    .bezel-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 6px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.18s ease, background 0.18s ease, box-shadow 0.2s ease;
    }
    .bezel-card:hover {
      background: var(--card-hover);
      border-color: var(--border-hover);
      transform: translateY(-2px);
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.22);
    }
    .thumb {
      position: relative;
      aspect-ratio: 16 / 9;
      border-radius: 8px;
      overflow: hidden;
      background: var(--bg-subtle);
    }
    .thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .bezel-card:hover .thumb img {
      transform: scale(1.02);
    }
    .play-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(9, 9, 11, 0.55) 0%, transparent 45%);
      opacity: 0;
      transition: opacity 0.18s ease;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      padding: 10px;
    }
    .bezel-card:hover .play-overlay { opacity: 1; }
    .play-chip {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 9px;
      border-radius: 6px;
      background: rgba(9, 9, 11, 0.82);
      backdrop-filter: blur(8px);
      color: #fafafa;
      font-size: 11px;
      font-weight: 500;
      border: 1px solid rgba(255, 255, 255, 0.16);
    }
    .card-info {
      padding: 10px 8px 6px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      flex: 1;
    }
    .card-row-1 {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .card-name {
      font-size: 14px;
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--fg);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .card-action {
      flex-shrink: 0;
      height: 22px;
      padding: 0 7px;
      border-radius: 5px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--fg-muted);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: all 0.14s ease;
    }
    .card-action:hover {
      color: var(--fg);
      border-color: var(--border-hover);
      background: var(--seg-bg);
    }
    .card-summary {
      margin: 0;
      font-size: 12.5px;
      line-height: 1.48;
      color: var(--fg-secondary);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    /* Responsive Breakpoints (Tablet, Side-Pane & Mobile) */
    @media (max-width: 1140px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 960px) {
      .topbar { padding: 0 18px; }
      .brand-tag { display: none; }
      .hero {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
        padding: 28px 18px 28px;
      }
      .workspace {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
        padding: 20px 18px 72px;
      }
      .sidebar {
        position: static;
        gap: 10px;
      }
      .nav-group-label { display: none; }
      .side-nav {
        flex-direction: row;
        overflow-x: auto;
        padding-bottom: 2px;
        gap: 6px;
        scrollbar-width: none;
      }
      .side-nav::-webkit-scrollbar { display: none; }
      .side-link {
        width: auto;
        white-space: nowrap;
        height: 30px;
        padding: 0 11px;
        gap: 6px;
        border: 1px solid var(--border);
        background: var(--card);
        font-size: 12px;
      }
      .side-link.active {
        background: var(--primary-bg);
        color: var(--primary-fg);
        border-color: var(--primary-bg);
      }
      .side-link.active .side-count { color: inherit; opacity: 0.7; }
      .content-sub { display: none; }
    }
    @media (max-width: 640px) {
      .grid { grid-template-columns: minmax(0, 1fr); }
    }

    /* Footer */
    .footer {
      border-top: 1px solid var(--border);
      max-width: 1400px;
      margin: 0 auto;
      padding: 24px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      font-size: 12.5px;
      color: var(--fg-muted);
    }

    /* Screening Room Modal with True Segmented Controls */
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(5, 5, 8, 0.82);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }
    .backdrop.open { display: flex; }
    .dialog {
      width: min(1140px, 96vw);
      height: min(820px, 92vh);
      background: var(--card);
      border: 1px solid var(--border-hover);
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 32px 96px rgba(0, 0, 0, 0.65);
    }
    .dialog-bar {
      min-height: 52px;
      padding: 8px 14px 8px 18px;
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .dialog-meta {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 0;
    }
    .dialog-name {
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.015em;
    }
    .dialog-id {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 11.5px;
      color: var(--fg-muted);
    }
    .dialog-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .segmented {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: 8px;
      background: var(--seg-bg);
      border: 1px solid var(--border);
    }
    .seg-item {
      height: 25px;
      padding: 0 10px;
      border-radius: 5px;
      border: none;
      background: transparent;
      color: var(--fg-secondary);
      font-size: 11.5px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.14s ease;
    }
    .seg-item:hover { color: var(--fg); }
    .seg-item.active {
      background: var(--seg-active);
      color: var(--fg);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    }
    .close-btn {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--fg-secondary);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .close-btn:hover { color: var(--fg); border-color: var(--border-hover); }
    .stage-box {
      flex: 1;
      position: relative;
      background: #050507;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .stage-iframe { width: 100%; height: 100%; border: none; background: #050507; }
    .stage-video { max-width: 100%; max-height: 100%; display: none; background: #000; }
    .stage-spec {
      display: none;
      width: 100%;
      height: 100%;
      margin: 0;
      overflow-y: auto;
      padding: 28px 34px;
      background: var(--bg);
      color: var(--fg-secondary);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12.5px;
      line-height: 1.65;
      white-space: pre-wrap;
    }
    .dialog-footer {
      padding: 12px 16px;
      border-top: 1px solid var(--border);
      background: var(--bg-subtle);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .prompt-field {
      flex: 1;
      height: 36px;
      padding: 0 12px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--card);
      color: var(--fg);
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 12px;
      outline: none;
    }
    .prompt-field:focus { border-color: var(--border-hover); }
    .primary-btn {
      height: 36px;
      padding: 0 15px;
      border-radius: 7px;
      border: none;
      background: var(--primary-bg);
      color: var(--primary-fg);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .primary-btn:hover { opacity: 0.92; }
  </style>
</head>
<body>
  <div class="topbar-wrap">
    <header class="topbar">
      <a class="brand" href="./">
        <span class="brand-mark">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 2.8a1 1 0 0 1 1.52-.85l8 5.2a1 1 0 0 1 0 1.7l-8 5.2A1 1 0 0 1 4.5 13.2V2.8Z"/></svg>
        </span>
        <span>Explainer Video</span>
        <span class="brand-tag">MIT · ${styleCount} templates</span>
      </a>
      <div class="nav-actions">
        <button class="icon-btn" id="lang-btn" type="button">中文</button>
        <button class="icon-btn" id="theme-btn" type="button" aria-label="Toggle theme">
          <svg id="theme-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        </button>
        <a class="gh-btn" href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
          <span>GitHub</span>
        </a>
      </div>
    </header>
  </div>

  <section class="hero-section">
    <div class="hero">
      <div class="hero-copy">
        <div class="status-pill">
          <span class="status-dot"></span>
          <span id="hero-pill">Open-source skill for Antigravity, Claude Code &amp; Codex</span>
        </div>
        <h1 id="hero-h1">Turn any prompt into <em>studio motion graphics.</em></h1>
        <p class="hero-desc" id="hero-desc">One hundred deterministic video templates rendered in real web code — purpose-built for faceless YouTube creators, business &amp; investigative storytellers, and developer launches.</p>

        <div class="cli-card">
          <div class="cli-tabs" id="cli-tabs"></div>
          <div class="cli-body">
            <div class="cli-code"><span class="prompt-sym">$</span><span id="cli-text"></span></div>
            <button class="copy-icon-btn" id="cli-copy" type="button" title="Copy command">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
          </div>
        </div>

        <div class="repo-try-bar">
          <div class="repo-input-row">
            <div class="repo-input-wrap">
              <svg class="repo-gh-icon" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
              <input class="repo-input" id="repo-input" type="text" placeholder="owner/repo (e.g. vercel/ai)" spellcheck="false" />
            </div>
            <button class="repo-go-btn" id="repo-go" type="button">Preview in 3D</button>
            <button class="trailer-btn" id="trailer-open" type="button">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5l10 5.5-10 5.5V2.5z"/></svg>
              <span id="trailer-btn-label">Launch Trailer</span>
            </button>
          </div>
          <div class="repo-presets">
            <span id="repo-try-hint">Instant 3D repo preview:</span>
            <button class="repo-chip" type="button" data-repo="vercel/ai">vercel/ai</button>
            <button class="repo-chip" type="button" data-repo="shadcn-ui/ui">shadcn-ui/ui</button>
            <button class="repo-chip" type="button" data-repo="anthropics/claude-code">anthropics/claude-code</button>
          </div>
        </div>
      </div>

      <div class="hero-stage-card">
        <div class="hero-stage-viewport" id="hero-viewport" style="cursor:pointer;">
          <iframe id="hero-iframe" title="Featured Live Stage" src="./demos/wealth-scale-skyscraper/index.html?aspect=16:9&amp;hud=0"></iframe>
        </div>
        <div class="hero-stage-bar">
          <div class="stage-pills" id="stage-pills"></div>
          <button class="stage-expand" id="hero-open" type="button">
            <span id="hero-open-label">Inspect</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </button>
        </div>
      </div>
    </div>
  </section>

  <div class="workspace">
    <aside class="sidebar">
      <div class="search-box">
        <svg class="search-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input class="search-input" id="search" type="text" placeholder="Search templates..." />
        <span class="kbd-slash">/</span>
      </div>
      <div>
        <div class="nav-group-label" id="cat-heading">Categories</div>
        <nav class="side-nav" id="side-nav"></nav>
      </div>
    </aside>

    <main>
      <div class="content-head">
        <div>
          <h2 class="content-title" id="grid-title" style="display:inline;">All Templates</h2>
          <span class="content-sub" id="grid-sub"></span>
        </div>
        <span class="result-count" id="grid-count"></span>
      </div>
      <div class="grid" id="grid"></div>
    </main>
  </div>

  <footer class="footer">
    <span>Explainer Video · MIT License</span>
    <a href="https://github.com/kaomei/explainer-video" target="_blank" rel="noopener">github.com/kaomei/explainer-video ↗</a>
  </footer>

  <div class="backdrop" id="modal-bg">
    <div class="dialog">
      <div class="dialog-bar">
        <div class="dialog-meta">
          <span class="dialog-name" id="m-title"></span>
          <span class="dialog-id" id="m-slug"></span>
        </div>
        <div class="dialog-controls">
          <div class="segmented">
            <button class="seg-item" id="m-16" type="button">16:9</button>
            <button class="seg-item" id="m-9" type="button">9:16</button>
            <button class="seg-item" id="m-mp4" type="button" style="display:none;">Audio</button>
            <button class="seg-item" id="m-spec" type="button">Spec</button>
          </div>
          <button class="close-btn" id="m-close" type="button" aria-label="Close">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
      <div class="stage-box">
        <iframe class="stage-iframe" id="m-frame" title="Live 60fps Preview"></iframe>
        <video class="stage-video" id="m-video" controls playsinline></video>
        <pre class="stage-spec" id="m-spec-view"></pre>
      </div>
      <div class="dialog-footer">
        <input class="prompt-field" id="m-prompt" type="text" spellcheck="false" />
        <button class="primary-btn" id="m-copy" type="button">Copy prompt</button>
      </div>
    </div>
  </div>

  <script src="./styles-data.js"></script>
  <script>
    const DATA = window.EXPLAINER_GALLERY_DATA || { stations: [], styles: [] };
    const urlLang = new URLSearchParams(window.location.search).get("lang");

    const CLI_OPTIONS = [
      { id: "npx", label: "Repo -> Video", cmd: "npx explainer-video vercel/ai" },
      { id: "agy", label: "Antigravity", cmd: "agy plugin install ./explainer-video" },
      { id: "claude", label: "Claude Code", cmd: "ln -s $PWD/skills/explainer-video ~/.claude/skills/" },
      { id: "codex", label: "Codex", cmd: "ln -s $PWD/skills/explainer-video ~/.codex/skills/" },
    ];

    const REPO_PRESETS = {
      "vercel/ai": {
        owner: "vercel",
        name: "ai-sdk",
        fullName: "vercel/ai",
        tagline: "The TypeScript toolkit for AI-powered streaming apps & agents.",
        stars: 14800,
        language: "TypeScript",
        license: "Apache-2.0",
        installCmd: "npm i ai @ai-sdk/openai",
      },
      "shadcn-ui/ui": {
        owner: "shadcn-ui",
        name: "shadcn/ui",
        fullName: "shadcn-ui/ui",
        tagline: "Beautifully designed components that you copy and paste into your apps.",
        stars: 86400,
        language: "TypeScript",
        license: "MIT",
        installCmd: "npx shadcn@latest init",
      },
      "anthropics/claude-code": {
        owner: "anthropics",
        name: "claude-code",
        fullName: "anthropics/claude-code",
        tagline: "Agentic coding tool that lives in your terminal and understands your codebase.",
        stars: 34200,
        language: "TypeScript",
        license: "MIT",
        installCmd: "npm install -g @anthropic-ai/claude-code",
      },
    };

    function encodePayloadParam(obj) {
      try {
        const bytes = new TextEncoder().encode(JSON.stringify(obj));
        let bin = "";
        bytes.forEach((b) => { bin += String.fromCharCode(b); });
        return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
      } catch {
        return "";
      }
    }

    const HERO_SHOWCASE = [
      { id: "wealth-scale-skyscraper", en: "1.3km Wealth Tower", zh: "百亿穿云高塔" },
      { id: "subscription-trap-leak", en: "Draining Glass Tank", zh: "透明巨缸漏水" },
      { id: "domino-chain-3d", en: "Desert Dominoes", zh: "沙漠巨石骨牌" },
      { id: "hidden-monopoly-iceberg", en: "Ocean Iceberg", zh: "深海暴利冰山" },
      { id: "macbook-3d-showcase", en: "3D MacBook", zh: "钛金属笔记本" },
    ];

    const CATEGORY_SUBS = {
      "01-product-launch": {
        en: "3D hardware reveals, spatial UI walkthroughs, pricing magnets, and MRR milestones.",
        zh: "三维硬件实机揭幕、空间界面导览、高转化定价与增长里程碑。",
      },
      "02-viral-shorts": {
        en: "Pattern-interrupt hooks, Reddit storytime cards, Top-10 countdowns, and 30-day trackers.",
        zh: "黄金三秒钩子、神帖故事卡、高燃 Top10 倒计时与 30 天挑战榜。",
      },
      "03-ai-tech": {
        en: "Autonomous AI pipelines, old-vs-new workflows, side-hustle ROI, and creator stacks.",
        zh: "全自动 AI 工作流、新旧效率对比、副业回报横评与一人团队工具栈。",
      },
      "04-documentary": {
        en: "Creator rise-and-fall timelines, scam wallet traces, 3D crime rooms, and wiretap reels.",
        zh: "网红塌房时间线、链上骗局追踪、Fern 风三维悬案还原与录音实锤。",
      },
      "05-finance-maps": {
        en: "Hidden profit icebergs, shadow-bank cashflows, spotlight maps, and supply chains.",
        zh: "商业巨头水下暴利冰山、隐形银行资金流、聚光灯地缘地图与跨洋供应链。",
      },
      "06-science-3d": {
        en: "3D wealth skyscrapers, Mariana trench dives, raymarched black holes, and LiDAR scans.",
        zh: "三维财富高塔对比、万米深海下潜、黑洞引力透镜着色器与三维激光点云。",
      },
      "07-courses-books": {
        en: "Life-in-4,000-weeks grids, Monk Mode essays, value equations, and 3D book summaries.",
        zh: "人生 4000 周格子矩阵、Dan Koe 极简觉醒、价值公式黑板与三维精装拆书。",
      },
      "08-creative-brand": {
        en: "Liquid glass manifestos, VHS camcorder nostalgia, halftone zines, and cyber noir.",
        zh: "液态毛玻璃衬线宣言、复古磁带纪实、拼贴网点杂志与暗夜霓虹编年史。",
      },
    };

    const state = {
      lang: urlLang === "zh" ? "zh" : "en",
      station: "all",
      query: "",
      cliIdx: 0,
      heroId: "wealth-scale-skyscraper",
      customPayload: null,
      activeStyle: null,
      modalMode: "16:9",
      mp4Url: null,
      isTrailerModal: false,
    };

    function promptFor(s, aspect = "16:9") {
      if (state.lang === "zh") {
        return \`用 explainer-video 的 \${s.id}（\${s.titleZh}）风格制作一支 \${aspect} 短片，主题：\${s.demoTitleZh}\`;
      }
      return \`Make a \${aspect} video in the \${s.titleEn} (\${s.id}) style about: \${s.demoTitleEn}\`;
    }

    function renderCli() {
      const wrap = document.getElementById("cli-tabs");
      wrap.innerHTML = "";
      CLI_OPTIONS.forEach((opt, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cli-tab" + (state.cliIdx === i ? " active" : "");
        b.textContent = opt.label;
        b.onclick = () => { state.cliIdx = i; renderCli(); };
        wrap.appendChild(b);
      });
      document.getElementById("cli-text").textContent = CLI_OPTIONS[state.cliIdx].cmd;
    }

    function renderHeroPills() {
      const zh = state.lang === "zh";
      const wrap = document.getElementById("stage-pills");
      wrap.innerHTML = "";
      HERO_SHOWCASE.forEach((item) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "stage-pill" + (state.heroId === item.id ? " active" : "");
        b.textContent = zh ? item.zh : item.en;
        b.onclick = () => {
          state.heroId = item.id;
          const qExtra = state.customPayload && (item.id === "macbook-3d-showcase" || item.id === "github-3d-skyline")
            ? \`&payload=\${encodePayloadParam(state.customPayload)}\`
            : "";
          document.getElementById("hero-iframe").src = \`./demos/\${item.id}/index.html?aspect=16:9&hud=0\${qExtra}\`;
          renderHeroPills();
        };
        wrap.appendChild(b);
      });
      document.getElementById("hero-open-label").textContent = zh ? "展开审片" : "Inspect";
    }

    function render() {
      const zh = state.lang === "zh";
      document.documentElement.lang = zh ? "zh-CN" : "en";
      document.getElementById("lang-btn").textContent = zh ? "EN" : "中文";
      document.getElementById("hero-pill").textContent = zh
        ? "适配 Antigravity · Claude Code · Codex 的开源影像技能"
        : "Open-source skill for Antigravity, Claude Code & Codex";
      document.getElementById("hero-h1").innerHTML = zh
        ? "输入一段描述，<em>由代码生成工作室级影像。</em>"
        : "Turn any prompt into <em>studio motion graphics.</em>";
      document.getElementById("hero-desc").textContent = zh
        ? "100 款专为不出镜 YouTube 创作者与独立开发者打造的纯代码动态影像模板——涵盖商业搞钱拆解、塌房与大案起底、认知心理、地缘地图、AI 工作流与三维硬件大片，原生适配 16:9 与 9:16。"
        : "One hundred deterministic video templates rendered in real web code — purpose-built for faceless YouTube creators, business & investigative storytellers, and developer launches.";
      document.getElementById("search").placeholder = zh ? "搜索模板..." : "Search templates...";
      document.getElementById("cat-heading").textContent = zh ? "分类目录" : "Categories";
      document.getElementById("repo-input").placeholder = zh ? "输入 GitHub 仓库 (如 vercel/ai)" : "owner/repo (e.g. vercel/ai)";
      document.getElementById("repo-go").textContent = zh ? "3D 实时预览" : "Preview in 3D";
      document.getElementById("trailer-btn-label").textContent = zh ? "高燃宣传片" : "Launch Trailer";
      document.getElementById("repo-try-hint").textContent = zh ? "一键定制预览：" : "Instant 3D repo preview:";

      renderCli();
      renderHeroPills();

      // Sidebar Navigation (Featured Masterpieces + All + 8 Categories)
      const featuredList = DATA.styles.filter((x) => x.featured).sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));
      const nav = document.getElementById("side-nav");
      nav.innerHTML = "";

      if (featuredList.length > 0) {
        const featLink = document.createElement("button");
        featLink.type = "button";
        featLink.className = "side-link" + (state.station === "featured" ? " active" : "");
        featLink.innerHTML = \`<span>\${zh ? "✦ 镇馆奇观精选" : "✦ Featured Worlds"}</span><span class="side-count">\${featuredList.length}</span>\`;
        featLink.onclick = () => { state.station = "featured"; render(); };
        nav.appendChild(featLink);
      }

      const allLink = document.createElement("button");
      allLink.type = "button";
      allLink.className = "side-link" + (state.station === "all" ? " active" : "");
      allLink.innerHTML = \`<span>\${zh ? "全部模板" : "All Templates"}</span><span class="side-count">\${DATA.styles.length}</span>\`;
      allLink.onclick = () => { state.station = "all"; render(); };
      nav.appendChild(allLink);

      DATA.stations.forEach((st) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "side-link" + (state.station === st.id ? " active" : "");
        b.innerHTML = \`<span>\${zh ? st.titleZh : st.titleEn}</span><span class="side-count">\${st.styles.length}</span>\`;
        b.onclick = () => { state.station = st.id; render(); };
        nav.appendChild(b);
      });

      // Filter Styles — Featured 3D Physical Worlds always lead the "All Templates" view!
      const q = state.query.trim().toLowerCase();
      const matched = DATA.styles
        .filter((s) => {
          if (state.station === "featured" && !s.featured) return false;
          if (state.station !== "all" && state.station !== "featured" && s.station !== state.station) return false;
          if (!q) return true;
          return [s.id, s.titleEn, s.titleZh, s.taglineEn, s.taglineZh, s.stationTitleEn, s.stationTitleZh, ...(s.tech || [])]
            .join(" ")
            .toLowerCase()
            .includes(q);
        })
        .sort((a, b) => {
          if (state.station === "all" || state.station === "featured") {
            const fa = a.featured ? (a.featuredRank || 50) : 999 + (a.order || 0);
            const fb = b.featured ? (b.featuredRank || 50) : 999 + (b.order || 0);
            return fa - fb;
          }
          return (a.order || 0) - (b.order || 0);
        });

      const activeSt = DATA.stations.find((x) => x.id === state.station);
      document.getElementById("grid-title").textContent = state.station === "featured"
        ? (zh ? "✦ 镇馆三维物理奇观精选" : "✦ Featured 3D Physical Worlds")
        : activeSt
          ? (zh ? activeSt.titleZh : activeSt.titleEn)
          : (zh ? "全部模板（镇馆奇观置顶）" : "All Templates (Flagships First)");
      document.getElementById("grid-sub").textContent = state.station === "featured"
        ? (zh ? "去仪表盘化 · 真实阴影布光 · 撕纸反转与雕塑级物理隐喻" : "Zero dashboard chrome — ACESFilmic lighting, real cast shadows & physical metaphors")
        : activeSt && CATEGORY_SUBS[activeSt.id]
          ? (zh ? CATEGORY_SUBS[activeSt.id].zh : CATEGORY_SUBS[activeSt.id].en)
          : (zh ? "前 12 款为镇馆三维物理奇观，点击任意卡片进入 60fps 实时审片室" : "Led by 12 flagship 3D physical worlds — click any card to scrub live at 60fps");
      document.getElementById("grid-count").textContent = zh ? \`\${matched.length} 款\` : \`\${matched.length} templates\`;

      const grid = document.getElementById("grid");
      grid.innerHTML = "";

      matched.forEach((s) => {
        const card = document.createElement("article");
        card.className = "bezel-card";
        const imgHtml = s.hasCard
          ? \`<img src="./cards/\${s.id}.webp" alt="\${s.titleEn}" loading="lazy" />\`
          : \`<div style="width:100%;height:100%;background:var(--bg-subtle)"></div>\`;
        const durStr = \`0:\${String(s.duration || 20).padStart(2, "0")}\`;
        const shortCat = zh ? s.stationTitleZh.split("与")[0] : s.stationTitleEn.split(" ")[0];

        card.innerHTML = \`
          <div class="thumb">
            \${imgHtml}
            <div class="play-overlay">
              <span class="play-chip">
                <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5l10 5.5-10 5.5V2.5z"/></svg>
                <span>\${zh ? "实时预览" : "Live 60fps"}</span>
              </span>
              <span class="play-chip">\${durStr}</span>
            </div>
          </div>
          <div class="card-info">
            <div class="card-row-1">
              <span class="card-name">\${zh ? s.titleZh : s.titleEn}</span>
              <button class="card-action" type="button" title="Copy prompt">\${zh ? "复制" : "Prompt"}</button>
            </div>
            <p class="card-summary">\${zh ? s.taglineZh : s.taglineEn}</p>
          </div>
        \`;

        card.querySelector(".card-action").onclick = (ev) => {
          ev.stopPropagation();
          navigator.clipboard.writeText(promptFor(s));
          ev.currentTarget.textContent = zh ? "已复制" : "Copied";
          setTimeout(() => { ev.currentTarget.textContent = zh ? "复制" : "Prompt"; }, 1300);
        };
        card.onclick = () => openModal(s);
        grid.appendChild(card);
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

    async function applyRepoLivePreview(rawInput) {
      let cleaned = (rawInput || "").trim();
      for (const pfx of ["https://www.github.com/", "http://www.github.com/", "https://github.com/", "http://github.com/", "github.com/"]) {
        if (cleaned.toLowerCase().startsWith(pfx)) cleaned = cleaned.slice(pfx.length);
      }
      while (cleaned.endsWith("/")) cleaned = cleaned.slice(0, -1);
      if (cleaned.toLowerCase().endsWith(".git")) cleaned = cleaned.slice(0, -4);
      if (!cleaned || !cleaned.includes("/")) return;
      const [owner, name] = cleaned.split("/");
      const slug = \`\${owner}/\${name}\`;
      const goBtn = document.getElementById("repo-go");
      const origTxt = goBtn.textContent;
      goBtn.textContent = state.lang === "zh" ? "加载中..." : "Loading...";

      let payload = REPO_PRESETS[slug] ? { ...REPO_PRESETS[slug] } : null;
      if (!payload) {
        try {
          const r = await fetch(\`https://api.github.com/repos/\${owner}/\${name}\`);
          if (r.ok) {
            const d = await r.json();
            const lang = d.language || "TypeScript";
            const lic = d.license && d.license.spdx_id && d.license.spdx_id !== "NOASSERTION" ? d.license.spdx_id : "MIT";
            payload = {
              owner,
              name: d.name || name,
              fullName: d.full_name || slug,
              tagline: d.description || \`Modern \${lang} toolkit by \${owner}.\`,
              stars: Number(d.stargazers_count) || 0,
              language: lang,
              license: lic,
              installCmd: lang === "Python" ? \`pip install \${name}\` : lang === "Rust" ? \`cargo install \${name}\` : \`git clone https://github.com/\${slug}\`,
            };
          }
        } catch {}
      }
      if (!payload) {
        payload = {
          owner,
          name,
          fullName: slug,
          tagline: \`Open-source project by \${owner}.\`,
          stars: 0,
          language: "TypeScript",
          license: "MIT",
          installCmd: \`git clone https://github.com/\${slug}\`,
        };
      }

      state.customPayload = payload;
      CLI_OPTIONS[0].cmd = \`npx explainer-video \${slug}\`;
      state.cliIdx = 0;
      renderCli();

      const heroFrame = document.getElementById("hero-iframe");
      if (state.heroId !== "macbook-3d-showcase" && state.heroId !== "github-3d-skyline") {
        state.heroId = "macbook-3d-showcase";
        heroFrame.src = \`./demos/macbook-3d-showcase/index.html?aspect=16:9&hud=0&payload=\${encodePayloadParam(payload)}\`;
        renderHeroPills();
      } else if (heroFrame.contentWindow) {
        heroFrame.contentWindow.postMessage({ type: "EXPLAINER_REPO_PAYLOAD", payload }, "*");
      }
      goBtn.textContent = origTxt;
    }

    async function openTrailerModal() {
      state.isTrailerModal = true;
      state.activeStyle = {
        id: "launch-trailer",
        titleEn: "Official 22s Sizzle Trailer",
        titleZh: "22 秒高燃踩点首发预告片",
        demoTitleEn: "100 Pure-Code Motion Worlds",
        demoTitleZh: "100 款纯代码动态影像引擎",
        styleMd: "# Official 22s Launch Trailer\\n\\n128 BPM high-impact sizzle reel compiled 100% from deterministic Three.js, GLSL shaders, Canvas, and procedural -14 LUFS percussive audio.\\n\\nRe-build locally with:\\n  npx explainer-video trailer",
      };
      state.mp4Url = await detectLocalMp4("launch-trailer");
      const mp4Btn = document.getElementById("m-mp4");
      if (state.mp4Url) {
        mp4Btn.textContent = state.lang === "zh" ? "有声大片" : "Audio HD";
        mp4Btn.style.display = "inline-block";
        state.modalMode = "mp4";
      } else {
        mp4Btn.style.display = "none";
        state.modalMode = "16:9";
      }
      document.getElementById("m-prompt").value = "npx explainer-video vercel/ai --aspect both";
      updateModal();
      document.getElementById("modal-bg").classList.add("open");
    }

    async function openModal(style) {
      state.isTrailerModal = false;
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
        btn.textContent = state.lang === "zh" ? "有声片" : "Audio";
        btn.style.display = "inline-block";
      }
    }

    function updateModal() {
      const s = state.activeStyle;
      if (!s) return;
      const zh = state.lang === "zh";
      document.getElementById("m-title").textContent = zh ? s.titleZh : s.titleEn;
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
        if (state.isTrailerModal) {
          frame.src = \`./trailer/index.html?aspect=\${encodeURIComponent(asp)}\`;
          document.getElementById("m-prompt").value = "npx explainer-video trailer";
        } else {
          const pExtra = state.customPayload && (s.id === "macbook-3d-showcase" || s.id === "github-3d-skyline" || s.id === "cli-terminal-launch")
            ? \`&payload=\${encodePayloadParam(state.customPayload)}\`
            : "";
          frame.src = \`./demos/\${s.id}/index.html?aspect=\${encodeURIComponent(asp)}\${pExtra}\`;
          document.getElementById("m-prompt").value = state.customPayload && pExtra
            ? \`npx explainer-video \${state.customPayload.fullName} --style \${s.id} --aspect \${asp}\`
            : promptFor(s, asp);
        }
      }
    }

    document.getElementById("hero-open").onclick = () => {
      const s = DATA.styles.find((x) => x.id === state.heroId) || DATA.styles[0];
      if (s) openModal(s);
    };
    document.getElementById("hero-viewport").onclick = () => {
      const s = DATA.styles.find((x) => x.id === state.heroId) || DATA.styles[0];
      if (s) openModal(s);
    };
    document.getElementById("cli-copy").onclick = (e) => {
      navigator.clipboard.writeText(CLI_OPTIONS[state.cliIdx].cmd);
      const btn = e.currentTarget;
      const old = btn.innerHTML;
      btn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
      setTimeout(() => { btn.innerHTML = old; }, 1300);
    };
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
    document.getElementById("repo-go").onclick = () => {
      const val = document.getElementById("repo-input").value.trim() || "vercel/ai";
      document.getElementById("repo-input").value = val;
      applyRepoLivePreview(val);
    };
    document.getElementById("repo-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") document.getElementById("repo-go").click();
    });
    document.querySelectorAll(".repo-chip").forEach((chip) => {
      chip.onclick = () => {
        const r = chip.getAttribute("data-repo");
        document.getElementById("repo-input").value = r;
        applyRepoLivePreview(r);
      };
    });
    document.getElementById("trailer-open").onclick = () => openTrailerModal();
    document.getElementById("m-copy").onclick = (e) => {
      navigator.clipboard.writeText(document.getElementById("m-prompt").value);
      e.currentTarget.textContent = state.lang === "zh" ? "已复制" : "Copied";
      setTimeout(() => { e.currentTarget.textContent = state.lang === "zh" ? "复制指令" : "Copy prompt"; }, 1300);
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
