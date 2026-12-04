# 24 · Botanical & Architectural Watercolor (`watercolor-journal`)

## Visual DNA & Aesthetic Intent
Inspired by 19th-century naturalist field notebooks, architectural travelogue sketchbooks, and botanical herbarium plates, `watercolor-journal` pairs tactile cold-press cotton paper (`drawPaperBackground` on `#FAF5EB`) with translucent wet-on-wet pigment blooms (`drawWatercolorWash`) and fine dark-indigo/sepia fountain-pen nib strokes (`drawMarkerStroke` at `1.8px–3.0px`). Washes breathe and expand organically before crisp ink contours, botanical veins, and handwritten field annotations lock the scientific story into focus.

## Color Palette & Material Roles
| Hex | Material Role | Usage |
| :--- | :--- | :--- |
| `#FAF5EB` | 300gsm Cold-Press Cotton | Warm archival watercolor paper sheet with painter's masking-tape margin |
| `#264653` | Deep Pine Fountain Ink | Nib outlines, tree trunks, botanical veins, specimen borders, and serif titles |
| `#E76F51` | Burnt Sienna Pigment | Terracotta washes, Mediterranean oak foliage, and subterranean soil strata |
| `#2A9D8F` | Verdigris Botanical Teal | Canopy washes, macro leaf lamina, fungal hyphae, and transpiration droplets |
| `#E9C46A` | Raw Ochre Gold Wash | Sunlit pigment blooms and glowing subterranean nutrient pulses along roots |

## Typography, Nib Linework & Audio Direction
- **Editorial Herbarium Font**: `Georgia, "Palatino Linotype", "Book Antiqua", serif` (`style: "italic"` for botanical titles and field observations; tracked uppercase for plate headers).
- **Fountain-Pen Nib Discipline**: Keep ink line weights delicate (`1.5px` inner rules, `2.3px` specimen contours, `3.0px` soil horizon) with subtle hand wobble (`0.85`).
- **Caption Preset**: `drawStyledCaptions(stage, t, CAPTIONS, "minimal_whisper", { color: "#1E293B" })`.
- **Scene Cut Mode**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "paper", { color: "#FAF5EB", window: 0.24 })`.
- **Soundscape (`minimal_zen`)**: Soft `"paper"` page turns, `"highlighter"` brush blooms, gentle `"ping"` + `"chime"` on subterranean nutrient pulses, and `"pop"` on water-cycle droplets.

## 4-Act Short Film Choreography (20s Reference)
1. **Act 0 · Blooming Washes & Fountain-Pen Title Script (`0.0s–5.0s`)**:
   - Verdigris teal (`#2A9D8F`), burnt sienna (`#E76F51`), and raw ochre (`#E9C46A`) watercolor washes bloom radially across the cotton sheet.
   - Symmetrical ink botanical sprigs flank a hand-ruled specimen plate (`"The Hidden Wood-Wide Web"`).
2. **Act 1 · Forest Cross-Section & Underground Mycorrhizal Network (`5.0s–10.0s`)**:
   - Above a painted sienna soil horizon stand three watercolor-and-ink trees (`Young Sapling`, `Mother Hub Tree`, `Stressed Neighbor`).
   - Below ground, quadratic root and fungal hyphae bridges carry glowing golden nutrient pulses (`#E9C46A` / `#F59E0B`) outward from the central Mother Tree.
3. **Act 2 · Macro Botanical Leaf & Water-Cycle Loupe Study (`10.0s–15.0s`)**:
   - Specimen A renders a large veined verdigris watercolor leaf with midrib and seven lateral vein pairs.
   - Specimen B renders a circular ink field-loupe showcasing rising transpiration droplets alongside three structured field notes (`FIG. A`, `FIG. B`, `FIG. C`).
4. **Act 3 · Framed Naturalist Herbarium Spread (`15.0s–20.0s`)**:
   - A double-ruled fountain-pen specimen border, four painted watercolor swatch squares, and corner sprigs frame `"Forests Thrive As One Network, Never As Isolated Trees."`

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Span the three trees horizontally (`0.23W`, `0.50W`, `0.77W`) with 3-column root captions below in Act 1; place the macro leaf on the left (`0.29W`) and loupe + field notes on the right (`0.50W–0.67W`) in Act 2, keeping all text above `y = 905`.
- **Portrait (`9:16`, `1080×1920`)**: Place the soil horizon at `0.44H` with single-column stacked root notes below (`y: 1140..1360`) in Act 1, pair leaf (`0.34W`) and loupe (`0.72W`) above stacked field notes (`0.56H..0.72H`) in Act 2, and stack final specimen chips vertically (`62px` step).
- Always pass `{ color: "#1E293B" }` to `"minimal_whisper"` captions so subtitles maintain high contrast against `#FAF5EB` cotton paper.

## Anti-Patterns (Strict Prohibitions)
- **Never** use opaque flat fills where layered translucent `drawWatercolorWash` blooms create authentic wet-edge pigment depth.
- **Never** leave white/light caption defaults on `#FAF5EB` cotton paper—always enforce dark charcoal/sepia `#1E293B` text contrast.
- **Never** use `Math.random()`, `Date.now()`, `stage.drawCaptions`, or `stage.drawChapterRail`.
- **Never** draw thick heavy cartoon outlines (`> 5px`)—preserve delicate architectural/botanical fountain-pen line weights.

## Production Checklist & Readcheck Thresholds
- [ ] Duration set to `20` seconds with four distinct acts (`[0..5, 5..10, 10..15, 15..20]`) via `resolveScene(t, SCENES)`.
- [ ] Dark sepia/slate contrast (`{ color: "#1E293B" }`) passed explicitly to `"minimal_whisper"` captions.
- [ ] Full narration string populated in `stage.meta.narration` and `minimal_zen` assigned to `stage.meta.bgm`.
- [ ] Nine deterministic SFX cues (`paper`, `highlighter`, `ping`, `chime`, `pop`) registered in `EVENTS`.
- [ ] Zero calls to `Math.random()`, `Date.now()`, `stage.drawCaptions()`, or `stage.drawChapterRail()`.
- [ ] Verified with `node core/render/readcheck.mjs watercolor-journal --aspect both` (`passed: true` on `16:9` and `9:16`).
- [ ] Minimum pixel standard deviation `> 20` and smooth wet-wash motion variance across sampled frames.
