# 40 · RSA Illustrated 4-Panel Comic Sketchnote (`rsa-whiteboard-story`)

## Visual DNA & Editorial Sketchnote Aesthetic
Inspired by classic *RSA Animate* whiteboard lectures, Dan Roam's *Back of the Napkin*, and editorial
comic posters, `rsa-whiteboard-story` replaces sterile corporate bullet points with a densely illustrated
four-panel sketchnote board on warm cream paper. Thick chisel-tip black ink borders, translucent yellow,
cobalt, and coral marker washes, expressive stick-and-brush characters, and bold red flow arrows turn
abstract business strategy into an unforgettable visual metaphor.

## Assigned Palette & Marker Materiality
- **Warm Sketchnote Paper (`#FBF9F3`)**:
  Tactile cream illustration stock enriched with organic paper fibers and subtle Ben-Day halftone corners.
- **Chisel-Tip Carbon Ink (`#111827`)**:
  Heavy `5px` hand-wobbled panel borders, character linework, gear teeth, and bold sketchnote headlines.
- **Editorial Connector Crimson (`#EF4444`)**:
  Hand-drawn curved flow arrows, horseshoe magnet poles, churn warning splashes, and milestone flags.
- **Strategy Marker Cobalt (`#2563EB`)**:
  Audience magnet pull arcs, middle flywheel gear shading, and exponential equity trajectory strokes.
- **Highlighter Canary (`#FACC15`)**:
  Masthead marker swipes, primary flywheel gear wash, overflowing treasure coins, and summary banners.

## Typography & Audio Direction
- **Sketchnote Headlines**:
  `Inter, "SF Pro Display", sans-serif` (`weight: 900`, uppercase tight tracking) paired with hand-highlighted banners.
- **Editorial Callouts**:
  `Georgia, "Times New Roman", serif` (`weight: 700–800`, italic & bold) for human warmth and bookish authority.
- **Caption Preset**: `"vox_paper"` torn editorial paper strip with animated yellow highlighter sweep.
- **Cut Transition**: `"paper"` crisp cream sheet wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**:
  `"bento_warm"` BGM paired with crisp marker `"pop"`, `"whoosh"`, `"ping"`, and `"chime"` accents.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Leaky Bucket vs. Pain Magnet Spread (`0.0s–5.0s`)**
   - Opens on a packed two-panel spread (`90%` fill): Panel 1 (`THE LEAKY BUCKET`) shows paid ads pouring
     into a holey bucket spurting `92% CHURN` droplets, bridged by a red arrow to Panel 2 (`THE PAIN MAGNET`)
     pulling true fans in with a giant red horseshoe magnet.
2. **Act 1 · Panel 3: The Content Flywheel (`5.0s–10.0s`)**
   - Pans into Panel 3 at hero poster scale: three marker-shaded interlocking gears spin continuously
     (`1 Deep Video -> 10 Clips -> 1,000 True Fans`) surrounded by multi-platform distribution badges.
3. **Act 2 · Panel 4: Compounding Equity (`10.0s–15.0s`)**
   - Pans to Panel 4: a jubilant character celebrates beside an overflowing gold treasure chest as a steep
     exponential compounding curve rockets upward (`$0 AD SPEND · 10X EQUITY`).
4. **Act 3 · Full 4-Panel Sketchnote Poster (`15.0s–20.0s`)**
   - Zooms out to reveal all four connected comic panels (`01 -> 02 -> 03 -> 04`) linked by crimson marker
     arrows and crowned with a bold yellow-highlighted takeaway banner.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Side-by-side Panel 1 & 2 spread in Act 0; wide hero Panel 3 & Panel 4 stage in Acts 1 & 2; full 2×2
  comic poster grid (`x: 96..1824, y: 156..904`) in Act 3.
- **Portrait (`1080×1920`)**:
  Stacked Panel 1 & 2 comic spread in Act 0; vertical hero Panel 3 & Panel 4 stage in Acts 1 & 2;
  full 2×2 sketchnote poster + yellow banner above `y = 1585` in Act 3.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** leave blank white space waiting for slow single-stroke drawing—keep 85%–90% illustrated fill.
- **NEVER** use plain thin `1px` CSS boxes—always frame panels with thick hand-wobbled `drawMarkerStroke` ink.
- **NEVER** use `Math.random()` or `Date.now()`—all wobble and droplets derive from `noise2D` and `createRng`.
