<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) · [**📖 Style Index**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — 32 Pure-Code Motion Graphics Styles for AI Coding Agents" />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — 32 Pure-Code Motion Graphics Styles for AI Coding Agents" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT%20(100%25%20Commercial--Free)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/Pure--Code%20Styles-32-38bdf8?style=flat-square)](#the-32-styles-across-8-visual-stations)
[![Aspect](https://img.shields.io/badge/Native-16%3A9%20%26%209%3A16-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/Works%20With-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-second-quickstart)
[![Telegram](https://img.shields.io/badge/Telegram-1%2C000%2B%20Creators-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://telegram.me/stickmanskill)

**One prompt in — broadcast-grade 1080p explainer video out.**<br/>
**No After Effects. No $50/mo SaaS tax. Zero image-gen API gacha. 100% MIT Open Source.**

[**▶ Play All 32 Styles Live at 60fps**](https://kaomei.github.io/explainer-video/) · [**Quickstart**](#30-second-quickstart) · [**Antigravity Studio**](#-built-first-class-for-google-antigravity) · [**Director Playbook**](DIRECTOR.md) · [**Architecture**](ARCHITECTURE.md)

</div>

---

## What is `explainer-video`?

**`explainer-video`** (`github.com/kaomei/explainer-video`) is a **100% MIT-licensed open-source AI Agent Skill & Plugin** that turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a deterministic motion-graphics studio for **faceless YouTube explainer videos, SaaS product launches, financial breakdowns, and 9:16 Shorts**.

Instead of burning expensive generative-video credits or producing rigid PowerPoint slideshows, `explainer-video` draws every single frame in pure deterministic code (`HTML5 + HiDPI Canvas + SVG + Three.js`), pairs it with **free neural TTS word-level captions**, **14 procedural Foley SFX**, and **-14 LUFS sidechain-ducked audio**, and verifies every frame with an automated **dual-aspect visual QA gate (`readcheck`)** before exporting crisp H.264 MP4 video.

| Capability | Typical AI Video SaaS / Other Repos | `kaomei/explainer-video` |
| :--- | :--- | :--- |
| **Commercial Licensing** | Paid monthly tiers or `CC BY-NC` non-commercial docs | **100% Pure MIT License** — monetize freely on YouTube & client work |
| **Per-Video API Cost** | $5–$50/mo subscriptions + image/video gacha credits | **$0 Image/Video API Cost** — 100% deterministic local code rendering |
| **Agent Compatibility** | Locked to a single CLI | **Google Antigravity (Native Plugin + Studio Pane)** + Claude Code + Codex + Cursor |
| **Aspect Ratios** | Hardcoded 16:9 *or* 9:16 Reels-only | **Native Dual-Aspect (`16:9` YouTube & `9:16` Shorts)** in every style |
| **Visual QA** | Blind rendering with clipped/overlapping text | **Automated `readcheck.mjs`** checks text bounds, collisions & motion delta |
| **Audio & Voice** | Manual ElevenLabs downloads & timeline syncing | **Built-in Neural `edge-tts` + 14 Procedural SFX + `-14 LUFS` Loudness Mix** |

---

## 🪐 Built First-Class for Google Antigravity

While `explainer-video` follows the open [Agent Skills standard](https://agentskills.io) and runs smoothly in Claude Code, Codex, and Cursor, it ships **exclusive native superpowers** inside **Google Antigravity**:

1. **Interactive Explainer Studio Side-Pane (`MCP App`)**: Run `open_explainer_studio` (or open **Explainer Studio** from the `+` side-pane menu) to browse all 32 animated styles visually, toggle `16:9` vs `9:16`, type your topic, and dispatch a structured production prompt directly into chat with one click.
2. **One-Command Native Plugin Bundle**: Ships with `.antigravity-plugin/plugin.json`, starter prompt chips, `explainer-director` custom subagent, and `mcp_config.json`.
3. **Live 60fps Browser Scrubbing HUD**: Preview any generated scene locally (`npm run serve`) with an interactive timeline scrubber, `Space` play/pause, live `16:9 ↔ 9:16` aspect switching, and safe-zone overlays before committing to a full MP4 encode.

---

## ⚡ 30-Second Quickstart

### Prerequisites
- **Node.js 20+** and **FFmpeg 7+** (`brew install node ffmpeg` on macOS)
- **Python 3.9+** with `numpy`, `scipy`, `Pillow`, and optional `edge-tts` (`pip install numpy scipy Pillow edge-tts`)
- Local **Google Chrome / Chromium** (used headlessly via `playwright-core` — zero 1GB browser bundle bloat!)

### 1. Clone & Install (4 seconds, only 2 npm packages!)

```bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
```

### 2. Connect Your AI Coding Agent

#### Option A · Google Antigravity (Recommended — Full Studio UI + Skill + Subagent)

```bash
# Install as a native Antigravity plugin (loads Skill + Explainer Studio MCP App + Director Agent)
agy plugin install .
```

*(Or copy/symlink into `~/.gemini/config/plugins/explainer-video` — Antigravity discovers it automatically without restart!)*

#### Option B · Claude Code

```bash
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video
```

#### Option C · OpenAI Codex / Cursor / Gemini CLI

```bash
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
```

### 3. Send One Prompt — Get a Finished 1080p MP4

Paste any prompt into your agent:

```text
Use explainer-video in the "vox-halftone" style to make a 30-second 16:9 YouTube explainer about why $29 budget flights make more profit than luxury airlines. Include voiceover, captions, and -14 LUFS sound design.
```

```text
Make a 9:16 Shorts explainer in the "koe-monochrome" style about why 1 hour of deep leverage beats 10 hours of busywork.
```

```text
Build a 16:9 explainer in "geopolitics-map" showing why 3 maritime chokepoints control 40% of global energy trade.
```

---

## 🎨 The 32 Styles Across 8 Visual Stations

> Every card below is a **real deterministic code render** — zero stock footage, zero image-generation models. Click any style title to read its `STYLE.md` director spec, or [**open the Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) to scrub and switch `16:9 / 9:16` in real time!

### <a id="01-editorial"></a>01 · Editorial & Investigation

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-editorial"><img src="assets/readme/stations/01-editorial-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 01-editorial: Editorial & Investigation" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-editorial"><img src="assets/readme/stations/01-editorial-en-light.webp#gh-light-mode-only" width="100%" alt="Station 01-editorial: Editorial & Investigation" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="Vox Paper & Highlighter — The Hidden Profit Inside $29 Flights" /></a><br/>
      <b>01 · <a href="styles/vox-halftone/STYLE.md">Vox Paper & Highlighter</a></b> <code>vox-halftone</code><br/>
      <sub>Tactile newsprint grain, torn-paper evidence cards, yellow marker sweeps, and spring-loaded charts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/nyt-scrollstory/STYLE.md"><img src="assets/readme/cards/nyt-scrollstory.webp" width="100%" alt="Editorial Scrollytelling — When Home Prices Broke Away From Wages" /></a><br/>
      <b>02 · <a href="styles/nyt-scrollstory/STYLE.md">Editorial Scrollytelling</a></b> <code>nyt-scrollstory</code><br/>
      <sub>Crisp ivory newsroom typography, hairline column rules, shaded divergence curves, and precision data callouts.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/redacted-dossier/STYLE.md"><img src="assets/readme/cards/redacted-dossier.webp" width="100%" alt="Classified Investigation — Following the $4.2B Offshore Shell Trail" /></a><br/>
      <b>03 · <a href="styles/redacted-dossier/STYLE.md">Classified Investigation</a></b> <code>redacted-dossier</code><br/>
      <sub>Dark slate evidence desk, manila FOIA memos, peeling black redaction bars, crimson string boards, and stamp slams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-collage/STYLE.md"><img src="assets/readme/cards/headline-collage.webp" width="100%" alt="Press Cutout Montage — The Fine Print Hiding Inside 'Free' Trials" /></a><br/>
      <b>04 · <a href="styles/headline-collage/STYLE.md">Press Cutout Montage</a></b> <code>headline-collage</code><br/>
      <sub>Torn newspaper mastheads, spring-stacked press clippings, optical magnifying glass inspection, and bold pull-quotes.</sub>
    </td>
  </tr>
</table>

### <a id="02-minimal"></a>02 · Minimalist Philosophy & Essays

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-minimal"><img src="assets/readme/stations/02-minimal-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 02-minimal: Minimalist Philosophy & Essays" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-minimal"><img src="assets/readme/stations/02-minimal-en-light.webp#gh-light-mode-only" width="100%" alt="Station 02-minimal: Minimalist Philosophy & Essays" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-monochrome/STYLE.md"><img src="assets/readme/cards/koe-monochrome.webp" width="100%" alt="Dan Koe Hairline & Orbits — Entropy vs. Intentional Focus" /></a><br/>
      <b>05 · <a href="styles/koe-monochrome/STYLE.md">Dan Koe Hairline & Orbits</a></b> <code>koe-monochrome</code><br/>
      <sub>Obsidian void, luminous 1.8px hairlines, orbital focus vectors, recursive choice trees, and essay typography.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/visualize-value/STYLE.md"><img src="assets/readme/cards/visualize-value.webp" width="100%" alt="Stark Contrast Leverage — Selling Time vs. Building Leverage" /></a><br/>
      <b>06 · <a href="styles/visualize-value/STYLE.md">Stark Contrast Leverage</a></b> <code>visualize-value</code><br/>
      <sub>Pure black void, stark white geometric metaphors, linear-vs-exponential plots, fulcrums, and Venn intersections.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="Swiss International Grid — Three Rules of Asymmetric Design" /></a><br/>
      <b>07 · <a href="styles/swiss-kinetic/STYLE.md">Swiss International Grid</a></b> <code>swiss-kinetic</code><br/>
      <sub>Visible Müller-Brockmann modular grid lines, giant asymmetric numerals, International Orange blocks, and kinetic grotesk.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/zen-ink-paper/STYLE.md"><img src="assets/readme/cards/zen-ink-paper.webp" width="100%" alt="Parchment & Sacred Geometry — The Rhythm of Compounding Patience" /></a><br/>
      <b>08 · <a href="styles/zen-ink-paper/STYLE.md">Parchment & Sacred Geometry</a></b> <code>zen-ink-paper</code><br/>
      <sub>Warm cotton parchment, sumi-ink compass circles, Fibonacci golden spirals, harmonic pendulum waves, and calm serif frames.</sub>
    </td>
  </tr>
</table>

### <a id="03-finance"></a>03 · Finance, Markets & Wealth

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-finance"><img src="assets/readme/stations/03-finance-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 03-finance: Finance, Markets & Wealth" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-finance"><img src="assets/readme/stations/03-finance-en-light.webp#gh-light-mode-only" width="100%" alt="Station 03-finance: Finance, Markets & Wealth" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-terminal/STYLE.md"><img src="assets/readme/cards/bloomberg-terminal.webp" width="100%" alt="Quant Terminal & Alpha — Anatomy of an Institutional Breakout" /></a><br/>
      <b>09 · <a href="styles/bloomberg-terminal/STYLE.md">Quant Terminal & Alpha</a></b> <code>bloomberg-terminal</code><br/>
      <sub>Institutional dark matrix with amber command chrome, live OHLC candlesticks, order-book depth ladders, and Sharpe telemetry.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/neon-wealth/STYLE.md"><img src="assets/readme/cards/neon-wealth.webp" width="100%" alt="Dark Glass Portfolio — How a $2.48M Flywheel Compounds" /></a><br/>
      <b>10 · <a href="styles/neon-wealth/STYLE.md">Dark Glass Portfolio</a></b> <code>neon-wealth</code><br/>
      <sub>Obsidian frosted-glass cards, emerald & gold radial glows, rolling net-worth counters, and glowing cashflow streams.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/empire-timeline/STYLE.md"><img src="assets/readme/cards/empire-timeline.webp" width="100%" alt="Corporate Rise & Fall — From $320B Titan to Total Collapse" /></a><br/>
      <b>11 · <a href="styles/empire-timeline/STYLE.md">Corporate Rise & Fall</a></b> <code>empire-timeline</code><br/>
      <sub>Documentary slate chronicle with warm gold era rulers, $320B peak-and-collapse valuation mountains, and post-mortem cards.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/versus-arena/STYLE.md"><img src="assets/readme/cards/versus-arena.webp" width="100%" alt="Head-to-Head Benchmark — Open-Source AI vs Closed SaaS" /></a><br/>
      <b>12 · <a href="styles/versus-arena/STYLE.md">Head-to-Head Benchmark</a></b> <code>versus-arena</code><br/>
      <sub>High-impact electric blue vs blaze orange split arena, contender slam cards, tug-of-war metric bars, and weighted winner reveal.</sub>
    </td>
  </tr>
</table>

### <a id="04-tech"></a>04 · AI, Code & Architecture

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-tech"><img src="assets/readme/stations/04-tech-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 04-tech: AI, Code & Architecture" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-tech"><img src="assets/readme/stations/04-tech-en-light.webp#gh-light-mode-only" width="100%" alt="Station 04-tech: AI, Code & Architecture" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bento-apple/STYLE.md"><img src="assets/readme/cards/bento-apple.webp" width="100%" alt="Keynote Bento Grid — Inside the M-Series Neural Engine" /></a><br/>
      <b>13 · <a href="styles/bento-apple/STYLE.md">Keynote Bento Grid</a></b> <code>bento-apple</code><br/>
      <sub>Titanium keynote bento tiles with specular borders, spring-staggered architecture reveals, and cinematic camera zoom.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/neural-blueprint/STYLE.md"><img src="assets/readme/cards/neural-blueprint.webp" width="100%" alt="LLM & Agent Pipeline — How a Multi-Agent Loop Solves Tasks in 179ms" /></a><br/>
      <b>14 · <a href="styles/neural-blueprint/STYLE.md">LLM & Agent Pipeline</a></b> <code>neural-blueprint</code><br/>
      <sub>Cyber-slate blueprint grid, glowing token flow edges, parallel subagent tool nodes with live latency badges, and verified convergence.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/code-walkthrough/STYLE.md"><img src="assets/readme/cards/code-walkthrough.webp" width="100%" alt="Cinema Code & State — How a 7-Line Worker Pool Kills Tail Latency" /></a><br/>
      <b>15 · <a href="styles/code-walkthrough/STYLE.md">Cinema Code & State</a></b> <code>code-walkthrough</code><br/>
      <sub>macOS dark editor chrome, rich syntax-colored code reveal, synchronized active-line execution sweep, and O(1) complexity payoff.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/math-cosmos/STYLE.md"><img src="assets/readme/cards/math-cosmos.webp" width="100%" alt="Vector & Wave Intuition — Seeing Matrices & Fourier Waves Geometrically" /></a><br/>
      <b>16 · <a href="styles/math-cosmos/STYLE.md">Vector & Wave Intuition</a></b> <code>math-cosmos</code><br/>
      <sub>3Blue1Brown-inspired dark mathematical slate, live linear-algebra grid shear with basis vectors, and Fourier epicycle wave synthesis.</sub>
    </td>
  </tr>
</table>

### <a id="05-maps"></a>05 · Maps, History & Geopolitics

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-maps"><img src="assets/readme/stations/05-maps-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 05-maps: Maps, History & Geopolitics" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-maps"><img src="assets/readme/stations/05-maps-en-light.webp#gh-light-mode-only" width="100%" alt="Station 05-maps: Maps, History & Geopolitics" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-map/STYLE.md"><img src="assets/readme/cards/geopolitics-map.webp" width="100%" alt="Global Route & Chokepoints — When One Strait Reroutes Global Trade" /></a><br/>
      <b>17 · <a href="styles/geopolitics-map/STYLE.md">Global Route & Chokepoints</a></b> <code>geopolitics-map</code><br/>
      <sub>Deep-ocean cartography, animated maritime arteries, virtual camera chokepoint zooms, and supply-shock freight cards.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="Three.js Orbital Network — 99% of the Internet Lives on the Ocean Floor" /></a><br/>
      <b>18 · <a href="styles/3d-globe-network/STYLE.md">Three.js Orbital Network</a></b> <code>3d-globe-network</code><br/>
      <sub>Real-time Three.js WebGL globe, Fibonacci city beacons, pulsing subsea & satellite arcs, and crisp latency HUDs.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/tactical-radar/STYLE.md"><img src="assets/readme/cards/tactical-radar.webp" width="100%" alt="Radar & Telemetry Briefing — How Shadow Tankers Vanish Off AIS Radar" /></a><br/>
      <b>19 · <a href="styles/tactical-radar/STYLE.md">Radar & Telemetry Briefing</a></b> <code>tactical-radar</code><br/>
      <sub>Phosphor emerald polar scope, rotating sweep beam, AIS/ADS-B vector tracks, and tactical telemetry panels.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/historical-chronicle/STYLE.md"><img src="assets/readme/cards/historical-chronicle.webp" width="100%" alt="Parchment Atlas & Eras — How 1498 Shifted the Center of World Trade" /></a><br/>
      <b>20 · <a href="styles/historical-chronicle/STYLE.md">Parchment Atlas & Eras</a></b> <code>historical-chronicle</code><br/>
      <sub>Warm antique parchment, sepia cartography, rotating astrolabe compass rose, and multi-century Silk & Spice trade routes.</sub>
    </td>
  </tr>
</table>

### <a id="06-science"></a>06 · Science, Space & Teardowns

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-science"><img src="assets/readme/stations/06-science-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 06-science: Science, Space & Teardowns" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-science"><img src="assets/readme/stations/06-science-en-light.webp#gh-light-mode-only" width="100%" alt="Station 06-science: Science, Space & Teardowns" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="Flat-Vector Cosmos — Why Orange Dwarf Stars Are Best for Life" /></a><br/>
      <b>21 · <a href="styles/kurzgesagt-cosmos/STYLE.md">Flat-Vector Cosmos</a></b> <code>kurzgesagt-cosmos</code><br/>
      <sub>Cosmic indigo skies, geometric flat-vector planets with pill clouds, crescent shadows, and habitable-zone scale rings.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="CAD Technical Blueprint — How Geared Turbofans Cut Jet Fuel by 18%" /></a><br/>
      <b>22 · <a href="styles/engineering-blueprint/STYLE.md">CAD Technical Blueprint</a></b> <code>engineering-blueprint</code><br/>
      <sub>Prussian cyanotype CAD grid, mathematically meshing planetary gears, airflow vectors, and ISO tolerance blocks.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="Three.js Exploded Teardown — Inside a 1,200W CoWoS AI Superchip" /></a><br/>
      <b>23 · <a href="styles/exploded-3d/STYLE.md">Three.js Exploded Teardown</a></b> <code>exploded-3d</code><br/>
      <sub>Real Three.js 3D hardware stack, smooth vertical Y-axis exploded teardown, copper/silicon PBR lighting, and leader callouts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bio-cell-pulse/STYLE.md"><img src="assets/readme/cards/bio-cell-pulse.webp" width="100%" alt="Bioluminescent Micro-Scale — How Base Editing Fixes One Single DNA Letter" /></a><br/>
      <b>24 · <a href="styles/bio-cell-pulse/STYLE.md">Bioluminescent Micro-Scale</a></b> <code>bio-cell-pulse</code><br/>
      <sub>Bioluminescent teal depth-of-field, 3D-projected double helix DNA, CRISPR target glow, and circular microscope reticle HUD.</sub>
    </td>
  </tr>
</table>

### <a id="07-product"></a>07 · SaaS, Product & UI Motion

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-product"><img src="assets/readme/stations/07-product-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 07-product: SaaS, Product & UI Motion" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-product"><img src="assets/readme/stations/07-product-en-light.webp#gh-light-mode-only" width="100%" alt="Station 07-product: SaaS, Product & UI Motion" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/saas-camera-tour/STYLE.md"><img src="assets/readme/cards/saas-camera-tour.webp" width="100%" alt="Camera-Guided UI Tour — One-Click Autonomous Revenue Pipeline" /></a><br/>
      <b>25 · <a href="styles/saas-camera-tour/STYLE.md">Camera-Guided UI Tour</a></b> <code>saas-camera-tour</code><br/>
      <sub>Linear-grade dark violet-slate SaaS chrome, precision vector cursor choreography, camera zoom focus, and live status pills.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cli-hacker-demo/STYLE.md"><img src="assets/readme/cards/cli-hacker-demo.webp" width="100%" alt="Developer CLI & Benchmark — 60 FPS Video Build in 0.8s Cold Start" /></a><br/>
      <b>26 · <a href="styles/cli-hacker-demo/STYLE.md">Developer CLI & Benchmark</a></b> <code>cli-hacker-demo</code><br/>
      <sub>Crisp #07090E developer terminal film with deterministic keystroke typing, parallel worker progress bars, and cold-start benchmarks.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/chat-story-thread/STYLE.md"><img src="assets/readme/cards/chat-story-thread.webp" width="100%" alt="Agent Conversation Theater — From Q3 Report Prompt to 60s Video" /></a><br/>
      <b>27 · <a href="styles/chat-story-thread/STYLE.md">Agent Conversation Theater</a></b> <code>chat-story-thread</code><br/>
      <sub>Frosted dark-glass AI chat thread with spring prompt bubbles, expanding tool-call reasoning steps, and inline video preview cards.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/funnel-conversion/STYLE.md"><img src="assets/readme/cards/funnel-conversion.webp" width="100%" alt="Growth Funnel & Flywheel — Fixing the Leaky Onboarding Funnel (+2.8x)" /></a><br/>
      <b>28 · <a href="styles/funnel-conversion/STYLE.md">Growth Funnel & Flywheel</a></b> <code>funnel-conversion</code><br/>
      <sub>Tapered 4-stage conversion funnel with streaming user particles, crimson leak diagnostics flipping to emerald uplift, and ARR compounding.</sub>
    </td>
  </tr>
</table>

### <a id="08-kinetic"></a>08 · High-Tempo Rankings & Simulations

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-kinetic"><img src="assets/readme/stations/08-kinetic-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 08-kinetic: High-Tempo Rankings & Simulations" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-kinetic"><img src="assets/readme/stations/08-kinetic-en-light.webp#gh-light-mode-only" width="100%" alt="Station 08-kinetic: High-Tempo Rankings & Simulations" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/tier-list-ranking/STYLE.md"><img src="assets/readme/cards/tier-list-ranking.webp" width="100%" alt="S-Tier Ranking Board — Ranking 2026 Video Production Workflows" /></a><br/>
      <b>29 · <a href="styles/tier-list-ranking/STYLE.md">S-Tier Ranking Board</a></b> <code>tier-list-ranking</code><br/>
      <sub>Iconic YouTube S/A/B/C tier board with spring-snapped contender cards, tactile S-Tier slam shake, and 9.8/10 winner badge.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="Dynamic Leaderboard Race — How AI-Native Workflows Overtook the Stack (2020–2026)" /></a><br/>
      <b>30 · <a href="styles/bar-chart-race/STYLE.md">Dynamic Leaderboard Race</a></b> <code>bar-chart-race</code><br/>
      <sub>Continuous 2020–2026 horizontal bar-chart race with smooth rank-swap overtakes, live axis rescaling, and giant year watermark.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/crowd-simulation/STYLE.md"><img src="assets/readme/cards/crowd-simulation.webp" width="100%" alt="Monte Carlo Dot Simulation — 120 Agents & The Pareto Compounding Split" /></a><br/>
      <b>31 · <a href="styles/crowd-simulation/STYLE.md">Monte Carlo Dot Simulation</a></b> <code>crowd-simulation</code><br/>
      <sub>Primer/Kurzgesagt-style 120-agent deterministic Monte Carlo simulation streaming through probability gates into Pareto buckets.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kinetic-manifesto/STYLE.md"><img src="assets/readme/cards/kinetic-manifesto.webp" width="100%" alt="Poster Color-Block Stomp — Stop Making Slides. Ship Every Frame in Code." /></a><br/>
      <b>32 · <a href="styles/kinetic-manifesto/STYLE.md">Poster Color-Block Stomp</a></b> <code>kinetic-manifesto</code><br/>
      <sub>High-contrast Swiss poster color-block kinetic stomp: blaze orange, neon mint on obsidian, and architectural ivory framing.</sub>
    </td>
  </tr>
</table>



---

## 🛠️ CLI Commands & Pipeline

Run any built-in style demo or custom HTML scene directly from your terminal:

```bash
# 1. Launch local interactive 60fps preview server (with scrub bar & 16:9 <-> 9:16 switcher)
npm run serve

# 2. Run automated dual-aspect visual QA (bounds + text collision + motion check)
node core/render/readcheck.mjs vox-halftone --aspect both

# 3. Build a complete voiced, Foley-scored, -14 LUFS 1080p MP4 in one command
node core/build-film.mjs vox-halftone --aspect 16:9 --out out/vox-demo.mp4

# 4. Run full repository test & integrity suite
npm test
```

---

## 🤝 Sister Flagship Project (10,000+ Stars Ecosystem)

Building a **character-driven storytelling channel** instead of motion-graphics charts and maps? Check out our sister open-source flagship:

- 🎬 [**`kaomei/stickman-video-director`**](https://github.com/kaomei/stickman-video-director) (**10,000+ ⭐**) — Turn any script into expressive 2D stickman storytelling animations across 20+ character styles with voiceover, captions & SFX.
- 💬 **Creator Community**: Join **1,000+ faceless creators** in our English Telegram group → [**t.me/stickmanskill**](https://telegram.me/stickmanskill) · Follow [**@CrazyKaomei on X**](https://x.com/CrazyKaomei) for new style drops!

---

## 📄 License

Released under the [**MIT License**](LICENSE) — 100% free for personal channels, monetized YouTube Partner Program videos, SaaS marketing, and commercial client work.

If `explainer-video` saves you hours in After Effects or $50/mo in SaaS subscriptions, **drop a ⭐ Star on GitHub** to support the next wave of pure-code styles!
