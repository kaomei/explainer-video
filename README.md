<div align="center">

[**🇺🇸 English**](README.md) · [**🇨🇳 简体中文**](README.zh-CN.md) · [**🌐 Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) · [**📖 Style Index**](styles/INDEX.md)

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video Studio — 50 Pure-Code 3D & Explainer Styles for AI Coding Agents" />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video Studio — 50 Pure-Code 3D & Explainer Styles for AI Coding Agents" />
</a>

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT%20(100%25%20Commercial--Free)-10b981?style=flat-square)](LICENSE)
[![Styles](https://img.shields.io/badge/Pure--Code%20Styles-50%20(10%20Worlds)-38bdf8?style=flat-square)](#the-50-styles-across-10-visual-worlds)
[![Aspect](https://img.shields.io/badge/Native-16%3A9%20%26%209%3A16-818cf8?style=flat-square)](ARCHITECTURE.md)
[![Works With](https://img.shields.io/badge/Works%20With-Google%20Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Cursor-f43f5e?style=flat-square)](#30-second-quickstart)
[![Telegram](https://img.shields.io/badge/Telegram-1%2C000%2B%20Creators-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://telegram.me/stickmanskill)

**One prompt in — broadcast-grade 1080p explainer video out.**<br/>
**No After Effects. No $50/mo SaaS tax. Zero image-gen API gacha. 100% MIT Open Source.**

[**▶ Play All 50 Styles Live at 60fps**](https://kaomei.github.io/explainer-video/) · [**Quickstart**](#30-second-quickstart) · [**Antigravity Studio**](#-built-first-class-for-google-antigravity) · [**Director Playbook**](DIRECTOR.md) · [**Architecture**](ARCHITECTURE.md)

</div>

---

## What is `explainer-video`?

**`explainer-video`** (`github.com/kaomei/explainer-video`) is a **100% MIT-licensed open-source AI Agent Skill & Plugin** that turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a deterministic 3D & motion-graphics film studio — shipping **50 wildly distinct visual styles across 10 visual worlds** (Three.js 3D MacBook/iPhone product launches, 20,000-point LiDAR scans, raymarched GLSL black holes, Vox paper & highlighters, Polaroid crime corkboards, dusty green chalkboards, papercraft stop-motion, Bloomberg terminals, 3Blue1Brown math, retro CRT/VHS, and 9:16 kinetic Shorts).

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

## 🎨 The 50 Styles Across 10 Visual Worlds

> Every card below is a **real deterministic code render** — zero stock footage, zero image-generation models. Click any style title to read its `STYLE.md` director spec, or [**open the Live 60fps Gallery**](https://kaomei.github.io/explainer-video/) to scrub and switch `16:9 / 9:16` in real time!

### <a id="01-launch"></a>01 · 3D Product & SaaS Launch Reels

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-launch"><img src="assets/readme/stations/01-launch-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 01-launch: 3D Product & SaaS Launch Reels" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-launch"><img src="assets/readme/stations/01-launch-en-light.webp#gh-light-mode-only" width="100%" alt="Station 01-launch: 3D Product & SaaS Launch Reels" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/macbook-3d-showcase/STYLE.md"><img src="assets/readme/cards/macbook-3d-showcase.webp" width="100%" alt="Three.js Titanium Laptop Launch — Ship Production Launch Films Straight From Code" /></a><br/>
      <b>01 · <a href="styles/macbook-3d-showcase/STYLE.md">Three.js Titanium Laptop Launch</a></b> <code>macbook-3d-showcase</code><br/>
      <sub>Anodized 3D laptop lid-open reveal, live CanvasTexture app screen, floating 3D glass layers, and studio rim lighting.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/iphone-spatial-reel/STYLE.md"><img src="assets/readme/cards/iphone-spatial-reel.webp" width="100%" alt="3D Smartphone App Showreel — Launch Mobile Apps in Warm 3D Studio Space" /></a><br/>
      <b>02 · <a href="styles/iphone-spatial-reel/STYLE.md">3D Smartphone App Showreel</a></b> <code>iphone-spatial-reel</code><br/>
      <sub>Warm studio-lit 3D titanium smartphone with live 60fps Dynamic Island waveform, swipeable cards, and spatial callout tracking.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/spatial-command-k/STYLE.md"><img src="assets/readme/cards/spatial-command-k.webp" width="100%" alt="Spatial Command-K & Aurora Glass — Ship Global Infrastructure From One ⌘K Bar" /></a><br/>
      <b>03 · <a href="styles/spatial-command-k/STYLE.md">Spatial Command-K & Aurora Glass</a></b> <code>spatial-command-k</code><br/>
      <sub>GPU aurora silk-wave GLSL shader paired with Raycast-grade frosted-glass Command-K spotlight, cursor shockwaves, and global edge map.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/github-3d-skyline/STYLE.md"><img src="assets/readme/cards/github-3d-skyline.webp" width="100%" alt="Three.js Commit City & Repo Launch — Turn Every Commit Into a 3D Open-Source Launch" /></a><br/>
      <b>04 · <a href="styles/github-3d-skyline/STYLE.md">Three.js Commit City & Repo Launch</a></b> <code>github-3d-skyline</code><br/>
      <sub>16×7 Three.js emerald commit skyscraper matrix with drone canyon fly-through, 4x golden viral monolith, and 30,000-star launch lockup.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bento-keynote/STYLE.md"><img src="assets/readme/cards/bento-keynote.webp" width="100%" alt="Daylight Titanium Keynote Bento — Present Six Flagship Specs in One Keynote Grid" /></a><br/>
      <b>05 · <a href="styles/bento-keynote/STYLE.md">Daylight Titanium Keynote Bento</a></b> <code>bento-keynote</code><br/>
      <sub>Bright architectural silver Apple-keynote Bento grid with 2.3x neural chip macro dive, whip-pan telemetry, and full spec wall reveal.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="02-editorial"></a>02 · Investigative Print & Crime Desk

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-editorial"><img src="assets/readme/stations/02-editorial-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 02-editorial: Investigative Print & Crime Desk" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-editorial"><img src="assets/readme/stations/02-editorial-en-light.webp#gh-light-mode-only" width="100%" alt="Station 02-editorial: Investigative Print & Crime Desk" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="Vox Torn-Paper & Highlighter Desk — How $29 Airline Tickets Secretly Print Billions" /></a><br/>
      <b>06 · <a href="styles/vox-halftone/STYLE.md">Vox Torn-Paper & Highlighter Desk</a></b> <code>vox-halftone</code><br/>
      <sub>Warm tactile newsprint, Ben-Day halftone dot fields, ripped paper receipts, live yellow chisel highlighters, and illustrated mechanical diagrams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/magnates-corkboard/STYLE.md"><img src="assets/readme/cards/magnates-corkboard.webp" width="100%" alt="Crime & Money Corkboard Thriller — Anatomy of a $3.4B Offshore Vanishing Act" /></a><br/>
      <b>07 · <a href="styles/magnates-corkboard/STYLE.md">Crime & Money Corkboard Thriller</a></b> <code>magnates-corkboard</code><br/>
      <sub>Dark mahogany detective corkboard, moving tungsten flashlight cone, pinned Polaroid silhouettes, taut crimson yarn, and federal indictment stamps.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/nyt-scrollstory/STYLE.md"><img src="assets/readme/cards/nyt-scrollstory.webp" width="100%" alt="Broadsheet Data Scrollytelling — The Great Housing Uncoupling (1985–2026)" /></a><br/>
      <b>08 · <a href="styles/nyt-scrollstory/STYLE.md">Broadsheet Data Scrollytelling</a></b> <code>nyt-scrollstory</code><br/>
      <sub>Crisp broadsheet ivory paper, five-column serif masthead rules, dual-indexed scrollytelling curves, and crimson diagonal ink cross-hatching.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/risograph-zine/STYLE.md"><img src="assets/readme/cards/risograph-zine.webp" width="100%" alt="Two-Tone Risograph Print Studio — Own Your Audience: The Indie Zine Manifesto" /></a><br/>
      <b>09 · <a href="styles/risograph-zine/STYLE.md">Two-Tone Risograph Print Studio</a></b> <code>risograph-zine</code><br/>
      <sub>Oatmeal printmaking paper, multiply-blended Fluorescent Pink & Cobalt Blue Risograph plates, 3px registration offset, and rolling stencil drums.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/headline-microfiche/STYLE.md"><img src="assets/readme/cards/headline-microfiche.webp" width="100%" alt="Archival Newspaper & Optical Loupe — Every Century Panics Before It Adapts" /></a><br/>
      <b>10 · <a href="styles/headline-microfiche/STYLE.md">Archival Newspaper & Optical Loupe</a></b> <code>headline-microfiche</code><br/>
      <sub>Warm sepia press table, cascading historic front pages, 1.55x optical magnifying glass loupe with specular rim, and fountain-ink S-curves.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="03-three-worlds"></a>03 · 3D WebGL Dioramas, Globes & Point Clouds

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-three-worlds"><img src="assets/readme/stations/03-three-worlds-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 03-three-worlds: 3D WebGL Dioramas, Globes & Point Clouds" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-three-worlds"><img src="assets/readme/stations/03-three-worlds-en-light.webp#gh-light-mode-only" width="100%" alt="Station 03-three-worlds: 3D WebGL Dioramas, Globes & Point Clouds" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="Three.js Orbital Subsea & Satellite Earth — How Subsea Fiber & LEO Satellites Carry 99% of Global Traffic" /></a><br/>
      <b>11 · <a href="styles/3d-globe-network/STYLE.md">Three.js Orbital Subsea & Satellite Earth</a></b> <code>3d-globe-network</code><br/>
      <sub>Procedural 900-beacon Fibonacci Earth, Fresnel atmosphere halo, great-circle subsea fiber arcs, and orbiting LEO satellites.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/isometric-city-3d/STYLE.md"><img src="assets/readme/cards/isometric-city-3d.webp" width="100%" alt="Three.js Miniature Smart Supply-Chain City — Inside a 14-Minute Autonomous Urban Fulfillment Grid" /></a><br/>
      <b>12 · <a href="styles/isometric-city-3d/STYLE.md">Three.js Miniature Smart Supply-Chain City</a></b> <code>isometric-city-3d</code><br/>
      <sub>Sunlit orthographic 3D architectural maquette with spring-popping city blocks, green parks, and autonomous delivery vans.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/lidar-point-cloud/STYLE.md"><img src="assets/readme/cards/lidar-point-cloud.webp" width="100%" alt="Three.js 20,000-Point LiDAR Laser Scan — Sub-Millimeter Digital Twin: Inside a 3D LiDAR Bridge Inspection" /></a><br/>
      <b>13 · <a href="styles/lidar-point-cloud/STYLE.md">Three.js 20,000-Point LiDAR Laser Scan</a></b> <code>lidar-point-cloud</code><br/>
      <sub>18,000-point deterministic 3D canyon, riverbed & catenary suspension bridge revealed by an expanding LiDAR laser wave.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="Three.js AI Superchip CAD Teardown — Inside a 1,200W AI Superchip: 5-Layer CoWoS Architecture Teardown" /></a><br/>
      <b>14 · <a href="styles/exploded-3d/STYLE.md">Three.js AI Superchip CAD Teardown</a></b> <code>exploded-3d</code><br/>
      <sub>5-layer PBR metallic hardware stack—CNC copper fins, dual Tensor dies, 8x HBM3e, CoWoS interposer, PCB & 144 gold BGA pins.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/domino-chain-3d/STYLE.md"><img src="assets/readme/cards/domino-chain-3d.webp" width="100%" alt="Three.js Exponential Domino Cascade — The 1.5x Domino Physics: How Tiny Habits Topple Giants" /></a><br/>
      <b>15 · <a href="styles/domino-chain-3d/STYLE.md">Three.js Exponential Domino Cascade</a></b> <code>domino-chain-3d</code><br/>
      <sub>Travertine gallery 3D physics: 9 curved dominoes scaling from a 0.25m crimson spark to a 4.8m solid-gold monolith.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="04-shaders"></a>04 · GPU GLSL Shaders & Cosmic Science

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-shaders"><img src="assets/readme/stations/04-shaders-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 04-shaders: GPU GLSL Shaders & Cosmic Science" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-shaders"><img src="assets/readme/stations/04-shaders-en-light.webp#gh-light-mode-only" width="100%" alt="Station 04-shaders: GPU GLSL Shaders & Cosmic Science" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/blackhole-glsl/STYLE.md"><img src="assets/readme/cards/blackhole-glsl.webp" width="100%" alt="Raymarched Gravitational Lensing Shader — Warping Spacetime at 60fps in Pure GLSL" /></a><br/>
      <b>16 · <a href="styles/blackhole-glsl/STYLE.md">Raymarched Gravitational Lensing Shader</a></b> <code>blackhole-glsl</code><br/>
      <sub>Real-time WebGL geodesic raymarching with relativistic Doppler-beamed accretion disk, photon ring, and Einstein starfield lensing.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="Vibrant Flat-Vector Cosmic Worlds — Hunting Habitable Worlds Across the Galaxy" /></a><br/>
      <b>17 · <a href="styles/kurzgesagt-cosmos/STYLE.md">Vibrant Flat-Vector Cosmic Worlds</a></b> <code>kurzgesagt-cosmos</code><br/>
      <sub>Lush purple-magenta cosmos, pill-cloud nebulae, geometric space probes, Goldilocks orbital zones, and cute bird-astronaut mascots.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/quantum-fluid-shader/STYLE.md"><img src="assets/readme/cards/quantum-fluid-shader.webp" width="100%" alt="GLSL Iridescent Liquid Metal & Wavefield — Frontier Model v4 — Quantum Wave Architecture" /></a><br/>
      <b>18 · <a href="styles/quantum-fluid-shader/STYLE.md">GLSL Iridescent Liquid Metal & Wavefield</a></b> <code>quantum-fluid-shader</code><br/>
      <sub>Domain-warped FBM iridescent liquid silk morphing into dual-source quantum wave interference with frosted AI keynote typography.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bio-cellular-micro/STYLE.md"><img src="assets/readme/cards/bio-cellular-micro.webp" width="100%" alt="Fluorescent Confocal Microscope — Programmable Biology Inside the Living Cell" /></a><br/>
      <b>19 · <a href="styles/bio-cellular-micro/STYLE.md">Fluorescent Confocal Microscope</a></b> <code>bio-cellular-micro</code><br/>
      <sub>Bioluminescent confocal microscopy with wobbling living cells, phospholipid LNP docking, 3D unzipping CRISPR helix, and antibody cascades.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="Prussian Cyanotype Turbofan CAD — Inside a 9:1 High-Bypass Geared Turbofan" /></a><br/>
      <b>20 · <a href="styles/engineering-blueprint/STYLE.md">Prussian Cyanotype Turbofan CAD</a></b> <code>engineering-blueprint</code><br/>
      <sub>Authentic Prussian cyanotype drafting sheet with turbofan CAD cross-sections, 9:1 thermal streamlines, meshing 16T:48T gears, and ISO stamps.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="05-handdrawn"></a>05 · Hand-Drawn Chalk, Marker, Watercolor & Papercraft

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-handdrawn"><img src="assets/readme/stations/05-handdrawn-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 05-handdrawn: Hand-Drawn Chalk, Marker, Watercolor & Papercraft" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-handdrawn"><img src="assets/readme/stations/05-handdrawn-en-light.webp#gh-light-mode-only" width="100%" alt="Station 05-handdrawn: Hand-Drawn Chalk, Marker, Watercolor & Papercraft" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/chalkboard-lecture/STYLE.md"><img src="assets/readme/cards/chalkboard-lecture.webp" width="100%" alt="Dusty Green Blackboard Professor — Why Satellites Fall Forever Without Hitting Earth" /></a><br/>
      <b>21 · <a href="styles/chalkboard-lecture/STYLE.md">Dusty Green Blackboard Professor</a></b> <code>chalkboard-lecture</code><br/>
      <sub>Authentic classroom green slate with smudged eraser clouds, floating chalk dust motes, multi-bristle progressive trajectories, and a live chalk professor.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/whiteboard-marker/STYLE.md"><img src="assets/readme/cards/whiteboard-marker.webp" width="100%" alt="Fast Marker Sketch Storyteller — Stop Building 12 Features: Ship One Painkiller" /></a><br/>
      <b>22 · <a href="styles/whiteboard-marker/STYLE.md">Fast Marker Sketch Storyteller</a></b> <code>whiteboard-marker</code><br/>
      <sub>Warm porcelain dry-erase board with Dan Roam / RSA Animate sketch energy, chisel-tip marker strokes, expressive stick founders, and meshed flywheel gears.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/papercraft-diorama/STYLE.md"><img src="assets/readme/cards/papercraft-diorama.webp" width="100%" alt="Multi-Layer Cut-Paper Stop Motion — How Resilient Teams Navigate Market Storms" /></a><br/>
      <b>23 · <a href="styles/papercraft-diorama/STYLE.md">Multi-Layer Cut-Paper Stop Motion</a></b> <code>papercraft-diorama</code><br/>
      <sub>Six stacked construction-paper elevations, deep soft ambient drop-shadows, stepped 12fps stop-motion cadence, and an origami maritime journey.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/watercolor-journal/STYLE.md"><img src="assets/readme/cards/watercolor-journal.webp" width="100%" alt="Botanical & Architectural Watercolor — The Hidden Wood-Wide Web Beneath Every Forest" /></a><br/>
      <b>24 · <a href="styles/watercolor-journal/STYLE.md">Botanical & Architectural Watercolor</a></b> <code>watercolor-journal</code><br/>
      <sub>Cold-press cotton paper grain, organic wet-edge pigment blooms, sepia fountain-pen linework, and living botanical ecosystem diagrams.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/zen-sumi-scroll/STYLE.md"><img src="assets/readme/cards/zen-sumi-scroll.webp" width="100%" alt="Sumi Ink & Gold Kintsugi Scroll — Kintsugi & Antifragility: Stronger Where It Breaks" /></a><br/>
      <b>25 · <a href="styles/zen-sumi-scroll/STYLE.md">Sumi Ink & Gold Kintsugi Scroll</a></b> <code>zen-sumi-scroll</code><br/>
      <sub>Aged Xuan rice paper, multi-bristle dry-brush ensō calligraphy, misty Shan-Shui scroll camera pan, and luminous liquid-gold kintsugi seams.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="06-finance"></a>06 · Wall Street Quant, Geopolitics & Empires

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-finance"><img src="assets/readme/stations/06-finance-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 06-finance: Wall Street Quant, Geopolitics & Empires" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-finance"><img src="assets/readme/stations/06-finance-en-light.webp#gh-light-mode-only" width="100%" alt="Station 06-finance: Wall Street Quant, Geopolitics & Empires" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-quant/STYLE.md"><img src="assets/readme/cards/bloomberg-quant.webp" width="100%" alt="Multi-Pane Institutional Trading Desk — Inside a Multi-Billion Quantitative Gamma Squeeze" /></a><br/>
      <b>26 · <a href="styles/bloomberg-quant/STYLE.md">Multi-Pane Institutional Trading Desk</a></b> <code>bloomberg-quant</code><br/>
      <sub>Amber-on-obsidian multi-pane terminal chrome, live OHLC candlesticks, Level-2 liquidity depth walls, gamma squeeze curves, and Sharpe attribution.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-strait/STYLE.md"><img src="assets/readme/cards/geopolitics-strait.webp" width="100%" alt="Tactical Maritime Chokepoint Atlas — How a 21-Mile Strait Prices the Global Economy" /></a><br/>
      <b>27 · <a href="styles/geopolitics-strait/STYLE.md">Tactical Maritime Chokepoint Atlas</a></b> <code>geopolitics-strait</code><br/>
      <sub>Bathymetric ocean cartography, warm sandstone continents, 2.2x Hormuz & Red Sea tactical zoom, Cape of Good Hope reroute, and war-risk gauges.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/coldfusion-empire/STYLE.md"><img src="assets/readme/cards/coldfusion-empire.webp" width="100%" alt="Archival Corporate Rise & Collapse — Anatomy of a $340B Corporate Empire Collapse" /></a><br/>
      <b>28 · <a href="styles/coldfusion-empire/STYLE.md">Archival Corporate Rise & Collapse</a></b> <code>coldfusion-empire</code><br/>
      <sub>35mm sprockets, warm tungsten light leaks, rotary archival timeline wheel, $340B golden euphoria mountain, toppling debt blocks, and forensic post-mortem.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/wealth-compounding/STYLE.md"><img src="assets/readme/cards/wealth-compounding.webp" width="100%" alt="Emerald & Gold Cashflow Flywheel — Engineering the Financial Escape Velocity Flywheel" /></a><br/>
      <b>29 · <a href="styles/wealth-compounding/STYLE.md">Emerald & Gold Cashflow Flywheel</a></b> <code>wealth-compounding</code><br/>
      <sub>Deep emerald velvet backdrop, liquid-gold Bezier Sankey cashflow pipes, accelerating compounding flywheel, crossover escape velocity, and 4-pillar vault.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/versus-head2head/STYLE.md"><img src="assets/readme/cards/versus-head2head.webp" width="100%" alt="Split-Screen Contender Clash Arena — Open Weights vs Closed API: The Production Showdown" /></a><br/>
      <b>30 · <a href="styles/versus-head2head/STYLE.md">Split-Screen Contender Clash Arena</a></b> <code>versus-head2head</code><br/>
      <sub>Diagonal cobalt-vs-blaze split-screen arena, contender slam with camera shake, 4-round tug-of-war battle bars, live 5-axis radar pentagon, and verdict crown.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="07-ai-code"></a>07 · AI Agent Swarms, Code Diffs & 3B1B Math

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-ai-code"><img src="assets/readme/stations/07-ai-code-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 07-ai-code: AI Agent Swarms, Code Diffs & 3B1B Math" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-ai-code"><img src="assets/readme/stations/07-ai-code-en-light.webp#gh-light-mode-only" width="100%" alt="Station 07-ai-code: AI Agent Swarms, Code Diffs & 3B1B Math" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/agent-swarm-orch/STYLE.md"><img src="assets/readme/cards/agent-swarm-orch.webp" width="100%" alt="Multi-Agent Swarm Topology Live — One Prompt, Five Specialized Agents, Zero Manual QA" /></a><br/>
      <b>31 · <a href="styles/agent-swarm-orch/STYLE.md">Multi-Agent Swarm Topology Live</a></b> <code>agent-swarm-orch</code><br/>
      <sub>Coordinator brain DAG decomposition, 5-worker parallel token streams, 0.4s QA self-healing loop, and 1080p MP4 convergence.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cinema-code-diff/STYLE.md"><img src="assets/readme/cards/cinema-code-diff.webp" width="100%" alt="Cinema IDE Refactor & Flamegraph — From O(n²) Bottleneck to 220x Speedup in 4 Lines" /></a><br/>
      <b>32 · <a href="styles/cinema-code-diff/STYLE.md">Cinema IDE Refactor & Flamegraph</a></b> <code>cinema-code-diff</code><br/>
      <sub>GitHub Dark pro IDE hotspot reveal, animated git-diff sweep, CPU flamegraph drop from 840ms to 3.8ms, and 148/148 green benchmarks.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/math-3b1b-cosmos/STYLE.md"><img src="assets/readme/cards/math-3b1b-cosmos.webp" width="100%" alt="3Blue1Brown Linear Algebra & Epicycles — See Linear Algebra & Fourier Series Come Alive" /></a><br/>
      <b>33 · <a href="styles/math-3b1b-cosmos/STYLE.md">3Blue1Brown Linear Algebra & Epicycles</a></b> <code>math-3b1b-cosmos</code><br/>
      <sub>Velvet slate cyan coordinate grid, continuous matrix shear with invariant golden eigenvectors, and 7-circle Fourier epicycle ink.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/llm-transformer-3d/STYLE.md"><img src="assets/readme/cards/llm-transformer-3d.webp" width="100%" alt="Three.js 3D Attention Matrix & Tokens — Inside a 3D Transformer: From Token Cubes to 94.2% Next-Token Prediction" /></a><br/>
      <b>34 · <a href="styles/llm-transformer-3d/STYLE.md">Three.js 3D Attention Matrix & Tokens</a></b> <code>llm-transformer-3d</code><br/>
      <sub>3D token embedding cubes, 24 curved self-attention laser arcs, 4 translucent Transformer tensor slabs, and 3D Softmax probability tower.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/system-arch-iso/STYLE.md"><img src="assets/readme/cards/system-arch-iso.webp" width="100%" alt="2.5D Cloud Microservices Architecture — How a Cloud Architecture Absorbs 100,000 Requests Per Second" /></a><br/>
      <b>35 · <a href="styles/system-arch-iso/STYLE.md">2.5D Cloud Microservices Architecture</a></b> <code>system-arch-iso</code><br/>
      <sub>Clean light-slate isometric drafting grid, 100K RPS Edge CDN shield, autoscaling worker cubes, Redis + async queue, and DB cylinders.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="08-retro"></a>08 · Retro CRT, VHS Tape, 1-Bit Mac & Pixel Arcade

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-retro"><img src="assets/readme/stations/08-retro-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 08-retro: Retro CRT, VHS Tape, 1-Bit Mac & Pixel Arcade" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-retro"><img src="assets/readme/stations/08-retro-en-light.webp#gh-light-mode-only" width="100%" alt="Station 08-retro: Retro CRT, VHS Tape, 1-Bit Mac & Pixel Arcade" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/crt-oscilloscope/STYLE.md"><img src="assets/readme/cards/crt-oscilloscope.webp" width="100%" alt="Curved Green Phosphor Vector Scope — 440 Hz to FM Synthesis: Inside an Analog Vector Scope" /></a><br/>
      <b>36 · <a href="styles/crt-oscilloscope/STYLE.md">Curved Green Phosphor Vector Scope</a></b> <code>crt-oscilloscope</code><br/>
      <sub>Barrel-curved P31 green phosphor CRT scope with calibrated graticule crosshairs, 3:2 & 5:4 Lissajous harmonics, FM synthesis traces, and rotary lab knobs.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/vhs-analog-archive/STYLE.md"><img src="assets/readme/cards/vhs-analog-archive.webp" width="100%" alt="1994 VHS Camcorder Found-Footage — Case #94-B: Inside the Lost 1994 VR Prototype Tape" /></a><br/>
      <b>37 · <a href="styles/vhs-analog-archive/STYLE.md">1994 VHS Camcorder Found-Footage</a></b> <code>vhs-analog-archive</code><br/>
      <sub>Authentic 1994 Hi8/VHS magnetic tape aesthetic with PLAY SP OSD, tracking noise bars, 3D wireframe VR prototype, cassette audio log, and declassified memo.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mac-classic-1bit/STYLE.md"><img src="assets/readme/cards/mac-classic-1bit.webp" width="100%" alt="1984 Macintosh 1-Bit Dither Desktop — 128 KB & 1-Bit: Why Constraints Breed Genius" /></a><br/>
      <b>38 · <a href="styles/mac-classic-1bit/STYLE.md">1984 Macintosh 1-Bit Dither Desktop</a></b> <code>mac-classic-1bit</code><br/>
      <sub>Iconic 1984 System 1.0 warm-gray 1-bit checkerboard desktop, pinstriped windows, MacPaint pixel lightbulb & bicycle-for-the-mind canvas, and 128KB alert dialogs.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/pixel-arcade-8bit/STYLE.md"><img src="assets/readme/cards/pixel-arcade-8bit.webp" width="100%" alt="16-Bit Pixel RPG Explainer Quest — Solo Dev Quest: Slaying Manual Video Editing in 30s" /></a><br/>
      <b>39 · <a href="styles/pixel-arcade-8bit/STYLE.md">16-Bit Pixel RPG Explainer Quest</a></b> <code>pixel-arcade-8bit</code><br/>
      <sub>Vibrant PICO-8 pixel RPG quest with blocky ctx.fillRect hero, pixel server castle, ♥♥♥ hearts & XP HUD, 9,999 HP boss battle, golden skill chest, and LEVEL UP victory.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cyberpunk-glitch/STYLE.md"><img src="assets/readme/cards/cyberpunk-glitch.webp" width="100%" alt="High-Voltage Cyber Yellow Glitch HUD — Breach Protocol 99.8%: High-Voltage Neural Throughput" /></a><br/>
      <b>40 · <a href="styles/cyberpunk-glitch/STYLE.md">High-Voltage Cyber Yellow Glitch HUD</a></b> <code>cyberpunk-glitch</code><br/>
      <sub>Bold Cyber Yellow #FCEE0A & Void Black diagonal hazard blocks, 45° chamfered industrial typography, cyan neural breach matrix, RGB slice cuts, and cybernetic badge lockup.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="09-minimal"></a>09 · Master Kinetic Typography & Minimalist Philosophy

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#09-minimal"><img src="assets/readme/stations/09-minimal-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 09-minimal: Master Kinetic Typography & Minimalist Philosophy" /></a>
  <a href="https://kaomei.github.io/explainer-video/#09-minimal"><img src="assets/readme/stations/09-minimal-en-light.webp#gh-light-mode-only" width="100%" alt="Station 09-minimal: Master Kinetic Typography & Minimalist Philosophy" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-monochrome/STYLE.md"><img src="assets/readme/cards/koe-monochrome.webp" width="100%" alt="Dan Koe Obsidian Geometry & Focus — Entropy Is the Default. Focus Is Engineered." /></a><br/>
      <b>41 · <a href="styles/koe-monochrome/STYLE.md">Dan Koe Obsidian Geometry & Focus</a></b> <code>koe-monochrome</code><br/>
      <sub>Pure obsidian void, 1.8px white sacred-geometry hairlines, tilted orbital focus rings, entropy-to-laser collapse, and compound bifurcation trees.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="Müller-Brockmann Brutalist Type Poster — The Grid Is Not a Cage. It Is Clarity." /></a><br/>
      <b>42 · <a href="styles/swiss-kinetic/STYLE.md">Müller-Brockmann Brutalist Type Poster</a></b> <code>swiss-kinetic</code><br/>
      <sub>Warm Swiss museum paper, visible hairline modular columns, International Orange slabs, counter-sliding grotesk bands, and diagonal rhythm posters.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kinetic-stomp-drums/STYLE.md"><img src="assets/readme/cards/kinetic-stomp-drums.webp" width="100%" alt="Apple Don't-Blink Percussion Type Slam — Stop Scrolling. Write One Prompt. Own Your Studio." /></a><br/>
      <b>43 · <a href="styles/kinetic-stomp-drums/STYLE.md">Apple Don't-Blink Percussion Type Slam</a></b> <code>kinetic-stomp-drums</code><br/>
      <sub>High-voltage 2.5s full-bleed background color inversions, spring-slamming viewport typography, kinetic sunbursts, and percussion camera punch.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/visualize-leverage/STYLE.md"><img src="assets/readme/cards/visualize-leverage.webp" width="100%" alt="Stark Geometric Business Metaphors — Disconnect Your Output From Your Hours." /></a><br/>
      <b>44 · <a href="styles/visualize-leverage/STYLE.md">Stark Geometric Business Metaphors</a></b> <code>visualize-leverage</code><br/>
      <sub>Stark white-on-black architectural diagrams: Archimedes 100x lever fulcrum, linear stairs vs exponential rocket curve, and 3-circle moat Venn.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bauhaus-construct/STYLE.md"><img src="assets/readme/cards/bauhaus-construct.webp" width="100%" alt="Bauhaus Primary Geometry & Rhythm — Form Follows Function: Every Shape Has a Job." /></a><br/>
      <b>45 · <a href="styles/bauhaus-construct/STYLE.md">Bauhaus Primary Geometry & Rhythm</a></b> <code>bauhaus-construct</code><br/>
      <sub>Warm Weimar exhibition cream canvas with interlocking Bauhaus Red circle, Mustard Yellow triangle, Prussian Blue beam, and mechanical pendulums.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="10-viral"></a>10 · Viral Social Threads, Telestrator & Crowd Sims

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#10-viral"><img src="assets/readme/stations/10-viral-en-dark.webp#gh-dark-mode-only" width="100%" alt="Station 10-viral: Viral Social Threads, Telestrator & Crowd Sims" /></a>
  <a href="https://kaomei.github.io/explainer-video/#10-viral"><img src="assets/readme/stations/10-viral-en-light.webp#gh-light-mode-only" width="100%" alt="Station 10-viral: Viral Social Threads, Telestrator & Crowd Sims" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/social-thread-viral/STYLE.md"><img src="assets/readme/cards/social-thread-viral.webp" width="100%" alt="Viral X Thread & Chat Receipts — How 200 Lines of Code Sparked a 4.8M-View Thread" /></a><br/>
      <b>46 · <a href="styles/social-thread-viral/STYLE.md">Viral X Thread & Chat Receipts</a></b> <code>social-thread-viral</code><br/>
      <sub>Tilted dark-glass viral X thread, surging 4.8M view & bookmark counters, insider chat DM scroll, and 1.5x crimson-circled receipt zoom.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/sports-telestrator/STYLE.md"><img src="assets/readme/cards/sports-telestrator.webp" width="100%" alt="Freeze-Frame Tactical Pitch Breakdown — How One Bait Run Opens a 0.89 xG Scoring Triangle" /></a><br/>
      <b>47 · <a href="styles/sports-telestrator/STYLE.md">Freeze-Frame Tactical Pitch Breakdown</a></b> <code>sports-telestrator</code><br/>
      <sub>Striped emerald turf pitch, 5v5 attacking sprint, freeze-frame neon-yellow telestrator cone & triangle, and live xG goal payoff.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/crowd-1000-sim/STYLE.md"><img src="assets/readme/cards/crowd-1000-sim.webp" width="100%" alt="400-Agent Pareto Wealth Simulation — Start Equal at $100: Watch 360 Agents Form an 80/20 Power Law" /></a><br/>
      <b>48 · <a href="styles/crowd-1000-sim/STYLE.md">400-Agent Pareto Wealth Simulation</a></b> <code>crowd-1000-sim</code><br/>
      <sub>360 equal-wealth agent particles, live random-walk collision swarming, 5-column decile sorting, and 80/20 Gini power-law curve.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="Multi-Decade Overtake Leaderboard Race — 2018 to 2026: How Deterministic Code Climbed From #6 to #1" /></a><br/>
      <b>49 · <a href="styles/bar-chart-race/STYLE.md">Multi-Decade Overtake Leaderboard Race</a></b> <code>bar-chart-race</code><br/>
      <sub>Warm FT/Economist broadsheet paper, continuous 6-lane rank-swap physics, mid-race overtake callouts, and 2026 #1 crown finish.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/tier-list-arena/STYLE.md"><img src="assets/readme/cards/tier-list-arena.webp" width="100%" alt="S-to-D Tier Slam & Crown Verdict — Ranking Every Video Stack From D-Tier to 9.9/10 S-Tier Crown" /></a><br/>
      <b>50 · <a href="styles/tier-list-arena/STYLE.md">S-to-D Tier Slam & Crown Verdict</a></b> <code>tier-list-arena</code><br/>
      <sub>Vivid 5-row S-to-D neon tier board, rapid contender slams with score pills, A-tier fake-out hover, and golden shockwave S-Tier crown.</sub>
    </td>
    <td width="50%"></td>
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
