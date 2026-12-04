# Style 23 · Three.js Exploded Teardown (`exploded-3d`)

## 1. Visual DNA & Audience Fit
Designed for semiconductor packaging (`CoWoS` / `HBM3e`), smartphone & headset teardowns, EV battery cells, and flagship hardware architecture explainers. Combines a real Three.js WebGL multi-layer 3D assembly that cleanly separates along the vertical axis with razor-sharp 2D Canvas callouts and leader lines.

## 2. Palette & Typography Tokens
- **Studio Anodized Backdrop**: `#0B0F17` with warm copper (`#F59E0B`) and cool silicon (`#38BDF8`) studio rim lights.
- **4-Layer Material Coding**:
  1. **Copper Vapor Chamber**: `#F59E0B` / `#D97706` brushed thermal fins.
  2. **Reticle Compute Dies + 8× HBM3e**: `#38BDF8` mirror-blue silicon & `#67E8F9` memory stacks.
  3. **CoWoS Silicon Interposer**: `#10B981` emerald-gold micro-bump bridge wafer.
  4. **BGA Power Substrate PCB**: `#475569` multilayer board with `#FACC15` BGA solder ball array.
- **Typography**: Clean industrial grotesk (`Inter`) paired with precision monospace (`SFMono-Regular, Menlo, monospace`) for micron pitches and bandwidth specs.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · Monolithic Sealed Module)**: Present the tightly assembled 4-layer AI accelerator rotating in isometric 3D (`208 Billion Transistors · 1,200W TDP`).
2. **Beat 2 (4–8s · Vertical Y-Axis Exploded Separation)**: Smoothly expand the 4 hardware layers along the Y-axis (`y = +2.05, +0.68, -0.68, -2.05`) along subtle vertical alignment rails while projecting 3D layer anchors to 2D leader-line badges.
3. **Beat 3 (8–12s · Architectural Layer Breakdown)**: Hold the hovering exploded 3D stack alongside 4 color-coded engineering specification cards detailing thermal dissipation, `8.0 TB/s` HBM3e bandwidth, `10,000+` silicon micro-bumps, and BGA power delivery.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: 3D hardware stack centered on the left 48% while leader lines & 4 architectural spec cards occupy the right 50% column.
- **`9:16` (1080×1920)**: 3D exploded stack hovering in the upper theatre (`y: 320..920`) with crisp 4-row layer specification cards stacked below (`y: 960..1560`).

## 5. Sound Cues
- `t=0.2s`: `whoosh` (studio hardware turntable reveal)
- `t=4.1s`: `whoosh` (vertical Y-axis mechanical separation)
- `t=5.0s`: `click` (leader callout lock)
- `t=8.1s`: `pop` (4-layer specification cards)
