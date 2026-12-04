# Style 10 · Dark Glass Portfolio (`neon-wealth`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Private-banking dark glass dashboard & automated wealth flywheel.
- **Primary Use Cases**: Personal compounding explainers, solo-founder / SaaS cashflow routing, dividend & treasury allocation guides, and fintech product narratives.
- **Editorial Promise**: Turns dry balance-sheet percentages into luminous obsidian cards, rolling tabular counters, and tangible Bezier capital streams.

## 2. Palette & Typography Tokens
- **Obsidian Ground**: `#090D16` with subtle `44px` dot grid (`rgba(255,255,255,0.06)`) and dual radial ambient lights (`#10B981` emerald + `#FBBF24` gold).
- **Frosted Cards**: `rgba(15, 22, 36, 0.88)` with `24–28px` corner radii, top accent bars, and `1.5px` rim strokes.
- **Wealth Polarity**:
  - `#10B981` — Equity compounding & growth reinvestment
  - `#FBBF24` — Net-worth milestones, T-bill yield & owner dividends
  - `#38BDF8` — Tax & liquid treasury reserves
- **Typography**: `Inter, "SF Pro Display", sans-serif` (`900` weight for `$2,480,000` hero counter, `600–700` for yield subtitles).

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · Rolling Net-Worth Flywheel)**:
   - Roll the hero counter smoothly from `$0` to `$2,480,000` (`easeOutQuart`) alongside a 12-year exponential `drawLineChart` (`+22.4% CAGR`) as camera glides `0.98 -> 1.02`.
2. **Beat 2 (4–8s · Bezier Cashflow Routing)**:
   - Connect the `$840,000 / yr` Gross Inflow card via 3 color-coded `drawFlowEdge` curves with moving white-core light packets (`packetT`) into `Reinvestment (55%)`, `Tax & Reserves (25%)`, and `Owner Dividends (20%)`.
3. **Beat 3 (8–12s · 4-Pillar Asset Allocation Donut)**:
   - Sweep a thick `drawDonutChart` around a central `$2.48M` hub while staggering 4 allocation legend cards (`48%`, `24%`, `18%`, `10%`).

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Beat 1 uses a `43% / 54%` two-column glass split; Beat 2 routes left-to-right (`vertical: false`) across a `400px` Bezier corridor; Beat 3 pairs left donut (`cx: safe.left + 370`) with 4 right-hand horizontal legend rows.
- **`9:16` (1080×1920)**:
  - Beat 1 stacks the hero counter card above a `720px` compounding chart card; Beat 2 routes top-down (`vertical: true`) across a `150px` wire band into 3 full-width bucket cards; Beat 3 places the donut card above a 2×2 allocation grid.

## 5. Sound Cues
- `t=0.20s`: `riser` — net-worth counter roll-up
- `t=2.10s`: `chime` — `$2,480,000` apex lock
- `t=4.05s`: `whoosh` — cashflow routing transition
- `t=5.20s`: `pop` — Bezier stream packets engage
- `t=8.15s`: `pop` — allocation donut sweep

## 6. Determinism & QA Guardrails
- Keep center donut hub copy strictly inside `radius - thickness` (`<= 2` short lines) so inner strokes never intersect text bounds.
- Terminate every `drawFlowEdge` cleanly on card edges so animated light packets never pass behind readable numbers.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `finance_drive`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

