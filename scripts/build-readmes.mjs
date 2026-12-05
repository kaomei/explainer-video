#!/usr/bin/env node
/**
 * explainer-video · scripts/build-readmes.mjs
 * Generates clean, understated, Western-editorial `README.md` (English) and `README.zh-CN.md` (Chinese).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function buildStyleGrid(stylesList, lang = "en") {
  let html = `<table width="100%">\n`;
  for (let i = 0; i < stylesList.length; i += 2) {
    html += `  <tr>\n`;
    for (let k = i; k < i + 2; k++) {
      if (k < stylesList.length) {
        const s = stylesList[k];
        const title = lang === "zh" ? s.titleZh : s.titleEn;
        const tagline = lang === "zh" ? s.taglineZh : s.taglineEn;
        html += `    <td width="50%" valign="top">\n`;
        html += `      <a href="styles/${s.id}/STYLE.md"><img src="assets/readme/cards/${s.id}.webp" width="100%" alt="${title}" /></a><br/>\n`;
        html += `      <a href="styles/${s.id}/STYLE.md"><b>${title}</b></a> <sub><code>${s.id}</code></sub><br/>\n`;
        html += `      <sub>${tagline}</sub>\n`;
        html += `    </td>\n`;
      } else {
        html += `    <td width="50%"></td>\n`;
      }
    }
    html += `  </tr>\n`;
  }
  html += `</table>\n\n`;
  return html;
}

function buildEnglishReadme(styles, stations) {
  const featured = styles
    .filter((s) => s.featured)
    .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));
  const featuredBlock =
    featured.length > 0
      ? `## ✦ Featured Physical-World Masterpieces\n\n> **No dark-UI dashboard boxes.** Twelve flagship worlds built with Three.js \`ACESFilmic\` lighting, real \`PCFSoftShadowMap\` shadows, refractive glass, fibrous paper-tear transitions, and sculptural typography:\n\n` +
        buildStyleGrid(featured, "en") +
        `---\n\n`
      : "";

  const navLinks = stations
    .map((st, idx) => `**${String(idx + 1).padStart(2, "0")}** [${st.titleEn}](#${st.id})`)
    .join(" · ");

  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const num = String(i + 1).padStart(2, "0");
    stationBlocks += `### <a id="${st.id}"></a>${st.titleEn}\n\n`;
    stationBlocks += `<p align="center">\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-en-dark.webp#gh-dark-mode-only" width="100%" alt="${num} · ${st.titleEn}" /></a>\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-en-light.webp#gh-light-mode-only" width="100%" alt="${num} · ${st.titleEn}" /></a>\n`;
    stationBlocks += `</p>\n\n`;
    stationBlocks += buildStyleGrid(st.styles, "en");
  }

  return `<div align="center">

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video — Motion graphics, written in code." />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video — Motion graphics, written in code." />
</a>

# Explainer Video

**${styles.length} deterministic film and explainer styles for your coding agent — written entirely in code.**

[**Open Live Gallery ↗**](https://kaomei.github.io/explainer-video/) · [Style Index](styles/INDEX.md) · [Director Guide](DIRECTOR.md) · [Architecture](ARCHITECTURE.md) · [简体中文](README.zh-CN.md)

</div>

---

## Overview

**\`explainer-video\`** turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a code-driven motion studio. Instead of relying on timeline editors or generative-video models that garble text and diagrams, every frame is rendered deterministically from standard web primitives (\`HTML5\`, \`Canvas\`, \`CSS3 3D\`, \`Three.js\`, and \`GLSL\` shaders), paired with word-aligned neural narration, procedural Foley audio, \`-14 LUFS\` loudness normalization, and automated visual QA (\`readcheck\`).

- **${styles.length} curated visual styles** organized across ${stations.length} creative disciplines — from 3D hardware launches and spatial glass walkthroughs to halftone newsprint, university chalkboards, and raymarched shaders.
- **Native dual aspect ratios** — every style adapts layout, camera framing, and typography cleanly between \`16:9\` (1920×1080) and \`9:16\` (1080×1920).
- **Automated Readcheck QA** — verifies screen-space text bounding boxes, collisions, and frame-to-frame motion in headless Chromium prior to encoding.
- **First-class Antigravity Studio** — ships with an interactive MCP side-pane (\`Explainer Studio\`) alongside portable \`SKILL.md\` definitions for Claude Code, Codex, and Cursor.
- **MIT licensed** — free for personal, open-source, and commercial productions.

---

## Instant Repo -> 3D Launch Film

Turn **any GitHub repository** (or your current local project) into a 1080p Three.js launch video with \`-14 LUFS\` studio score and Foley in one command — zero configuration or API keys required:

\`\`\`bash
# Any GitHub repository -> 1080p Three.js Titanium Laptop film
npx explainer-video vercel/ai

# Choose launch aesthetic (macbook | skyline | cli) + export both 16:9 & 9:16 + neural voiceover
npx explainer-video anthropics/claude-code --style skyline --aspect both --voice

# Turn your current local repository into a launch video
npx explainer-video .
\`\`\`

> You can also preview any \`owner/repo\` live in 3D right inside the [interactive gallery hero ↗](https://kaomei.github.io/explainer-video/).

---

## How it works

1. **Choose a style.** Browse the [live gallery](https://kaomei.github.io/explainer-video/) at 60fps or pick from the [catalog below](#styles).
2. **Prompt your agent.** Describe your subject, target aspect ratio (\`16:9\` or \`9:16\`), and approximate length in plain English:

\`\`\`text
Make a 20-second 16:9 product launch film in the Titanium Laptop Reveal (macbook-3d-showcase) style introducing our open-source local SQL engine.
\`\`\`

\`\`\`text
Create a 16:9 investigation in the Newsprint & Highlighter (vox-halftone) style explaining why budget airlines lose $19 on the ticket and profit $64 on add-ons.
\`\`\`

\`\`\`text
Build a 9:16 short in the University Chalkboard (mit-chalkboard-pro) style deriving why orbital satellites never hit the ground.
\`\`\`

3. **Preview or export.** Scrub live in the browser at 60fps (\`npm run serve\`), or render a voiced, \`-14 LUFS\` H.264 MP4 in one command (\`node core/build-film.mjs\`).

---

## Installation

### Prerequisites

- **Node.js 20+** and **FFmpeg 7+** (\`brew install node ffmpeg\` on macOS)
- **Python 3.9+** with \`numpy\`, \`scipy\`, \`Pillow\`, and optional \`edge-tts\` (\`pip install numpy scipy Pillow edge-tts\`)
- Local **Google Chrome** or **Chromium** (driven headlessly via \`playwright-core\`)

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
\`\`\`

### 2. Connect your coding agent

**Google Antigravity** (loads Skill, \`Explainer Studio\` side-pane, and \`explainer-director\` agent):

\`\`\`bash
agy plugin install .
\`\`\`

**Claude Code**:

\`\`\`bash
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video
\`\`\`

**OpenAI Codex / Cursor**:

\`\`\`bash
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
\`\`\`

---

${featuredBlock}## <a id="styles"></a>Full Catalog — All ${styles.length} Styles

${navLinks}

<br/>

${stationBlocks}---

## CLI Reference

\`\`\`bash
# Turn any GitHub repo or local directory into a 3D launch MP4
npx explainer-video vercel/ai --aspect both

# List all 100 templates across 8 categories
npx explainer-video list

# Start local 60fps preview server & live gallery
npx explainer-video studio

# Render the 22-second 128-BPM flagship sizzle trailer (16:9 & 9:16)
npx explainer-video trailer

# Run dual-aspect (16:9 & 9:16) visual QA on a style or custom HTML scene
node core/render/readcheck.mjs macbook-3d-showcase --aspect both

# Render a complete voiced, Foley-scored, -14 LUFS 1080p MP4
node core/build-film.mjs macbook-3d-showcase --aspect 16:9 --out out/launch.mp4

# Run the full verification suite
npm test
\`\`\`

---

## Related Work

Looking for character-led 2D storytelling rather than motion graphics and 3D scenes? See [**\`kaomei/stickman-video-director\`**](https://github.com/kaomei/stickman-video-director) — our open-source skill for expressive 2D stick-figure narrative animations.

Community & updates: [Telegram (\`t.me/stickmanskill\`)](https://telegram.me/stickmanskill) · [@CrazyKaomei on X](https://x.com/CrazyKaomei)

## License

Released under the [MIT License](LICENSE).
`;
}

function buildChineseReadme(styles, stations) {
  const featured = styles
    .filter((s) => s.featured)
    .sort((a, b) => (a.featuredRank || 99) - (b.featuredRank || 99));
  const featuredBlock =
    featured.length > 0
      ? `## ✦ 镇馆精选：12 款三维物理奇观样片\n\n> **拒绝千篇一律的黑底发光仪表盘。** 基于 Three.js \`ACESFilmic\` 电影色调映射、\`PCFSoftShadowMap\` 真实落地软阴影、玻璃折射、纸张纤维物理撕裂转场与雕塑级极简字体打造的 12 款门面世界：\n\n` +
        buildStyleGrid(featured, "zh") +
        `---\n\n`
      : "";

  const navLinks = stations
    .map((st, idx) => `**${String(idx + 1).padStart(2, "0")}** [${st.titleZh}](#${st.id})`)
    .join(" · ");

  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const num = String(i + 1).padStart(2, "0");
    stationBlocks += `### <a id="${st.id}"></a>${st.titleZh}（${st.titleEn}）\n\n`;
    stationBlocks += `<p align="center">\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/?lang=zh#${st.id}"><img src="assets/readme/stations/${st.id}-zh-dark.webp#gh-dark-mode-only" width="100%" alt="${num} · ${st.titleZh}" /></a>\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/?lang=zh#${st.id}"><img src="assets/readme/stations/${st.id}-zh-light.webp#gh-light-mode-only" width="100%" alt="${num} · ${st.titleZh}" /></a>\n`;
    stationBlocks += `</p>\n\n`;
    stationBlocks += buildStyleGrid(st.styles, "zh");
  }

  return `<div align="center">

<a href="https://kaomei.github.io/explainer-video/?lang=zh">
  <img src="assets/readme/cover-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video — 动态影像，由代码书写。" />
  <img src="assets/readme/cover-zh-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video — 动态影像，由代码书写。" />
</a>

# Explainer Video

**为编程智能体打造的 ${styles.length} 种确定性短片与讲解风格——全程由代码绘制与编排。**

[**打开在线 60fps 画廊 ↗**](https://kaomei.github.io/explainer-video/?lang=zh) · [风格索引](styles/INDEX.md) · [导演规范](DIRECTOR.md) · [系统架构](ARCHITECTURE.md) · [English](README.md)

</div>

---

## 简介

**\`explainer-video\`** 将 **Google Antigravity**、**Claude Code**、**OpenAI Codex** 与 **Cursor** 转化为一套纯代码驱动的动态影像工作室。无需依赖时间轴剪辑软件或容易产生文字乱码的视频生成模型，每一帧画面均由标准前端技术（\`HTML5\`、\`Canvas\`、\`CSS3 3D\`、\`Three.js\` 与 \`GLSL\` 着色器）确定性渲染，并集成词级对齐神经网络旁白、程序化拟音音效、\`-14 LUFS\` 响度标准化以及自动版面质检（\`readcheck\`）。

- **${styles.length} 种精选视觉风格**，涵盖产品发布、短片社媒、AI 与开发者工具、深度报道、商业财经、科学拆解、课程拆书与品牌视觉 8 大方向。
- **原生双画幅自适应** —— 每套风格均原生适配 \`16:9\`（1920×1080）与 \`9:16\`（1080×1920）构图与安全边距。
- **Readcheck 自动画面质检** —— 编码前在无头浏览器中自动校验文字屏幕投影边界、重叠率与动态帧差。
- **Google Antigravity 原生侧边栏工作台** —— 内置 \`Explainer Studio\` 交互式插件，同时遵循开放 \`SKILL.md\` 标准无缝支持 Claude Code、Codex 与 Cursor。
- **MIT 开源协议** —— 个人创作、开源项目与商业制作均可自由使用。

---

## 一行命令：任意 GitHub 仓库秒变 3D 发布大片

无需配置文件与任何付费 API Key，直接输入任意 GitHub 仓库（或本地项目目录 \`.\`），自动拉取仓库标题、简介、Star 数、语言与安装命令，一键编译 \`1080p\` Three.js 三维实机揭幕短片（自带 \`-14 LUFS\` 配乐与拟音音效）：

\`\`\`bash
# 任意 GitHub 仓库 -> 1080p Three.js 钛金属笔记本实机发布片
npx explainer-video vercel/ai

# 切换 GitHub 3D 贡献天际线风格 + 同时导出 16:9 与 9:16 双画幅 + 神经网络旁白
npx explainer-video anthropics/claude-code --style skyline --aspect both --voice

# 将当前本地仓库直接生成发布短片
npx explainer-video .
\`\`\`

---

## 使用方式

1. **选择风格**：在[在线画廊](https://kaomei.github.io/explainer-video/?lang=zh)实时预览 60fps 交互演示，或浏览下方目录。
2. **向智能体描述需求**：说明主题、画幅（\`16:9\` 或 \`9:16\`）及期望时长：

\`\`\`text
使用 explainer-video 的 macbook-3d-showcase（3D 笔记本实机揭幕）风格，为我们新开源的本地数据库制作一支 20 秒 16:9 产品发布短片。
\`\`\`

\`\`\`text
用 vox-halftone（暖纸剪报与荧光批注）风格制作一支 16:9 调查讲解短片，拆解廉价航空如何靠附加服务盈利。
\`\`\`

3. **预览与导出**：通过 \`npm run serve\` 在浏览器实时拖拽时间轴审片，或通过 \`node core/build-film.mjs\` 一键合成带旁白与 \`-14 LUFS\` 混音的 1080p MP4。

---

## 安装配置

\`\`\`bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install

# Google Antigravity（推荐：加载 Skill + 侧边栏 Studio + 导演子智能体）
agy plugin install .

# Claude Code
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video

# OpenAI Codex / Cursor
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
\`\`\`

---

${featuredBlock}## <a id="styles"></a>完整目录：全部 ${styles.length} 种风格

${navLinks}

<br/>

${stationBlocks}---

## 相关项目

如需制作角色驱动的二维叙事动画，欢迎了解同系列开源项目 [**\`kaomei/stickman-video-director\`**](https://github.com/kaomei/stickman-video-director)。

交流与更新：[Telegram (\`t.me/stickmanskill\`)](https://telegram.me/stickmanskill) · [X (@CrazyKaomei)](https://x.com/CrazyKaomei)

## 开源协议

基于 [MIT License](LICENSE) 发布。
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const styles = loadAllStyles();
  const stations = groupByStation(styles);

  fs.writeFileSync(path.join(REPO_ROOT, "README.md"), buildEnglishReadme(styles, stations), "utf-8");
  fs.writeFileSync(path.join(REPO_ROOT, "README.zh-CN.md"), buildChineseReadme(styles, stations), "utf-8");
  console.log(`Generated editorial README.md and README.zh-CN.md (${styles.length} styles across ${stations.length} categories).`);
}
