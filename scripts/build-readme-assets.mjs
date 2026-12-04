#!/usr/bin/env node
/**
 * explainer-video · scripts/build-readme-assets.mjs
 * Batch-renders:
 * 1. Multi-beat animated `.webp` preview cards (`assets/readme/cards/<id>.webp`) + static posters for all 32 styles.
 * 2. Light & Dark adaptive Station Header Banners (`assets/readme/stations/<station>-{en,zh}-{dark,light}.webp`).
 * 3. Light & Dark adaptive Magazine Hero Covers (`assets/readme/cover-{en,zh}-{dark,light}.webp`) featuring real style stills!
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { startStaticServer, REPO_ROOT } from "../core/render/server.mjs";
import { launchHeadlessBrowser } from "../core/render/browser.mjs";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const README_ASSETS = path.join(REPO_ROOT, "assets/readme");
const CARDS_DIR = path.join(README_ASSETS, "cards");
const STATIONS_DIR = path.join(README_ASSETS, "stations");

function pngToWebp(inPng, outWebp, width = 0, quality = 88) {
  const py = `
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGBA")
w = int(sys.argv[3])
if w > 0 and im.width != w:
    h = round(im.height * (w / im.width))
    im = im.resize((w, h), Image.Resampling.LANCZOS)
im.save(sys.argv[2], format="WEBP", quality=int(sys.argv[4]), method=4)
`;
  execFileSync("python3", ["-c", py, inPng, outWebp, String(width), String(quality)]);
}

function framesToAnimatedWebp(framesDir, outWebp, width = 560, durMs = 95) {
  const py = `
import glob, os, sys
from PIL import Image
files = sorted(glob.glob(os.path.join(sys.argv[1], "f_*.jpg")))
tw = int(sys.argv[3])
dur = int(sys.argv[4])
imgs = []
for f in files:
    im = Image.open(f).convert("RGB")
    if tw > 0 and im.width != tw:
        th = round(im.height * (tw / im.width))
        im = im.resize((tw, th), Image.Resampling.LANCZOS)
    imgs.append(im)
imgs[0].save(
    sys.argv[2],
    format="WEBP",
    save_all=True,
    append_images=imgs[1:],
    duration=dur,
    loop=0,
    quality=74,
    method=3,
)
`;
  execFileSync("python3", ["-c", py, framesDir, outWebp, String(width), String(durMs)]);
}

async function renderStyleCard(browser, baseUrl, style, force = false) {
  const outWebp = path.join(CARDS_DIR, `${style.id}.webp`);
  if (!force && fs.existsSync(outWebp) && fs.statSync(outWebp).size > 5000) {
    return;
  }

  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 0.5 });
  const page = await ctx.newPage();
  const url = `${baseUrl}/styles/${style.id}/demo/index.html?aspect=16:9&capture=1`;
  await page.goto(url, { waitUntil: "networkidle", timeout: 25000 });
  await page.waitForFunction(() => window.READY === true && typeof window.seekTo === "function", null, { timeout: 12000 });

  const dur = await page.evaluate(() => window.DUR || 20);
  // Sample 40 frames across all 4 cinematic acts (Act 0, Act 1, Act 2, Act 3) so every gallery card plays a 4-shot mini-trailer!
  const windows = [
    [dur * 0.08, dur * 0.20],
    [dur * 0.32, dur * 0.44],
    [dur * 0.58, dur * 0.70],
    [dur * 0.80, dur * 0.92],
  ];
  const timestamps = [];
  for (const [a, b] of windows) {
    for (let k = 0; k < 10; k++) {
      timestamps.push(a + (k / 9) * (b - a));
    }
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `card-${style.id}-`));
  try {
    for (let i = 0; i < timestamps.length; i++) {
      await page.evaluate((t) => window.seekTo(t), timestamps[i]);
      const buf = await page.screenshot({ type: "jpeg", quality: 86 });
      fs.writeFileSync(path.join(tmpDir, `f_${String(i).padStart(3, "0")}.jpg`), buf);
    }
    framesToAnimatedWebp(tmpDir, outWebp, 600, 85);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    await ctx.close();
  }
}

async function renderStationBanners(browser, stations) {
  fs.mkdirSync(STATIONS_DIR, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 118 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  for (let idx = 0; idx < stations.length; idx++) {
    const st = stations[idx];
    const num = String(idx + 1).padStart(2, "0");
    const total = String(stations.length).padStart(2, "0");
    const palettes = st.styles.flatMap((s) => (s.palette || []).slice(2, 4)).slice(0, 6);

    for (const lang of ["en", "zh"]) {
      for (const theme of ["dark", "light"]) {
        const isDark = theme === "dark";
        const bg = isDark ? "#0D1320" : "#F6F3EC";
        const border = isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.14)";
        const text = isDark ? "#F8FAFC" : "#0F172A";
        const muted = isDark ? "#94A3B8" : "#475569";
        const pillBg = isDark ? "rgba(56,189,248,0.14)" : "rgba(2,132,199,0.10)";
        const pillText = isDark ? "#38BDF8" : "#0284C7";
        const title = lang === "zh" ? st.titleZh : st.titleEn;
        const sub =
          lang === "zh"
            ? `${st.styles.length} 套纯代码高定动效 · 原生 16:9 横屏 & 9:16 竖屏 · $0 API`
            : `${st.styles.length} Pure-Code Styles · Native 16:9 YouTube & 9:16 Shorts · $0 API`;

        const html = `<!DOCTYPE html><html><body style="margin:0;padding:6px;background:transparent;font-family:Inter,-apple-system,'PingFang SC',sans-serif;">
          <div style="height:104px;border-radius:18px;background:${bg};border:1.5px solid ${border};padding:0 28px;display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:18px;">
              <div style="padding:8px 14px;border-radius:12px;background:${pillBg};color:${pillText};font-weight:900;font-size:15px;letter-spacing:0.06em;font-family:ui-monospace,SFMono-Regular,monospace;">
                STATION ${num} / ${total}
              </div>
              <div>
                <div style="color:${text};font-size:25px;font-weight:900;letter-spacing:-0.02em;">${title}</div>
                <div style="color:${muted};font-size:13.5px;font-weight:600;margin-top:3px;">${sub}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${palettes.map((c) => `<span style="width:18px;height:18px;border-radius:50%;background:${c};border:1.5px solid rgba(128,128,128,0.35);display:inline-block;"></span>`).join("")}
            </div>
          </div>
        </body></html>`;

        await page.setContent(html, { waitUntil: "load" });
        const tmpPng = path.join(os.tmpdir(), `st-${st.id}-${lang}-${theme}.png`);
        await page.screenshot({ path: tmpPng, omitBackground: true });
        pngToWebp(tmpPng, path.join(STATIONS_DIR, `${st.id}-${lang}-${theme}.webp`), 1600, 90);
        fs.unlinkSync(tmpPng);
      }
    }
  }
  await ctx.close();
}

async function renderHeroCovers(browser, baseUrl, styles) {
  // Capture 6 radically diverse visual showcase stills (3D, Paper, GLSL Black Hole, 3D Miniature City, Chalkboard, Corkboard)
  const candidateIds = [
    "macbook-3d-showcase",
    "vox-halftone",
    "blackhole-glsl",
    "isometric-city-3d",
    "chalkboard-lecture",
    "magnates-corkboard",
  ].filter((id) => fs.existsSync(path.join(REPO_ROOT, "styles", id, "demo/index.html")));

  const stillDataUrls = [];
  const capCtx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 0.45 });
  const capPage = await capCtx.newPage();
  for (const id of candidateIds) {
    await capPage.goto(`${baseUrl}/styles/${id}/demo/index.html?aspect=16:9&capture=1`, { waitUntil: "networkidle" });
    await capPage.waitForFunction(() => window.READY === true && typeof window.seekTo === "function", null, { timeout: 12000 });
    const d = await capPage.evaluate(() => window.DUR || 20);
    await capPage.evaluate((sec) => window.seekTo(sec), d * 0.36);
    const jpg = await capPage.screenshot({ type: "jpeg", quality: 86 });
    stillDataUrls.push(`data:image/jpeg;base64,${jpg.toString("base64")}`);
  }
  await capCtx.close();

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 520 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  for (const lang of ["en", "zh"]) {
    for (const theme of ["dark", "light"]) {
      const isDark = theme === "dark";
      const bg = isDark
        ? "radial-gradient(circle at 18% 20%, #172554 0%, #090d16 55%, #05070c 100%)"
        : "radial-gradient(circle at 18% 20%, #e0f2fe 0%, #f7f4ed 58%, #efeadd 100%)";
      const border = isDark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.14)";
      const text = isDark ? "#F8FAFC" : "#0F172A";
      const muted = isDark ? "#CBD5E1" : "#334155";
      const badgeBg = isDark ? "rgba(56,189,248,0.15)" : "rgba(2,132,199,0.12)";
      const badgeColor = isDark ? "#38BDF8" : "#0369A1";
      const cardBorder = isDark ? "rgba(255,255,255,0.18)" : "rgba(15,23,42,0.16)";

      const kicker =
        lang === "zh"
          ? "MIT 免费商用 · 0 抽卡费 · GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX"
          : "MIT OPEN SOURCE · $0 API TAX · GOOGLE ANTIGRAVITY · CLAUDE CODE · CODEX";
      const title = lang === "zh" ? "Explainer Video" : "Explainer Video";
      const subtitle =
        lang === "zh"
          ? `一句话直出苹果发布会级 3D 实机片与百万播放讲解视频。内置 ${styles.length} 套高定风格 × 10 大视觉世界（Three.js 3D · GLSL 着色器 · 手绘粉笔 · 探案桌面），原生支持 16:9 & 9:16。`
          : `Turn any topic or repo into studio-grade 3D product launches & YouTube explainers. ${styles.length} pure-code styles across 10 visual worlds (Three.js, GLSL, Chalk, Vox, Retro), 16:9 & 9:16.`;
      const chips =
        lang === "zh"
          ? [`${styles.length} 套纯代码大片`, "Three.js 3D & GLSL", "16:9 & 9:16 双画幅", "Antigravity 侧边栏导演台"]
          : [`${styles.length} Pure-Code Styles`, "Three.js 3D & GLSL", "16:9 & 9:16 Native", "Antigravity Studio Pane"];

      const imgsHtml = stillDataUrls
        .map(
          (src) =>
            `<div style="border-radius:12px;overflow:hidden;border:1.5px solid ${cardBorder};box-shadow:0 14px 32px rgba(0,0,0,0.32);aspect-ratio:16/9;background:#090d16;">
              <img src="${src}" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>`
        )
        .join("");

      const html = `<!DOCTYPE html><html><body style="margin:0;padding:8px;background:transparent;font-family:Inter,-apple-system,'PingFang SC',sans-serif;">
        <div style="height:500px;border-radius:26px;background:${bg};border:1.5px solid ${border};padding:42px 48px;display:grid;grid-template-columns:1.08fr 0.92fr;gap:36px;align-items:center;box-sizing:border-box;overflow:hidden;position:relative;">
          <div>
            <div style="display:inline-block;padding:6px 14px;border-radius:999px;background:${badgeBg};color:${badgeColor};font-size:11.5px;font-weight:800;letter-spacing:0.06em;margin-bottom:18px;">
              ${kicker}
            </div>
            <div style="color:${text};font-size:58px;font-weight:900;letter-spacing:-0.04em;line-height:1.02;margin-bottom:16px;">
              🎬 ${title}
            </div>
            <div style="color:${muted};font-size:17px;line-height:1.58;font-weight:500;margin-bottom:24px;">
              ${subtitle}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:9px;">
              ${chips
                .map(
                  (c) =>
                    `<span style="padding:7px 13px;border-radius:10px;background:${isDark ? "rgba(255,255,255,0.07)" : "rgba(15,23,42,0.06)"};border:1px solid ${border};color:${text};font-size:12.5px;font-weight:700;">✦ ${c}</span>`
                )
                .join("")}
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;transform:perspective(900px) rotateY(-6deg) rotateX(3deg);">
            ${imgsHtml}
          </div>
        </div>
      </body></html>`;

      await page.setContent(html, { waitUntil: "load" });
      const tmpPng = path.join(os.tmpdir(), `cover-${lang}-${theme}.png`);
      await page.screenshot({ path: tmpPng, omitBackground: true });
      pngToWebp(tmpPng, path.join(README_ASSETS, `cover-${lang}-${theme}.webp`), 1800, 90);
      fs.unlinkSync(tmpPng);
    }
  }
  await ctx.close();
}

async function main() {
  const force = process.argv.includes("--force");
  fs.mkdirSync(CARDS_DIR, { recursive: true });
  fs.mkdirSync(STATIONS_DIR, { recursive: true });

  const styles = loadAllStyles();
  const stations = groupByStation(styles);
  const srv = await startStaticServer({ rootDir: REPO_ROOT });
  const browser = await launchHeadlessBrowser();

  try {
    console.log(`Rendering animated WebP preview cards for ${styles.length} styles...`);
    // Process in parallel batches of 4 for blazing speed!
    const concurrency = 4;
    for (let i = 0; i < styles.length; i += concurrency) {
      const batch = styles.slice(i, i + concurrency);
      await Promise.all(batch.map((s) => renderStyleCard(browser, srv.baseUrl, s, force)));
      console.log(`  ✓ Rendered ${Math.min(i + concurrency, styles.length)} / ${styles.length} style cards`);
    }

    console.log(`Rendering ${stations.length} × 4 Light/Dark station banners...`);
    await renderStationBanners(browser, stations);

    console.log(`Rendering 4 Light/Dark magazine hero covers...`);
    await renderHeroCovers(browser, srv.baseUrl, styles);

    console.log("All README visual assets built successfully!");
  } finally {
    await browser.close();
    await srv.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
