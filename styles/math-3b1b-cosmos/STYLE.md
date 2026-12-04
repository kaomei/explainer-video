# 33 · 3Blue1Brown Linear Algebra & Epicycles (`math-3b1b-cosmos`)

## Visual DNA & Aesthetic Direction
Crafted for **mathematical intuition films, deep-learning theory explainers, physics visual essays, and algorithmic storytelling**.
Inspired by classical geometric cinema, this style rejects corporate cards and dashboards in favor of pure velvet-black space (`#06070B`) where mathematical objects breathe directly on the canvas.
Every equation is earned visually first: basis vectors stretch space continuously, golden eigenvector spans remain miraculously invariant under shear, and seven coupled complex phasors spin tip-to-tail to carve luminous waveforms in golden ink.

## Color Palette & Material System
| Role | Hex | Visual Usage |
| :--- | :--- | :--- |
| **Velvet Math Slate** | `#06070B` | Pure deep void canvas with faint fixed integer lattice (`rgba(148,163,184,0.13)`) |
| **Coordinate Cyan** | `#38BDF8` | Transforming 2D coordinate grid lines, harmonic epicycle rings, and unit circle |
| **Eigen & Ink Gold** | `#FACC15` | Invariant eigenvector span lines, determinant highlight, and Fourier pen trace |
| **Basis Coral (`ĵ`)** | `#F472B6` | Vertical basis vector `ĵ`, secondary harmonic circles, and phase linkage lines |
| **Basis Emerald (`î`)** | `#4ADE80` | Horizontal basis vector `î`, shaded determinant parallelogram, and convergence glow |

## Typography, Audio & Transition Spec
- **Mathematical Notation**: Classical `Georgia, "Times New Roman", serif` (italicized variables `î`, `ĵ`, `λ`, `v`, `e^(i n ω t)`) paired with crisp bracketed matrix readouts.
- **Expository Headlines**: Clean high-contrast serif/sans hierarchy with generous safe-margin breathing room.
- **Caption Preset**: `"minimal_whisper"` refined editorial serif subtitle floating effortlessly without heavy pill borders.
- **Cut Mode**: `"iris"` circular aperture transition echoing geometric compasses and unit circles.
- **Soundtrack & SFX**: `"minimal_zen"` contemplative score paired with gentle `ping`, `whoosh`, `pop`, `riser`, and `chime` accents.

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Coordinate Plane Birth & Basis Vectors (`0.0s–5.0s`)**
   - From `#06070B` stillness, cyan grid lines (`#38BDF8`) expand outward from the origin while the unit circle sweeps `0 -> 2π`.
   - Basis vectors `î = [1, 0]` (`#4ADE80`) and `ĵ = [0, 1]` (`#F472B6`) spring into place, shading the unit area square (`det(I) = 1.00`).
2. **Act 1 · Linear Shear `M = [[2, 1], [0.5, 1.5]]` & Golden Eigenvectors (`5.0s–10.0s`)**
   - Two infinite golden dashed lines (`#FACC15`) lock onto the true eigenspans `v₁ = [2, 1]` (`λ₁ = 2.5`) and `v₂ = [1, -1]` (`λ₂ = 1.0`).
   - As `M(u) = I + u(M - I)` continuously shears every cyan grid line and deforms the unit circle into an ellipse (`det(M) = 2.50`), the golden eigenvectors stay strictly on their spans.
3. **Act 2 · 7-Circle Complex Fourier Epicycles (`10.0s–15.0s`)**
   - Iris transition into seven interconnected rotating phasor circles (`cₙ e^(i n ω t)`) spinning at exact harmonic frequencies.
   - Their tip-to-tail sum carves a luminous `#FACC15` complex heart curve while projecting a horizontal linkage line onto a live scrolling waveform trace.
4. **Act 3 · Geometric Intuition & Formula Lockup (`15.0s–20.0s`)**
   - Balanced dual-medallion synthesis pairing the sheared eigen-ellipse (`A v = λ v`) with the spinning harmonic epicycle (`f(t) = Σ cₙ e^(i n ω t)`) beneath the thesis lockup.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Centered coordinate origin in Acts 0–1 with matrix HUD tucked cleanly top-left; side-by-side Epicycle Wheel (`x=590`) and Live Projected Waveform (`x=1120..1760`) in Act 2.
- **Vertical Shorts (`9:16`, `1080×1920`)**: Scaled grid unit (`92px`) centered vertically (`y=900`) with matrix card stacked cleanly above (`y=330`); in Act 2, Epicycle Wheel sits upper-center (`y=660`) projecting vertically onto a lower waveform box (`y=1180..1460`) well above `"minimal_whisper"` captions (`y=1665`).
- All vector tip labels offset radially away from arrowheads and maintain strict `maxWidth` and collision clearance.

## Anti-Patterns (Strictly Forbidden)
- **Never** fake linear transformations with static skewed rectangles; transform every grid vertex `(x, y) -> (a x + b y, c x + d y)` mathematically each frame.
- **Never** call legacy `stage.drawCaptions` or `stage.drawChapterRail`.
- **Never** use `Math.random()` or `Date.now()`; every phasor angle and grid coordinate must be a pure function of `t`.

## Production Adaptation Checklist
1. Choose a `2×2` matrix `M = [[a, b], [c, d]]` whose eigenvalues are visually distinct (real invariant spans, pure rotation, or singular collapse `det(M) = 0`).
2. Compute exact eigenvectors `(v₁, v₂)` analytically so golden span lines remain mathematically locked throughout the `I -> M` homotopy.
3. For custom Act 2 curves, supply 5–9 complex Fourier coefficients `{ freq, amp, phase }` sorted by descending amplitude `amp`.
4. Keep equation cards concise (`<= 3` variables per formula) in italicized `Georgia` serif so intuition leads symbolism.
5. Run `node core/render/readcheck.mjs math-3b1b-cosmos --aspect both` to confirm vector tip labels never collide with HUD brackets.

