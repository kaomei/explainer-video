# 47 · Freeze-Frame Tactical Pitch Breakdown (`sports-telestrator`)

## Visual DNA & Broadcast Craft
`sports-telestrator` brings Champions League studio analysis and frame-accurate tactical storytelling to
sports breakdowns, competitive strategy essays, and game-theory explainers.
Set across a full-bleed mowed emerald turf pitch (`#0E4D2D` / `#15683E`) lined with crisp white stadium
chalk (`#FFFFFF`), live 5v5 player pucks sprint into formation, freeze mid-stride on command, and light up
under glowing neon-yellow (`#FACC15`) and crimson (`#EF4444`) telestrator annotations before resuming play
to execute the exact drawn sequence.

## Assigned Palette & Pitch Materials
- **Deep Cut Turf (`#0E4D2D`)**:
  Alternating dark mowed grass bands and broadcast scoreboard backing contrast.
- **Lush Meadow Stripe (`#15683E`)**:
  Alternating sunlit grass bands creating unmistakable stadium pitch geometry.
- **Telestrator Neon Yellow (`#FACC15`)**:
  Playmaker `#10` spotlight cone, tactical foot-rings, open passing triangle fill, and blazing match ball.
- **Pressing Crimson (`#EF4444`)**:
  Opposing 5-player defensive unit, dashed defender-bait arrows, and thermal threat hotspots.
- **Stadium Chalk White (`#FFFFFF`)**:
  Crisp halfway line, center arc, 18-yard penalty box, 6-yard goal area, net mesh, and broadcast typography.

## Telestrator Mechanics & Audio Design
- **Caption Preset**: `"kinetic_pop"` broadcast-paced active word highlight in `#FACC15`.
- **Cut Transition**: `"flash"` stadium floodlight camera flash at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"kinetic_drums"` BGM accented by `"whoosh"`, `"shutter"`, `"click"`,
  `"highlighter"`, `"ping"`, `"impact"`, and `"chime"`.
- **Normalized Pitch Projection**: Player trajectories, telestrator vectors, and ball physics map cleanly
  onto responsive `[u, v]` pitch coordinates across both widescreen and vertical Reels frames.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · 5v5 Attacking Transition Sprint (`0.0s–5.0s`)**
   - Five blue attackers (`#6, #8, #10, #7, #9`) and five red defenders sprint across the striped pitch into
     the final third with live velocity trails as winger `#7` drags defender `#5` wide.
2. **Act 1 · `⏸ FREEZE FRAME` Telestrator Breakdown (`5.0s–10.0s`)**
   - Broadcast flash freezes all ten players mid-stride under a subtle tactical contrast veil.
   - Neon-yellow telestrator draws a volumetric spotlight cone onto `#10`, a dashed red bait arrow on `#5`,
     and a glowing `#FACC15` open triangle zone (`OPEN POCKET · 14.2m²`).
3. **Act 2 · `▶ RESUME PLAY` Through-Ball & `GOAL!` (`10.0s–15.0s`)**
   - Action unfreezes; `#10` zips a golden comet ball directly through the telestrator triangle to `#9`,
     who rifles it into the rippling net as live telemetry surges `xG: 0.89 -> GOAL!`.
4. **Act 3 · Tactical Heat-Zone Stats Board (`15.0s–20.0s`)**
   - Zone-14 thermal heat-map illuminates the turf beneath three broadcast KPI modules (`0.89 xG`,
     `3 Defenders Bypassed`, `14.2 m² Pocket`) and the closing tactical thesis.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Expansive horizontal half-pitch (`1680×650`) with broadcast scoreboard bug above and unobstructed turf sightlines.
- **Portrait (`1080×1920`)**:
  Generous vertical tactical pitch (`888×960`) centered above `y = H - 355` with stacked stat modules in Act 3.
- Mark jersey numbers inside moving player pucks with `decorative: true` so tight defender marking never
  triggers false text-collision flags, while keeping callout chips cleanly separated.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render on a black `#070a12` tech background—the striped emerald turf `#0E4D2D` / `#15683E` IS the world.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
