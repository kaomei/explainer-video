# 28 · Archival Corporate Rise & Collapse (`coldfusion-empire`)

## Visual DNA & Documentary Mood
Inspired by prestige financial investigative cinema (ColdFusion, *Enron: The Smartest Guys in the
Room*, and archival 35mm business histories), `coldfusion-empire` bathes corporate rise-and-fall
stories in warm tungsten bronze, silver-parchment typography, scrolling 35mm film sprockets, and
organic amber light leaks—before shattering the euphoria with a jagged crimson leverage collapse.

## Assigned Palette & Film Materiality
- **Espresso Bronze (`#14100E`)**:
  Deep archival darkroom base graded with warm radial tungsten spotlights and subtle film grain.
- **Euphoria Amber Gold (`#F59E0B`)**:
  Rotary timeline vernier bezel, monumental `$340B` market-cap mountain, and gilded era accents.
- **Collapse Crimson (`#EF4444`)**:
  Summit fracture lightning, `-94% WIPEOUT` freefall cliff, toppling debt blocks, and `INSOLVENT` stamp.
- **Silver Parchment (`#E7E5E4`)**:
  High-contrast editorial serif headlines, locked timeline years, and forensic exhibit readouts.
- **Archival Sepia Stone (`#78716C`)**:
  Microfiche crop marks, degree ticks, dossier borders, and muted historical metadata.

## Typography & Audio Direction
- **Documentary Display**: `Georgia, "Times New Roman", serif` (`weight: 700–900`) for timeless cinema titles.
- **Forensic Dossier**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 700–800`) for exhibit tags.
- **Cinema Grading**: `drawCinemaAtmosphere` with `sprockets: true`, `lightLeak: 0.55`, and `letterbox`.
- **Caption Preset**: `"cinema_yellow"` classic 35mm documentary subtitle positioned above letterbox bars.
- **Cut Transition**: `"flash"` tungsten/crimson flash exposure cut at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**:
  `"docu_drone"` BGM paired with `"click"`, `"shutter"`, `"riser"`, `"impact"`, `"sub_hit"`, and `"stamp"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Spinning Golden Archival Timeline Wheel (`0.0s–5.0s`)**
   - A precision brass vernier timeline wheel rotates through `1996 -> 2000 -> 2008` with mechanical
     spring detents over a warm tungsten vignette and `CASE FILE NO. 08-941` header.
2. **Act 1 · Monumental `$340B` Golden Euphoria Mountain (`5.0s–10.0s`)**
   - Camera slowly pushes in as a gilded architectural market-cap mountain climbs from `$14B` to
     `$340B`, crowned by a glowing `PEAK MANIA · AAA RATED` summit beacon.
3. **Act 2 · Crimson Fracture & Toppling Debt Blocks (`10.0s–15.0s`)**
   - Crimson flash cut splits the golden summit; valuation plunges into a `-94% WIPEOUT` abyss while
     five stacked `32× OFF-BOOK DEBT` blocks physically tilt, fracture, and topple downward.
4. **Act 3 · Forensic Documentary Lesson Card (`15.0s–20.0s`)**
   - Framed archival autopsy dossier locks up three key exhibits (`$340B VAPORIZED`, `32:1 LEVERAGE`,
     `74 DAYS TO ZERO`) sealed with a slammed crimson `INSOLVENT` stamp.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  `sprockets: true` (`54px` side strips) + `letterbox: 0.055`; all typography stays inside `safe` and
  above `y = 935` (`cinema_yellow` captions anchored at `y = H - 104`).
- **Portrait (`1080×1920`)**:
  `sprockets: true` (`44px` side strips); Act 2 stacks fractured cliff above toppling leverage blocks;
  Act 3 stacks forensic rows cleanly above `y = 1600`.
- Keep stacked text separated by `>= 1.55×` font size and pass explicit `maxWidth` to `stage.drawText`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** use cold SaaS `#070a12` backgrounds—preserve warm `#14100E` tungsten cinema grading.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`—drive grain and block physics deterministically.
