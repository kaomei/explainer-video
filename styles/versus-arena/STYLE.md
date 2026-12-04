# Style 12 · Head-to-Head Benchmark (`versus-arena`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Broadcast-grade competitive split arena & weighted product benchmark.
- **Primary Use Cases**: Open-source vs SaaS TCO teardowns, duopoly business battles, chip/model shootouts, and framework comparisons.
- **Editorial Promise**: Instant visual polarity — every frame encodes Challenger (`#3B82F6`) vs Incumbent (`#F97316`) so viewers never lose track of who leads each metric.

## 2. Palette & Typography Tokens
- **Arena Backdrop**: `#0B0F19` lit by opposing corner radial spotlights (`#3B82F6` at `0.20` alpha vs `#F97316` at `0.18` alpha).
- **Corner A (Electric Blue)**: `#3B82F6` primary bar/border, `#60A5FA` score numerals, `#93C5FD` chip text.
- **Corner B (Blaze Orange)**: `#F97316` primary bar/border, `#FB923C` score numerals, `#FDBA74` chip text.
- **Championship Gold**: `#FACC15` for the central `VS` medallion, tug-of-war clash spark, and final `WINNER` seal.
- **Typography**: Heavy display sans (`Inter` 900) for contender names paired with `SFMono-Regular` for `0–100` benchmark scores.

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · Contender Slam & VS Medallion)**:
   - Slam `OPEN-SOURCE` and `CLOSED SAAS` contender cards inward from opposite sides (`stiffness: 240`) with a damped deterministic camera shake (`shake: 6 * exp(-dt*7)`) as the gold `VS` medallion pops at center.
2. **Beat 2 (4–8s · 4-Axis Tug-of-War Bars)**:
   - Animate 4 horizontal clash bars (`Cost Efficiency`, `Throughput`, `Data Privacy`, `Customization`) where proportional blue and orange segments push against a live golden spark line.
3. **Beat 3 (8–12s · Weighted Scorecard & Winner Stamp)**:
   - Roll final weighted totals (`93.8 / 100` vs `56.5`), expand the gold-trimmed Champion card, and slam the `WINNER` stamp.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Left vs Right contender cards separated by a `150px` central gutter housing the `VS` medallion in Beat 1; 4 compact `140px` tug-of-war rows in Beat 2; `58% / 38%` Winner vs Runner-Up split in Beat 3.
- **`9:16` (1080×1920)**:
  - Top vs Bottom contender cards (`h: 510px`) separated by a dedicated `130px` horizontal `VS` band in Beat 1; 4 tall `225px` tug-of-war cards in Beat 2; stacked Champion (`590px`) + Runner-Up (`340px`) cards in Beat 3.

## 5. Sound Cues
- `t=0.25s`: `impact` — contender slam & micro-shake
- `t=0.85s`: `pop` — central `VS` medallion lock
- `t=4.05s`: `whoosh` — tug-of-war board transition
- `t=5.10s`: `tick` — score counter lock-in
- `t=8.25s`: `stamp` — gold `WINNER` championship stamp

## 6. Determinism & QA Guardrails
- Keep tug-of-war scores (`left`, `right`) and category title (`center`) on a dedicated header baseline `36–60px` above the colored bar track so text never overlaps or crowds the clash spark.
- Drive impact shake via analytical decay (`Math.exp(-dt * 7)`) and micro-wobble via `Math.sin(t * 6 + i)` — zero `Math.random()`.
- Ensure both contender headlines (`OPEN-SOURCE`, `CLOSED SAAS`) fit within `cW - 84` (`maxWidth`) so long labels never cross into the central `VS` gutter.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `finance_drive`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

