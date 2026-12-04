# Style 16 · Vector & Wave Intuition (`math-cosmos`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Geometric mathematical blackboard in the *3Blue1Brown* visual-proof tradition.
- **Primary Use Cases**: Linear algebra & ML foundations (embeddings, SVD, attention), signal processing & Fourier analysis, physics simulations, and CS theory.
- **Editorial Promise**: Geometry moves first, algebra summarizes second — viewers watch basis vectors shear space and rotating circles sculpt waveforms before seeing the compact formula.

## 2. Palette & Typography Tokens
- **Cosmos Blackboard**: `#070B14` with faint static Euclidean lattice (`rgba(148, 163, 184, 0.11)`) and soft cyan/rose ambient glow.
- **Mathematical Color Semantics**:
  - `#22D3EE` (Cyan) — Transformed grid lines, `î` basis vector, and fundamental `n = 1` harmonic
  - `#FACC15` (Solar Yellow) — `ĵ` basis vector and `n = 3` odd harmonic
  - `#F472B6` (Rose Pink) — Determinant area parallelogram and composite traced waveform `f(t)`
- **Typography**: Italic mathematical serif (`Georgia, "Iowan Old Style", "Times New Roman", serif`) for `î`, `ĵ`, and `f(t)` equations; `SFMono-Regular` for live matrix brackets and `det(M)`.

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · 2D Linear Basis Transformation)**:
   - Smoothly interpolate `2×2` matrix `M` from Identity `[[1, 0], [0, 1]]` to `[[1.35, -0.45], [0.45, 1.15]]`, shearing the cyan coordinate lattice, pink unit-area parallelogram (`det(M) = 1.76x`), and `î` / `ĵ` arrows in real time.
2. **Beat 2 (4–8s · Rotating Fourier Epicycles)**:
   - Spin 4 nested odd-harmonic phasor circles (`n = 1, 3, 5, 7`) and project their vector sum into a continuous `#F472B6` composite square-wave curve.
3. **Beat 3 (8–12s · Color-Coded Harmonic Identity)**:
   - Present the clean odd-harmonic expansion `f(t) = (4/π) [ sin(ωt) + sin(3ωt)/3 + … ]` above 3 color-matched intuition cards explaining each harmonic's geometric job.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Left `560px` live matrix card + right Euclidean transformation plane (`origin: 64% W`) in Beat 1; left epicycle wheel projecting horizontally into right wave trace in Beat 2; hero formula card + 3 harmonic columns in Beat 3.
- **`9:16` (1080×1920)**:
  - Top `310px` matrix readout card above centered `6×6` coordinate grid in Beat 1; upper `500px` epicycle wheel card above lower `440px` wave trace card in Beat 2; hero formula card + 3 stacked harmonic cards in Beat 3.

## 5. Sound Cues
- `t=0.20s`: `riser` — continuous linear grid shear
- `t=1.80s`: `pop` — determinant area scale lock
- `t=4.05s`: `whoosh` — transition to Fourier epicycle wheel
- `t=8.15s`: `chime` — harmonic synthesis equation reveal

## 6. Determinism & QA Guardrails
- Compute all epicycle angles and wave samples as pure functions of `t * omega` so scrubbing backward or forward reproduces identical phase geometry.
- Offset `î` and `ĵ` vector tip glyphs outward (`+24px` / `-32px`) so basis labels never collide with arrowheads or matrix cards.
- Render faint static reference axes (`rgba(148,163,184,0.11)`) underneath the shearing cyan grid so viewers retain spatial anchor points throughout the transformation.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `minimal_pad`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

