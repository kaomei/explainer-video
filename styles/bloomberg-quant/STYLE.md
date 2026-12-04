# 26 · Multi-Pane Institutional Trading Desk (`bloomberg-quant`)

## Visual DNA & Institutional Aesthetic
Modeled after high-frequency Manhattan prop desks and institutional multi-monitor terminals,
`bloomberg-quant` replaces generic fintech UI cards with high-density amber-on-obsidian command chrome.
Every frame pulses with deterministic market microstructure: a live scrolling top ticker tape,
`F1–F4` function-key window headers, OHLC candlestick breakouts, stepped Level-2 liquidity walls,
convex dealer gamma exposure curves, and risk-adjusted institutional tear-sheet attribution.

## Assigned Palette & Terminal Materiality
- **Terminal Obsidian (`#05080D`)**:
  Deep low-glare trading floor backdrop accented with crisp `1px` slate hairlines and CRT scanlines.
- **Institutional Amber (`#F59E0B`)**:
  Signature `<GO>` command headers, active pane tags, convex squeeze curves, and flashing alert banners.
- **Bid / Alpha Emerald (`#10B981`)**:
  Aggressive buy-side liquidity depth mountains, positive OHLC breakout candles, and net alpha curves.
- **Ask / Drawdown Crimson (`#EF4444`)**:
  Overhead ask walls being absorbed, short-gamma dealer stress zones, and controlled drawdown metrics.
- **Quant Signal Cyan (`#38BDF8`)**:
  Moving-average overlays, zero-gamma flip crosshairs, and factor attribution accents.

## Typography & Audio Direction
- **Primary Terminal Font**:
  `ui-monospace, "SF Mono", Menlo, Monaco, monospace` (`weight: 700–900`) for tabular price alignment.
- **Display Metrics**:
  `Inter, "SF Pro Display", sans-serif` (`weight: 900`, `-3px` tracking) for hero Sharpe readouts.
- **Caption Preset**: `"terminal_cli"` styled in obsidian-and-amber with live timestamp and block cursor.
- **Cut Transition**: `"shutter"` angled amber-and-obsidian blade wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**:
  `"cyber_grid"` BGM paired with `"type_tick"`, `"ping"`, `"shutter"`, `"riser"`, `"impact"`, and `"chime"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · 4-Quadrant Live Terminal Boot (`0.0s–5.0s`)**
   - Top institutional ticker tape scrolls continuously while four workspace panes (`NVDA`, `US10Y`,
     `DXY`, `VIX`) boot in staggered sequence.
   - Pane `F1 NVDA` drives a deterministic OHLC candlestick and volume breakout past `$142.80` as
     the virtual camera pushes subtly toward the active tape.
2. **Act 1 · Level-2 Bid/Ask Liquidity Depth Wall (`5.0s–10.0s`)**
   - Macro dive into `NASDAQ TOTALVIEW L2`: stepped emerald cumulative bid mountain builds on the left
     while aggressive buy sweeps chew through crimson ask walls on the right.
   - Five-level tabular Bid/Ask ladder animates volume absorption bars with `+74% BUY IMBALANCE`.
3. **Act 2 · Options Gamma Squeeze Surge (`10.0s–15.0s`)**
   - Flashing amber hazard banner triggers (`GAMMA SQUEEZE TRIGGERED`) as spot price crosses the `$140`
     Zero-Gamma Flip line.
   - Convex gamma curve surges nearly vertically across strike pillars (`$135P–$155C`) with camera
     micro-shake as short-gamma dealers force-buy `+29.4M` shares.
4. **Act 3 · Sharpe `3.14` & Alpha Attribution Tear-Sheet (`15.0s–20.0s`)**
   - Locks up an institutional strategy scorecard featuring a monumental `3.14` Sharpe Ratio, equity
     curve ribbon, and a 4-pod Alpha Attribution Matrix (`+2,840 bps` combined net alpha).

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide 2×2 terminal grid in Act 0; split depth mountain + wide L2 ladder in Act 1; side-by-side convex
  chart + dealer telemetry column in Act 2; paired Sharpe monument + attribution matrix in Act 3.
- **Portrait (`1080×1920`)**:
  Compact 2×2 vertical terminal panes in Act 0; stacked depth profile above tabular L2 ladder in Act 1;
  stacked alert banner + gamma chart + 3-up metric strip in Act 2; stacked Sharpe hero above attribution
  bars in Act 3 above `y = 1610`.
- Keep stacked text separated by `>= 1.55×` font size and pass explicit `maxWidth` to `stage.drawText`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** build a single generic SaaS card on `#070a12`—preserve multi-pane `<GO>` terminal chrome.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`—use `createRng(seed)` and `noise2D` exclusively.
