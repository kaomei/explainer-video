# 34 · Three.js 3D Attention Matrix & Tokens (`llm-transformer-3d`)

## Visual DNA & Aesthetic Direction
Engineered for **foundation model launches, AI research paper breakdowns, neural architecture keynotes, and technical explainers**.
Most Transformer diagrams flatten multi-head attention into confusing 2D spaghetti lines.
This style builds a true spatial **Three.js WebGL neural observatory**: beveled 3D token cubes materialize with live `CanvasTexture` faces, 24 curved glowing `TubeGeometry` self-attention beams arch through 3D space with racing photon pulses, four translucent Transformer Layer slabs ripple with 96 internal feed-forward tensor blocks along the Z-axis, and a 3D Softmax probability tower rises at the output head.

## Color Palette & Material System
| Role | Hex | Visual Usage |
| :--- | :--- | :--- |
| **Deep Cosmos Slate** | `#060916` | Volumetric CSS radial backdrop beneath the transparent WebGL viewport |
| **Context Sky Blue** | `#60A5FA` | Context token cubes (`"river"`, `"water"`), Layer 1/3 edges, and multi-head arcs |
| **Feed-Forward Violet** | `#C084FC` | MLP tensor activation grids, Layer 2/4 wireframe frames, and hidden-state pulses |
| **Softmax Emerald** | `#34D399` | Top next-token probability pillar (`94.2%`), semantic match arcs, and pass badges |
| **Query Amber Gold** | `#FBBF24` | Ambiguous query token (`"bank"`), dominant `0.68` attention arc, and photon heads |

## Typography, Audio & Transition Spec
- **2D Spatial Callouts**: `Inter` `800–900` headlines paired with `three.project(vec3)` leader lines anchored to 3D world coordinates.
- **3D Token Cube Faces**: Crisp `256×256` `CanvasTexture` typography displaying token strings, token IDs, and embedding bars.
- **Caption Preset**: `"glass_spatial"` frosted rim pill floating cleanly over the lower WebGL horizon.
- **Cut Mode**: `"flash"` (`#BAE6FD`, `0.18s` window) bridging the 4 camera rig movements.
- **Soundtrack & SFX**: `"cyber_grid"` BGM layered with `sub_hit`, `whoosh`, `ping`, `shutter`, `riser`, `impact`, and `chime`.

## WebGL + 2D Layering Rule
- `stage.canvas` sits directly above `stage.glContainer`.
- **Never** draw an opaque `ctx.fillRect(0, 0, W, H)` on `stage.canvas`—drive backdrop gradients via `stage.wrapper.style.background`, call `three.render()`, and paint only crisp 2D projected HUD callouts and captions onto `stage.ctx`.

## 4-Act Camera & Scene Choreography (20 Seconds)
1. **Act 0 · 3D Token Embedding Materialization (`0.0s–5.0s`)**
   - Front-angled dolly sweep across six beveled 3D token cubes (`"The"`, `"river"`, `"bank"`, `"held"`, `"deep"`, `"water"`) rising into embedding space at `z = +4.2` in front of four translucent Transformer slabs.
2. **Act 1 · Side-On Multi-Head Attention Laser Orbit (`5.0s–10.0s`)**
   - Camera orbits side-on (`x = 7.4 -> 5.2`) as 24 curved 3D self-attention beams ignite.
   - 2D projected leader lines spotlight `"bank" ↔ "river" (0.68)` semantic disambiguation while suppressing `"vault" (0.01)`.
3. **Act 2 · Z-Axis Fly-Through Feed-Forward Tensor Slabs (`10.0s–15.0s`)**
   - Dynamic camera glide past the four translucent Transformer Layer slabs (`z = +2.1` to `-3.6`) as 96 internal 3D neuron cubes pulse with `#C084FC` and `#60A5FA` activation waves.
4. **Act 3 · Softmax Output Probability Tower (`15.0s–20.0s`)**
   - Camera frames the output head at `z = -5.8` as five 3D probability pillars rise; `"flows"` surges to `94.2%` in glowing `#34D399` emerald with 3D-tracked readout badges.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Wide cinema lens (`zPull = 0`) framing the full 6-token width and side-by-side projected callout pills.
- **Vertical Shorts (`9:16`, `1080×1920`)**: Automatic camera pullback (`zPull = +4.4`) so all 6 token cubes and slabs remain comfortably inside horizontal bounds, while 2D callout pills stack vertically (`>= 68px` apart) in the upper safe third.

## Anti-Patterns (Strictly Forbidden)
- **Never** occlude the WebGL render with an opaque 2D canvas fill.
- **Never** place raw unclamped `three.project()` text without safe-zone clamping and vertical separation guards.
- **Never** use `Math.random()`, `Date.now()`, `stage.drawCaptions`, or `stage.drawChapterRail`.

## Production Adaptation Checklist
1. Select a 5–6 token input prompt containing a clear semantic ambiguity (such as `"bank"`, `"apple"`, `"python"`, or `"crane"`) for Act 1 disambiguation.
2. Assign `#FBBF24` gold to the query token cube and `#60A5FA` / `#34D399` to its highest-weight context anchors.
3. Configure `CANDIDATES` at the Softmax output tower (`z = -5.8`) with realistic top-5 logit probabilities summing near `1.0`.
4. Maintain `zPull >= 4.0` in `9:16` portrait mode so all 3D token cubes and slabs fit inside the vertical viewport without horizontal clipping.
5. Run `node core/render/readcheck.mjs llm-transformer-3d --aspect both` to verify projected 2D callout clearance.

