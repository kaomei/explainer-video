# 27 · Tactical Maritime Chokepoint Atlas (`geopolitics-strait`)

## Visual DNA & Cartographic Authority
Inspired by *The Economist* strategic atlases, *Financial Times* maritime investigations, and naval
situation-room sandtables, `geopolitics-strait` turns abstract supply-chain shocks into tangible
geographic drama. Deep bathymetric ocean blues (`#0A2239`) contrast warmly against matte sandstone
landmasses (`#D6C7B2`), illuminated by golden VLCC tanker arteries, cyan coastal depth shelves, and
pulsing crimson blockade perimeters.

## Assigned Palette & Map Materiality
- **Bathymetric Ocean (`#0A2239`)**:
  Deep nautical sea canvas layered with concentric depth contours, graticule lines, and shelf glow.
- **Warm Sandstone (`#D6C7B2`)**:
  Tactile continental landmasses (`drawWorldMap` plus high-detail regional peninsula polygons).
- **Blockade Crimson (`#EF4444`)**:
  Naval exclusion rings, severed Suez corridor markers, and war-risk insurance redline zones.
- **Tanker Artery Gold (`#FACC15`)**:
  Primary crude/LNG trade arcs, moving VLCC chevron convoys, and Cape of Good Hope detour paths.
- **Bathymetric Cyan (`#38BDF8`)**:
  Continental shelf outlines, radar range rings, LNG routes, and tactical telemetry readouts.

## Typography & Audio Direction
- **Atlas Headlines**: `Georgia, "Times New Roman", serif` (`weight: 700–900`) for geopolitical gravitas.
- **Tactical Telemetry**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 800`) for coordinates,
  barrel-per-day throughput, and nautical mile deltas.
- **Caption Preset**: `"cinema_yellow"` italic documentary subtitle with crisp dark outline.
- **Cut Transition**: `"flash"` warm sodium/amber flash cut at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**:
  `"docu_drone"` BGM paired with `"sub_hit"`, `"ping"`, `"whoosh"`, `"riser"`, `"impact"`, and `"chime"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Global Maritime Energy Arteries (`0.0s–5.0s`)**
   - Full-frame sandstone world map lights up five primary crude oil and LNG `drawRouteArc` corridors
     linking the Persian Gulf, Red Sea, Malacca, US Gulf, Europe, and East Asia.
   - Pulsing tactical beacons lock onto global maritime chokepoints (`HORMUZ`, `BAB EL-MANDEB`, `MALACCA`).
2. **Act 1 · `2.2×` Tactical Zoom: Hormuz & Red Sea Corridor (`5.0s–10.0s`)**
   - Virtual camera executes a `2.2×` tactical push into bespoke Arabian Peninsula and Persian Gulf
     coastlines while golden tanker chevrons steam toward the narrow strait.
   - Pulsing crimson blockade radar ring erupts at the pinch point (`21M BARRELS / DAY AT RISK`).
3. **Act 2 · Cape of Good Hope Reroute & Risk Gauges (`10.0s–15.0s`)**
   - Direct Red Sea / Suez lane flashes crimson `SEVERED` while a golden convoy arcs south around
     Africa's Cape of Good Hope (`+6,500 NM`).
   - Paired tactical cards animate `+14 DAYS TRANSIT` and a radial gauge surging to `+310% INSURANCE`.
4. **Act 3 · Global Inflation Ripple Summary (`15.0s–20.0s`)**
   - Concentric shockwaves radiate across the world ocean behind a 2×2 macro impact matrix (`$118 BRENT`,
     `+84% LNG SPOT`, `3.4× CONTAINER FREIGHT`, `+1.6% GLOBAL CPI`).

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Panoramic world map in Act 0; zoomed strait with right-docked intelligence callout in Act 1; split
  Africa detour map (left) + stacked gauges (right) in Act 2; 2×2 macro cards in Act 3 above `y = 930`.
- **Portrait (`1080×1920`)**:
  Centered vertical atlas framing in Act 0; upper tactical HUD + central zoomed strait in Act 1; stacked
  Africa reroute map above paired gauges in Act 2; 2×2 ripple grid above `y = 1600` in Act 3.
- Render zoomed coastline geometry inside `stage.useCamera`, and anchor HUD callouts in screen space.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render dark `#070a12` SaaS boxes—always ground visuals in `#0A2239` ocean and `#D6C7B2` land.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`—use deterministic trigonometry and `noise2D` exclusively.
