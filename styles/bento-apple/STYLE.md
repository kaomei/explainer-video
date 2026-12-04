# Style 13 · Keynote Bento Grid (`bento-apple`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Hardware keynote titanium Bento summary grid with continuous virtual-camera focus.
- **Primary Use Cases**: Chip & NPU launches, AI model release recaps, developer SDK tours, and flagship product architecture summaries.
- **Editorial Promise**: Anti-slideshow continuity — all 5 architectural tiles coexist on a single unified canvas while smooth camera choreography zooms into hero details and pulls back for system context.

## 2. Palette & Typography Tokens
- **Titanium Ground**: `#0A0C10` washed with subtle studio radial glows (`#8B5CF6` violet + `#38BDF8` sky).
- **Bento Card Surface**: `#141821` with `28px` rounded corners and `1.5px` specular rim (`rgba(255,255,255,0.12)`), upgrading to `3px` colored rim when spotlighted.
- **Keynote Accents**:
  - `#8B5CF6` / `#DDD6FE` — Neural Engine & Zero-Copy fabric
  - `#38BDF8` / `#BAE6FD` — Unified Memory bandwidth & quantization
  - `#34D399` — Perf-per-watt thermal envelope
- **Typography**: `"SF Pro Display", Inter, -apple-system, sans-serif` (`900` weight for `14.2x` and `512 GB/s` hero callouts) + `SFMono-Regular` eyebrow tags.

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · Staggered Bento Overview)**:
   - Reveal all 5 Bento tiles (`14.2x Token Speed`, `512 GB/s Memory`, `Zero-Copy Bus`, `99.4% FP4 Parity`, `18 Watts`) with `0.08–0.10s` spring stagger so the full architecture registers immediately.
2. **Beat 2 (4–8s · Camera Zoom into Throughput Tile)**:
   - Drive `st.useCamera` smoothly (`smoothstep`) onto the top-left Throughput tile (`zoom: 1.36` on `16:9`, `1.12` on `9:16`), animating 5 speculative-decoding bars while attenuating off-axis tiles to `alpha: 0.16`.
3. **Beat 3 (8–12s · Pull Back & Memory/Zero-Copy Spotlight)**:
   - Glide camera back to `zoom: 1.0` while igniting glowing `#38BDF8` and `#8B5CF6` borders and bus packets across the `Unified Memory` and `Zero-Copy` tiles.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - 2-row asymmetric Bento grid (`22px` gutters): Row 1 (`h: 380px`) splits `56% / 44%`; Row 2 (`h: 320px`) splits into 3 equal tiles.
- **`9:16` (1080×1920)**:
  - 3-row Bento stack (`22px` gutters): Row 1 (`h: 440px`) spans full `safe.w` for the `14.2x` hero tile; Row 2 (`h: 400px`) and Row 3 (`h: 360px`) each hold 2 side-by-side tiles.

## 5. Sound Cues
- `t=0.18s`: `pop` — staggered Bento spring entrance
- `t=4.05s`: `whoosh` — smooth camera push into `14.2x` tile
- `t=5.20s`: `tick` — throughput bar pulse
- `t=8.05s`: `whoosh` — camera pullback to full Bento grid
- `t=8.85s`: `chime` — Memory & Zero-Copy rim illumination

## 6. Determinism & QA Guardrails
- Always dim non-focused Bento tiles below `alpha: 0.20` during close-up camera zooms (`zoom > 1.1`) so zoomed peripheral text never triggers viewport edge-clipping failures.
- Mark mini-bar axis labels (`CPU`, `GPU`, `X4`) as `decorative: true` while keeping all primary metrics (`14.2x`, `512 GB/s`, `Zero-Copy`, `99.4%`, `18 Watts`) fully verified in `readcheck`.
- Compute camera translation directly from Tile 0's logical center (`(t0Center - stageCenter) * zoomIn`) for jitter-free interpolation.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `bento_warm`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

