# Style 09 · Quant Terminal & Alpha (`bloomberg-terminal`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Institutional multi-pane execution desk & quantitative research terminal.
- **Primary Use Cases**: Equities earnings breakdowns, hedge-fund trade anatomy, macro liquidity stories, and algorithmic strategy explainers.
- **Editorial Promise**: High-density monospaced authority without visual clutter — one dominant chart or order-book focus per beat, framed by persistent command-bar context.

## 2. Palette & Typography Tokens
- **Matrix Ground**: `#060A12` layered with crisp coordinate grid (`rgba(34, 211, 238, 0.085)` major / `0.035` minor) and subtle CRT scanlines (`0.035` alpha).
- **Command Amber**: `#F59E0B` reserved for active ticker pills (`NVDA US <EQUITY>`), moving-average lines, and crossover callouts.
- **Telemetry Cyan**: `#22D3EE` for live EST clock stamps, L2 net-delta chips, and secondary metric borders.
- **Order-Flow Polarity**: `#10B981` (institutional bid / accumulation) vs `#EF4444` (ask supply / drawdown).
- **Typography**:
  - Prices, timestamps, ratios: `ui-monospace, SFMono-Regular, Menlo, monospace` (`700–900` weight).
  - Section thesis headers: `Inter, -apple-system, sans-serif` (`800` weight, tight tracking).

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · OHLC Breakout & Golden Cross)**:
   - Stream 22 deterministic candlesticks (`createRng(9091)`) across the primary pane while the 4-period `#F59E0B` moving average crosses upward.
   - Lock an amber crossover ring + chip (`MA-4 GOLDEN CROSS`) onto bar 10 as `st.useCamera` pushes from `zoom: 0.985` to `1.02`.
2. **Beat 2 (4–8s · Institutional Order-Flow Depth)**:
   - Pan into a 4-tier L2 liquidity ladder (`$136.50` down to `$132.00`) with opposing emerald bid walls and crimson ask bars radiating from a central strike spine.
   - Pulse bid widths subtly (`sin(t * 5)`) to convey live dark-pool absorption (`+$428M Net Delta`).
3. **Beat 3 (8–12s · Sharpe & Alpha Telemetry)**:
   - Reveal 4 spring-staggered performance cards (`Sharpe 3.14`, `Net Alpha +14.8%`, `Max DD -4.2%`, `Hit Rate 68.4%`) above a cumulative strategy equity curve strip.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Command bar spans `safe.w` (`h: 48px`) at `safe.top`; section title + right status chip sit on one horizontal baseline (`headY`); 4-column telemetry row in Beat 3.
- **`9:16` (1080×1920)**:
  - Compact two-element command bar (`Ticker` left, `LIVE EST` right); status chip drops cleanly below `headY` (`+28px`) before the tall `860px` chart/depth card; 2×2 telemetry grid in Beat 3.
- **Safe Clearance**: Keep at least `36px` vertical separation between command chrome, section headers, and chart frames, staying above `y: 1580` (`9:16`) / `y: 900` (`16:9`).

## 5. Sound Cues
- `t=0.15s`: `click` — terminal command keystroke
- `t=1.65s`: `pop` — golden-cross beacon lock
- `t=4.05s`: `whoosh` — pane switch to L2 order book
- `t=5.40s`: `tick` — institutional block print pulse
- `t=8.10s`: `chime` — Sharpe & Alpha summary lock

## 6. Determinism & QA Guardrails
- Generate all OHLC wicks and bodies from `createRng(seed)` — never `Math.random()`.
- Only mark faint right-edge grid price ticks `decorative: true`; all primary headlines, chips, L2 dollar amounts, and ratios must pass `readcheck` collision checks cleanly.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `finance_drive`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

