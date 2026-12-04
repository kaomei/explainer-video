# 15 · Three.js Exponential Domino Cascade (`domino-chain-3d`)

## Visual DNA & Aesthetic Direction
Designed for **compounding habit essays, startup flywheel breakdowns, strategic leverage stories, and systemic cascade explainers**. Set inside a **warm sunlit architectural travertine stone gallery (`#EDE7DD`)**, this style visualizes real geometric amplification (`~1.5x` height leverage per step) across **9 sculptural 3D monoliths** arranged along a sweeping circular arc:
- **Domino #1 (`0.25m`, Crimson `#EF4444`)**: Miniature starter slab tapped by a brass pendulum striker.
- **Dominoes #2–#7 (`0.36m -> 2.30m`, Obsidian `#18181B` & Cobalt `#2563EB`)**: Architectural monolithic slabs toppling sequentially with exact bottom-front-edge rigid-body pivots.
- **Domino #8 (`3.32m`, Royal Cobalt `#2563EB`)**: Towering penultimate slab transferring massive momentum.
- **Domino #9 (`4.80m`, Solid Gold `#F59E0B` PBR)**: Colossal gleaming monolith crashing flat onto the travertine floor with shockwave rings and camera shake.

## Color Palette & Material Tokens
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Travertine Stone | `#EDE7DD` | Warm museum gallery backdrop & honed limestone floor |
| Architectural Ink | `#18181B` | Monoliths #2–#7, Swiss-brutalist typography, caption bar |
| Starter Crimson | `#EF4444` | Tiny `0.25m` Domino #1 trigger & shutter cut accents |
| Leverage Gold | `#F59E0B` | Towering `4.80m` PBR Gold Monolith #9 & floor shockwaves |
| Momentum Cobalt | `#2563EB` | Dominoes #4 & #8, force-amplification HUD callouts |

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Macro Starter Spark (`0.0s–5.0s`)**
   - Intimate floor-level macro lens beside tiny `0.25m` crimson Domino #1 as a brass striker nudges it forward at `t = 2.3s`, initiating gravitational tip around its front bottom edge.
2. **Act 1 · Curved Gallery Tracking Glide (`5.0s–10.2s`)**
   - Shutter cut launches a smooth tracking dolly gliding backward and upward along the stone arc as Dominoes #2 through #6 crash sequentially (`1.5x` force callouts tracking the wave).
3. **Act 2 · Low-Angle Colossal Gold Topple (`10.2s–15.2s`)**
   - Dramatic low-angle upward tilt looking up at `3.32m` Cobalt #8 slamming into the `4.80m` Solid-Gold Monolith #9, which crashes flat at `t = 13.85s` with impact camera shake and golden shockwave rings.
4. **Act 3 · Full Geometric Arc Overview (`15.2s–20.0s`)**
   - High gallery crane shot reveals the entire curved 9-slab cascade from `0.25m` red starter to fallen `4.80m` gold giant ("Small Daily Habits -> Colossal Leverage").

## Dual-Aspect Rules (`16:9` Landscape & `9:16` Shorts)
- **Landscape (`1920x1080`)**:
  - Sweep the curved arc horizontally across the gallery floor (`R = 6.2m`) with Swiss-brutalist titles anchored cleanly in `safe.top`.
- **Portrait (`1080x1920`)**:
  - Pull `camera.z` back by `+3.6` world units so both the `4.80m` vertical height of Monolith #9 and its fallen `4.80m` horizontal footprint stay inside `1080x1920`.
  - Keep live `three.project()` amplification badges in dedicated upper/lower safe bands above `y = 1580`.

## Audio & Sound Design Cues
- **BGM**: `"kinetic_drums"` — driving percussive rhythm escalating alongside the physical cascade.
- **SFX Synchronization**:
  - `2.30s` `"click"` as the brass striker taps Crimson #1; `4.40s` `"pop"` on #2 contact.
  - `5.00s`, `10.20s`, `15.20s` `"shutter"` transitions; `6.4s`, `7.6s`, `8.8s` `"click"` domino impacts.
  - `11.10s` `"riser"` during Gold #9's slow gravitational tip -> `13.85s` `"impact"` + `"sub_hit"` on floor slam!

## Production Anti-Patterns
- **Never** pivot dominoes around their center `(0, h/2, 0)` (which causes slabs to sink through the floor); always nest each slab inside a `pivotGroup` placed at `(0, 0, +thickness / 2)` so rotation around `+X` is 100% floor-flush.
- **Never** darken the travertine studio—preserve the warm `#EDE7DD` museum gallery tone and dark `#18181B` typography throughout all 4 acts.
- **Never** space dominoes uniformly; scale arc spacing proportionally (`prev.h * 0.61 + halfThicknesses`) so each slab physically strikes its neighbor at `~0.52 rad` tilt before settling to `~1.18 rad`.
- **Never** omit impact feedback on Monolith #9; pair its `90°` (`Math.PI / 2`) floor slam with an expanding `#F59E0B` shockwave ring and `stage.useCamera({ shake })` micro-tremor.

## Kinematics & Verification Checklist
- Exact 9-slab exponential progression from `0.25m` Crimson Starter `#1` to `4.80m` Solid-Gold PBR Monolith `#9`.
- Brass pendulum striker initiates contact at `t = 2.30s`; Gold Monolith `#9` impacts the travertine floor at `t = 13.85s`.
- Verified zero text clipping and zero badge collision across both `16:9` and `9:16` viewports.
