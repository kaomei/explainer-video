# 08 · Broadsheet Data Scrollytelling (`nyt-scrollstory`)

## Visual DNA & Editorial Philosophy
Modeled after Pulitzer-caliber interactive data journalism (*The New York Times* Upshot,
*The Economist* Graphic Detail, and *The Pudding*), `nyt-scrollstory` elevates time-series statistics
into calm, authoritative visual literature.
Every element honors centuries-old broadsheet craft: warm ivory cotton paper, double-hairline column rules,
high-contrast Georgia serif headlines, direct series labeling, and diagonal crimson ink cross-hatching
that turns numerical divergence into visceral physical space.

## Assigned Palette & Typographic Hierarchy
- **Broadsheet Ivory (`#FAF8F3`)**:
  Clean archival paper backdrop rendered via `drawPaperBackground` with zero dark-mode glare.
- **Linotype Black (`#111111`)**:
  Double masthead hairlines, crisp serif display headlines, engraved architectural strokes, and ledger rules.
- **Divergence Crimson (`#DC2626`)**:
  Escalating home-price index curve, 45-degree diagonal canyon cross-hatching, and critical ratio badges.
- **Wage Cerulean (`#0284C7`)**:
  Baseline household wage index curve and historical 1985 buyer benchmarks.
- **Newsprint Stone (`#78716C`)**:
  Five-column vertical hairlines, simulated body-copy columns, dotted axis gridlines, and year ticks.

## Editorial Choreography & Sound Design
- **Typography**: `Georgia, "Times New Roman", serif` headlines paired with `ui-monospace` index readouts.
- **Caption Preset**: `"vox_paper"` crisp white broadsheet strip with subtle crimson marker accent.
- **Cut Transition**: `"paper"` clean page-turn wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"minimal_zen"` BGM accented by `"paper"`, `"whoosh"`, `"type_tick"`, and `"chime"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Five-Column Broadsheet Front Page (`0.0s–5.0s`)**
   - Opens on a classic five-column Sunday broadsheet front page (`THE SUNDAY DATA BROADSHEET`) with
     simulated newsprint columns flanking an engraved architectural house canvas (`1985 = 100`).
   - Virtual camera glides and zooms smoothly into the central data frame as outer columns dissolve.
2. **Act 1 · The Parity Era (`5.0s–10.0s`)**
   - Sticky scrollytelling header introduces `1985–2005`.
   - Dual-indexed lines for Median Home Price (`#DC2626`) and Median Wage (`#0284C7`) march closely
     together (`100 -> 184` vs `100 -> 168`) across dotted broadsheet gridlines.
3. **Act 2 · The Affordability Canyon (`10.0s–15.0s`)**
   - Extends the axis through `2006–2026`: Home Price surges to `542` while Median Wage reaches `248`.
   - Clipped 45-degree crimson diagonal ink cross-hatching dynamically fills the widening divergence
     canyon (`GAP: 7.8× MEDIAN INCOME`).
4. **Act 3 · Detail Callout Loupe & Generational Ledger (`15.0s–20.0s`)**
   - Circular broadsheet detail loupe magnifies the steep `2020–2026` cross-hatched surge.
   - Double-ruled Generational Ledger contrasts `1985 BUYER` (`3.2× INCOME`) vs `2026 BUYER` (`7.8× INCOME`).

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Full five-column spread in Act 0; wide horizontal time-series chart in Acts 1–2; side-by-side detail
  loupe and generational ledger table in Act 3.
- **Portrait (`1080×1920`)**:
  Mobile scrollytelling edition; sticky step header at top, tall chart frame in center, and stacked
  circular loupe above the generational ledger in Act 3 (`y < H - 330`).
- Anchor legend/metric cards inside dedicated upper-left whitespace so text never collides with curves.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** use dark backgrounds, neon glow blurs, 3D bevels, or generic SaaS dashboard chrome.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`; keep every fiber and curve 100% deterministic.
