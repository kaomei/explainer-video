# 29 · Naval Sonar & Strait Chokepoint Command (`geopolitics-chokepoint`)

## Visual DNA & Geopolitical Briefing Atmosphere
Designed for Financial Times, Economist, and prestige geopolitical macro explainers covering maritime
trade arteries, oil/LNG supply shocks, and naval flashpoints. The centerpiece is a hand-crafted
hydrographic command chart of the Strait of Hormuz featuring smooth 30+ vertex coastlines for the
Arabian Peninsula, Musandam horn, Qeshm Island, and Iranian plateau layered over three concentric
bathymetric ocean depth basins (`#062138`, `#0A2E4D`, `#104068`) and a crisp lat/lon graticule.

## Assigned Palette & Hydrographic Semantics
- **Abyssal Sea Base (`#041524`)**:
  Deep naval command backdrop paired with three stepped bathymetric depth contours (`#062138`, `#0A2E4D`, `#104068`).
- **Arid Topo Sand (`#D4C3A3`)**:
  High-precision Arabian and Iranian landmass fill accented with coastal sandbank rims and elevation contours.
- **Exclusion Crimson (`#EF4444`)**:
  Pulsing Naval Exclusion Zone blockade ring, warning beacons, `$134/bbl` Brent breakout, and critical risk scores.
- **Tanker Caution Amber (`#FACC15`)**:
  Anchored supertanker hold markers, `+420%` LNG war-risk insurance surge, and cinema-yellow subtitles.
- **Sonar Tactical Cyan (`#22D3EE`)**:
  360° rotating phosphor sonar sweep, range rings, TSS shipping lane guides, and VLCC wake trails.

## Cartography, Camera & Sound Design
- **30+ Vertex Coastlines**:
  Smooth quadratic-beveled polygons accurately trace Abu Dhabi, Ras Musandam's northern hook, Fujairah,
  Bandar Abbas, Qeshm Island, and the Makran coast—never blocky triangles.
- **Clipped 1.7x Tactical Zoom**:
  Act 1 pushes `1.7x` directly into the 2-mile shipping lanes while keeping screen-space HUD labels unclipped.
- **Caption & Cut Presets**: `"cinema_yellow"` subtitles + `"flash"` tactical strobe cuts at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"docu_drone"` underscored by `"ping"`, `"riser"`, `"shutter"`, and `"impact"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Strait of Hormuz Sonar & Tanker Flow (`0.0s–5.0s`)**
   - Full hydrographic chart with rotating cyan sonar sweep and 10 VLCC supertanker chevrons + dotted wakes
     carrying `21.0M BBL/DAY (20% OF WORLD OIL)` through the 21-mile channel.
2. **Act 1 · 1.7x Shipping-Lane Zoom & Exclusion Blockade (`5.0s–10.0s`)**
   - Camera zooms `1.7x` into the 2-mile TSS lanes as a pulsing crimson Naval Exclusion Zone ring and
     four flashing warning beacons halt 8 anchored supertankers.
3. **Act 2 · Brent Crude `$134` Spike & `+420%` Insurance Surge (`10.0s–15.0s`)**
   - Dual tactical overlay over the live chart: Brent Crude surging `$76 -> $134 / bbl` alongside
     LNG Tanker War-Risk Insurance exploding `+420%`.
4. **Act 3 · Global 3-Chokepoint Risk Scorecard (`15.0s–20.0s`)**
   - Command matrix comparing **Hormuz (`21.0M bbl/d`)**, **Malacca (`23.7M bbl/d`)**, and
     **Bab el-Mandeb (`8.8M bbl/d`)** with live threat gauges and total maritime exposure.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide naval sea chart filling 84% of viewport; side-by-side Brent & LNG cards in Act 2;
  3-column chokepoint scorecard in Act 3.
- **Portrait (`1080×1920`)**:
  Tall tactical chart (`y = 284..1566`) cleanly above `y = 1665` captions; vertically stacked
  Brent & LNG overlays in Act 2; 3 stacked horizontal scorecard panels in Act 3.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** draw crude 4-point triangles for landmasses—always render smooth 30+ vertex coastlines.
- **NEVER** transform primary HUD typography inside the `1.7x` zoom matrix where edges could clip.
- **NEVER** use `Math.random()` or `Date.now()`; drive sonar angles, wakes, and beacons purely from `t`.
