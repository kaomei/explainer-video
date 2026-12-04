# Explainer Video Director Playbook (`DIRECTOR.md`)

> **Core Philosophy**: Ask a generic coding agent for "a video" and it builds a boring PowerPoint slideshow with cross-fades. Ask an **Explainer Video Director** and every frame is a choreographed stage: a living camera, spring-driven physics, visual metaphors, word-locked kinetic typography, and `-14 LUFS` sound design.

---

## 1. The 5 Golden Rules of High-Retention Explainer Videos

### Rule 1 · Open With a Visual Paradox (0.0s – 3.5s)
Never open with a title slide saying *"Welcome to our video about X."*
Open directly on the **tension, contradiction, or surprising number**:
- *Weak*: `"Today we'll explain airline economics."`
- *Strong*: A `$29` boarding pass slammed onto warm newsprint while a crimson `-$19 LOSS` margin stamp hits beside it.

### Rule 2 · Anti-Slideshow Camera (`stage.useCamera`)
Every beat should breathe through continuous subtle camera motion (`zoom: 0.98 -> 1.04`, gentle pan `x/y`, or deliberate focus-zoom into a specific chart anomaly or Bento tile). Static frames kill viewer retention after 2.5 seconds.

### Rule 3 · Progressive Visual Build (Never Dump Everything at `t=0`)
Stagger elements in the exact order the narrator speaks them:
1. Establish the container or coordinate grid (`0.0s–0.3s`).
2. Animate the primary curve, route arc, or structure (`0.3s–1.6s`) using `spring()` or `Easing.easeOutQuart`.
3. Trigger the highlight/stamp/beacon on the exact punchline timestamp (`1.6s–2.4s`), paired with a frame-accurate Foley cue (`marker`, `pop`, `stamp`, `sub_drop`).
4. Hold `0.8s–1.2s` so the viewer's eye absorbs the takeaway before transitioning.

### Rule 4 · Native Dual-Aspect Staging (`16:9` & `9:16`)
Never letterbox or crop a `16:9` canvas into `9:16`. Check `stage.isPortrait`:
- **`16:9` YouTube Landscape (`1920×1080`)**: Safe zone `x: 96..1824, y: 72..988`. Use asymmetric 2-column spreads, wide timelines, and panoramic maps.
- **`9:16` Shorts / Reels / TikTok (`1080×1920`)**: Safe zone `x: 72..1008, y: 140..1700` (leaves room for platform UI chrome at top and bottom). Stack headlines above tall vertical cards and switch wide multi-bar charts to horizontal bars when helpful.

### Rule 5 · Mandatory Automated Readcheck Gate (`readcheck.mjs`)
Before delivering any video to the user:
1. Every visible label drawn via `stage.drawText` / `stage.drawChip` is automatically projected through the active 2D transformation matrix and registered in `window.__EXPLAINER_READCHECK__(t)`.
2. Run `node core/render/readcheck.mjs <target> --aspect both`.
3. Fix any out-of-frame bounds or text-on-text collision (`>32%` box overlap) before rendering the final MP4.

---

## 2. Sound Design & Pacing Map

| Visual Action | Recommended Procedural SFX (`core/audio/synth_audio.py`) | Recommended Gain |
| --- | --- | :---: |
| Card / paper entrance | `paper_flip` or `whoosh` | `0.65 – 0.80` |
| Marker / highlighter sweep | `marker` | `0.75 – 0.90` |
| Metric badge / pin pop | `pop` or `chime` | `0.60 – 0.75` |
| Big stamp / tier slam / verdict | `stamp` or `sub_drop` | `0.75 – 0.85` |
| Code typing / CLI command | `keystroke` | `0.45 – 0.60` |
| Map radar / telemetry lock | `radar_ping` or `data_tick` | `0.55 – 0.70` |
| Tension buildup before reveal | `riser` | `0.65 – 0.75` |

Pair the Foley cues with one of the 6 procedural BGM beds (`editorial_pulse`, `minimal_pad`, `cyber_grid`, `docu_drone`, `bento_warm`, `finance_drive`). `mix_master.py` automatically ducks the BGM by `-9 dB` whenever narrator speech is active and normalizes the master to **`-14 LUFS`**.
