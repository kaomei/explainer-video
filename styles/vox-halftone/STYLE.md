# 06 · Vox Torn-Paper & Highlighter Desk (`vox-halftone`)

## Visual DNA & Editorial Purpose
Inspired by golden-era investigative newsroom explainers, `vox-halftone` transforms dry unit economics,
hidden pricing mechanisms, and policy breakdowns into a tactile physical desk investigation.
Instead of sterile dark-mode SaaS widgets, every visual claim lands as a ripped newsprint clipping,
a perforated boarding stub, a technical blueprint cutaway, or a fluorescent chisel-tip marker stroke
over warm cotton paper.

## Assigned Palette & Surface Materiality
- **Warm Newsprint (`#F4EFE2`)**:
  Primary tactile paper surface rendered via `drawPaperBackground` with cotton fibers and drafting rules.
- **Press Ink (`#171717`)**:
  Heavy editorial serif headlines, fuselage linework, barcode bars, and monospace receipt typography.
- **Chisel Highlighter (`#FFE600`)**:
  Live progressive marker sweeps (`drawHighlighter`) calling attention to key numbers and margin inversions.
- **Editorial Crimson (`#E11D48`)**:
  Loss-leader rubber stamps (`drawStamp`), negative fare indicators, and urgent margin callouts.
- **Blueprint Cobalt (`#2563EB`)**:
  Technical caliper dimensions, aircraft cutaway annotations, and profitable ancillary stacks.
- **Halftone Texture**:
  `drawHalftoneDots` accents corners, diagram backdrops, and card drop-shadows for authentic print depth.

## Typography & Sound Direction
- **Display Headline**: `Georgia, "Times New Roman", serif` (`weight: 900`, tight `-1.2px` tracking).
- **Evidence & Stubs**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 800`, uppercase).
- **Caption Preset**: `"vox_paper"` torn paper strip with live yellow underline sweep.
- **Cut Transition**: `"paper"` vertical sheet wipe across act boundaries (`[5.0, 10.0, 15.0]`).
- **Audio Bed & Foley**: `"editorial_pulse"` BGM paired with `"paper"`, `"impact"`, `"highlighter"`, and `"stamp"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Cold Open Boarding Pass Slam (`0.0s–5.0s`)**
   - A perforated torn airline boarding pass (`JFK -> MIA · $29 BASE FARE`) slams onto the halftone desk.
   - Live `#FFE600` chisel highlighter sweeps across `$29 BASE FARE` at `t = 1.35s`.
   - Crimson `LOSS LEADER` rubber stamp (`#E11D48`) slams onto the boarding stub with camera micro-shake.
2. **Act 1 · Aircraft Fuselage Seat-Pitch Cutaway (`5.0s–10.0s`)**
   - Virtual camera glides across an illustrated vector fuselage cross-section with oval cabin windows.
   - Cobalt mechanical calipers animate seat-pitch compression from `34"` down to `28"`.
   - Highlighted extra-density cabin rows reveal `+36 EXTRA REVENUE SEATS / PLANE`.
3. **Act 2 · Spring-Stacked Ancillary Fee Tower (`10.0s–15.0s`)**
   - Four ripped thermal fee receipts (`+$45 Carry-on`, `+$29 Seat`, `+$18 Boarding`, `+$14 Card Fee`)
     cascade and stack via `springStagger`.
   - An ink-black tally block counts up live to `+$106` (`3.6× THE ORIGINAL TICKET`).
4. **Act 3 · Unit Economics Split Reveal (`15.0s–20.0s`)**
   - Paired ripped ledger cards contrast `-$19` Base Ticket Loss against `+$64` Hidden Ancillary Engine.
   - Locks up `NET OPERATING MARGIN: +$45 PURE PROFIT PER FLYER` with an `UNBUNDLED!` stamp.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide editorial desk composition; horizontal fuselage spans safe width; Act 2 places receipt stack left
  and total meter right; Act 3 pairs ledger cards side-by-side above `y = 920`.
- **Portrait (`1080×1920`)**:
  Vertical magazine column layout; boarding pass scales cleanly to `safe.w`; Act 2 stacks meter beneath
  receipts; Act 3 stacks ledger cards vertically above the `vox_paper` caption strip (`y < H - 330`).
- Maintain `>= 1.55×` font-size vertical spacing and pass explicit `maxWidth` to every `stage.drawText`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render glowing neon gradients, `#070a12` dark backgrounds, or SaaS glassmorphism cards.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`—use `createRng(seed)` and `noise2D` exclusively.
