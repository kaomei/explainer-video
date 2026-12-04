# 21 · Dusty Green Blackboard Professor (`chalkboard-lecture`)

## Visual DNA & Aesthetic Intent
Inspired by classic MIT / Caltech physics lecture halls and Richard Feynman's legendary blackboard derivations, `chalkboard-lecture` turns abstract equations and first-principles thought experiments into tactile, progressive chalk storytelling. Rather than rendering sterile digital vectors on a dark background, every line is built from multi-bristle dry calcium-carbonate passes (`drawChalkStroke`, `drawSketchCircle`) layered over a worn classroom green slate (`#173125`) complete with diagonal felt-eraser smudges, ghosted prior-lecture formulas, sunlit floating chalk dust motes, and a wooden chalk rail along the bottom edge.

## Color Palette & Material Roles
| Hex | Material Role | Usage |
| :--- | :--- | :--- |
| `#173125` | Classroom Green Slate | Primary blackboard surface with subtle center wear glow and darker slate corners |
| `#F8FAFC` | Calcium White Chalk | Primary headlines, Earth outline, mountain silhouette, and chalk professor |
| `#FDE047` | Golden Lecture Chalk | Hero orbital loop (`v = 7.8 km/s`), double underlines, lightbulb, and takeaway box |
| `#FDA4AF` | Rose Coral Chalk | Sub-orbital crash trajectory (`v = 4.0 km/s`), gravity pull vector `g`, and key results |
| `#7DD3FC` | Sky Blue Chalk | Intermediate arc (`v = 6.2 km/s`), tangential velocity vector `v`, and formula steps |

## Typography, Camera & Audio Direction
- **Primary Lecture Font**: `Georgia, "Times New Roman", serif` (`weight: 800` for chalk headlines and italic mathematical symbols).
- **Handwritten Margin Notes**: `"Marker Felt", "Comic Sans MS", Georgia, serif` (`weight: 600–700`) for informal board callouts.
- **Caption Preset**: `drawStyledCaptions(stage, t, CAPTIONS, "chalk_dust", { color: "#F8FAFC", accent: "#FDE047" })`.
- **Scene Cut Mode**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "iris", { color: "#0B1912", window: 0.24 })`.
- **Soundscape (`editorial_pulse`)**: Tactile `"paper"` chalk-on-slate scrapes, `"pop"` cannon fire, `"riser"` + `"ping"` on full orbit lock, and `"stamp"` + `"chime"` on final theorem box.

## 4-Act Short Film Choreography (20s Reference)
1. **Act 0 · Newton's Mountain Cannon Cold Open (`0.0s–5.0s`)**:
   - Progressive chalk script writes `"WHY ORBITS NEVER FALL"` underscored by a double golden chalk stroke.
   - Below, a hand-drawn chalk Earth with hatched night shading supports an exaggerated mountain summit and Newton's 1687 cannon firing a puff of dusty smoke.
   - A hand-sketched pointer arrow links `"Mt. Newton (1687)"` directly to the summit muzzle.
2. **Act 1 · Progressive Orbital Velocity Trial (`5.0s–10.0s`)**:
   - Three color-coded trajectories fire sequentially around the curved Earth:
     - `v = 4.0 km/s` (`#FDA4AF`) falls short and marks a chalk `×` on the crust.
     - `v = 6.2 km/s` (`#7DD3FC`) arcs halfway around the hemisphere before impact.
     - `v = 7.8 km/s` (`#FDE047`) closes a full 360° circular orbit with live tangential `v` and inward `g` vector arrows.
   - Three chalk-boxed velocity legend cards appear progressively alongside the globe.
3. **Act 2 · Chalk Professor & Gravitational Balance (`10.0s–15.0s`)**:
   - An animated chalk professor (`drawSketchCharacter` with `{ chalk: true, pose: "idea" }`) points toward a geometric `8 km` horizontal vs `5 m` drop diagram.
   - Beside the diagram, a hand-boxed derivation steps through `F = G·M·m / r²`, `m·v² / r = G·M·m / r²`, and `v = √(G·M / r) ≈ 7.8 km/s`.
4. **Act 3 · Double-Circled Golden Chalk Takeaway (`15.0s–20.0s`)**:
   - An orbiting mini-Earth emblem crowns a double-sketched golden chalk frame and pink loop seal.
   - Thesis lockup `"Orbit Is Falling — And Missing Earth."` anchors three chalk summary chips (`90 MIN PER ORBIT`, `ZERO ENGINE THRUST`, `PERPETUAL FREE FALL`).

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Pair visual diagrams on the left/center (`x: 0.37W–0.52W`) with stacked chalk legend callouts or derivation boxes on the right (`x: 0.56W–0.62W`), keeping all registered text above `y = 910` clear of the `"chalk_dust"` caption zone (`y ≈ 988`).
- **Portrait (`9:16`, `1080×1920`)**: Stack headline, orbital globe, and trajectory legend vertically inside `safe` margins (`y: 146..1560`), switching horizontal pill rows into vertical 3-pill stacks separated by `>= 62px`.
- Always pass explicit `maxWidth` on `stage.drawText` and keep stacked baselines separated by at least `1.55×` font size.

## Anti-Patterns (Strict Prohibitions)
- **Never** use `#070a12` dark SaaS UI cards, glossy gradients, or `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** use `Math.random()` or `Date.now()` for chalk jitter or dust particles—drive all roughness and floating motes through `createRng(seed)` and `noise2D`.
- **Never** draw static geometric circles with plain `ctx.arc` when `drawSketchCircle(..., { chalk: true })` can deliver authentic hand-drawn overshoot and bristle grain.
- **Never** crowd equations without clear line spacing—give fractional chalk expressions generous breathing room.

## Production Checklist & Readcheck Thresholds
- [ ] Duration set to `20` seconds with four balanced acts (`[0..5, 5..10, 10..15, 15..20]`) via `resolveScene(t, SCENES)`.
- [ ] Full narration string populated in `stage.meta.narration` and `editorial_pulse` assigned to `stage.meta.bgm`.
- [ ] Ten deterministic SFX cues (`paper`, `pop`, `whoosh`, `click`, `riser`, `ping`, `highlighter`, `stamp`, `chime`) registered in `EVENTS`.
- [ ] Zero calls to `Math.random()`, `Date.now()`, `stage.drawCaptions()`, or `stage.drawChapterRail()`.
- [ ] Verified with `node core/render/readcheck.mjs chalkboard-lecture --aspect both` (`passed: true` on `16:9` and `9:16`).
- [ ] Minimum pixel standard deviation `> 20` and motion frame delta `> 8` across sampled frames.
- [ ] All non-decorative text boxes maintain `>= 14px` viewport clearance and `< 0.32` overlap ratio.
