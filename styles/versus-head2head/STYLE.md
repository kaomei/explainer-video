# 30 · Split-Screen Contender Clash Arena (`versus-head2head`)

## Visual DNA & Competitive Arena Energy
Built for high-retention tech showdowns, AI model benchmarks, and "Business Wars" rivalries,
`versus-head2head` turns dry feature matrices into a kinetic championship broadcast. An angled
lightning seam cleaves the canvas into two opposing territories—**Electric Cobalt (`#2563EB`)** vs
**Molten Blaze Orange (`#F97316`)**—driving physical card slams, live tug-of-war momentum bars, a
morphing 5-axis radar pentagon, and a crowned `9.4 vs 8.1` final verdict.

## Assigned Palette & Arena Materiality
- **Arena Obsidian (`#0B0F19`)**:
  Deep stadium contrast core anchoring contender cards, radar rings, and high-impact score plates.
- **Electric Cobalt (`#2563EB` / `#1D4ED8`)**:
  Left/upper contender territory (`OPEN WEIGHTS`), tug-of-war surge bars, and cobalt radar polygon.
- **Molten Blaze Orange (`#F97316` / `#EA580C`)**:
  Right/lower contender territory (`CLOSED API`), opposing tug-of-war bars, and orange radar polygon.
- **Championship Lightning Gold (`#FACC15`)**:
  Crackling diagonal arena seam, central `VS` emblem, clash sparks, and Act 3 winner's crown.
- **Pure Stadium White (`#FFFFFF`)**:
  Ultra-crisp heavy sans-serif contender titles, round labels, and monumental final scores.

## Typography & Audio Direction
- **Arena Display**: `Inter, "SF Pro Display", sans-serif` (`weight: 900`, tight `-2px` tracking).
- **Benchmark Readouts**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 800`, uppercase).
- **Caption Preset**: `"kinetic_pop"` word-by-word active `#FACC15` pill highlight for peak retention.
- **Cut Transition**: `"shutter"` angled orange-and-cobalt slash transition at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**:
  `"kinetic_drums"` BGM paired with `"whoosh"`, `"impact"`, `"pop"`, `"shutter"`, `"riser"`, and `"chime"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Diagonal Contender Slam (`0.0s–5.0s`)**
   - Electric Cobalt (`OPEN WEIGHTS`) and Molten Orange (`CLOSED API`) contender plates rocket inward
     and collide at the central diagonal seam with `stage.useCamera` impact shake and a `VS` shield.
2. **Act 1 · 4-Bar Tug-of-War Rounds (`5.0s–10.0s`)**
   - Four opposing momentum bars (`Cost / 1M Tok`, `Data Privacy`, `Fine-Tune Control`, `Peak Reasoning`)
     push back and forth with live clash sparks before locking round winners.
3. **Act 2 · Live Morphing 5-Axis Radar Pentagon (`10.0s–15.0s`)**
   - Translucent Cobalt and Blaze Orange polygons expand and morph across a 5-spoke benchmark pentagon
     with glowing vertex nodes and live legend cards.
4. **Act 3 · Championship Verdict Crown & Score Slam (`15.0s–20.0s`)**
   - A vector golden crown slams atop the `9.4` Cobalt winner card opposite the `8.1` Orange card,
     sealing the championship verdict.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Left-vs-right diagonal split in Act 0 & Act 3; wide 4-row tug-of-war arena in Act 1; centered
  radar pentagon flanked by side scorecards in Act 2 above `y = 930`.
- **Portrait (`1080×1920`)**:
  Top-vs-bottom contender slam separated by central `VS` shield in Act 0; spacious 4-round vertical
  stack in Act 1; radar pentagon above paired legend pills in Act 2; stacked verdict cards in Act 3
  above `y = 1600`.
- Keep stacked text separated by `>= 1.55×` font size and pass explicit `maxWidth` to `stage.drawText`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render a static monochrome comparison table—every round must physically clash and move.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`—drive lightning jitter via `noise2D`.
