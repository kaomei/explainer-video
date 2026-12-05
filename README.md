<div align="center">

<a href="https://kaomei.github.io/explainer-video/">
  <img src="assets/readme/cover-en-dark.webp#gh-dark-mode-only" width="100%" alt="Explainer Video — Motion graphics, written in code." />
  <img src="assets/readme/cover-en-light.webp#gh-light-mode-only" width="100%" alt="Explainer Video — Motion graphics, written in code." />
</a>

# Explainer Video

**50 deterministic film and explainer styles for your coding agent — written entirely in code.**

[**Open Live Gallery ↗**](https://kaomei.github.io/explainer-video/) · [Style Index](styles/INDEX.md) · [Director Guide](DIRECTOR.md) · [Architecture](ARCHITECTURE.md) · [简体中文](README.zh-CN.md)

</div>

---

## Overview

**`explainer-video`** turns **Google Antigravity**, **Claude Code**, **OpenAI Codex**, and **Cursor** into a code-driven motion studio. Instead of relying on timeline editors or generative-video models that garble text and diagrams, every frame is rendered deterministically from standard web primitives (`HTML5`, `Canvas`, `CSS3 3D`, `Three.js`, and `GLSL` shaders), paired with word-aligned neural narration, procedural Foley audio, `-14 LUFS` loudness normalization, and automated visual QA (`readcheck`).

- **50 curated visual styles** organized across 8 creative disciplines — from 3D hardware launches and spatial glass walkthroughs to halftone newsprint, university chalkboards, and raymarched shaders.
- **Native dual aspect ratios** — every style adapts layout, camera framing, and typography cleanly between `16:9` (1920×1080) and `9:16` (1080×1920).
- **Automated Readcheck QA** — verifies screen-space text bounding boxes, collisions, and frame-to-frame motion in headless Chromium prior to encoding.
- **First-class Antigravity Studio** — ships with an interactive MCP side-pane (`Explainer Studio`) alongside portable `SKILL.md` definitions for Claude Code, Codex, and Cursor.
- **MIT licensed** — free for personal, open-source, and commercial productions.

---

## Instant Repo -> 3D Launch Film

Turn **any GitHub repository** (or your current local project) into a 1080p Three.js launch video with `-14 LUFS` studio score and Foley in one command — zero configuration or API keys required:

```bash
# Any GitHub repository -> 1080p Three.js Titanium Laptop film
npx explainer-video vercel/ai

# Choose launch aesthetic (macbook | skyline | cli) + export both 16:9 & 9:16 + neural voiceover
npx explainer-video anthropics/claude-code --style skyline --aspect both --voice

# Turn your current local repository into a launch video
npx explainer-video .
```

> You can also preview any `owner/repo` live in 3D right inside the [interactive gallery hero ↗](https://kaomei.github.io/explainer-video/).

---

## How it works

1. **Choose a style.** Browse the [live gallery](https://kaomei.github.io/explainer-video/) at 60fps or pick from the [catalog below](#styles).
2. **Prompt your agent.** Describe your subject, target aspect ratio (`16:9` or `9:16`), and approximate length in plain English:

```text
Make a 20-second 16:9 product launch film in the Titanium Laptop Reveal (macbook-3d-showcase) style introducing our open-source local SQL engine.
```

```text
Create a 16:9 investigation in the Newsprint & Highlighter (vox-halftone) style explaining why budget airlines lose $19 on the ticket and profit $64 on add-ons.
```

```text
Build a 9:16 short in the University Chalkboard (mit-chalkboard-pro) style deriving why orbital satellites never hit the ground.
```

3. **Preview or export.** Scrub live in the browser at 60fps (`npm run serve`), or render a voiced, `-14 LUFS` H.264 MP4 in one command (`node core/build-film.mjs`).

---

## Installation

### Prerequisites

- **Node.js 20+** and **FFmpeg 7+** (`brew install node ffmpeg` on macOS)
- **Python 3.9+** with `numpy`, `scipy`, `Pillow`, and optional `edge-tts` (`pip install numpy scipy Pillow edge-tts`)
- Local **Google Chrome** or **Chromium** (driven headlessly via `playwright-core`)

### 1. Clone the repository

```bash
git clone https://github.com/kaomei/explainer-video.git
cd explainer-video
npm install
```

### 2. Connect your coding agent

**Google Antigravity** (loads Skill, `Explainer Studio` side-pane, and `explainer-director` agent):

```bash
agy plugin install .
```

**Claude Code**:

```bash
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video
```

**OpenAI Codex / Cursor**:

```bash
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video
```

---

## <a id="styles"></a>The 50 Styles

**01** [Product Launches](#01-product-launch) · **02** [Short-Form & Social](#02-viral-shorts) · **03** [AI, Code & DevTools](#03-ai-tech) · **04** [Journalism & Docs](#04-documentary) · **05** [Finance & Macro](#05-finance-maps) · **06** [Science & Hardware](#06-science-3d) · **07** [Essays & Learning](#07-courses-books) · **08** [Brand & Craft](#08-creative-brand)

<br/>

### <a id="01-product-launch"></a>Product Launches

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-en-dark.webp#gh-dark-mode-only" width="100%" alt="01 · Product Launches" /></a>
  <a href="https://kaomei.github.io/explainer-video/#01-product-launch"><img src="assets/readme/stations/01-product-launch-en-light.webp#gh-light-mode-only" width="100%" alt="01 · Product Launches" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/macbook-3d-showcase/STYLE.md"><img src="assets/readme/cards/macbook-3d-showcase.webp" width="100%" alt="Titanium Laptop Reveal" /></a><br/>
      <a href="styles/macbook-3d-showcase/STYLE.md"><b>Titanium Laptop Reveal</b></a> <sub><code>macbook-3d-showcase</code></sub><br/>
      <sub>Anodized 3D laptop lid-open sequence with live screen telemetry and floating spatial layers.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/saas-spatial-tour/STYLE.md"><img src="assets/readme/cards/saas-spatial-tour.webp" width="100%" alt="Spatial Glass Walkthrough" /></a><br/>
      <a href="styles/saas-spatial-tour/STYLE.md"><b>Spatial Glass Walkthrough</b></a> <sub><code>saas-spatial-tour</code></sub><br/>
      <sub>Perspective-tilted frosted workspace with animated cursor choreography, Command-K modal, and live metrics.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/iphone-spatial-reel/STYLE.md"><img src="assets/readme/cards/iphone-spatial-reel.webp" width="100%" alt="Mobile Studio Reel" /></a><br/>
      <a href="styles/iphone-spatial-reel/STYLE.md"><b>Mobile Studio Reel</b></a> <sub><code>iphone-spatial-reel</code></sub><br/>
      <sub>Warm cyclorama 3D smartphone showcase with live Dynamic Island waveforms and swipeable cards.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/spatial-command-k/STYLE.md"><img src="assets/readme/cards/spatial-command-k.webp" width="100%" alt="Command-K Spotlight" /></a><br/>
      <a href="styles/spatial-command-k/STYLE.md"><b>Command-K Spotlight</b></a> <sub><code>spatial-command-k</code></sub><br/>
      <sub>Aurora mesh-gradient shader behind a frosted spotlight bar, keystroke search, and edge deployment pulse.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/github-3d-skyline/STYLE.md"><img src="assets/readme/cards/github-3d-skyline.webp" width="100%" alt="Commit Skyline" /></a><br/>
      <a href="styles/github-3d-skyline/STYLE.md"><b>Commit Skyline</b></a> <sub><code>github-3d-skyline</code></sub><br/>
      <sub>Isometric 3D city of emerald contribution towers with low-altitude camera fly-through and release milestones.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/bento-keynote/STYLE.md"><img src="assets/readme/cards/bento-keynote.webp" width="100%" alt="Keynote Bento Grid" /></a><br/>
      <a href="styles/bento-keynote/STYLE.md"><b>Keynote Bento Grid</b></a> <sub><code>bento-keynote</code></sub><br/>
      <sub>Daylight architectural Bento layout with macro camera dives into custom silicon and performance tiles.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/product-hunt-teaser/STYLE.md"><img src="assets/readme/cards/product-hunt-teaser.webp" width="100%" alt="Launch Day Reel" /></a><br/>
      <a href="styles/product-hunt-teaser/STYLE.md"><b>Launch Day Reel</b></a> <sub><code>product-hunt-teaser</code></sub><br/>
      <sub>Before-and-after workflow contrast, 3D product card flip, maker quotes, and launch-day milestone lockup.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="02-viral-shorts"></a>Short-Form & Social

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-en-dark.webp#gh-dark-mode-only" width="100%" alt="02 · Short-Form & Social" /></a>
  <a href="https://kaomei.github.io/explainer-video/#02-viral-shorts"><img src="assets/readme/stations/02-viral-shorts-en-light.webp#gh-light-mode-only" width="100%" alt="02 · Short-Form & Social" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/kinetic-stomp-drums/STYLE.md"><img src="assets/readme/cards/kinetic-stomp-drums.webp" width="100%" alt="Percussion Type Stomp" /></a><br/>
      <a href="styles/kinetic-stomp-drums/STYLE.md"><b>Percussion Type Stomp</b></a> <sub><code>kinetic-stomp-drums</code></sub><br/>
      <sub>Full-bleed color inversions and beat-synced typographic slams built for fast-paced teasers.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/social-thread-viral/STYLE.md"><img src="assets/readme/cards/social-thread-viral.webp" width="100%" alt="Thread & Chat Breakdown" /></a><br/>
      <a href="styles/social-thread-viral/STYLE.md"><b>Thread & Chat Breakdown</b></a> <sub><code>social-thread-viral</code></sub><br/>
      <sub>3D-angled social post thread paired with team chat excerpts and optical highlight zoom.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bar-chart-race/STYLE.md"><img src="assets/readme/cards/bar-chart-race.webp" width="100%" alt="Editorial Leaderboard Race" /></a><br/>
      <a href="styles/bar-chart-race/STYLE.md"><b>Editorial Leaderboard Race</b></a> <sub><code>bar-chart-race</code></sub><br/>
      <sub>Broadsheet-toned multi-year ranking race with smooth spring overtakes and era watermarks.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/tier-list-arena/STYLE.md"><img src="assets/readme/cards/tier-list-arena.webp" width="100%" alt="S-Tier Verdict Board" /></a><br/>
      <a href="styles/tier-list-arena/STYLE.md"><b>S-Tier Verdict Board</b></a> <sub><code>tier-list-arena</code></sub><br/>
      <sub>Five-tier ranking board with crisp contender cards, suspenseful hover, and top-tier lockup.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/versus-head2head/STYLE.md"><img src="assets/readme/cards/versus-head2head.webp" width="100%" alt="Split-Screen Benchmark" /></a><br/>
      <a href="styles/versus-head2head/STYLE.md"><b>Split-Screen Benchmark</b></a> <sub><code>versus-head2head</code></sub><br/>
      <sub>Diagonal two-contender comparison with round-by-round metric bars and five-axis radar profile.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/hook-myth-buster/STYLE.md"><img src="assets/readme/cards/hook-myth-buster.webp" width="100%" alt="Myth vs. Reality Split" /></a><br/>
      <a href="styles/hook-myth-buster/STYLE.md"><b>Myth vs. Reality Split</b></a> <sub><code>hook-myth-buster</code></sub><br/>
      <sub>Bold opening misconception card that tears open into side-by-side retention data and key takeaways.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/year-wrapped-recap/STYLE.md"><img src="assets/readme/cards/year-wrapped-recap.webp" width="100%" alt="Annual Wrapped Reel" /></a><br/>
      <a href="styles/year-wrapped-recap/STYLE.md"><b>Annual Wrapped Reel</b></a> <sub><code>year-wrapped-recap</code></sub><br/>
      <sub>Kinetic geometric ribbons, rolling milestone odometers, ranked highlights, and summary persona card.</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

### <a id="03-ai-tech"></a>AI, Code & DevTools

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-en-dark.webp#gh-dark-mode-only" width="100%" alt="03 · AI, Code & DevTools" /></a>
  <a href="https://kaomei.github.io/explainer-video/#03-ai-tech"><img src="assets/readme/stations/03-ai-tech-en-light.webp#gh-light-mode-only" width="100%" alt="03 · AI, Code & DevTools" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/agent-swarm-orch/STYLE.md"><img src="assets/readme/cards/agent-swarm-orch.webp" width="100%" alt="Multi-Agent Topology" /></a><br/>
      <a href="styles/agent-swarm-orch/STYLE.md"><b>Multi-Agent Topology</b></a> <sub><code>agent-swarm-orch</code></sub><br/>
      <sub>Central orchestrator fanning tasks across six live sandbox panes with self-healing QA feedback.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/cinema-code-diff/STYLE.md"><img src="assets/readme/cards/cinema-code-diff.webp" width="100%" alt="Code Diff & Flamegraph" /></a><br/>
      <a href="styles/cinema-code-diff/STYLE.md"><b>Code Diff & Flamegraph</b></a> <sub><code>cinema-code-diff</code></sub><br/>
      <sub>Clean dark-mode editor showing a live algorithmic refactor alongside a collapsing latency flamegraph.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/llm-transformer-3d/STYLE.md"><img src="assets/readme/cards/llm-transformer-3d.webp" width="100%" alt="3D Attention Layers" /></a><br/>
      <a href="styles/llm-transformer-3d/STYLE.md"><b>3D Attention Layers</b></a> <sub><code>llm-transformer-3d</code></sub><br/>
      <sub>Translucent 3D tensor planes where token cubes project curved multi-head attention beams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/system-arch-iso/STYLE.md"><img src="assets/readme/cards/system-arch-iso.webp" width="100%" alt="Isometric Cloud Diagram" /></a><br/>
      <a href="styles/system-arch-iso/STYLE.md"><b>Isometric Cloud Diagram</b></a> <sub><code>system-arch-iso</code></sub><br/>
      <sub>Light-slate 2.5D architecture map tracing live request traffic across edge, cache, and database tiers.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cli-terminal-launch/STYLE.md"><img src="assets/readme/cards/cli-terminal-launch.webp" width="100%" alt="Frosted CLI Walkthrough" /></a><br/>
      <a href="styles/cli-terminal-launch/STYLE.md"><b>Frosted CLI Walkthrough</b></a> <sub><code>cli-terminal-launch</code></sub><br/>
      <sub>Translucent terminal over an aurora desktop running a one-line build alongside a live preview window.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/ai-benchmark-arena/STYLE.md"><img src="assets/readme/cards/ai-benchmark-arena.webp" width="100%" alt="Pareto Frontier Chart" /></a><br/>
      <a href="styles/ai-benchmark-arena/STYLE.md"><b>Pareto Frontier Chart</b></a> <sub><code>ai-benchmark-arena</code></sub><br/>
      <sub>Log-scale intelligence-versus-cost scatter plot tracking frontier shifts and throughput bars.</sub>
    </td>
  </tr>
</table>

### <a id="04-documentary"></a>Journalism & Docs

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-en-dark.webp#gh-dark-mode-only" width="100%" alt="04 · Journalism & Docs" /></a>
  <a href="https://kaomei.github.io/explainer-video/#04-documentary"><img src="assets/readme/stations/04-documentary-en-light.webp#gh-light-mode-only" width="100%" alt="04 · Journalism & Docs" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/vox-halftone/STYLE.md"><img src="assets/readme/cards/vox-halftone.webp" width="100%" alt="Newsprint & Highlighter" /></a><br/>
      <a href="styles/vox-halftone/STYLE.md"><b>Newsprint & Highlighter</b></a> <sub><code>vox-halftone</code></sub><br/>
      <sub>Warm halftone paper, torn document cutouts, chisel-tip yellow marker sweeps, and clean diagrams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/magnates-corkboard/STYLE.md"><img src="assets/readme/cards/magnates-corkboard.webp" width="100%" alt="Investigative Evidence Board" /></a><br/>
      <a href="styles/magnates-corkboard/STYLE.md"><b>Investigative Evidence Board</b></a> <sub><code>magnates-corkboard</code></sub><br/>
      <sub>Tungsten spotlight sweeping across pinned Polaroids, wire ledgers, audio reels, and red string.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/coldfusion-empire/STYLE.md"><img src="assets/readme/cards/coldfusion-empire.webp" width="100%" alt="35mm Rise & Fall Chronicle" /></a><br/>
      <a href="styles/coldfusion-empire/STYLE.md"><b>35mm Rise & Fall Chronicle</b></a> <sub><code>coldfusion-empire</code></sub><br/>
      <sub>Film-perforated documentary timeline tracing a valuation ascent, market fracture, and post-mortem.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/headline-microfiche/STYLE.md"><img src="assets/readme/cards/headline-microfiche.webp" width="100%" alt="Press Archive & Loupe" /></a><br/>
      <a href="styles/headline-microfiche/STYLE.md"><b>Press Archive & Loupe</b></a> <sub><code>headline-microfiche</code></sub><br/>
      <sub>Sepia broadsheet clippings inspected under a sliding optical magnifying lens.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/declassified-redacted/STYLE.md"><img src="assets/readme/cards/declassified-redacted.webp" width="100%" alt="Declassified UV Dossier" /></a><br/>
      <a href="styles/declassified-redacted/STYLE.md"><b>Declassified UV Dossier</b></a> <sub><code>declassified-redacted</code></sub><br/>
      <sub>Kraft archival folder where a forensic ultraviolet sweep dissolves black redaction bars.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/split-timeline-heist/STYLE.md"><img src="assets/readme/cards/split-timeline-heist.webp" width="100%" alt="Synchronized Crisis Split" /></a><br/>
      <a href="styles/split-timeline-heist/STYLE.md"><b>Synchronized Crisis Split</b></a> <sub><code>split-timeline-heist</code></sub><br/>
      <sub>Three-panel simultaneous telemetry feed—radar, comms audio, and pressure gauges—counting down to zero.</sub>
    </td>
  </tr>
</table>

### <a id="05-finance-maps"></a>Finance & Macro

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-en-dark.webp#gh-dark-mode-only" width="100%" alt="05 · Finance & Macro" /></a>
  <a href="https://kaomei.github.io/explainer-video/#05-finance-maps"><img src="assets/readme/stations/05-finance-maps-en-light.webp#gh-light-mode-only" width="100%" alt="05 · Finance & Macro" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bloomberg-quant/STYLE.md"><img src="assets/readme/cards/bloomberg-quant.webp" width="100%" alt="Institutional Quant Desk" /></a><br/>
      <a href="styles/bloomberg-quant/STYLE.md"><b>Institutional Quant Desk</b></a> <sub><code>bloomberg-quant</code></sub><br/>
      <sub>Four-pane market terminal combining intraday candlesticks, Level-2 depth walls, and alpha metrics.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/3d-globe-network/STYLE.md"><img src="assets/readme/cards/3d-globe-network.webp" width="100%" alt="Orbital & Subsea Globe" /></a><br/>
      <a href="styles/3d-globe-network/STYLE.md"><b>Orbital & Subsea Globe</b></a> <sub><code>3d-globe-network</code></sub><br/>
      <sub>Interactive 3D Earth tracing transoceanic fiber corridors, orbital rings, and latency callouts.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/geopolitics-chokepoint/STYLE.md"><img src="assets/readme/cards/geopolitics-chokepoint.webp" width="100%" alt="Maritime Chokepoint Atlas" /></a><br/>
      <a href="styles/geopolitics-chokepoint/STYLE.md"><b>Maritime Chokepoint Atlas</b></a> <sub><code>geopolitics-chokepoint</code></sub><br/>
      <sub>Bathymetric strait cartography with naval sonar sweeps, tanker wakes, and commodity shock charts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/wealth-compounding/STYLE.md"><img src="assets/readme/cards/wealth-compounding.webp" width="100%" alt="Sankey Cashflow & Flywheel" /></a><br/>
      <a href="styles/wealth-compounding/STYLE.md"><b>Sankey Cashflow & Flywheel</b></a> <sub><code>wealth-compounding</code></sub><br/>
      <sub>Deep emerald canvas mapping Bezier capital streams into a self-reinforcing compounding wheel.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/isometric-city-3d/STYLE.md"><img src="assets/readme/cards/isometric-city-3d.webp" width="100%" alt="Miniature Logistics City" /></a><br/>
      <a href="styles/isometric-city-3d/STYLE.md"><b>Miniature Logistics City</b></a> <sub><code>isometric-city-3d</code></sub><br/>
      <sub>Sunlit orthographic 3D urban blocks with autonomous fleet routing and dispatch pins.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/macro-cycle-clock/STYLE.md"><img src="assets/readme/cards/macro-cycle-clock.webp" width="100%" alt="Macroeconomic Gear Train" /></a><br/>
      <a href="styles/macro-cycle-clock/STYLE.md"><b>Macroeconomic Gear Train</b></a> <sub><code>macro-cycle-clock</code></sub><br/>
      <sub>Five meshing burnished-brass gears illustrating how interest rates, credit, and inflation interlock.</sub>
    </td>
  </tr>
</table>

### <a id="06-science-3d"></a>Science & Hardware

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-en-dark.webp#gh-dark-mode-only" width="100%" alt="06 · Science & Hardware" /></a>
  <a href="https://kaomei.github.io/explainer-video/#06-science-3d"><img src="assets/readme/stations/06-science-3d-en-light.webp#gh-light-mode-only" width="100%" alt="06 · Science & Hardware" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/blackhole-glsl/STYLE.md"><img src="assets/readme/cards/blackhole-glsl.webp" width="100%" alt="Relativistic Black Hole" /></a><br/>
      <a href="styles/blackhole-glsl/STYLE.md"><b>Relativistic Black Hole</b></a> <sub><code>blackhole-glsl</code></sub><br/>
      <sub>Real-time raymarched shader bending starlight across a Doppler-shifted accretion disk.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/exploded-3d/STYLE.md"><img src="assets/readme/cards/exploded-3d.webp" width="100%" alt="3D Silicon Teardown" /></a><br/>
      <a href="styles/exploded-3d/STYLE.md"><b>3D Silicon Teardown</b></a> <sub><code>exploded-3d</code></sub><br/>
      <sub>Five-layer metallic chip stack unstacking along the vertical axis with tracked component callouts.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/lidar-point-cloud/STYLE.md"><img src="assets/readme/cards/lidar-point-cloud.webp" width="100%" alt="LiDAR Canyon Survey" /></a><br/>
      <a href="styles/lidar-point-cloud/STYLE.md"><b>LiDAR Canyon Survey</b></a> <sub><code>lidar-point-cloud</code></sub><br/>
      <sub>Eighteen thousand 3D elevation points revealing a suspension bridge and terrain scan in darkness.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><img src="assets/readme/cards/kurzgesagt-cosmos.webp" width="100%" alt="Flat-Vector Cosmos" /></a><br/>
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><b>Flat-Vector Cosmos</b></a> <sub><code>kurzgesagt-cosmos</code></sub><br/>
      <sub>Vibrant geometric planets, pill-cloud nebulae, explorer probes, and habitable-zone diagrams.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/bio-cellular-micro/STYLE.md"><img src="assets/readme/cards/bio-cellular-micro.webp" width="100%" alt="Confocal Cell Microscopy" /></a><br/>
      <a href="styles/bio-cellular-micro/STYLE.md"><b>Confocal Cell Microscopy</b></a> <sub><code>bio-cellular-micro</code></sub><br/>
      <sub>Bioluminescent wet-lab view of lipid membranes, nanoparticle docking, and helical strands.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/engineering-blueprint/STYLE.md"><img src="assets/readme/cards/engineering-blueprint.webp" width="100%" alt="Cyanotype CAD Cross-Section" /></a><br/>
      <a href="styles/engineering-blueprint/STYLE.md"><b>Cyanotype CAD Cross-Section</b></a> <sub><code>engineering-blueprint</code></sub><br/>
      <sub>Prussian-blue drafting sheet animating turbofan airflow vectors, planetary gears, and tolerances.</sub>
    </td>
  </tr>
</table>

### <a id="07-courses-books"></a>Essays & Learning

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-en-dark.webp#gh-dark-mode-only" width="100%" alt="07 · Essays & Learning" /></a>
  <a href="https://kaomei.github.io/explainer-video/#07-courses-books"><img src="assets/readme/stations/07-courses-books-en-light.webp#gh-light-mode-only" width="100%" alt="07 · Essays & Learning" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mit-chalkboard-pro/STYLE.md"><img src="assets/readme/cards/mit-chalkboard-pro.webp" width="100%" alt="University Chalkboard" /></a><br/>
      <a href="styles/mit-chalkboard-pro/STYLE.md"><b>University Chalkboard</b></a> <sub><code>mit-chalkboard-pro</code></sub><br/>
      <sub>Full-slate multi-color chalk derivations, hatched planetary geometry, and vector diagrams.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/rsa-whiteboard-story/STYLE.md"><img src="assets/readme/cards/rsa-whiteboard-story.webp" width="100%" alt="Four-Panel Sketchnote" /></a><br/>
      <a href="styles/rsa-whiteboard-story/STYLE.md"><b>Four-Panel Sketchnote</b></a> <sub><code>rsa-whiteboard-story</code></sub><br/>
      <sub>Hand-inked comic storyboard with marker washes, expressive figures, and connected mental models.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><img src="assets/readme/cards/mindmap-infinite-canvas.webp" width="100%" alt="Infinite-Canvas Graph" /></a><br/>
      <a href="styles/mindmap-infinite-canvas/STYLE.md"><b>Infinite-Canvas Graph</b></a> <sub><code>mindmap-infinite-canvas</code></sub><br/>
      <sub>Smooth camera tour across thirteen interconnected knowledge cards on a dark dot-grid canvas.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/book-3d-summary/STYLE.md"><img src="assets/readme/cards/book-3d-summary.webp" width="100%" alt="3D Hardcover Book Notes" /></a><br/>
      <a href="styles/book-3d-summary/STYLE.md"><b>3D Hardcover Book Notes</b></a> <sub><code>book-3d-summary</code></sub><br/>
      <sub>Gold-foil 3D cloth book swinging open in library light with live page highlights and chapter cards.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/koe-obsidian-essay/STYLE.md"><img src="assets/readme/cards/koe-obsidian-essay.webp" width="100%" alt="Celestial Visual Essay" /></a><br/>
      <a href="styles/koe-obsidian-essay/STYLE.md"><b>Celestial Visual Essay</b></a> <sub><code>koe-obsidian-essay</code></sub><br/>
      <sub>Engraved astrolabe geometry, optical lens alignment, and a 63-branch fractal tree on obsidian.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/domino-chain-3d/STYLE.md"><img src="assets/readme/cards/domino-chain-3d.webp" width="100%" alt="Exponential Domino Chain" /></a><br/>
      <a href="styles/domino-chain-3d/STYLE.md"><b>Exponential Domino Chain</b></a> <sub><code>domino-chain-3d</code></sub><br/>
      <sub>Nine 3D slabs scaling 1.5x per step along a travertine arc from a tiny spark to a 4.8m monolith.</sub>
    </td>
  </tr>
</table>

### <a id="08-creative-brand"></a>Brand & Craft

<p align="center">
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-en-dark.webp#gh-dark-mode-only" width="100%" alt="08 · Brand & Craft" /></a>
  <a href="https://kaomei.github.io/explainer-video/#08-creative-brand"><img src="assets/readme/stations/08-creative-brand-en-light.webp#gh-light-mode-only" width="100%" alt="08 · Brand & Craft" /></a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="styles/quantum-fluid-shader/STYLE.md"><img src="assets/readme/cards/quantum-fluid-shader.webp" width="100%" alt="Iridescent Wavefield" /></a><br/>
      <a href="styles/quantum-fluid-shader/STYLE.md"><b>Iridescent Wavefield</b></a> <sub><code>quantum-fluid-shader</code></sub><br/>
      <sub>Domain-warped liquid shader resolving from organic turbulence into coherent wave interference.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/papercraft-diorama/STYLE.md"><img src="assets/readme/cards/papercraft-diorama.webp" width="100%" alt="Cut-Paper Stop Motion" /></a><br/>
      <a href="styles/papercraft-diorama/STYLE.md"><b>Cut-Paper Stop Motion</b></a> <sub><code>papercraft-diorama</code></sub><br/>
      <sub>Six layered construction-paper elevations with soft cast shadows and 12fps origami sailing.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/pixel-arcade-8bit/STYLE.md"><img src="assets/readme/cards/pixel-arcade-8bit.webp" width="100%" alt="16-Bit Pixel Quest" /></a><br/>
      <a href="styles/pixel-arcade-8bit/STYLE.md"><b>16-Bit Pixel Quest</b></a> <sub><code>pixel-arcade-8bit</code></sub><br/>
      <sub>Retro pixel-art side-scroller turning a technical bottleneck into an RPG boss encounter.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/swiss-kinetic/STYLE.md"><img src="assets/readme/cards/swiss-kinetic.webp" width="100%" alt="Swiss Grid Typography" /></a><br/>
      <a href="styles/swiss-kinetic/STYLE.md"><b>Swiss Grid Typography</b></a> <sub><code>swiss-kinetic</code></sub><br/>
      <sub>Exposed modular grid rules, International Orange slabs, and counter-sliding grotesk bands.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="styles/cyberpunk-glitch/STYLE.md"><img src="assets/readme/cards/cyberpunk-glitch.webp" width="100%" alt="Industrial Glitch HUD" /></a><br/>
      <a href="styles/cyberpunk-glitch/STYLE.md"><b>Industrial Glitch HUD</b></a> <sub><code>cyberpunk-glitch</code></sub><br/>
      <sub>High-contrast yellow and carbon frames with chamfered type, telemetry matrices, and RGB cuts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="styles/sports-telestrator/STYLE.md"><img src="assets/readme/cards/sports-telestrator.webp" width="100%" alt="Tactical Freeze-Frame" /></a><br/>
      <a href="styles/sports-telestrator/STYLE.md"><b>Tactical Freeze-Frame</b></a> <sub><code>sports-telestrator</code></sub><br/>
      <sub>Striped turf pitch pausing mid-play as telestrator arrows and space pockets illuminate the run.</sub>
    </td>
  </tr>
</table>

---

## CLI Reference

```bash
# Turn any GitHub repo or local directory into a 3D launch MP4
npx explainer-video vercel/ai --aspect both

# List all 50 templates across 8 categories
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
```

---

## Related Work

Looking for character-led 2D storytelling rather than motion graphics and 3D scenes? See [**`kaomei/stickman-video-director`**](https://github.com/kaomei/stickman-video-director) — our open-source skill for expressive 2D stick-figure narrative animations.

Community & updates: [Telegram (`t.me/stickmanskill`)](https://telegram.me/stickmanskill) · [@CrazyKaomei on X](https://x.com/CrazyKaomei)

## License

Released under the [MIT License](LICENSE).
