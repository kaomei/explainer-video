# 14 · Three.js AI Superchip CAD Teardown (`exploded-3d`)

## Visual DNA & Aesthetic Direction
Built for **semiconductor keynotes, AI accelerator launches, hardware teardowns, and precision industrial engineering explainers**. Inspired by NVIDIA GTC and Apple Silicon hardware films, this style constructs a multi-material **5-layer Three.js PBR semiconductor assembly** that unstacks vertically along precision CAD alignment rails:
1. **Layer 4 · CNC Copper Vapor Chamber**: Brushed `#F59E0B` copper lid machined with **14 vertical cooling fins** inside an anodized `#E2E8F0` retention frame.
2. **Layer 3 · Dual Tensor Reticle Dies + 8 HBM3e Stacks**: Twin mirror-silicon dies etched with procedural lithography `CanvasTexture` arrays, flanked by **8 HBM3e 12-Hi memory cubes**.
3. **Layer 2 · CoWoS Silicon Interposer**: Sub-millimeter micro-routed wafer bridging logic and memory at `3.2 TB/s`.
4. **Layer 1 · Emerald Organic Substrate (`#10B981`)**: Multi-layer PCB package populated with 24 perimeter SMD ceramic capacitors.
5. **Layer 0 · 144-Ball Gold BGA Matrix**: `12x12` `THREE.InstancedMesh` array of gleaming 24k gold solder spheres.

## Color Palette & Material Tokens
| Role | Hex | Usage |
| :--- | :--- | :--- |
| Studio Obsidian | `#090D16` | Anodized keynote chamber & radial dark titanium floor |
| CNC Copper & Gold | `#F59E0B` | 14 vapor-chamber fins, 144 BGA spheres, thermal glow |
| Lithography Cyan | `#38BDF8` | Tensor core reticle circuits, CoWoS traces, CAD rails |
| Substrate Emerald | `#10B981` | Multi-layer organic PCB package & power-efficiency pills |
| Titanium Silver | `#E2E8F0` | Retention bolster frame, SMD caps, crisp keynote titles |

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Sealed Superchip Keynote Reveal (`0.0s–5.0s`)**
   - Sealed metallic package (`explode = 0`) rotates under studio rim lights, showcasing the machined 14-fin copper vapor chamber and titanium bolster frame.
2. **Act 1 · 5-Layer Vertical Y-Axis Explosion (`5.0s–10.2s`)**
   - Flash cut triggers a damped harmonic `spring` unstacking all 5 hardware layers across `y = -2.15` to `+2.15` along glowing cyan CAD guide rails.
   - Five `three.project()` vector leader callouts label every single layer cleanly without collision.
3. **Act 2 · HBM3e & Thermal Macro Orbit (`10.2s–15.2s`)**
   - Camera dollies into the gap between the Dual Tensor/HBM3e die plane and the 14 copper fins, highlighting `3.2 TB/s` memory bandwidth and `1200W` thermal dissipation.
4. **Act 3 · Precision Re-Assembly Snap & Lockup (`15.2s–20.0s`)**
   - All 5 layers snap back into a sealed monolithic package (`spring` collapse + subtle camera micro-impact) beneath flagship benchmark badges.

## Dual-Aspect Rules (`16:9` Landscape & `9:16` Shorts)
- **Landscape (`1920x1080`)**:
  - Alternate the 5 exploded layer callouts across left (`safe.left + 210`) and right (`safe.right - 210`) columns so the central 3D hardware stack remains completely unobstructed.
- **Portrait (`1080x1920`)**:
  - Pull `camera.z` back by `+3.8` world units during Act 1 explosion so all 5 vertically expanded layers fit comfortably inside `1080x1920`.
  - Stagger callout pills in five distinct vertical rows (`>= 180px` vertical separation) above `y = 1540`.

## Audio & Sound Design Cues
- **BGM**: `"editorial_pulse"` — driving, high-craft hardware engineering cadence.
- **SFX Synchronization**:
  - `0.30s` `"sub_hit"` + `1.15s` `"whoosh"` on sealed package reveal.
  - `5.00s` `"shutter"` + `5.35s` `"whoosh"` as the 5 layers explode apart on Y-axis springs.
  - `6.20s`, `6.80s` `"click"` on CAD callout locks; `10.20s` `"ping"` on `3.2 TB/s` bus highlight.
  - `15.20s` `"impact"` + `16.40s` `"chime"` as the 5 layers snap shut into final lockup.

## Production Anti-Patterns
- **Never** fake an exploded view with flat 2D rectangles—every layer must have real 3D thickness, bevel/fin geometry, and PBR metallic specular response.
- **Never** create 144 separate `Mesh` draw calls for the BGA matrix; batch them cleanly with `THREE.InstancedMesh`.
- **Never** let the 5 exploded layer callouts overlap on `16:9` or `9:16`; stagger callouts into alternating left/right columns with dedicated vertical bands (`>= 165px` on `16:9`, `>= 265px` on `9:16`).
- **Never** paint an opaque 2D background over `stage.ctx`; keep `stage.wrapper.style.background` driving the studio chamber gradient behind WebGL.

## Verification Checklist
- All 5 distinct hardware layers (`14-Fin Copper`, `Dual Tensor + 8x HBM3e`, `CoWoS Interposer`, `Emerald PCB`, `144-Ball Gold BGA`) unstack and snap back deterministically.
- `three.project()` vector leader lines track 3D layer anchors smoothly across both `16:9` and `9:16`.
