# Style 01 · Vox Paper & Highlighter (`vox-halftone`)

## 1. Visual DNA & Audience Fit
Designed for investigative journalism, business model breakdowns, consumer economics, and cultural explainers. Warm tactile paper replaces cold digital white, making complex numbers feel approachable, authoritative, and human-crafted.

## 2. Palette & Typography Tokens
- **Paper Ground**: `#F4EFE4` with subtle dark fiber specks (`#171513` at 4% alpha) and warm edge vignette.
- **Primary Ink**: `#171513` (high-contrast editorial charcoal, never pure `#000000`).
- **Highlighter Sweep**: `#FDE047` (marker yellow) at `0.72` alpha drawn *behind* key claims before or during emphasis.
- **Data Accents**: `#E11D48` (crimson alert / hidden cost) and `#2563EB` (cobalt baseline).
- **Typography**: Heavy editorial serif (`Georgia, "Times New Roman", serif`) for headlines paired with crisp grotesk/sans (`Inter`) for axis labels and source citations.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · The Counterintuitive Hook)**: Open on a torn-paper ticket/clipping card with a bold headline; sweep a yellow highlighter across the paradox figure while the virtual camera gently pushes in (`zoom: 1.0 -> 1.05`).
2. **Beat 2 (4–8s · Evidence & Margin Breakdown)**: Smoothly pan camera to a stacked/comparative bar breakdown showing where actual profit comes from; stamp or callout the surprising outlier.
3. **Beat 3 (8–12s · The Macro Trend Line)**: Reveal a multi-year divergence curve with a live tracking beacon and bottom source footnote (`Source: DOT Bureau of Transportation Statistics`).

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: Asymmetric 2-column editorial spread (headline & callout card on left 42%, live chart card on right 54%).
- **`9:16` (1080×1920)**: Vertical stacked editorial column inside `y: 140..1700` safe zone (compact header card on top, full-width chart card in center, caption rail below).

## 5. Sound Cues
- `t=0.2s`: `paper_flip` (card entrance)
- `t=1.2s`: `marker` (yellow highlighter sweep)
- `t=4.1s`: `whoosh` (scene transition)
- `t=5.8s`: `stamp` (profit outlier reveal)
- `t=8.2s`: `pop` (trend beacon lock)
