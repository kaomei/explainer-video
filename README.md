<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) · [**📖 Style Index**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — 50 Pure-Code 3D & Explainer Styles for AI Coding Agents" />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — 50 Pure-Code 3D & Explainer Styles for AI Coding Agents" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT%20(100%25%20Commercial--Free)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/Pure--Code%20Styles-50%20(8%20Scenarios)-38bdf8?style=flat-square)](#the-50-styles-across-8-creator-scenarios)
[![Aspect](https://img.shields.io/badge/Native-16%3A9%20%26%209%3A16-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/Works%20With-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-second-quickstart)
[![Telegram](https://img.shields.io/badge/Telegram-1%2C000%2B%20Creators-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://telegram.me/stickmanskill)

**One prompt in — broadcast-grade 1080p explainer video out.**<br/>
**No After Effects. No $50/mo SaaS tax. Zero image-gen API gacha. 100% MIT Open Source.**

[**▶ Play All 50 Styles Live at 60fps**](https://kaomei.github.io/explainer-video/) · [**Quickstart**](#30-second-quickstart) · [**Antigravity Studio**](#-built-first-class-for-google-antigravity) · [**Director Playbook**](DIRECTOR.md) · [**Architecture**](ARCHITECTURE.md)

</div>

---

## What is `explainer-video`?

**`explainer-video`** (`github.com/kaomei/explainer-video`) is a **100% MIT-licensed open-source AI Agent Skill & Plugin** that turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a deterministic 3D & motion-graphics film studio — shipping **50 wildly distinct visual styles across 8 visual worlds** (Three.js 3D MacBook/iPhone product launches, 20,000-point LiDAR scans, raymarched GLSL black holes, Vox paper & highlighters, Polaroid crime corkboards, dusty green chalkboards, papercraft stop-motion, Bloomberg terminals, 3Blue1Brown math, retro CRT/VHS, and 9:16 kinetic Shorts).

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

1. **Interactive Explainer Studio Side-Pane (`MCP App`)**: Run `open_explainer_studio` (or open **Explainer Studio** from the `+` side-pane menu) to browse all 50 animated styles visually, toggle `16:9` vs `9:16`, type your topic, and dispatch a structured production prompt directly into chat with one click.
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
Use explainer-video in the "macbook-3d-showcase" style to make a 20-second 16:9 Three.js 3D laptop launch video for my open-source AI tool, including live code on the 3D display and -14 LUFS sound design.
```

```text
Make a 16:9 documentary investigation in the "magnates-corkboard" style (Polaroids + red yarn + flashlight) or "vox-halftone" style about how $29 budget flights make hidden millions.
```

```text
Create a 9:16 Shorts explainer in "chalkboard-lecture" or "kinetic-stomp-drums" explaining why 1 hour of code leverage beats 10 hours of manual work.
```

---

## 🎨 The 50 Styles Across 8 Creator Scenarios

> Every card below is a **real deterministic code render** — zero stock footage, zero image-generation models. Click any style title to read its `STYLE.md` director spec, or [**open the Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) to scrub and switch `16:9 / 9:16` in real time!

### <a id="01-product-launch"></a>01 · Product, App & Open-Source Launches

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 01-product-launch: Product, App & Open-Source Launches" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-en-light.webp#gh-light-mode-only" width="100%" alt="Station 01-product-launch: Product, App & Open-Source Launches" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/macbook-3d-showcase/STYLE.md"><img src="assets/readme/cards/macbook-3d-showcase.webp" width="100%" alt="Three.js Titanium Laptop Launch — Ship Production Launch Films Straight From Code" /></a><br/>
      <b>01 · <a href="styles/macbook-3d-showcase/STYLE.md">Three.js Titanium Laptop Launch</a></b> <code>macbook-3d-showcase</code><br/>
      <sub>Anodized 3D laptop lid-open reveal, live CanvasTexture app screen, floating 3D glass layers, and studio rim lighting.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/saas-spatial-tour/STYLE.md"><img src="assets/readme/cards/saas-spatial-tour.webp" width="100%" alt="Linear-Grade 3D Spatial SaaS Tour — Linear-Grade 3D Spatial SaaS Launch Film" /></a><br/>
      <b>02 · <a href="styles/saas-spatial-tour/STYLE.md">Linear-Grade 3D Spatial SaaS Tour</a></b> <code>saas-spatial-tour</code><br/>
      <sub>CSS3 1300px perspective frosted-glass SaaS workspace, glowing cursor click shockwave, elevated ⌘K command modal, +664% MRR surge, and spatial triptych.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/iphone-spatial-reel/STYLE.md"><img src="assets/readme/cards/iphone-spatial-reel.webp" width="100%" alt="3D Smartphone App Showreel — Launch Mobile Apps in Warm 3D Studio Space" /></a><br/>
      <b>03 · <a href="styles/iphone-spatial-reel/STYLE.md">3D Smartphone App Showreel</a></b> <code>iphone-spatial-reel</code><br/>
      <sub>Warm studio-lit 3D titanium smartphone with live 60fps Dynamic Island waveform, swipeable cards, and spatial callout tracking.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/spatial-command-k/STYLE.md"><img src="assets/readme/cards/spatial-command-k.webp" width="100%" alt="Spatial Command-K & Aurora Glass — Ship Global Infrastructure From One ⌘K Bar" /></a><br/>
      <b>04 · <a href="styles/spatial-command-k/STYLE.md">Spatial Command-K & Aurora Glass</a></b> <code>spatial-command-k</code><br/>
      <sub>GPU aurora silk-wave GLSL shader paired with Raycast-grade frosted-glass Command-K spotlight, cursor shockwaves, and global edge map.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/github-3d-skyline/STYLE.md"><img src="assets/readme/cards/github-3d-skyline.webp" width="100%" alt="Three.js Commit City & Repo Launch — Turn Every Commit Into a 3D Open-Source Launch" /></a><br/>
      <b>05 · <a href="styles/github-3d-skyline/STYLE.md">Three.js Commit City & Repo Launch</a></b> <code>github-3d-skyline</code><br/>
      <sub>16×7 Three.js emerald commit skyscraper matrix with drone canyon fly-through, 4x golden viral monolith, and 30,000-star launch lockup.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bento-keynote/STYLE.md"><img src="assets/readme/cards/bento-keynote.webp" width="100%" alt="Daylight Titanium Keynote Bento — Present Six Flagship Specs in One Keynote Grid" /></a><br/>
      <b>06 · <a href="styles/bento-keynote/STYLE.md">Daylight Titanium Keynote Bento</a></b> <code>bento-keynote</code><br/>
      <sub>Bright architectural silver Apple-keynote Bento grid with 2.3x neural chip macro dive, whip-pan telemetry, and full spec wall reveal.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/product-hunt-teaser/STYLE.md"><img src="assets/readme/cards/product-hunt-teaser.webp" width="100%" alt="Product Hunt #1 Launch Teaser — Stop Paying the Tool Tax — #1 Product of the Day" /></a><br/>
      <b>07 · <a href="styles/product-hunt-teaser/STYLE.md">Product Hunt #1 Launch Teaser</a></b> <code>product-hunt-teaser</code><br/>
      <sub>Painful SaaS invoice pileup, 3D Coral & Obsidian studio flip reveal, 2x2 maker review wall with pulsing ▲ 1,940 upvote box, and #1 Product of the Day trophy.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="02-viral-shorts"></a>02 · Viral Shorts, X Threads & Rankings

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 02-viral-shorts: Viral Shorts, X Threads & Rankings" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-en-light.webp#gh-light-mode-only" width="100%" alt="Station 02-viral-shorts: Viral Shorts, X Threads & Rankings" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kinetic-stomp-drums/STYLE.md"><img src="assets/readme/cards/kinetic-stomp-drums.webp" width="100%" alt="Apple Don't-Blink Percussion Type Slam — Stop Scrolling. Write One Prompt. Own Your Studio." /></a><br/>
      <b>08 · <a href="styles/kinetic-stomp-drums/STYLE.md">Apple Don't-Blink Percussion Type Slam</a></b> <code>kinetic-stomp-drums</code><br/>
      <sub>High-voltage 2.5s full-bleed background color inversions, spring-slamming viewport typography, kinetic sunbursts, and percussion camera punch.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/social-thread-viral/STYLE.md"><img src="assets/readme/cards/social-thread-viral.webp" width="100%" alt="Viral X Thread & Chat Receipts — How 200 Lines of JS Sparked a 4.8M-View X Thread" /></a><br/>
      <b>09 · <a href="styles/social-thread-viral/STYLE.md">Viral X Thread & Chat Receipts</a></b> <code>social-thread-viral</code><br/>
      <sub>Hyper-realistic 3D dark-glass X hero post (4.8M views), leaked Slack/iMessage chat with emoji reactions, 1.35x optical receipt zoom, and viral growth anatomy.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="Multi-Decade Overtake Leaderboard Race — 2018 to 2026: How Deterministic Code Climbed From #6 to #1" /></a><br/>
      <b>10 · <a href="styles/bar-chart-race/STYLE.md">Multi-Decade Overtake Leaderboard Race</a></b> <code>bar-chart-race</code><br/>
      <sub>Warm FT/Economist broadsheet paper, continuous 6-lane rank-swap physics, mid-race overtake callouts, and 2026 #1 crown finish.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/tier-list-arena/STYLE.md"><img src="assets/readme/cards/tier-list-arena.webp" width="100%" alt="S-to-D Tier Slam & Crown Verdict — Ranking Every Video Stack From D-Tier to 9.9/10 S-Tier Crown" /></a><br/>
      <b>11 · <a href="styles/tier-list-arena/STYLE.md">S-to-D Tier Slam & Crown Verdict</a></b> <code>tier-list-arena</code><br/>
      <sub>Vivid 5-row S-to-D neon tier board, rapid contender slams with score pills, A-tier fake-out hover, and golden shockwave S-Tier crown.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/versus-head2head/STYLE.md"><img src="assets/readme/cards/versus-head2head.webp" width="100%" alt="Split-Screen Contender Clash Arena — Open Weights vs Closed API: The Production Showdown" /></a><br/>
      <b>12 · <a href="styles/versus-head2head/STYLE.md">Split-Screen Contender Clash Arena</a></b> <code>versus-head2head</code><br/>
      <sub>Diagonal cobalt-vs-blaze split-screen arena, contender slam with camera shake, 4-round tug-of-war battle bars, live 5-axis radar pentagon, and verdict crown.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/hook-myth-buster/STYLE.md"><img src="assets/readme/cards/hook-myth-buster.webp" width="100%" alt="Viral Myth-vs-Truth Rip Reveal — 93% of Creators Believe This Upload Myth" /></a><br/>
      <b>13 · <a href="styles/hook-myth-buster/STYLE.md">Viral Myth-vs-Truth Rip Reveal</a></b> <code>hook-myth-buster</code><br/>
      <sub>Full-bleed crimson myth poster with slammed stamp, diagonal lightning rip into an emerald retention lab, 3 golden playbook cards, and bookmark vault.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/year-wrapped-recap/STYLE.md"><img src="assets/readme/cards/year-wrapped-recap.webp" width="100%" alt="Spotify-Grade Wrapped Data Showreel — Your 2026 in Motion — Top 0.2% Visual Architect" /></a><br/>
      <b>14 · <a href="styles/year-wrapped-recap/STYLE.md">Spotify-Grade Wrapped Data Showreel</a></b> <code>year-wrapped-recap</code><br/>
      <sub>Full-bleed color explosion with rotating starburst ribbons, spinning holographic disc, 184,920 rolling Memphis odometer, 5-rank genre pills, and 3D archetype tarot card.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="03-ai-tech"></a>03 · AI Models, Agent Swarms & Code Tutorials

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 03-ai-tech: AI Models, Agent Swarms & Code Tutorials" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-en-light.webp#gh-light-mode-only" width="100%" alt="Station 03-ai-tech: AI Models, Agent Swarms & Code Tutorials" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/agent-swarm-orch/STYLE.md"><img src="assets/readme/cards/agent-swarm-orch.webp" width="100%" alt="Multi-Agent Swarm Command Center — Build Full SaaS Launch Video — 6-Agent Swarm Live" /></a><br/>
      <b>15 · <a href="styles/agent-swarm-orch/STYLE.md">Multi-Agent Swarm Command Center</a></b> <code>agent-swarm-orch</code><br/>
      <sub>Futuristic 6-agent AI mission control with hexagonal coordinator core, live glass sandbox mini-windows, Bezier data orbs, QA self-healing loop, and 18s MP4 fusion.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cinema-code-diff/STYLE.md"><img src="assets/readme/cards/cinema-code-diff.webp" width="100%" alt="Cinema IDE Refactor & Flamegraph — From O(n²) Bottleneck to 220x Speedup in 4 Lines" /></a><br/>
      <b>16 · <a href="styles/cinema-code-diff/STYLE.md">Cinema IDE Refactor & Flamegraph</a></b> <code>cinema-code-diff</code><br/>
      <sub>GitHub Dark pro IDE hotspot reveal, animated git-diff sweep, CPU flamegraph drop from 840ms to 3.8ms, and 148/148 green benchmarks.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/llm-transformer-3d/STYLE.md"><img src="assets/readme/cards/llm-transformer-3d.webp" width="100%" alt="Three.js 3D Attention Matrix & Tokens — Inside a 3D Transformer: From Token Cubes to 94.2% Next-Token Prediction" /></a><br/>
      <b>17 · <a href="styles/llm-transformer-3d/STYLE.md">Three.js 3D Attention Matrix & Tokens</a></b> <code>llm-transformer-3d</code><br/>
      <sub>3D token embedding cubes, 24 curved self-attention laser arcs, 4 translucent Transformer tensor slabs, and 3D Softmax probability tower.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/system-arch-iso/STYLE.md"><img src="assets/readme/cards/system-arch-iso.webp" width="100%" alt="2.5D Cloud Microservices Architecture — How a Cloud Architecture Absorbs 100,000 Requests Per Second" /></a><br/>
      <b>18 · <a href="styles/system-arch-iso/STYLE.md">2.5D Cloud Microservices Architecture</a></b> <code>system-arch-iso</code><br/>
      <sub>Clean light-slate isometric drafting grid, 100K RPS Edge CDN shield, autoscaling worker cubes, Redis + async queue, and DB cylinders.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cli-terminal-launch/STYLE.md"><img src="assets/readme/cards/cli-terminal-launch.webp" width="100%" alt="Neon Glass CLI & DevTool Launch — Zero to 1080p Launch Video in One npx Command" /></a><br/>
      <b>19 · <a href="styles/cli-terminal-launch/STYLE.md">Neon Glass CLI & DevTool Launch</a></b> <code>cli-terminal-launch</code><br/>
      <sub>Warp/Ghostty frosted glass terminal over macOS aurora mesh, blazing emerald/cyan progress bars, split-screen preview player, and npm install hero card.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/ai-benchmark-arena/STYLE.md"><img src="assets/readme/cards/ai-benchmark-arena.webp" width="100%" alt="Frontier AI Pareto Scatter & Speed Race — Breaking the Intelligence-to-Cost Pareto Frontier" /></a><br/>
      <b>20 · <a href="styles/ai-benchmark-arena/STYLE.md">Frontier AI Pareto Scatter & Speed Race</a></b> <code>ai-benchmark-arena</code><br/>
      <sub>Illuminated 2D Elo-vs-Cost Pareto Gold Zone scatter arena, rocket-orb frontier curve bend, grouped benchmark speed race, and executive #1 matrix.</sub>
    </td>
  </tr>
</table>

### <a id="04-documentary"></a>04 · Investigations, True Crime & Biographies

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 04-documentary: Investigations, True Crime & Biographies" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-en-light.webp#gh-light-mode-only" width="100%" alt="Station 04-documentary: Investigations, True Crime & Biographies" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="Vox Torn-Paper & Highlighter Desk — How $29 Airline Tickets Secretly Print Billions" /></a><br/>
      <b>21 · <a href="styles/vox-halftone/STYLE.md">Vox Torn-Paper & Highlighter Desk</a></b> <code>vox-halftone</code><br/>
      <sub>Warm tactile newsprint, Ben-Day halftone dot fields, ripped paper receipts, live yellow chisel highlighters, and illustrated mechanical diagrams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/magnates-corkboard/STYLE.md"><img src="assets/readme/cards/magnates-corkboard.webp" width="100%" alt="True-Crime Corkboard & Polaroid Trail — Inside the $3.42 Billion Midnight Vanishing Act" /></a><br/>
      <b>22 · <a href="styles/magnates-corkboard/STYLE.md">True-Crime Corkboard & Polaroid Trail</a></b> <code>magnates-corkboard</code><br/>
      <sub>Full-board 5-Polaroid detective corkboard, tungsten flashlight sweep, taut crimson yarn trail, spinning leaked-call micro-cassette, and SEIZED BY DOJ stamp.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/coldfusion-empire/STYLE.md"><img src="assets/readme/cards/coldfusion-empire.webp" width="100%" alt="Archival Corporate Rise & Collapse — Anatomy of a $340B Corporate Empire Collapse" /></a><br/>
      <b>23 · <a href="styles/coldfusion-empire/STYLE.md">Archival Corporate Rise & Collapse</a></b> <code>coldfusion-empire</code><br/>
      <sub>35mm sprockets, warm tungsten light leaks, rotary archival timeline wheel, $340B golden euphoria mountain, toppling debt blocks, and forensic post-mortem.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-microfiche/STYLE.md"><img src="assets/readme/cards/headline-microfiche.webp" width="100%" alt="Archival Newspaper & Optical Loupe — Every Century Panics Before It Adapts" /></a><br/>
      <b>24 · <a href="styles/headline-microfiche/STYLE.md">Archival Newspaper & Optical Loupe</a></b> <code>headline-microfiche</code><br/>
      <sub>Warm sepia press table, cascading historic front pages, 1.55x optical magnifying glass loupe with specular rim, and fountain-ink S-curves.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/declassified-redacted/STYLE.md"><img src="assets/readme/cards/declassified-redacted.webp" width="100%" alt="CIA Declassified Dossier & UV Scanner — Inside Project Nightfall: Declassifying the $640M Cable" /></a><br/>
      <b>25 · <a href="styles/declassified-redacted/STYLE.md">CIA Declassified Dossier & UV Scanner</a></b> <code>declassified-redacted</code><br/>
      <sub>Heavy Kraft manila intelligence dossier on dark brushed steel, clipped clearance badge, crimson declassification stamps, and a glowing cyan forensic UV laser dissolving black redaction bars.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/split-timeline-heist/STYLE.md"><img src="assets/readme/cards/split-timeline-heist.webp" width="100%" alt="Multi-Cam Crisis Countdown Split-Screen — Zero Hour: Anatomy of a 4-Minute Systemic Meltdown" /></a><br/>
      <b>26 · <a href="styles/split-timeline-heist/STYLE.md">Multi-Cam Crisis Countdown Split-Screen</a></b> <code>split-timeline-heist</code><br/>
      <sub>Relentless crimson millisecond T-minus clock above three synchronized 3D glass surveillance feeds—transponder radar, control-room audio spectrogram, and liquidity reserve—ending in a forensic timeline freeze.</sub>
    </td>
  </tr>
</table>

### <a id="05-finance-maps"></a>05 · Finance, Earnings & Geopolitical Maps

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 05-finance-maps: Finance, Earnings & Geopolitical Maps" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-en-light.webp#gh-light-mode-only" width="100%" alt="Station 05-finance-maps: Finance, Earnings & Geopolitical Maps" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-quant/STYLE.md"><img src="assets/readme/cards/bloomberg-quant.webp" width="100%" alt="Multi-Pane Institutional Trading Desk — Inside a Multi-Billion Quantitative Gamma Squeeze" /></a><br/>
      <b>27 · <a href="styles/bloomberg-quant/STYLE.md">Multi-Pane Institutional Trading Desk</a></b> <code>bloomberg-quant</code><br/>
      <sub>Amber-on-obsidian multi-pane terminal chrome, live OHLC candlesticks, Level-2 liquidity depth walls, gamma squeeze curves, and Sharpe attribution.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="Three.js Orbital Subsea & Satellite Earth — How Subsea Fiber & LEO Satellites Carry 99% of Global Traffic" /></a><br/>
      <b>28 · <a href="styles/3d-globe-network/STYLE.md">Three.js Orbital Subsea & Satellite Earth</a></b> <code>3d-globe-network</code><br/>
      <sub>Procedural 900-beacon Fibonacci Earth, Fresnel atmosphere halo, great-circle subsea fiber arcs, and orbiting LEO satellites.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-chokepoint/STYLE.md"><img src="assets/readme/cards/geopolitics-chokepoint.webp" width="100%" alt="Naval Sonar & Strait Chokepoint Command — 21 Miles Wide: Inside a Strait of Hormuz Energy Shock" /></a><br/>
      <b>29 · <a href="styles/geopolitics-chokepoint/STYLE.md">Naval Sonar & Strait Chokepoint Command</a></b> <code>geopolitics-chokepoint</code><br/>
      <sub>High-precision 30-vertex Strait of Hormuz hydrographic chart with 3 bathymetric depth contours, rotating cyan naval sonar, VLCC tanker wakes, 1.7x blockade zoom, Brent crude spike, and 3-chokepoint scorecard.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/wealth-compounding/STYLE.md"><img src="assets/readme/cards/wealth-compounding.webp" width="100%" alt="Emerald & Gold Cashflow Flywheel — Engineering the Financial Escape Velocity Flywheel" /></a><br/>
      <b>30 · <a href="styles/wealth-compounding/STYLE.md">Emerald & Gold Cashflow Flywheel</a></b> <code>wealth-compounding</code><br/>
      <sub>Deep emerald velvet backdrop, liquid-gold Bezier Sankey cashflow pipes, accelerating compounding flywheel, crossover escape velocity, and 4-pillar vault.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/isometric-city-3d/STYLE.md"><img src="assets/readme/cards/isometric-city-3d.webp" width="100%" alt="Three.js Miniature Smart Supply-Chain City — Inside a 14-Minute Autonomous Urban Fulfillment Grid" /></a><br/>
      <b>31 · <a href="styles/isometric-city-3d/STYLE.md">Three.js Miniature Smart Supply-Chain City</a></b> <code>isometric-city-3d</code><br/>
      <sub>Sunlit orthographic 3D architectural maquette with spring-popping city blocks, green parks, and autonomous delivery vans.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/macro-cycle-clock/STYLE.md"><img src="assets/readme/cards/macro-cycle-clock.webp" width="100%" alt="Dalio Economic Machine & Brass Gears — How Central Bank Rates Drive the Economic Machine" /></a><br/>
      <b>32 · <a href="styles/macro-cycle-clock/STYLE.md">Dalio Economic Machine & Brass Gears</a></b> <code>macro-cycle-clock</code><br/>
      <sub>Five interlocking burnished-brass macroeconomic gears with exact inverse tooth physics, rate-cut torque surges, inflation brake reversal, and a 4-quadrant cycle clock.</sub>
    </td>
  </tr>
</table>

### <a id="06-science-3d"></a>06 · Space, Chip Teardowns & Bio-Science

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 06-science-3d: Space, Chip Teardowns & Bio-Science" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-en-light.webp#gh-light-mode-only" width="100%" alt="Station 06-science-3d: Space, Chip Teardowns & Bio-Science" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/blackhole-glsl/STYLE.md"><img src="assets/readme/cards/blackhole-glsl.webp" width="100%" alt="Raymarched Gravitational Lensing Shader — Warping Spacetime at 60fps in Pure GLSL" /></a><br/>
      <b>33 · <a href="styles/blackhole-glsl/STYLE.md">Raymarched Gravitational Lensing Shader</a></b> <code>blackhole-glsl</code><br/>
      <sub>Real-time WebGL geodesic raymarching with relativistic Doppler-beamed accretion disk, photon ring, and Einstein starfield lensing.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="Three.js AI Superchip CAD Teardown — Inside a 1,200W AI Superchip: 5-Layer CoWoS Architecture Teardown" /></a><br/>
      <b>34 · <a href="styles/exploded-3d/STYLE.md">Three.js AI Superchip CAD Teardown</a></b> <code>exploded-3d</code><br/>
      <sub>5-layer PBR metallic hardware stack—CNC copper fins, dual Tensor dies, 8x HBM3e, CoWoS interposer, PCB & 144 gold BGA pins.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/lidar-point-cloud/STYLE.md"><img src="assets/readme/cards/lidar-point-cloud.webp" width="100%" alt="Three.js 20,000-Point LiDAR Laser Scan — Sub-Millimeter Digital Twin: Inside a 3D LiDAR Bridge Inspection" /></a><br/>
      <b>35 · <a href="styles/lidar-point-cloud/STYLE.md">Three.js 20,000-Point LiDAR Laser Scan</a></b> <code>lidar-point-cloud</code><br/>
      <sub>18,000-point deterministic 3D canyon, riverbed & catenary suspension bridge revealed by an expanding LiDAR laser wave.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="Vibrant Flat-Vector Cosmic Worlds — Hunting Habitable Worlds Across the Galaxy" /></a><br/>
      <b>36 · <a href="styles/kurzgesagt-cosmos/STYLE.md">Vibrant Flat-Vector Cosmic Worlds</a></b> <code>kurzgesagt-cosmos</code><br/>
      <sub>Lush purple-magenta cosmos, pill-cloud nebulae, geometric space probes, Goldilocks orbital zones, and cute bird-astronaut mascots.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bio-cellular-micro/STYLE.md"><img src="assets/readme/cards/bio-cellular-micro.webp" width="100%" alt="Fluorescent Confocal Microscope — Programmable Biology Inside the Living Cell" /></a><br/>
      <b>37 · <a href="styles/bio-cellular-micro/STYLE.md">Fluorescent Confocal Microscope</a></b> <code>bio-cellular-micro</code><br/>
      <sub>Bioluminescent confocal microscopy with wobbling living cells, phospholipid LNP docking, 3D unzipping CRISPR helix, and antibody cascades.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="Prussian Cyanotype Turbofan CAD — Inside a 9:1 High-Bypass Geared Turbofan" /></a><br/>
      <b>38 · <a href="styles/engineering-blueprint/STYLE.md">Prussian Cyanotype Turbofan CAD</a></b> <code>engineering-blueprint</code><br/>
      <sub>Authentic Prussian cyanotype drafting sheet with turbofan CAD cross-sections, 9:1 thermal streamlines, meshing 16T:48T gears, and ISO stamps.</sub>
    </td>
  </tr>
</table>

### <a id="07-courses-books"></a>07 · Courses, Chalkboards, 3D Books & Mindmaps

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 07-courses-books: Courses, Chalkboards, 3D Books & Mindmaps" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-en-light.webp#gh-light-mode-only" width="100%" alt="Station 07-courses-books: Courses, Chalkboards, 3D Books & Mindmaps" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mit-chalkboard-pro/STYLE.md"><img src="assets/readme/cards/mit-chalkboard-pro.webp" width="100%" alt="MIT Full-Board Multi-Color Chalk Lecture — Newton's Cannon & The Physics of Orbital Escape" /></a><br/>
      <b>39 · <a href="styles/mit-chalkboard-pro/STYLE.md">MIT Full-Board Multi-Color Chalk Lecture</a></b> <code>mit-chalkboard-pro</code><br/>
      <sub>Dusty green university slate framed by a warm oak chalk ledge, 3-column multi-color equations, a 320px chalk-hatched Earth, orbital vectors, and energy-well physics.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/rsa-whiteboard-story/STYLE.md"><img src="assets/readme/cards/rsa-whiteboard-story.webp" width="100%" alt="RSA Illustrated 4-Panel Comic Sketchnote — Stop Pouring Paid Ads Into a Leaky Bucket" /></a><br/>
      <b>40 · <a href="styles/rsa-whiteboard-story/STYLE.md">RSA Illustrated 4-Panel Comic Sketchnote</a></b> <code>rsa-whiteboard-story</code><br/>
      <sub>Warm cream sketchnote paper packed with four chisel-ink comic panels, marker washes, expressive characters, a leaky bucket, pain magnet, spinning gears, and treasure chest.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><img src="assets/readme/cards/mindmap-infinite-canvas.webp" width="100%" alt="Infinite-Canvas Glowing Mindmap Tour — First-Principles Engine: Strip Analogies to Find the $80/kWh Floor" /></a><br/>
      <b>41 · <a href="styles/mindmap-infinite-canvas/STYLE.md">Infinite-Canvas Glowing Mindmap Tour</a></b> <code>mindmap-infinite-canvas</code><br/>
      <sub>Dark dot-grid infinite canvas populated with 13 glassmorphic knowledge cards, animated Bezier neural pulses, and smooth 1.45x camera glides.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/book-3d-summary/STYLE.md"><img src="assets/readme/cards/book-3d-summary.webp" width="100%" alt="Three.js 3D Hardcover Book & Takeaways — The Almanack of Leverage: 3 Timeless Laws Distilled" /></a><br/>
      <b>42 · <a href="styles/book-3d-summary/STYLE.md">Three.js 3D Hardcover Book & Takeaways</a></b> <code>book-3d-summary</code><br/>
      <sub>Warm sunlit library studio with a gold-foil embossed 3D hardcover book, hinged cover open reveal, live highlighter sweep, and levitating takeaway cards.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-obsidian-essay/STYLE.md"><img src="assets/readme/cards/koe-obsidian-essay.webp" width="100%" alt="Celestial Astrolabe & Fractal Essay — Focus Is Applied Negation: From Mental Entropy to 64x Craft" /></a><br/>
      <b>43 · <a href="styles/koe-obsidian-essay/STYLE.md">Celestial Astrolabe & Fractal Essay</a></b> <code>koe-obsidian-essay</code><br/>
      <sub>Colossal 760px engraved gold-and-ivory celestial astrolabe, chaos-vs-laser lens split, 63-branch fractal compounding tree, and thesis seal.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/domino-chain-3d/STYLE.md"><img src="assets/readme/cards/domino-chain-3d.webp" width="100%" alt="Three.js Exponential Domino Cascade — The 1.5x Domino Physics: How Tiny Habits Topple Giants" /></a><br/>
      <b>44 · <a href="styles/domino-chain-3d/STYLE.md">Three.js Exponential Domino Cascade</a></b> <code>domino-chain-3d</code><br/>
      <sub>Travertine gallery 3D physics: 9 curved dominoes scaling from a 0.25m crimson spark to a 4.8m solid-gold monolith.</sub>
    </td>
  </tr>
</table>

### <a id="08-creative-brand"></a>08 · Brand Manifestos, Stop-Motion & Gamified Reels

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 08-creative-brand: Brand Manifestos, Stop-Motion & Gamified Reels" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-en-light.webp#gh-light-mode-only" width="100%" alt="Station 08-creative-brand: Brand Manifestos, Stop-Motion & Gamified Reels" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/quantum-fluid-shader/STYLE.md"><img src="assets/readme/cards/quantum-fluid-shader.webp" width="100%" alt="GLSL Iridescent Liquid Metal & Wavefield — Frontier Model v4 — Quantum Wave Architecture" /></a><br/>
      <b>45 · <a href="styles/quantum-fluid-shader/STYLE.md">GLSL Iridescent Liquid Metal & Wavefield</a></b> <code>quantum-fluid-shader</code><br/>
      <sub>Domain-warped FBM iridescent liquid silk morphing into dual-source quantum wave interference with frosted AI keynote typography.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/papercraft-diorama/STYLE.md"><img src="assets/readme/cards/papercraft-diorama.webp" width="100%" alt="Multi-Layer Cut-Paper Stop Motion — How Resilient Teams Navigate Market Storms" /></a><br/>
      <b>46 · <a href="styles/papercraft-diorama/STYLE.md">Multi-Layer Cut-Paper Stop Motion</a></b> <code>papercraft-diorama</code><br/>
      <sub>Six stacked construction-paper elevations, deep soft ambient drop-shadows, stepped 12fps stop-motion cadence, and an origami maritime journey.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/pixel-arcade-8bit/STYLE.md"><img src="assets/readme/cards/pixel-arcade-8bit.webp" width="100%" alt="16-Bit Pixel RPG Explainer Quest — Solo Dev Quest: Slaying Manual Video Editing in 30s" /></a><br/>
      <b>47 · <a href="styles/pixel-arcade-8bit/STYLE.md">16-Bit Pixel RPG Explainer Quest</a></b> <code>pixel-arcade-8bit</code><br/>
      <sub>Vibrant PICO-8 pixel RPG quest with blocky ctx.fillRect hero, pixel server castle, ♥♥♥ hearts & XP HUD, 9,999 HP boss battle, golden skill chest, and LEVEL UP victory.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="Müller-Brockmann Brutalist Type Poster — The Grid Is Not a Cage. It Is Clarity." /></a><br/>
      <b>48 · <a href="styles/swiss-kinetic/STYLE.md">Müller-Brockmann Brutalist Type Poster</a></b> <code>swiss-kinetic</code><br/>
      <sub>Warm Swiss museum paper, visible hairline modular columns, International Orange slabs, counter-sliding grotesk bands, and diagonal rhythm posters.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cyberpunk-glitch/STYLE.md"><img src="assets/readme/cards/cyberpunk-glitch.webp" width="100%" alt="High-Voltage Cyber Yellow Glitch HUD — Breach Protocol 99.8%: High-Voltage Neural Throughput" /></a><br/>
      <b>49 · <a href="styles/cyberpunk-glitch/STYLE.md">High-Voltage Cyber Yellow Glitch HUD</a></b> <code>cyberpunk-glitch</code><br/>
      <sub>Bold Cyber Yellow #FCEE0A & Void Black diagonal hazard blocks, 45° chamfered industrial typography, cyan neural breach matrix, RGB slice cuts, and cybernetic badge lockup.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/sports-telestrator/STYLE.md"><img src="assets/readme/cards/sports-telestrator.webp" width="100%" alt="Freeze-Frame Tactical Pitch Breakdown — How One Bait Run Opens a 0.89 xG Scoring Triangle" /></a><br/>
      <b>50 · <a href="styles/sports-telestrator/STYLE.md">Freeze-Frame Tactical Pitch Breakdown</a></b> <code>sports-telestrator</code><br/>
      <sub>Striped emerald turf pitch, 5v5 attacking sprint, freeze-frame neon-yellow telestrator cone & triangle, and live xG goal payoff.</sub>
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
