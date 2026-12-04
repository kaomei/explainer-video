# Style 31 · Monte Carlo Dot Simulation (`crowd-simulation`)

## 1. Visual DNA & Audience Fit
Inspired by Primer, 3Blue1Brown, and Kurzgesagt simulation explainers. Instead of telling viewers an abstract percentage, 120 individual glowing agents spawn in formation and physically stream through probability gates so viewers *watch* skewed distributions emerge.

## 2. Palette & Typography Tokens
- **Simulation Void**: `#090E1A` deep cosmos navy with subtle coordinate grid.
- **Cohort Spectrum**:
  - `#64748B` slate (`52%` baseline drift bucket)
  - `#38BDF8` sky (`26%` steady habit bucket)
  - `#A855F7` violet (`14%` focused iteration bucket)
  - `#FACC15` / `#10B981` gold-emerald (`Top 8%` daily compounding outlier — `10x` ahead)
- **Typography**: Crisp `Inter` headlines with monospace `N = 120` simulation telemetry.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · 10×12 Agent Formation)**: Spawn a clean 120-dot grid (`createRng` deterministic trajectories) pulsing in unison at identical starting conditions.
2. **Beat 2 (4–8s · Probability Filter Stream)**: Stream all 120 dots through branching probability gates into 4 outcome buckets at the bottom, highlighting why tiny daily compounding puts the top `8%` bucket `10x` ahead.
3. **Beat 3 (8–12s · Pareto `80 / 20` Summary Callout)**: Frame the settled distribution while popping open a luminous `80 / 20` Pareto takeaway card.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: `12×10` top/left formation flowing into 4 wide horizontal outcome bins along the lower stage.
- **`9:16` (1080×1920)**: `10×12` upper grid streaming vertically down through branching nodes into 4 side-by-side bottom buckets inside `safe` bounds.

## 5. Sound Cues
- `t=0.25s`: `pop` (120-dot cohort spawn)
- `t=4.1s`: `whoosh` (probability stream release)
- `t=6.2s`: `tick` (outlier bucket lock)
- `t=8.2s`: `stamp` (`80 / 20` Pareto callout)
