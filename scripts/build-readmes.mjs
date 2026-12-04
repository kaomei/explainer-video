#!/usr/bin/env node
/**
 * explainer-video · scripts/build-readmes.mjs
 * Generates magazine-grade `README.md` (English) and `README.zh-CN.md` (Simplified Chinese)
 * with Light/Dark adaptive hero banners, 8 station headers, and 32 animated WebP style cards.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function buildEnglishReadme(styles, stations) {
  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    stationBlocks += `### <a id="${st.id}"></a>${st.id.slice(0, 2)} · ${st.titleEn}\n\n`;
    stationBlocks += `<p align="center">\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station ${st.id}: ${st.titleEn}" /></a>\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-en-light.webp#gh-light-mode-only" width="100%" alt="Station ${st.id}: ${st.titleEn}" /></a>\n`;
    stationBlocks += `</p>\n\n`;

    stationBlocks += `<table width="100%">\n`;
    for (let j = 0; j < st.styles.length; j += 2) {
      stationBlocks += `  <tr>\n`;
      for (let k = j; k < Math.min(j + 2, st.styles.length); k++) {
        const s = st.styles[k];
        stationBlocks += `    <td width="50%" valign="top">\n`;
        stationBlocks += `      <a href="styles/${s.id}/STYLE.md"><img src="assets/readme/cards/${s.id}.webp" width="100%" alt="${s.titleEn} — ${s.demoTitleEn}" /></a><br/>\n`;
        stationBlocks += `      <b>${String(s.order).padStart(2, "0")} · <a href="styles/${s.id}/STYLE.md">${s.titleEn}</a></b> <code>${s.id}</code><br/>\n`;
        stationBlocks += `      <sub>${s.taglineEn}</sub>\n`;
        stationBlocks += `    </td>\n`;
      }
      if (st.styles.length - j === 1) {
        stationBlocks += `    <td width="50%"></td>\n`;
      }
      stationBlocks += `  </tr>\n`;
    }
    stationBlocks += `</table>\n\n`;
  }

  return `<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) · [**📖 Style Index**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — ${styles.length} Pure-Code 3D & Explainer Styles for AI Coding Agents" />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — ${styles.length} Pure-Code 3D & Explainer Styles for AI Coding Agents" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT%20(100%25%20Commercial--Free)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/Pure--Code%20Styles-${styles.length}%20(${stations.length}%20Scenarios)-38bdf8?style=flat-square)](#the-50-styles-across-8-creator-scenarios)
[![Aspect](https://img.shields.io/badge/Native-16%3A9%20%26%209%3A16-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/Works%20With-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-second-quickstart)
[![Telegram](https://img.shields.io/badge/Telegram-1%2C000%2B%20Creators-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://telegram.me/stickmanskill)

**One prompt in — broadcast-grade 1080p explainer video out.**<br/>
**No After Effects. No $50/mo SaaS tax. Zero image-gen API gacha. 100% MIT Open Source.**

[**▶ Play All ${styles.length} Styles Live at 60fps**](https://kaomei.github.io/explainer-video/) · [**Quickstart**](#30-second-quickstart) · [**Antigravity Studio**](#-built-first-class-for-google-antigravity) · [**Director Playbook**](DIRECTOR.md) · [**Architecture**](ARCHITECTURE.md)

</div>

---

## What is \`explainer-video\`?

**\`explainer-video\`** (\`github.com/kaomei/explainer-video\`) is a **100% MIT-licensed open-source AI Agent Skill & Plugin** that turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a deterministic 3D & motion-graphics film studio — shipping **${styles.length} wildly distinct visual styles across ${stations.length} visual worlds** (Three.js 3D MacBook/iPhone product launches, 20,000-point LiDAR scans, raymarched GLSL black holes, Vox paper & highlighters, Polaroid crime corkboards, dusty green chalkboards, papercraft stop-motion, Bloomberg terminals, 3Blue1Brown math, retro CRT/VHS, and 9:16 kinetic Shorts).

Instead of burning expensive generative-video credits or producing rigid PowerPoint slideshows, \`explainer-video\` draws every single frame in pure deterministic code (\`HTML5 + HiDPI Canvas + SVG + Three.js\`), pairs it with **free neural TTS word-level captions**, **14 procedural Foley SFX**, and **-14 LUFS sidechain-ducked audio**, and verifies every frame with an automated **dual-aspect visual QA gate (\`readcheck\`)** before exporting crisp H.264 MP4 video.

| Capability | Typical AI Video SaaS / Other Repos | \`kaomei/explainer-video\` |
| :--- | :--- | :--- |
| **Commercial Licensing** | Paid monthly tiers or \`CC BY-NC\` non-commercial docs | **100% Pure MIT License** — monetize freely on YouTube & client work |
| **Per-Video API Cost** | $5–$50/mo subscriptions + image/video gacha credits | **$0 Image/Video API Cost** — 100% deterministic local code rendering |
| **Agent Compatibility** | Locked to a single CLI | **Google Antigravity (Native Plugin + Studio Pane)** + Claude Code + Codex + Cursor |
| **Aspect Ratios** | Hardcoded 16:9 *or* 9:16 Reels-only | **Native Dual-Aspect (\`16:9\` YouTube & \`9:16\` Shorts)** in every style |
| **Visual QA** | Blind rendering with clipped/overlapping text | **Automated \`readcheck.mjs\`** checks text bounds, collisions & motion delta |
| **Audio & Voice** | Manual ElevenLabs downloads & timeline syncing | **Built-in Neural \`edge-tts\` + 14 Procedural SFX + \`-14 LUFS\` Loudness Mix** |

---

## 🪐 Built First-Class for Google Antigravity

While \`explainer-video\` follows the open [Agent Skills standard](https://agentskills.io) and runs smoothly in Claude Code, Codex, and Cursor, it ships **exclusive native superpowers** inside **Google Antigravity**:

1. **Interactive Explainer Studio Side-Pane (\`MCP App\`)**: Run \`open_explainer_studio\` (or open **Explainer Studio** from the \`+\` side-pane menu) to browse all ${styles.length} animated styles visually, toggle \`16:9\` vs \`9:16\`, type your topic, and dispatch a structured production prompt directly into chat with one click.
2. **One-Command Native Plugin Bundle**: Ships with \`.antigravity-plugin/plugin.json\`, starter prompt chips, \`explainer-director\` custom subagent, and \`mcp_config.json\`.
3. **Live 60fps Browser Scrubbing HUD**: Preview any generated scene locally (\`npm run serve\`) with an interactive timeline scrubber, \`Space\` play/pause, live \`16:9 ↔ 9:16\` aspect switching, and safe-zone overlays before committing to a full MP4 encode.

---

## ⚡ 30-Second Quickstart

### Prerequisites
- **Node.js 20+** and **FFmpeg 7+** (\`brew install node ffmpeg\` on macOS)
- **Python 3.9+** with \`numpy\`, \`scipy\`, \`Pillow\`, and optional \`edge-tts\` (\`pip install numpy scipy Pillow edge-tts\`)
- Local **Google Chrome / Chromium** (used headlessly via \`playwright-core\` — zero 1GB browser bundle bloat!)

### 1. Clone & Install (4 seconds, only 2 npm packages!)

\`\`\`bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
\`\`\`

### 2. Connect Your AI Coding Agent

#### Option A · Google Antigravity (Recommended — Full Studio UI + Skill + Subagent)

\`\`\`bash
# Install as a native Antigravity plugin (loads Skill + Explainer Studio MCP App + Director Agent)
agy plugin install .
\`\`\`

*(Or copy/symlink into \`~/.gemini/config/plugins/explainer-video\` — Antigravity discovers it automatically without restart!)*

#### Option B · Claude Code

\`\`\`bash
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video
\`\`\`

#### Option C · OpenAI Codex / Cursor / Gemini CLI

\`\`\`bash
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
\`\`\`

### 3. Send One Prompt — Get a Finished 1080p MP4

Paste any prompt into your agent:

\`\`\`text
Use explainer-video in the "macbook-3d-showcase" style to make a 20-second 16:9 Three.js 3D laptop launch video for my open-source AI tool, including live code on the 3D display and -14 LUFS sound design.
\`\`\`

\`\`\`text
Make a 16:9 documentary investigation in the "magnates-corkboard" style (Polaroids + red yarn + flashlight) or "vox-halftone" style about how $29 budget flights make hidden millions.
\`\`\`

\`\`\`text
Create a 9:16 Shorts explainer in "chalkboard-lecture" or "kinetic-stomp-drums" explaining why 1 hour of code leverage beats 10 hours of manual work.
\`\`\`

---

## 🎨 The ${styles.length} Styles Across ${stations.length} Creator Scenarios

> Every card below is a **real deterministic code render** — zero stock footage, zero image-generation models. Click any style title to read its \`STYLE.md\` director spec, or [**open the Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) to scrub and switch \`16:9 / 9:16\` in real time!

${stationBlocks}

---

## 🛠️ CLI Commands & Pipeline

Run any built-in style demo or custom HTML scene directly from your terminal:

\`\`\`bash
# 1. Launch local interactive 60fps preview server (with scrub bar & 16:9 <-> 9:16 switcher)
npm run serve

# 2. Run automated dual-aspect visual QA (bounds + text collision + motion check)
node core/render/readcheck.mjs vox-halftone --aspect both

# 3. Build a complete voiced, Foley-scored, -14 LUFS 1080p MP4 in one command
node core/build-film.mjs vox-halftone --aspect 16:9 --out out/vox-demo.mp4

# 4. Run full repository test & integrity suite
npm test
\`\`\`

---

## 🤝 Sister Flagship Project (10,000+ Stars Ecosystem)

Building a **character-driven storytelling channel** instead of motion-graphics charts and maps? Check out our sister open-source flagship:

- 🎬 [**\`kaomei/stickman-video-director\`**](https://github.com/kaomei/stickman-video-director) (**10,000+ ⭐**) — Turn any script into expressive 2D stickman storytelling animations across 20+ character styles with voiceover, captions & SFX.
- 💬 **Creator Community**: Join **1,000+ faceless creators** in our English Telegram group → [**t.me/stickmanskill**](https://telegram.me/stickmanskill) · Follow [**@CrazyKaomei on X**](https://x.com/CrazyKaomei) for new style drops!

---

## 📄 License

Released under the [**MIT License**](LICENSE) — 100% free for personal channels, monetized YouTube Partner Program videos, SaaS marketing, and commercial client work.

If \`explainer-video\` saves you hours in After Effects or $50/mo in SaaS subscriptions, **drop a ⭐ Star on GitHub** to support the next wave of pure-code styles!
`;
}

function buildChineseReadme(styles, stations) {
  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    stationBlocks += `### <a id="${st.id}"></a>${st.id.slice(0, 2)} · ${st.titleZh}（${st.titleEn}）\n\n`;
    stationBlocks += `<p align="center">\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Station ${st.id}: ${st.titleZh}" /></a>\n`;
    stationBlocks += `  <a href="https://kaomei.github.io/explainer-video/#${st.id}"><img src="assets/readme/stations/${st.id}-zh-light.webp#gh-light-mode-only" width="100%" alt="Station ${st.id}: ${st.titleZh}" /></a>\n`;
    stationBlocks += `</p>\n\n`;

    stationBlocks += `<table width="100%">\n`;
    for (let j = 0; j < st.styles.length; j += 2) {
      stationBlocks += `  <tr>\n`;
      for (let k = j; k < Math.min(j + 2, st.styles.length); k++) {
        const s = st.styles[k];
        stationBlocks += `    <td width="50%" valign="top">\n`;
        stationBlocks += `      <a href="styles/${s.id}/STYLE.md"><img src="assets/readme/cards/${s.id}.webp" width="100%" alt="${s.titleZh} — ${s.demoTitleZh}" /></a><br/>\n`;
        stationBlocks += `      <b>${String(s.order).padStart(2, "0")} · <a href="styles/${s.id}/STYLE.md">${s.titleZh}</a></b> <code>${s.id}</code><br/>\n`;
        stationBlocks += `      <sub>${s.taglineZh}</sub>\n`;
        stationBlocks += `    </td>\n`;
      }
      if (st.styles.length - j === 1) {
        stationBlocks += `    <td width="50%"></td>\n`;
      }
      stationBlocks += `  </tr>\n`;
    }
    stationBlocks += `</table>\n\n`;
  }

  return `<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 在线 60fps 实时画廊**](https://kaomei.github.io/explainer-video/) · [**📖 全部风格索引**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-zh-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — ${styles.length} 套纯代码 3D 与高定动画视频风格" />
  <img src="assets/readme/cover-zh-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — ${styles.length} 套纯代码 3D 与高定动画视频风格" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/协议-MIT%20(100%25%20免费可商用)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/纯代码高定风格-${styles.length}%20(${stations.length}%20大应用场景)-38bdf8?style=flat-square)](#8-大应用场景--50-套纯代码大片全览)
[![Aspect](https://img.shields.io/badge/原生双画幅-16%3A9%20横屏%20%26%209%3A16%20竖屏-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/完美支持-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-秒极速上手)

**给 AI 一句话或一篇稿子，直接拿回广播级 1080p 纯代码动画讲解视频。**<br/>
**不用学 After Effects · 拒绝 $50/月 SaaS 订阅税 · 0 生图抽卡费 · 100% MIT 免费商用**

[**▶ 打开在线 60fps 交互画廊**](https://kaomei.github.io/explainer-video/) · [**30 秒上手**](#30-秒极速上手) · [**Antigravity 原生导演台**](#-google-antigravity-原生一等公民体验) · [**导演运镜手册**](DIRECTOR.md) · [**架构原理**](ARCHITECTURE.md)

</div>

---

## 这是什么？

**\`explainer-video\`**（\`github.com/kaomei/explainer-video\`）是一套 **100% MIT 协议开源的纯代码动画讲解视频（Motion Graphics Explainer）技能包与原生插件**，专为 **Google Antigravity**、**Claude Code**、**OpenAI Codex** 与 **Cursor** 打造。

告别昂贵且文字乱码的 AI 视频抽卡模型，也告别枯燥的“PPT 翻页式”代码幻灯片——本项目每帧画面全部由确定性前端代码（\`HTML5 + HiDPI Canvas + SVG + Three.js\`）绘制，内置 **免费神经网络配音与词级字幕对齐**、**14 种纯代码程序化拟音音效（Foley SFX）**、**-14 LUFS 自动闪避广播级混音**，并在出片前强制经过 **双画幅自动视觉质检（\`readcheck\`）**，彻底杜绝文字出界与重叠。

| 维度 | 传统 AI 视频 SaaS / 其他同类仓库 | \`kaomei/explainer-video\` |
| :--- | :--- | :--- |
| **开源商用授权** | 按月付费订阅，或文档采用 \`CC BY-NC\` 禁止商用 | **100% 纯正 MIT 协议** —— YouTube 流量变现、B 站/视频号、接甲方商单完全免费合规 |
| **单条制作成本** | 烧生图/生视频 API 抽卡费，单支几美元起 | **$0 视觉 API 成本** —— 100% 本地纯代码确定性矢量渲染，4K 级锐利不乱码 |
| **智能体生态** | 锁死单一终端工具 | **Google Antigravity 一等公民（含侧边栏可视化导演台）** + 无缝兼容 Claude Code / Codex / Cursor |
| **画幅适配** | 仅支持横屏或仅支持竖屏 Reels | **${styles.length} 套风格全部原生自适应 \`16:9\` 横屏长视频 + \`9:16\` 竖屏短视频** |
| **画面质检闭环** | 盲渲交付，经常出现文字挤出屏幕或重叠 | **内置 \`readcheck.mjs\` 自动质检** —— 逐帧检测真实矩阵投影包围盒、重叠率与动态帧差 |

---

## 🪐 Google Antigravity 原生一等公民体验

本项目遵循开放 Agent Skills 标准，同时专门针对 **Google Antigravity** 打造了纯命令行工具无法实现的交互体验：

1. **侧边栏交互式导演台（\`Explainer Studio MCP App\`）**：安装插件后，在 Antigravity 侧边栏 \`+\` 菜单打开 **Explainer Studio**（或让 Agent 调用 \`open_explainer_studio\`），即可实时预览 ${styles.length} 套风格动态色板、切换 \`16:9 / 9:16\`、输入选题并一键把定制导演指令发回当前对话。
2. **本地 60fps 审片播放器（\`player.js\`）**：运行 \`npm run serve\` 在浏览器实时拖拽时间轴审片，按 \`Space\` 启停、一键实时切换横竖屏、按 \`S\` 开启安全区辅助线，满意后再一键合成高清 MP4。

---

## ⚡ 30 秒极速上手

### 环境要求
- **Node.js 20+** 与 **FFmpeg 7+**（macOS 执行 \`brew install node ffmpeg\`）
- **Python 3.9+** 及音频/图像标准科学库（\`pip install numpy scipy Pillow edge-tts\`）
- 本机已安装 **Google Chrome**（通过轻量 \`playwright-core\` 直接调用，无需重复下载几百 MB 浏览器包）

### 1. 克隆安装（仅 2 个轻量 npm 依赖，4 秒装完）

\`\`\`bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
\`\`\`

### 2. 挂载到你的 AI 编程工具

#### 方式 A · Google Antigravity（推荐 —— 完整激活 Skill + 侧边栏 Studio + 导演子智能体）

\`\`\`bash
agy plugin install .
\`\`\`

#### 方式 B · Claude Code / OpenAI Codex / Cursor

\`\`\`bash
# Claude Code
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video

# OpenAI Codex
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
\`\`\`

### 3. 发一句话直接出成片

\`\`\`text
用 explainer-video 的 vox-halftone（暖纸荧光笔拆解）风格，做一支 30 秒 16:9 英文讲解视频，拆解“为什么 29 美元的特价机票反而最赚钱”，带英文配音、对齐字幕和 -14 LUFS 音效。
\`\`\`

\`\`\`text
用 koe-monochrome（极简黑白几何哲学）风格，做一支 9:16 竖屏短视频，讲清楚“为什么普通人越忙越穷，而代码与媒体具有零边际成本杠杆”。
\`\`\`

---

## 🎨 ${stations.length} 大应用场景 × ${styles.length} 套纯代码大片全览

> 下方所有动图均由本仓库代码 **100% 实机确定性渲染**（零素材拼凑、零生图模型）。点击任意风格名称查看导演规范 \`STYLE.md\`，或前往 [**在线 60fps 交互画廊**](https://kaomei.github.io/explainer-video/) 实时拖拽预览！

${stationBlocks}

---

## 🤝 姐妹万星旗舰项目

想做**有角色表演、幽默反转的火柴人叙事动画**？欢迎搭配使用同门近万星开源旗舰：

- 🎬 [**\`kaomei/stickman-video-director\`**](https://github.com/kaomei/stickman-video-director)（**10,000+ ⭐**）—— 一句话把剧本变成 20+ 种画风的火柴人故事视频（含配音、字幕与音效）。
- 💬 **创作者交流社区**：英文 Telegram 群 [**t.me/stickmanskill**](https://telegram.me/stickmanskill)（1,000+ 创作者） · 关注 X [**@CrazyKaomei**](https://x.com/CrazyKaomei) 获取最新开源弹药！

---

## 📄 开源协议

基于 [**MIT License**](LICENSE) 开源 —— 个人自媒体、YouTube 获利计划（YPP）、企业宣传片与商业接单均可 100% 免费自由使用。欢迎点亮右上角 **⭐ Star** 支持后续更多视觉风格更新！
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const styles = loadAllStyles();
  const stations = groupByStation(styles);

  fs.writeFileSync(path.join(REPO_ROOT, "README.md"), buildEnglishReadme(styles, stations), "utf-8");
  fs.writeFileSync(path.join(REPO_ROOT, "README.zh-CN.md"), buildChineseReadme(styles, stations), "utf-8");
  console.log(`Generated README.md and README.zh-CN.md (${styles.length} styles across ${stations.length} stations).`);
}
