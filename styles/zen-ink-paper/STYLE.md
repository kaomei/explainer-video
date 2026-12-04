# Style 08 · Parchment & Sacred Geometry (`zen-ink-paper`)

## 1. Visual DNA & Audience Fit
Crafted for contemplative essays, architectural aesthetics, mindfulness, and long-termism reflections. Warm cotton parchment (`#F5EFE2`), deep sumi charcoal (`#1C1917`), and muted vermilion (`#C2410C`) evoke a Renaissance draughtsman's notebook crossed with a Japanese monograph—serene, mathematical, and unhurried.
- **Primary Use Cases**: Long-termism & compounding philosophy, design/architecture history, contemplative book essays.
- **Mood**: Serene, tactile, timeless, mathematically harmonious.

## 2. Palette & Typography Tokens
- **Cotton Parchment**: `#F5EFE2` procedural fiber ground (`drawPaperBackground`, seed `808`) with warm radial vignette.
- **Sumi Charcoal Ink**: `#1C1917` (`1.8px–2px` primary compass circles, Fibonacci subdivisions, and double monograph borders; `0.2–0.35` alpha construction lines).
- **Muted Vermilion**: `#C2410C` reserved for the `φ = 1.618` golden spiral stroke (`3.2px`), resonant wave nodes, corner compass ticks, and square hanko seal (`静`).
- **Warm Stone**: `#78716C` for uppercase monograph headers and harmonic captions.
- **Typography**:
  - Display Quotes & Chapter Headings: `Georgia, "Iowan Old Style", "Palatino Linotype", serif` (`400` regular/italic paired with `700` bold resolution, `36px–54px`).
  - Geometric Annotations: `Inter, -apple-system, sans-serif` (`600`, `16px–19px`, `2.2px–3px` uppercase letter-spacing).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Compass Vesica & Golden Ratio Spiral)**:
   - Sweep two interlocking Vesica Piscis compass circles (`arc` `0 -> 2π`) alongside a recursively subdivided 6-square `1 : 1.618` Golden Rectangle as a vermilion spiral traces smoothly inward.
2. **Beat 2 (4–8s · Harmonic Pendulum Breathing Wave)**:
   - Suspend `15–21` sumi-ink and vermilion beads from a horizontal ink beam on delicate vertical threads (`0.16` alpha).
   - Oscillate each bob at graded frequencies (`ω_i = 1.65 + 0.095i`) connected by a gossamer vermilion wave curve.
3. **Beat 3 (8–12s · Double-Hairline Monograph Frame & Hanko Seal)**:
   - Settle into a double-ruled parchment plate (`2px` outer + `1px` inner border + vermilion corner arcs) framing the italic/bold serif takeaway above a stamped `#C2410C` square hanko seal (`静`).

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - Beat 1 places the Vesica Piscis compass construction on the left (`x: safe.left + 320`) and the `760px`-wide Golden Rectangle on the right; Beat 2 spans `21` harmonic pendulums across `1548px`.
- **`9:16` (1080×1920)**:
  - Beat 1 stacks the interlocking compass circles (`y: 520`) cleanly above the `826px`-wide Golden Rectangle (`y: 760`); Beat 2 lengthens vertical pendulum amplitude (`ampY: 250px`) across `15` bobs.
- **Readcheck Guardrail**: Keep the vermilion hanko seal (`54×54px`) centered `110px` below the two-line serif quote inside the double-ruled frame so zero glyphs touch border lines or captions.

## 5. Sound Cues & BGM
- **BGM**: `minimal_pad` (calm acoustic-ambient harmonic drone)
- `t=0.25s`: `paper_flip` — cotton parchment monograph sheet settle
- `t=1.20s`: `ping` — vermilion Fibonacci spiral focal lock
- `t=4.10s`: `whoosh` — gentle breath transition into pendulum wave
- `t=6.00s`: `tick` — harmonic standing-wave phase alignment
- `t=8.25s`: `stamp` — vermilion square hanko seal (`静`) impression

## 6. Determinism & Motion Notes
- Compute all 6 recursive golden-ratio square subdivisions analytically from `PHI = 1.61803398875` and sweep quarter-arcs sequentially.
- Evaluate pendulum wave positions purely from `Math.sin(t * (1.65 + i * 0.095))` so `seekTo(t)` reproduces identical phase geometry on every frame.
