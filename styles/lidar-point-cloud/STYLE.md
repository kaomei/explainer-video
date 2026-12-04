# 13 · Three.js 20,000-Point LiDAR Laser Scan (`lidar-point-cloud`)

## Visual DNA & Aesthetic Direction
Engineered for **autonomous vehicle perception, robotics SLAM, civil-infrastructure digital twins, and geospatial AI films**. This style eschews solid polygon meshes altogether in favor of a pure **18,000-point `THREE.Points` laser-return cloud** suspended in a pitch-black `#02060B` void:
- **11,200 stratified canyon cliff points** sculpted with multi-octave `noise2D` rock ledges.
- **1,800 winding riverbed thalweg points** shimmering at `-40m` gorge depth.
- **2,800 structural bridge deck & twin H-tower points** spanning across the chasm.
- **2,200 parabolic catenary cable & vertical suspender points** computed from exact suspension-bridge geometry.
- Per-frame dynamic vertex color buffer driven by elevation (`-40m` teal to `+120m` gold) and an expanding cyan LiDAR laser wavefront.

## Color Palette & Telemetry Tokens
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Void Sensor Black | `#02060B` | Pitch-black unscanned LiDAR chamber & CLI backdrop |
| Laser Wave Cyan | `#06B6D4` | Expanding LiDAR scan ring, `-40m` riverbed returns, CLI chrome |
| Mid-Slope Emerald | `#10B981` | Canyon wall terraces (`+10m` to `+65m`), bridge deck returns |
| Crest & Tower Gold | `#FACC15` | `+120m` canyon rims, twin H-tower peaks, upper catenary arcs |
| Anomaly Crimson | `#F43F5E` | Structural stress hotspot points, 3D bounding wireframe & alerts |

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Laser Wave Cold Reveal (`0.0s–5.0s`)**
   - Starts in near-complete `#02060B` darkness as a glowing `#06B6D4` LiDAR scan ring expands radially (`0.2 -> 16.5` world units), igniting all 18,000 canyon and bridge points in its wake.
2. **Act 1 · Low Helicopter Bridge Fly-Through (`5.0s–10.0s`)**
   - Glitch cut drops the camera into a low aerial glide (`x: -6.2 -> +1.6`) skimming beside the point-cloud bridge deck and beneath the catenary cables.
   - Live 2D elevation heatmap scale (`-40m TEAL` to `+120m GOLD`) anchors the upper telemetry HUD.
3. **Act 2 · Structural Anomaly Hotspot Lock (`10.0s–15.0s`)**
   - Camera orbits onto the East suspender cable joint (`x: +2.1, y: +2.35, z: +0.62`), where a pulsing `#F43F5E` 3D wireframe bounding box isolates `STRESS DELTA +0.4mm` via `three.project()` target reticles.
4. **Act 3 · High-Altitude Digital-Twin Survey (`15.0s–20.0s`)**
   - High orbital crane pull-back frames the complete canyon, river, and bridge twin with CLI survey metrics (`18,000 PTS`, `±0.2mm ACCURACY`, `1 ANOMALY FLAGGED`).

## Dual-Aspect Rules (`16:9` Landscape & `9:16` Shorts)
- **Landscape (`1920x1080`)**:
  - Place elevation legend and anomaly diagnostic panels in top-left / top-right corners (`safe.top + 14`) so the center span of the suspension bridge breathes uninterrupted across `1920px`.
- **Portrait (`1080x1920`)**:
  - Pull `camera.z` back by `+3.2` (`+1.7` during the helicopter fly-through) so both `-40m` riverbed and `+120m` H-tower peaks register inside the vertical frame.
  - Keep all lower CLI badges above `y = H * 0.72` so they clear `"terminal_cli"` captions cleanly.

## Audio & Sound Design Cues
- **BGM**: `"cyber_grid"` — clinical, high-precision synthetic pulse tailored to sensor telemetry.
- **SFX Synchronization**:
  - `0.25s` `"riser"` + `1.10s` `"ping"` as the initial LiDAR laser ring sweeps the canyon.
  - `5.00s`, `10.00s`, `15.00s` `"glitch"` synced to digital sensor-cut transitions.
  - `10.65s` `"ping"` + `11.40s` `"type_tick"` when the `#F43F5E` structural anomaly box locks on.
  - `16.30s` `"chime"` on survey completion readout.

## Production Anti-Patterns
- **Never** render solid opaque terrain meshes here—every structure (cliffs, river, towers, cables) must emerge purely from discrete 3D laser return points and crisp CAD wireframes.
- **Never** allocate new `BufferGeometry` objects inside the frame loop; pre-allocate typed arrays once and mutate `colorAttr.array` + `colorAttr.needsUpdate = true` deterministically at 60fps.
- **Never** use `Math.random()` for point-cloud scatter; seed `createRng(1307)` and `noise2D` so every single point of the 18,000-point bridge and canyon reproduces identically on seek.
- **Never** place diagnostic cards below `H * 0.72` where they could intersect the bottom `"terminal_cli"` command prompt bar.

## Implementation Checklist
- Exact `18,000` points partitioned across canyon walls, winding river thalweg, bridge truss/towers, and parabolic catenary cables.
- Dynamic elevation gradient (`#06B6D4` -> `#10B981` -> `#FACC15`) modulated by radial scan wavefront and `#F43F5E` anomaly pulse.
- Verified clean text bounds and zero overlap across both `16:9` and `9:16` aspect ratios.
