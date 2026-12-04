# 12 · Three.js Miniature Smart Supply-Chain City (`isometric-city-3d`)

## Visual DNA & Aesthetic Direction
Crafted for **supply-chain SaaS, autonomous delivery platforms, urban mobility startups, and retail fulfillment explainers**. In deliberate contrast to dark cyber dashboards, this style evokes a **sunlit architectural museum diorama (tilt-shift maquette)** rendered through a true Three.js `OrthographicCamera`:
- Bright daylight sky gradient (`#DDF0FF` to `#F8FAFC`) on `stage.wrapper.style.background` with crisp soft-shadow directional sunlight.
- Beveled architectural limestone plinth supporting dark slate avenues (`#1E293B`) with white dashed lane markings.
- Modular 3D city blocks: sawtooth-roofed **Automated Fulfillment Hub** (`#F97316`), sapphire **Curtain-Wall Office Towers** (`#2563EB`), **Emerald Park Plazas** (`#10B981`) with 16 procedural conifer/canopy trees, and neighborhood micro-depots.
- **6 autonomous 3D delivery vans** (orange express + emerald eco pods) navigating closed-loop grid avenues with smooth corner heading interpolation.

## Color Palette & Material Tokens
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Sunlit Sky Wash | `#DDF0FF` | Bright tilt-shift daylight backdrop (`#DDF0FF -> #F8FAFC`) |
| Slate Asphalt & Ink | `#1E293B` | Road avenues, Swiss-brutal typography, HUD frames |
| Express Hub Orange | `#F97316` | Factory sawtooth roof, priority EV pods, shutter cuts |
| Park & Eco Emerald | `#10B981` | Park lawns, 3D foliage cones/spheres, eco delivery vans |
| Curtain-Wall Cobalt | `#2563EB` | Smart-city glass towers, solar panels, LiDAR pucks |

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Architectural Maquette Pop-Up (`0.0s–5.0s`)**
   - Plinth, avenues, factory hub, glass towers, and 16 park trees pop upward block-by-block via `springStagger` bounce.
   - Crisp `#1E293B` editorial headline introduces the smart urban grid against the sunlit sky.
2. **Act 1 · Automated Fulfillment Hub Zoom (`5.0s–10.0s`)**
   - Shutter cut transitions into a tight orthographic zoom (`orthoSpan: 5.7`) panned onto the orange-roofed factory hub.
   - Autonomous pods dispatch directly out of loading dock bays onto the main avenue loop.
3. **Act 2 · Live Projected Fleet Telemetry (`10.0s–15.0s`)**
   - Camera widens to track the moving vehicles across intersections.
   - `three.project()` vector leader lines lock 2D dispatch pins (`14 Min Avg Delivery`, `99.4% Route Fill`, `POD-01 · ACTIVE`) onto live 3D vans.
4. **Act 3 · Sunlit Masterplan Rotation (`15.0s–20.0s`)**
   - Full diorama pulls back (`orthoSpan: 8.6`) and rotates smoothly in warm sunlight beneath Swiss-brutal KPI badges.

## Dual-Aspect Rules (`16:9` Landscape & `9:16` Shorts)
- **Landscape (`1920x1080`)**:
  - Set base `orthoSpan` to `8.4` (`5.7` in Act 1 macro) and offset `lookAt.y` slightly upward (`+0.55`) so the diorama sits cleanly between top Swiss headers and bottom `"swiss_brutal"` captions.
- **Portrait (`1080x1920`)**:
  - Widen `orthoSpan` by `+1.35` (`9.75` wide / `6.9` macro) so all four corners of the isometric island remain unclipped inside `1080px` width.
  - Stack fleet KPI callout badges into distinct horizontal rows (`safe.top + 86`, `H * 0.67`, `H * 0.73`) well above `y = 1600`.

## Audio & Sound Design Cues
- **BGM**: `"bento_warm"` — upbeat, tactile architectural percussion matching playful miniature motion.
- **SFX Synchronization**:
  - `0.35s`, `0.95s`, `1.55s` `"pop"` synced to staggered 3D building spring-ups.
  - `5.00s`, `10.00s`, `15.00s` `"shutter"` synced to crisp Swiss-brutalist wipe cuts.
  - `6.40s` & `11.20s` `"click"` / `"ping"` on autonomous van dispatch and live pin lock.
  - `16.40s` `"chime"` on masterplan KPI lockup.

## Production Anti-Patterns
- **Never** use a dark `#070A12` background—this world must remain unmistakably sunlit (`#DDF0FF -> #F8FAFC`) with dark `#1E293B` ink typography.
- **Never** leave `OrthographicCamera` at default `-10..10` bounds; recompute `left/right/top/bottom` from `stage.W` and `stage.H` every frame so zoom transitions and `9:16` aspect shifts stay distortion-free.
- **Never** teleport vans at 90° street corners; interpolate along waypoint segments and smooth `rotation.y` via `Math.atan2`.

## Diorama Verification Checklist
- Sunlit daylight sky wash (`#CFE9FF -> #F8FAFC`) with crisp soft shadows on limestone plinth and slate avenues.
- 6 autonomous EV vans (`#F97316` & `#10B981`) patrolling closed-loop grid avenues alongside `three.project()` telemetry pins.
- Verified clean frame margins and zero text overlap across `16:9` and `9:16`.
