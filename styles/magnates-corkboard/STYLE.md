# 07 · Crime & Money Corkboard Thriller (`magnates-corkboard`)

## Visual DNA & Documentary Atmosphere
Built for high-retention financial crime documentaries, corporate fraud investigations, and forensic
money-trail explainers in the spirit of prestige true-crime cinema.
Every frame unfolds inside a dimly lit detective war-room on a mahogany-framed corkboard where
evidence Polaroids, redacted wire memos, and crimson investigation threads are revealed by a sweeping
tungsten flashlight beam.

## Assigned Palette & Tactile Props
- **Mahogany & Cork (`#231710`)**:
  Deep roasted wood border and coarse corkboard base speckled with deterministic bark fibers.
- **Cork Amber (`#D97706`)**:
  Warm cork grain highlights, dossier borders, and volumetric tungsten rim glow.
- **Investigation Crimson (`#DC2626`)**:
  Metallic push-pins, taut `drawRedYarn` conspiracy strings, redacted bars, and `FEDERAL INDICTMENT` stamps.
- **Polaroid Cream (`#FAF7F0`)**:
  Thick instant-photo paper (`drawPolaroidCard`) and SWIFT offshore wire transfer slips.
- **Evidence Canary (`#FDE047`)**:
  Flashlight core hotspot, pinned sticky notes, deficit ledgers, and cinema-yellow subtitles.

## Camera, Lighting & Sound Design
- **Spotlight Cone**: Angled `screen`-blended volumetric ray cone + dark radial shadow mask + floating dust motes.
- **Virtual Camera**: `stage.useCamera` drives slow push-ins, lateral yarn-tracking pans, and stamp-impact shake.
- **Caption Preset**: `"cinema_yellow"` italic serif documentary subtitles with crisp dark outline.
- **Cut Transition**: `"flash"` photographic bulb burst at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"docu_drone"` BGM with `"click"`, `"sub_hit"`, `"shutter"`, `"type_tick"`, and `"stamp"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Cold Open Flashlight Reveal (`0.0s–5.0s`)**
   - Tungsten flashlight clicks on with realistic filament flicker over Polaroid #1 (`THE FOUNDER · $8B VALUATION`).
   - Features a procedural noir executive silhouette with a crimson tie and redacted eye-bar.
   - At `t = 2.6s`, a crimson yarn shoots rightward from the top push-pin toward an offshore node.
2. **Act 1 · Following the Crimson Yarn (`5.0s–10.0s`)**
   - `stage.useCamera` pans laterally along the taut crimson thread onto Polaroid #2 (`CAYMAN SHELL #409`).
   - A second crimson string links to a pinned SWIFT wire memo (`$920,000,000 · CLIENT CUSTODY`).
3. **Act 2 · Four-Polaroid Conspiracy Web (`10.0s–15.0s`)**
   - Camera zooms out to expose four offshore Polaroids (`FOUNDER HQ`, `CAYMAN #409`, `PANAMA TRUST`,
     `ZURICH VAULT`) linked in a triangulated crimson yarn network.
   - Central canary deficit ledger ticks live from `$0.4B` up to `$3.4B MISSING`.
4. **Act 3 · Indictment Dossier & Stamp Slam (`15.0s–20.0s`)**
   - Unsealed DOJ forensic dossier (`CASE #26-CR-409`) locks center-stage on the corkboard.
   - Giant crimson `FEDERAL INDICTMENT` stamp slams down with deterministic camera shake.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide horizontal pan in Act 1 with Polaroid #2 and SWIFT memo side-by-side; wide 4-corner Polaroid
  web flanking the central canary ledger in Act 2.
- **Portrait (`1080×1920`)**:
  Vertical war-room framing; Act 1 stacks Polaroid #2 above the wire slip; Act 2 places upper and lower
  Polaroid pairs cleanly around the `$3.4B MISSING` card well above `y = H - 330`.
- Keep all camera-transformed Polaroid labels inside safe viewport margins (`>= 24px`) across every pan.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render flat SaaS UI cards, blue tech grids, or uniformly lit backgrounds without the flashlight cone.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`; drive all grain, motes, and shake deterministically.
