# Style 06 · Stark Contrast Leverage (`visualize-value`)

## 1. Visual DNA & Audience Fit
Channeling the iconic visual aphorism language popularized by Jack Butcher (*Visualize Value*). Zero color distractions, zero gradients, and zero skeuomorphic clutter: pure `#09090B` black against `#FAFAFA` architectural geometry turns abstract wealth and business principles into instant visual intuition.
- **Primary Use Cases**: Startup leverage mental models, Naval-style wealth principles, high-signal book & thread syntheses.
- **Mood**: Stark, aphoristic, high-conviction, timeless.

## 2. Palette & Typography Tokens
- **Carbon Void**: `#09090B` pure matte background framed by crisp `#27272A` / `#3F3F46` `1.5px` structural rules.
- **Primary Signal White**: `#FAFAFA` solid geometric fills (fulcrum triangle, input block, Venn intersection lens) and `3px–4.2px` active strokes.
- **Muted Zinc**: `#A1A1AA` and `#71717A` for linear baselines, inactive frames, and axis descriptors.
- **Typography**:
  - Diagram Headlines & Monolith Callouts: `Inter, "Helvetica Neue", sans-serif` (`900` black weight, uppercase, `1.5px–3px` letter-spacing).
  - Coordinate Labels & Fulcrum Tags: `ui-monospace, SFMono-Regular, Menlo, monospace` (`700–800`, `16px–24px`).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Linear Staircase vs. Exponential Leverage)**:
   - Render twin coordinate boxes side-by-side (or stacked on `9:16`).
   - Trace `"LINEAR LABOR"` as a flat 6-step staircase (`#A1A1AA`) reaching 38% height while `"CODE & MEDIA LEVERAGE"` surges along an `exp(4.2u)` white curve (`#FAFAFA`) with a solid terminal beacon.
2. **Beat 2 (4–8s · Architectural Fulcrum & 100x Monolith)**:
   - Anchor an asymmetric lever (`leftArm: 68%`, `rightArm: 30%`) atop a solid `#FAFAFA` equilateral fulcrum triangle.
   - Drop a compact white `1X` input square onto the far left end, driving a damped spring rotation (`+0.11 -> -0.16 rad`) that hoists a massive diagonal-hatched `100X OUTPUT` monolith on the right.
3. **Beat 3 (8–12s · Converging High-Leverage Venn)**:
   - Glide two `R=255px` `#FAFAFA` circles (`SPECIFIC KNOWLEDGE` and `SCALABLE MEDIA`) inward (`offset: 1.28R -> 0.54R`).
   - Use Canvas path clipping (`ctx.clip()`) to fill the intersection lens solid `#FAFAFA` white and reveal inverted `#09090B` `"HIGH LEVERAGE"` typography.

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - Beat 1 splits `safe.w` into two equal `846×660` panels; Beat 3 converges the two Venn circles horizontally along `cy = H/2 + 22`.
- **`9:16` (1080×1920)**:
  - Beat 1 stacks two `936×550` panels vertically inside `y: 228..1366`; Beat 3 converges the Venn circles vertically (`top + bottom`) so outer labels stay at `±0.54R` beyond the central white lens.
- **Readcheck Guardrail**: Show inverted `"HIGH LEVERAGE"` text only once `lensAlpha > 0.55` so outer circle labels never overlap the central lens bounding box.

## 5. Sound Cues & BGM
- **BGM**: `minimal_pad` (deep sub-bass & clean sine harmonic pulse)
- `t=0.20s`: `tick` — coordinate axes & linear staircase snap
- `t=1.35s`: `whoosh` — exponential leverage curve acceleration
- `t=4.10s`: `pop` — `1X` input block drop onto lever arm
- `t=5.65s`: `stamp` — `100X` hatched monolith hoist lock
- `t=8.20s`: `ping` — Venn intersection solid white lock
