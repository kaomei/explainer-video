# 20 · Prussian Cyanotype Turbofan CAD (`engineering-blueprint`)

## Visual DNA & Aesthetic Intent
Crafted for **aerospace teardowns, mechanical engineering explainers, robotics/automotive hardware deep dives, and industrial R&D showcases**, this style recreates an authentic Prussian-blue cyanotype drafting table brought to life at 60fps.
Instead of generic dark-mode boxes, every visual element obeys ISO-128 technical drawing conventions: millimeter coordinate grids, dash-dot symmetry centerlines, extension-line dimension calipers (`<--- 1,420 mm --->`), cross-hatched nacelle sections, aerodynamic flow vectors, and mathematically phase-locked gear involutes.

Core visual signatures:
- **Prussian Cyanotype Paper (`#0B2948` -> `#164270`)**: Rich blueprint wash framed by a double border, zone indices (`A–F` / `1–8`), and corner ISO title block.
- **Drafting Line Hierarchy**: Crisp `#E0F2FE` continuous object outlines (`2.5px`), `#FDE047` dash-dot centerlines & dimension calipers, and `45°` section hatching.
- **True Mechanical Kinematics**: Epicyclic planetary reduction gears (`16T` sun, four `16T` planets, `48T` internal ring) roll without slip at exact `4 : 1` angular velocity ratios.

## Palette & Drafting Conventions
| Token | Hex | CAD & Thermodynamic Role |
| :--- | :--- | :--- |
| **Prussian Sheet** | `#0B2948` | Deep cyanotype blueprint paper substrate and CLI readout bar fill. |
| **Blueprint Wash** | `#164270` | Inner drafting illumination, table cell fills, and nacelle section shading. |
| **Drafting White** | `#E0F2FE` | Primary CAD linework, bypass cold-air streamlines, and specification text. |
| **Caliper Gold** | `#FDE047` | Dimension calipers, pitch circles, centerlines, and CLI accent borders. |
| **Combustor Rose** | `#FB7185` | High-temperature `1,680 K` core turbine vectors, torque arrows, and ISO stamp. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Progressive Turbofan CAD Cross-Section (`0.0s–5.0s`)**
   - Longitudinal cutaway of a high-bypass turbofan engine draws progressively onto Prussian paper: acoustic nacelle, conical spinner, wide-chord fan, 4-stage axial compressor, annular combustor, and LP/HP turbine stages.
   - Yellow dimension calipers snap into place (`<--- Ø 1,420 mm FAN --->`, `<--- 3,280 mm OVERALL --->`).
2. **Act II · Rotating Fan & 9:1 Thermal Streamlines (`5.0s–10.0s`)**
   - Multi-blade intake fan spins smoothly while animated streamlines split `9 : 1` between outer cool bypass ducts (`#E0F2FE`) and inner `1,680 K` hot combustor-turbine exhaust vectors (`#FB7185`).
3. **Act III · Macro Epicyclic Gear Mesh (`16T : 48T`) (`10.0s–15.0s`)**
   - Axial CAD zoom into the Geared Turbofan planetary gearbox: a `16T` sun shaft (`9,600 RPM`) drives four `16T` planet gears inside a stationary `48T` ring gear, outputting `2,400 RPM` carrier torque with zero tooth overlap.
4. **Act IV · Tolerance Specification Table & Sign-Off Stamp (`15.0s–20.0s`)**
   - Ruled blueprint specification matrix verifies bypass ratio, fuel burn reduction (`-16.4%`), and blade tip clearance (`±0.012 mm`) before an angled `"ISO-9001 APPROVED"` CAD stamp slams onto the sheet.

## Typography, Audio & Cinema Grammar
- **Typography**: Technical monospace (`ui-monospace, Menlo`) for tolerances, dimensions, and RPM telemetry paired with bold industrial sans headlines.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "terminal_cli", { bg: "rgba(8, 28, 52, 0.94)", accent: "#FDE047", color: "#E0F2FE" })`.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "shutter", { color: "#FDE047", secondary: "#0B2948" })` — crisp drafting straightedge wipes.
- **Audio**: `"cyber_grid"` precision pulse paired with `"type_tick"`, `"whoosh"`, `"shutter"`, `"click"`, and `"stamp"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Scale the turbofan longitudinal cutaway width to `safe.w * 0.86` (`~805px` in `9:16`, `~1480px` in `16:9`) so nosecone-to-nozzle calipers fit cleanly in both orientations without horizontal clipping.
- Mark border grid zone characters (`A–F`, `1–8`) and corner title-block metadata with `decorative: true` while keeping primary headlines, calipers, and table specs inside safe bounds.
- Keep all CAD calipers, gear badges, and table rows strictly above `H - 335` on `9:16` and `H - 165` on `16:9` so `"terminal_cli"` captions never collide.

## Anti-Patterns (Strictly Forbidden)
- **Never** use `#070a12` generic dark backgrounds or call legacy `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** spin adjacent gears in the same direction or let gear teeth pass through each other—enforce exact `Z_sun : Z_planet : Z_ring` phase kinematics (`omega_sun = 4 * omega_carrier`, `omega_planet = -2 * omega_carrier`).
- **Never** omit symmetry centerlines (`[18, 6, 4, 6]` dash-dot) or extension ticks on CAD dimension calipers.
- **Never** leave green default `"terminal_cli"` caption colors on a Prussian cyanotype sheet—always pass `{ bg: "rgba(8, 28, 52, 0.94)", accent: "#FDE047", color: "#E0F2FE" }`.
- **Never** use `Math.random()` or omit `maxWidth` on `stage.drawText`.
- **Never** stack text or dimension labels closer than `1.55x` font size vertically.

## Verification Checklist
- Confirm `node core/render/readcheck.mjs engineering-blueprint --aspect both` reports `passed: true` on `16:9` and `9:16`.
- Confirm epicyclic `16T : 48T` gear teeth mesh cleanly across all four `90°` carrier positions without overlap.
