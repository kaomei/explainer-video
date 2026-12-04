# 20 · Frontier AI Pareto Scatter & Speed Race (`ai-benchmark-arena`)

## Aesthetic & Creator Use Case
Every major AI lab release—OpenAI, Anthropic, Google DeepMind, DeepSeek, Qwen, or inference clouds—Lives and dies by one chart: **Intelligence (Elo / SWE-Bench / GPQA) vs. Cost per Million Tokens**, paired with **live token generation speed**.

`ai-benchmark-arena` turns dry evaluation tables into an **85%-fill keynote arena film** modeled after Artificial Analysis, LMSYS Chatbot Arena, and Silicon Valley launch keynotes. Deep obsidian navy (`#070B14`) frames luminous sky cyan (`#38BDF8`), emerald (`#10B981`), legacy crimson (`#F43F5E`), and frontier gold (`#FACC15`).

## Color Semantics & Quadrant Design
- **Midnight Arena Substrate (`#070B14`)**: High-contrast analytical canvas layered with radial studio blooms and subtle coordinate grids.
- **Pareto Gold-Emerald Zone (`#10B981` + `#FACC15`)**: Shaded upper-right quadrant representing maximum reasoning Elo at ultra-low `$ / 1M` inference cost.
- **Sky Cyan (`#38BDF8`)**: Incumbent SOTA frontier spline, SWE-Bench telemetry accents, and streaming speed chevrons.
- **Legacy Rose (`#F43F5E`)**: High-cost legacy model cluster (`$15–$30 / 1M`) in the lower-left quadrant.

## 4-Act Visual Choreography (20s Reference)
1. **Act I · Illuminated 2D Quadrant Pareto Arena (`0.0s–5.0s`)**
   - Full-bleed analytical glass card (`85%` viewport fill) mapping `Y-Axis: Reasoning & Coding Elo (1150 → 1450)` against inverted log `X-Axis: Cost $/1M Tokens ($30 → $0.10)`.
   - Top-right quadrant glows emerald (`★ PARETO GOLD ZONE`) while 7 incumbent model orbs glide in with luminous comet trails along the dashed legacy Pareto curve.
2. **Act II · Frontier Orb Launch & Bending Pareto Curve (`5.0s–10.0s`)**
   - A blazing golden-cyan orb (`NEW FRONTIER v4`) rockets diagonally into the upper-right corner (`1440 Elo · $0.25/1M`), emitting concentric shockwave rings and bending the Pareto curve sharply upward (`+68 Elo · 12× Cheaper`).
3. **Act III · Grouped Multi-Benchmark Speed & Accuracy Race (`10.0s–15.0s`)**
   - Three stacked horizontal race modules compare `SWE-Bench Verified (79.4%)`, `GPQA Diamond (84.1%)`, and `Output Speed (380 tok/s)` with live streaming token pulses.
4. **Act IV · Executive #1 Comparison Matrix (`15.0s–20.0s`)**
   - Three crown KPI cards (`Intelligence #1`, `Speed #1`, `Cost -92%`) lock above a 4-model executive comparison matrix highlighting `NEW FRONTIER v4` across every column.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **`16:9` Landscape (`1920×1080`)**: Wide `1752×760` arena dashboard; horizontal 3-column crown KPI row above a 5-column executive comparison table in Act IV.
- **`9:16` Portrait (`1080×1920`)**: Tall `964×1318` vertical arena card; expanded vertical Elo separation between scatter orbs, tall 3-module benchmark bars, and compact mobile-friendly matrix columns (`Model | Elo | SWE | Cost`).

## Sound Design & Event Cue Map (`EVENTS`)
| Timestamp | SFX Stem | Visual Trigger |
| :---: | :--- | :--- |
| `0.25s` | `sub_hit` | Quadrant arena grid & emerald Pareto Gold Zone ignition |
| `0.90s` | `whoosh` | 7 incumbent model orbs sweep onto scatter plot |
| `5.00s` | `shutter` | Diagonal shutter cut into Frontier v4 launch |
| `5.85s` | `impact` | `NEW FRONTIER v4` orb locks into top-right + shockwave rings |
| `6.35s` | `chime` | Pareto curve bends upward (`+68 Elo · 12× Cheaper`) |
| `10.00s` | `shutter` | Cut to 3-benchmark horizontal accuracy & `380 tok/s` race |
| `11.10s` | `riser` | `380 tok/s` streaming token bar surges past rivals |
| `15.00s` | `sub_hit` | Cut to Executive Comparison Matrix & Crown KPIs |

## Anti-Template & Readcheck Guardrails
- Always invert the Cost X-Axis (`$30.00` on left → `$0.10` on right) so moving **up and right** visually means **Smarter AND Cheaper**, matching standard AI Pareto charts.
- Keep scatter orb `(u, v)` coordinates separated by at least `0.10` horizontally or `0.16` vertically so model labels never collide on either `16:9` or `9:16`.
- Dim background incumbent labels in Act II (`alpha < 0.42`) when overlaying the large `+68 Elo · 12× Cheaper` callout badge so foreground metrics command 100% visual hierarchy.

## Customization Guide for AI Model Creators
1. **Update Incumbent Orbs (`INCUMBENTS`)**: Normalize your target model cohort into `u` (`0.0` = `$30/1M`, `1.0` = `$0.10/1M`) and `v` (`0.0` = `1150 Elo`, `1.0` = `1450 Elo`).
2. **Tune Frontier Breakout (`targetU`, `targetV`)**: Set your newly launched model's Elo and $/1M coordinates inside `[0.75..0.95]` to anchor it cleanly inside the emerald `PARETO GOLD ZONE`.
3. **Swap Race Modules (`GROUPS`)**: Replace `SWE-Bench Verified`, `GPQA Diamond`, and `Output Speed` with domain-specific evals (`LiveCodeBench`, `AIME 2026`, `MMMU`, `TTFT ms`, or `Context Recall`).
4. **Update Matrix Rows**: Keep the launched model in Row `0` so the golden-emerald highlight bar crowns your release automatically.

## Performance & Capture Verification
- Pure 2D Canvas vector rendering runs at locked 60fps with zero external font or texture network dependencies.
- Verified via `node core/render/readcheck.mjs ai-benchmark-arena --aspect both` (`minPixelStd > 28`, zero text collisions on `16:9` and `9:16`).
