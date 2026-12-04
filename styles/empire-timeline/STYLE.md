# Style 11 · Corporate Rise & Fall (`empire-timeline`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Archival business documentary & boardroom post-mortem chronicle.
- **Primary Use Cases**: Rise-and-fall corporate histories, monopoly disruptions, failed M&A bets, and decade-spanning industry retrospectives.
- **Editorial Promise**: Pairs prestigious documentary serif headlines and warm golden-age rulers with stark crimson collapse telemetry for high emotional retention.

## 2. Palette & Typography Tokens
- **Documentary Slate**: `#0D1117` with wide `72px` archival grid lines (`rgba(234, 179, 8, 0.06)`) and `0.44` cinematic edge vignette.
- **Ascent Gold**: `#EAB308` / `#FACC15` for chronological ruler sweeps, golden-era cards, and peak valuation callouts (`$320B Peak`).
- **Collapse Crimson**: `#F43F5E` for post-peak valuation plunge, `-92% COLLAPSE` stamp, and fatal strategic errors.
- **Archival Muted**: `#94A3B8` for case-file metadata and timeline tick marks.
- **Typography**:
  - Era years & narrative titles: `Georgia, "Iowan Old Style", "Times New Roman", serif` (`900` weight).
  - Case stamps, dates & dollar caps: `ui-monospace, SFMono-Regular, Menlo, monospace`.

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · Chronological Era Ruler)**:
   - Pan laterally (`x: -18 -> +18`) along a graduated 24-tick timeline spanning `1997 -> 2007 -> 2016`, lighting up three archival dossier cards in sequence (`Ascent`, `Zenith`, `Eclipse`).
2. **Beat 2 (4–8s · Peak & Collapse Valuation Mountain)**:
   - Draw a 9-point `drawLineChart` climbing to `$320B` in 2007 before shifting stroke polarity from `#EAB308` to `#F43F5E` as market cap plunges to `$26B`, capped by a `-92% COLLAPSE` stamp.
3. **Beat 3 (8–12s · Three Strategic Turning Points)**:
   - Spotlight 3 post-mortem cards (`Capacitive Touch Denial`, `Internal OS Civil War`, `App Ecosystem Lockout`) with spring-loaded upward entrances.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Full-width timeline ruler above a 3-column dossier spread in Beat 1; wide `620px` mountain chart frame in Beat 2; 3 equal post-mortem columns in Beat 3.
- **`9:16` (1080×1920)**:
  - Compact horizontal era ruler (`1997 — 2007 — 2016`) at top of workspace above 3 vertically stacked dossier cards (`h: 310px` each) in Beat 1; tall `960px` mountain chart in Beat 2; 3 stacked turning-point cards (`h: 345px`) in Beat 3.

## 5. Sound Cues
- `t=0.20s`: `tick` — archival ruler start
- `t=1.80s`: `whoosh` — playhead crosses 2007 zenith
- `t=4.05s`: `riser` — valuation mountain ascent
- `t=5.85s`: `stamp` — `-92% COLLAPSE` impact seal
- `t=8.15s`: `pop` — post-mortem cards reveal

## 6. Determinism & QA Guardrails
- Disable `formatTip` on `drawLineChart` whenever placing a dedicated `$320B PEAK` summit chip above the apex so moving tip badges never collide with summit callouts.
- Keep `drawStamp` angled cleanly over open chart area on the descent slope.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `docu_drone`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

