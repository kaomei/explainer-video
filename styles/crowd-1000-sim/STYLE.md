# 48 · 400-Agent Pareto Wealth Simulation (`crowd-1000-sim`)

## Visual DNA & Quantitative Storytelling
`crowd-1000-sim` turns abstract statistical distributions, Monte Carlo experiments, and power-law emergence
into visceral visual evidence.
Instead of telling viewers that "20% capture 80%," this style places **360 individual glowing agent dots**
on screen in a calibrated slate laboratory (`#0F172A`), starts every single agent with an identical `$100`
endowment, runs a high-energy random-walk exchange swarm, physically flies the same 360 agents into sorted
wealth columns, and locks onto the resulting `0.68 Gini` Lorenz curve.

## Assigned Palette & Particle Encoding
- **Simulation Slate Chamber (`#0F172A`)**:
  Deep laboratory backdrop etched with subtle coordinate gridlines (`drawTechGrid`).
- **Equal-Start Cyan (`#38BDF8`)**:
  Initial `$100` agent endowment state (`20×18` uniform lattice) and mid-tier exchange flashes.
- **Compounder Gold (`#FACC15`)**:
  Top `1%` compounder orbs with radial halos, towering wealth column, and the `80/20` power-law curve.
- **Upper-Decile Rose (`#F43F5E`)**:
  `Top 9%` high-velocity agents and inequality-gap emphasis accents.
- **Depleted Slate (`#94A3B8`)**:
  Shrinking bottom-decile dots, `45°` equality reference baseline, and laboratory telemetry labels.

## Deterministic Simulation & Audio Design
- **Caption Preset**: `"glass_spatial"` frosted laboratory HUD pill bar.
- **Cut Transition**: `"shutter"` angled laboratory shutter wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"docu_drone"` BGM with `"pop"`, `"riser"`, `"shutter"`, `"ping"`, `"whoosh"`,
  `"impact"`, and `"chime"`.
- **Seek-Safe Pure Trajectory Math**: All 360 agent seeds, harmonic arena paths, and Pareto outcomes are
  pre-computed once with `createRng(4810)` so any `seekTo(t)` frame is 100% repeatable at 60fps.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Equal `20×18` Starting Grid (`0.0s–5.0s`)**
   - 360 glowing cyan dots (`20×18`) materialize inside the arena (`Start: Equal $100 Each · Gini: 0.00`)
     as a radial calibration wave ripples across the lattice.
2. **Act 1 · Random-Walk Exchange Swarm (`5.0s–10.0s`)**
   - All 360 agents break formation, swarming and colliding across the chamber with spark rings.
   - Top compounders swell into bright `#FACC15` gold orbs while depleted agents shrink to `#94A3B8` slate.
3. **Act 2 · 5-Column Spatial Decile Sort (`10.0s–15.0s`)**
   - Every agent smoothly flies from its arena coordinate into five wealth tiers (`Bottom 30%`, `Bottom 50%`,
     `Next 40%`, `Top 9%`, and a towering `Top 1%` golden column holding `41%` of total wealth).
4. **Act 3 · `80/20` Power-Law Curve & Gini Readout (`15.0s–20.0s`)**
   - Spotlight push onto the Lorenz / Power-Law chart contrasting the dashed `45°` equality line against the
     steep golden curve (`Gini = 0.68 · Top 20% = 81.4% Share`) lined by all 360 shimmering agents.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide `1560×640` simulation chamber accommodating spacious `20×18` spacing and 5 wide decile columns.
- **Portrait (`1080×1920`)**:
  Tall `880×1120` chamber (`18×20` aspect-tuned spacing) keeping column labels cleanly above `y = H - 345`.
- Keep all five column headers and percentage readouts strictly separated (`>= 165px` horizontal pitch in
  portrait) with `maxWidth` enforced on every label.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** fake a crowd sim with a static bar chart—all 360 individual particles must animate across acts.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or stateful frame-to-frame mutation that breaks `seekTo(t)`.
