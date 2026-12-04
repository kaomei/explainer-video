# 11 · Three.js Orbital Subsea & Satellite Earth (`3d-globe-network`)

## Visual DNA & Aesthetic Direction
Designed for **global cloud infrastructure keynotes, cross-border payment explainers, subsea telecom documentaries, and satellite constellation launches**. Instead of flat 2D SVG maps, this style renders a real-time 3D planetarium in Three.js:
- Deep-ocean PBR globe wrapped in latitude/longitude meridian graticules (`LineSegments`).
- **900 deterministic Fibonacci golden-spiral continent beacons** (`THREE.Points`) clustered across real continental landmasses.
- Custom back-side **GLSL Fresnel atmospheric rim halo** (`AdditiveBlending`) giving the planet volumetric horizon glow.
- **8 elevated 3D great-circle fiber-optic splines** with animated photonic light packets racing between landing stations.
- Tilted **12-satellite LEO orbital ring** rotating continuously above the stratosphere.

## Color Palette & Material Tokens
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Deep Orbital Void | `#040814` | Radial space backdrop & nocturnal ocean hemisphere |
| Ionosphere Cyan | `#0EA5E9` | Outer Fresnel corona, meridian graticules, secondary trunks |
| Stratosphere Sky | `#38BDF8` | Continental coastal beacons, primary fiber arcs, HUD borders |
| Photonic Gold | `#FACC15` | Flagship trans-oceanic light packets & landing-station cores |
| Orbital Violet | `#A855F7` | LEO satellite ring track, redundant cross-routes & badges |

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Deep-Space Earth Rise (`0.0s–5.0s`)**
   - Camera cranes over the dark horizon as the 3D Earth rises into key light (`y: -1.85 -> -0.15`) beneath the rotating LEO satellite ring.
   - Headline lockup establishes the central thesis above the glowing atmospheric limb.
2. **Act 1 · North Atlantic Corridor Macro (`5.0s–10.0s`)**
   - Flash cut (`#BAE6FD`) zooms into the North Atlantic (`focusLon: -46° -> -28°`).
   - Golden photonic packets traverse the 3D great-circle arc (`NYC ⇄ LON · 58ms RTT`), anchored to live 2D telemetry cards via `three.project()` vector leader lines.
3. **Act 2 · Indo-Pacific Subsea Mesh Ignition (`10.0s–15.0s`)**
   - Rapid orbital slew centers the Indo-Pacific (`focusLon: +160°`).
   - Multi-corridor subsea arcs ignite across Tokyo, Singapore, Sydney, and San Francisco (`TYO ⇄ SIN ⇄ SFO`) with 3D-tracked station callouts.
4. **Act 3 · Global 99% Subsea Telemetry Overview (`15.0s–20.0s`)**
   - Wide crane pull-back reveals all 8 subsea trunks and the LEO failover constellation operating as one planetary mesh.
   - Three crisp telemetry chips summarize `99% Global Subsea Traffic`, `58ms Photonic RTT`, and `LEO Satellite Failover`.

## Dual-Aspect Rules (`16:9` Landscape & `9:16` Shorts)
- **Landscape (`1920x1080`)**:
  - Frame `lookAt` slightly above globe center (`y: 0.20–0.45`) so upper headlines sit cleanly inside `safe.top`.
  - Flank landing-station callouts (`TOKYO`, `SINGAPORE`, `SAN FRANCISCO`) across the left and right safe margins (`safe.left + 230` and `safe.right - 250`).
- **Portrait (`1080x1920`)**:
  - Offset `camera.z` by `+3.5` world units so the entire `R = 2.45` globe and `R = 3.28` LEO ring stay unclipped inside `1080px` width.
  - Stack multi-hub telemetry chips vertically in dedicated bands (`safe.top + 86`, `H * 0.65`, `H * 0.71`) with at least `56px` vertical separation.
- Keep all bottom callout chips above `y = H * 0.74` (`16:9`) and `y = H * 0.72` (`9:16`) so they never collide with `"glass_spatial"` captions.

## Audio & Sound Design Cues
- **BGM**: `"docu_drone"` — deep atmospheric orbital pulse supporting infrastructure storytelling.
- **SFX Synchronization**:
  - `0.25s` `"sub_hit"` + `1.20s` `"riser"` on orbital horizon reveal.
  - `5.00s` & `10.00s` `"whoosh"` aligned with flash transitions and globe slews.
  - `6.10s` & `8.20s` `"ping"` synced to North Atlantic photonic packet arrivals.
  - `15.00s` `"impact"` + `16.80s` `"chime"` on planetary mesh lockup.

## Production Anti-Patterns
- **Never** draw an opaque 2D `ctx.fillRect(0, 0, W, H)` over `stage.canvas`—drive the deep-space radial gradient via `stage.wrapper.style.background`.
- **Never** let unconstrained `three.project()` coordinates stack two callouts on top of each other; route 2D leader lines from exact 3D points into dedicated, collision-free HUD slots.
- **Never** call `Math.random()` or `Date.now()`; use Fibonacci lattice math, `createRng(seed)`, and `noise2D` for 100% frame-deterministic rendering.
