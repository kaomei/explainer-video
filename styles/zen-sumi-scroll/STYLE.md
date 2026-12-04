# 25 · Sumi Ink & Gold Kintsugi Scroll (`zen-sumi-scroll`)

## Visual DNA & Aesthetic Intent
Rooted in East Asian *Sumi-e* monochrome ink wash painting, classical *Shan-Shui* handscrolls (`手卷`), and Japanese *Kintsugi* (`金継ぎ`) golden lacquer joinery, `zen-sumi-scroll` elevates philosophical, cultural, and resilience storytelling onto aged Xuan rice paper (`#EFE7D4`). Generous negative space (*Ma* / 留白) balances multi-filament dry-brush strokes (*Feibai* / 飞白), misty mountain washes, carved vermilion cinnabar seals (`印`), and luminous molten-gold veins (`#F59E0B` / `#D97706`) that heal fractured stoneware stronger than before.

## Color Palette & Material Roles
| Hex | Material Role | Usage |
| :--- | :--- | :--- |
| `#EFE7D4` | Aged Xuan Rice Paper | Warm fiber-flecked handscroll ground and misty mountain vapor bands |
| `#1C1917` | Dense Pine-Soot Sumi | Ensō brush head, foreground cliffs, skiff hull, stoneware bowl, and serif ink |
| `#B91C1C` | Cinnabar Vermilion Paste | Carved square Hanko seal (`印`) and scroll section headers |
| `#D97706` | Urushi Gold Lacquer | Kintsugi seam under-glow, `1 : 1.618` proportion rules, and floating gold dust |
| `#57534E` | Diluted Wash Sumi | Distant misty mountain silhouettes, water ripples, and contemplative subtitles |

## Brushwork, Scroll Camera & Audio Direction
- **Calligraphic Serif Font**: `Georgia, "Songti SC", "Times New Roman", serif` with poised letter-spacing and balanced vertical hierarchy.
- **Multi-Filament Dry-Brush Ensō**: Render 15 parallel brush bristles that taper and skip deterministically (`noise2D`) in the final third of the `325°` sweep to produce authentic *Feibai* ("flying white") texture.
- **Caption Preset**: `drawStyledCaptions(stage, t, CAPTIONS, "minimal_whisper", { color: "#1C1917" })`.
- **Scene Cut Mode**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "paper", { color: "#E7DEC8", window: 0.24 })`.
- **Soundscape (`docu_drone`)**: Expressive `"whoosh"` brush sweeps, crisp `"stamp"` on vermilion Hanko seals, ceramic `"click"` + `"riser"` + `"chime"` as liquid gold heals the bowl.

## 4-Act Short Film Choreography (20s Reference)
1. **Act 0 · Sweeping Sumi-Ink Ensō & Vermilion Seal (`0.0s–5.0s`)**:
   - Fifteen parallel brush filaments sweep an unclosed *Ensō* circle across Xuan paper around `"IMPERFECTION / Is Where Strength Enters"`.
   - At `t = 1.85s`, a carved vermilion seal (`印`, `#B91C1C`) stamps cleanly at the lower-right arc.
2. **Act 1 · Horizontal Shan-Shui Scroll Camera Pan (`5.0s–10.0s`)**:
   - Silk brocade mounting borders frame a horizontal `useCamera` glide across layered misty sumi-ink mountain ridges, flying ink cranes, and a solitary bamboo-hat boatman on rippling negative-space water.
   - Screen-space calligraphy header `"Yield Like Mist, Endure Like Stone"` anchors the upper sky.
3. **Act 2 · Stoneware Bowl Healed with Liquid Gold Kintsugi (`10.0s–15.0s`)**:
   - Beneath `"Antifragile Systems Grow Stronger Where They Break"`, separated halves of a dark stoneware *Chawan* tea bowl draw together.
   - Five branching Kintsugi seams heal progressively in three passes: `#D97706` lacquer halo, `#F59E0B` molten gold vein, and `#FEF08A` specular core.
4. **Act 3 · Balanced Calligraphy Frame & Golden Ratio Seal (`15.0s–20.0s`)**:
   - A sumi-ink scroll frame subdivided by `1 : 1.618` golden-ratio dashed hairlines and a gold-mended mini-Ensō locks in `"Honor Every Scar In Liquid Gold."` with three Zen pillars and the master vermilion seal.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Extend mountain scroll layers `-450px` to `W + 450px` for seamless horizontal camera travel; frame the stoneware tea bowl in center (`y ≈ 0.52H`) with subtitle notes above `y = 905`.
- **Portrait (`9:16`, `1080×1920`)**: Center the Ensō and tea bowl in the middle vertical third (`0.48H`), render scroll headlines outside `useCamera` (`safe.top + 50`) so horizontal mountain pans never clip text, and stack final Zen chips vertically (`60px` step).
- Always pass `{ color: "#1C1917" }` to `drawStyledCaptions(stage, t, CAPTIONS, "minimal_whisper", ...)` for crisp legibility over `#EFE7D4` Xuan rice paper.

## Anti-Patterns (Strict Prohibitions)
- **Never** clutter negative space (*Ma*) with SaaS dashboard widgets, neon glows, or `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** draw uniform solid-stroke circles for the Ensō—always render multi-bristle taper and dry-brush gaps.
- **Never** use `Math.random()` or `Date.now()`—drive bristle skip, mountain ridges, and gold motes deterministically.
- **Never** let the vermilion seal overlap body typography—reserve quiet corner space and mark seal glyphs with `role: "stamp"`.

## Production Checklist & Readcheck Thresholds
- [ ] Duration set to `20` seconds with four distinct acts (`[0..5, 5..10, 10..15, 15..20]`) via `resolveScene(t, SCENES)`.
- [ ] Sumi-ink contrast (`{ color: "#1C1917" }`) passed explicitly to `"minimal_whisper"` captions over `#EFE7D4` Xuan paper.
- [ ] Full narration string populated in `stage.meta.narration` and `docu_drone` assigned to `stage.meta.bgm`.
- [ ] Ten deterministic SFX cues (`whoosh`, `stamp`, `paper`, `click`, `riser`, `chime`) registered in `EVENTS`.
- [ ] Zero calls to `Math.random()`, `Date.now()`, `stage.drawCaptions()`, or `stage.drawChapterRail()`.
- [ ] Verified with `node core/render/readcheck.mjs zen-sumi-scroll --aspect both` (`passed: true` on `16:9` and `9:16`).
- [ ] Vermilion Hanko seal glyphs marked `role: "stamp"` and isolated inside generous negative space.
