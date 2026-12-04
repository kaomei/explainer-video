# Style 02 · Editorial Scrollytelling (`nyt-scrollstory`)

## 1. Visual DNA & Audience Fit
Modeled after flagship interactive data-journalism desks (*The New York Times* Upshot, *Financial Times* Visual Journalism, *The Pudding*). It replaces flashy chrome with crisp ivory space, authoritative serif headlines, 1px hairline rules, and high-signal annotated charts where the visual gap *is* the story.
- **Primary Use Cases**: Macroeconomic divergence explainers, housing/wage policy reports, annual research takeaways.
- **Mood**: Authoritative, calm, analytical, newsroom-verified.

## 2. Palette & Typography Tokens
- **Canvas Ground**: `#FAF9F5` archival ivory with faint `rgba(18,18,18,0.04)` column guide lines and a left-margin scroll progress rail.
- **Editorial Ink**: `#121212` for primary headlines and double masthead rules; `#52525B` for methodology and source footnotes.
- **Divergence Crimson**: `#D0021B` for the runaway metric stroke, callout pin, and translucent diagonal-hatched gap shading (`0.13` fill + `0.22` hatch).
- **Baseline Slate**: `#334155` for the reference wage/inflation curve so the crimson outlier commands instant eye-trace.
- **Typography**:
  - Headlines & Hero Multiples: `Georgia, "Iowan Old Style", "Times New Roman", serif` (`700`, `44px–52px` landscape / `34px–38px` portrait).
  - Axis Ticks, Badges & Metadata: `Inter, -apple-system, sans-serif` (`600–800`, `17px–20px`, tabular alignment).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Indexed Baseline Setup)**:
   - Lock double-ruled newsroom masthead (`SCROLL 01 / 03`) and drop two `1990 = 100` parity benchmark cards (`$79,100` median home vs. `$29,943` median household income).
   - Sweep a dual crimson/slate horizontal parity line across the lower baseline strip (`2.6x` multiple).
2. **Beat 2 (4–8s · Dual-Line Divergence & Gap Hatching)**:
   - Advance scroll indicator to `02 / 03` as camera glides rightward (`x: -10 -> +12`) along the `1990–2026` dual-line chart.
   - Clip the polygon between `Home Price Index (534)` and `Median Income Index (268)` to fill diagonal crimson hatch lines, then spring-pop the `+266 INDEX PTS` callout chip.
3. **Beat 3 (8–12s · The `6.8x` Ratio Takeaway Card)**:
   - Settle into a double-bordered summary card counting up `2.6x -> 6.8x` alongside three horizontal era bars (`1990`, `2006`, `2026`) and Census/FRED source citation.

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - 8-column faint background grid; Beat 1 places benchmark cards side-by-side (`2 columns`); Beat 3 splits `6.8x` hero metric (left 48%) and era comparison bars (right 45%).
- **`9:16` (1080×1920)**:
  - 4-column vertical long-read column inside `y: 140..1580`; Beat 1 stacks benchmark cards vertically; Beat 2 increases chart height (`1050px`) and flips end-of-line chips left of the curve tips to prevent right-edge clipping.
- **Readcheck Guardrail**: Keep Y-axis tick numerals `decorative: true` and separate curve-tip badges vertically by at least `56px`.

## 5. Sound Cues & BGM
- **BGM**: `editorial_pulse` (measured marimba/piano newsroom pulse)
- `t=0.18s`: `tick` — masthead rule & scroll rail lock
- `t=1.25s`: `pop` — 1990 parity benchmark cards settle
- `t=4.05s`: `whoosh` — scrollytelling step advance into divergence chart
- `t=6.15s`: `ping` — crimson affordability gap callout pin
- `t=8.10s`: `stamp` — `6.8x` ratio takeaway card reveal
