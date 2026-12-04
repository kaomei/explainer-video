# 49 · Multi-Decade Overtake Leaderboard Race (`bar-chart-race`)

## Visual DNA & Editorial Authority
`bar-chart-race` rejects dark-mode dashboard clichés in favor of a **crisp, sunlit Financial Times / Economist
broadsheet aesthetic (`#F7F4EC`)**.
Built on warm cotton newsprint with fine ink rules (`#111827`), Georgia serif mastheads, tabular monospace
index readouts, and a giant subtle year watermark, six competing categories physically glide and swap
vertical lanes in real time as an underdog challenger climbs from `#6` in `2018` to the `#1 CROWN` in `2026`.

## Assigned Palette & Editorial Ink System
- **Warm Financial Broadsheet (`#F7F4EC`)**:
  Tactile salmon-cream paper backdrop (`drawPaperBackground`) with subtle cotton fibers—strictly light!
- **Broadsheet Charcoal Ink (`#111827`)**:
  Masthead rules, serif headlines, `Legacy NLE` incumbent bar, rank squares, and axis ticks.
- ** Sovereign Cobalt (`#2563EB`)**:
  Mid-decade leader `Template SaaS` bar and timeline progress indicator.
- **Editorial Crimson (`#EF4444`)**:
  `AI Gacha Clips` surge bar, `⚡ OVERTAKE` mid-race alert badge, and masthead top accent bar.
- **Challenger Emerald (`#10B981`)**:
  Hero `Code Motion Engine` bar climbing from `#6` to `#1 CROWN` across the 2026 finish rule.

## Choreography, Typography & Audio Design
- **Caption Preset**: `"vox_paper"` torn editorial paper strip with warm marker highlight sweep.
- **Cut Transition**: `"paper"` crisp vertical broadsheet page wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"editorial_pulse"` BGM accented by `"paper"`, `"type_tick"`, `"whoosh"`,
  `"ping"`, `"highlighter"`, `"impact"`, and `"stamp"`.
- **Continuous Rank Interpolation**: Yearly index snapshots (`2018..2026`) interpolate both bar length and
  vertical rank slot via `Easing.easeInOutCubic`, producing physical lane-change overtakes.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · `2018` Starting Grid (`0.0s–5.0s`)**
   - Six video production stacks roll onto the broadsheet grid led by `Legacy NLE` (`#1 · 54.0`) and
     `Agency Retainers` (`#2 · 43.5`), while `Code Motion Engine` debuts at `#6` (`4.2`) over a giant `2018` watermark.
2. **Act 1 · `2019 → 2022` Mid-Pack Climb (`5.0s–10.0s`)**
   - As the year counter advances smoothly to `2022`, `Code Motion Engine` accelerates and swaps vertical
     ranks past `#6`, `#5`, and `#4` into `#3` (`▲ +3 RANKS`).
3. **Act 2 · `2023 → 2025` Dramatic `#2` Overtake (`10.0s–15.0s`)**
   - `Code Motion Engine` surges past `Legacy NLE` into `#2`, triggering an orange-crimson `⚡ OVERTAKE`
     callout badge while closing rapidly on first place.
4. **Act 3 · `2026 #1 CROWN` Finish Line Surge (`15.0s–20.0s`)**
   - Emerald challenger blasts across the checkered `2026` finish line past `Template SaaS` (`72.4` vs `59.4`)
     with a `#1 CROWN` seal and editorial thesis underline.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide `1640px` editorial chart frame with `280px` right-aligned stack labels and `72px` lane pitch.
- **Portrait (`1080×1920`)**:
  Tall broadsheet folio with `245px` label column and `148px` lane pitch keeping all six lanes above `y = H - 355`.
- Mark the giant background year watermark `decorative: true`, and mark falling rows `decorative: true`
  during the brief `0.3s` vertical lane-crossing window to avoid transient overlap warnings.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render this style on a dark background—the `#F7F4EC` FT/Economist broadsheet is mandatory.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
