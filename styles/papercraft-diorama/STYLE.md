# 23 · Multi-Layer Cut-Paper Stop Motion (`papercraft-diorama`)

## Visual DNA & Aesthetic Intent
Inspired by handcrafted shadow-box paper theaters, Laika miniatures, and tactile editorial cut-paper animations, `papercraft-diorama` builds every frame out of physical construction-paper planes (`drawPaperCutout`) with deep ambient elevation shadows and crisp white cut-edge highlights. Crucially, all motion is quantized to an authentic **12fps stop-motion frame cadence** (`Math.floor(t * 12) / 12`), giving rising suns, hanging string-clouds, scalloped ocean waves, lightning bolts, and folded origami sails an unmistakable handmade tabletop charm.

## Color Palette & Material Roles
| Hex | Material Role | Usage |
| :--- | :--- | :--- |
| `#FEF3C7` | Sunlit Craft Cardstock | Warm dawn/harbor sky backdrop, origami sail facets, and pleated banner plaque |
| `#FB923C` | Terracotta Craft Paper | Rising sun halos, mid-ground mountain ridges, and warm harbor sunset glow |
| `#E11D48` | Crimson Origami Paper | Origami boat hull, lighthouse stripes, ribbon tails, and foothill accents |
| `#1D4ED8` | Cobalt Ocean Cardstock | Scalloped mid-ocean wave layers and deep mountain silhouettes |
| `#0F172A` | Midnight Shadow Slate | Foreground silhouettes, storm sky backdrop, shadow tint, and bold typography |

## Stop-Motion Timing, Typography & Audio Direction
- **12fps Stepped Clock**: Quantize scene time via `const ts = Math.floor(t * 12) / 12;` so every wave shift, boat pitch, cloud sway, and camera micro-jitter holds discrete stop-motion frames.
- **Craft Editorial Typography**: `Georgia, "Times New Roman", serif` (`weight: 900`) mounted on swallowtail cut-paper plaques (`#FFFBEB` with `#E11D48` / `#1D4ED8` ribbons) or bold stroked cinema titles.
- **Caption Preset**: `drawStyledCaptions(stage, t, CAPTIONS, "cinema_yellow", { color: "#FFE45E" })`.
- **Scene Cut Mode**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "paper", { color: "#FEF3C7", window: 0.22 })`.
- **Soundscape (`kinetic_drums`)**: Tactile `"paper"` unfolds on every act cut, `"whoosh"` ocean wind, `"impact"` + `"sub_hit"` on lightning strikes, and warm `"chime"` at harbor arrival.

## 4-Act Short Film Choreography (20s Reference)
1. **Act 0 · Unfolding Terracotta & Indigo Mountains (`0.0s–5.0s`)**:
   - Three concentric golden paper sun discs rise behind **6 stacked mountain cutout layers** (`#FDBA74`, `#FB923C`, `#E11D48`, `#2563EB`, `#1D4ED8`, `#0F172A`).
   - Puffy cream paper clouds bob gently on visible vertical craft threads beneath the `"Every Venture Starts Small"` swallowtail plaque.
2. **Act 1 · Origami Sailboat on 4 Scalloped Wave Layers (`5.0s–10.0s`)**:
   - Four scalloped construction-paper ocean wave layers glide in opposing horizontal parallax directions (`elevation: 14..28`).
   - Nested between Wave Layers 2 and 3, a multi-faceted crimson-and-cream origami sailboat pitches dynamically across the sea.
3. **Act 2 · Paper Storm, Jagged Lightning & Lighthouse Sweep (`10.0s–15.0s`)**:
   - Dark slate-purple storm clouds overhang tossing cobalt waves as a jagged yellow paper lightning bolt (`#FDE047`) flashes on storm beats.
   - On the cliffside, a crimson-striped paper lighthouse sweeps a warm translucent golden paper beam across the origami boat.
4. **Act 3 · Calm Golden Harbor & Pleated Paper Banner (`15.0s–20.0s`)**:
   - Warm sunset discs illuminate calm harbor ripples as the sailboat glides peacefully into port.
   - A 3-part pleated construction-paper ribbon plaque unfolds `"Built To Weather Every Cycle."` above three craft badges.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Span mountain ridges and scalloped wave strips `-120px` to `W + 120px` to allow horizontal parallax without exposing canvas edges; frame lighthouse at `0.80W` and boat at `0.36W`.
- **Portrait (`9:16`, `1080×1920`)**: Place ocean wave bands in the lower half (`0.56H–1.0H`) while framing swallowtail plaques, storm lightning, and harbor badges in the upper safe zone (`y: 150..850`), ensuring dark `#0F172A` foreground waves sit cleanly behind `"cinema_yellow"` captions (`y ≈ 1665`).
- Always pass `maxWidth` on `stage.drawText` and stack final craft pills vertically (`58px` step) in `9:16`.

## Anti-Patterns (Strict Prohibitions)
- **Never** animate at smooth 60fps spline curves without quantizing object motion to `ts = Math.floor(t * 12) / 12`—stop-motion frame holds are essential to the papercraft illusion.
- **Never** draw flat unshadowed polygons—always route layered shapes through `drawPaperCutout` with progressive `elevation` values (`10` to `30`) so depth planes separate physically.
- **Never** use `Math.random()`, `Date.now()`, `stage.drawCaptions`, or `stage.drawChapterRail`.
- **Never** place dark unstroked text directly over dark storm skies—mount titles on cream paper plaques or apply crisp outline contrast.

## Production Checklist & Readcheck Thresholds
- [ ] Duration set to `20` seconds with four distinct acts (`[0..5, 5..10, 10..15, 15..20]`) via `resolveScene(t, SCENES)`.
- [ ] Quantized 12fps stop-motion clock (`Math.floor(t * 12) / 12`) applied across clouds, waves, boat, lightning, and lighthouse beam.
- [ ] Full narration string populated in `stage.meta.narration` and `kinetic_drums` assigned to `stage.meta.bgm`.
- [ ] Nine deterministic SFX cues (`paper`, `pop`, `whoosh`, `impact`, `sub_hit`, `chime`) registered in `EVENTS`.
- [ ] Zero calls to `Math.random()`, `Date.now()`, `stage.drawCaptions()`, or `stage.drawChapterRail()`.
- [ ] Verified with `node core/render/readcheck.mjs papercraft-diorama --aspect both` (`passed: true` on `16:9` and `9:16`).
- [ ] Minimum pixel standard deviation `> 30` and high stop-motion frame delta across acts.
