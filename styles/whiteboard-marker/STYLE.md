# 22 · Fast Marker Sketch Storyteller (`whiteboard-marker`)

## Visual DNA & Aesthetic Intent
Modeled after Dan Roam's *Back of the Napkin* visual thinking and classic RSA Animate whiteboard films, `whiteboard-marker` delivers high-velocity business, product, and startup storytelling on a bright warm porcelain markerboard (`#FCFBF7`). Every diagram, character, arrow, and gear is drawn live with chisel-tip ink wobble (`drawMarkerStroke`, `drawSketchCircle`, `drawSketchCharacter`) accented by bold yellow/amber highlighter slashes (`drawHighlighter`), framed inside a subtle brushed-aluminum dry-erase board rim with resting colored markers.

## Color Palette & Material Roles
| Hex | Material Role | Usage |
| :--- | :--- | :--- |
| `#FCFBF7` | Porcelain Dry-Erase Board | Bright warm whiteboard canvas with subtle studio softbox sheen and dot grid |
| `#111827` | Carbon Chisel Marker | Primary ink outlines, character figures, boxes, and crisp hand-lettered headlines |
| `#EF4444` | Crimson Correction Marker | Tangled feature-creep spaghetti arrows, decisive giant `X` slash, and churn alerts |
| `#2563EB` | Cobalt Strategy Marker | Painkiller wedge geometry, primary flywheel gear, and compounding MRR curve |
| `#F59E0B` | Amber Highlighter Ink | Lightbulb spark, emphasis underlines, middle flywheel gear, and `$1M ARR` banner |

## Typography, Camera & Audio Direction
- **Marker Display Font**: `"Trebuchet MS", "Marker Felt", Inter, sans-serif` (`weight: 800–900` for bold dry-erase legibility).
- **Board Spatial Camera**: Uses `stage.useCamera({ x: camX, t })` in Act 1 to execute a clean horizontal whiteboard pan from the crossed-out feature mess to the fresh painkiller diagram.
- **Caption Preset**: `drawStyledCaptions(stage, t, CAPTIONS, "vox_paper", { accent: "#EF4444", highlight: "#FDE047", color: "#111827" })`.
- **Scene Cut Mode**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "paper", { color: "#F1ECE1", window: 0.21 })`.
- **Soundscape (`bento_warm`)**: Crisp `"highlighter"` sweeps, heavy `"stamp"` on the red `X`, `"whoosh"` board pan, mechanical `"click"` on flywheel gears, and `"impact"` + `"chime"` on `$1M ARR`.

## 4-Act Short Film Choreography (20s Reference)
1. **Act 0 · Feature Creep Chaos (`0.0s–5.0s`)**:
   - A confused founder (`pose: "confused"`) stands trapped in the center while six tangled crimson marker loops connect bloated feature boxes (`AI Chatbot v4?`, `Crypto SSO`, `8 Dashboards`, `Custom Themes`, `Plugin Store`, `Dark Mode #3`).
   - Top headline `"12 FEATURES NOBODY ASKED FOR"` sits over a yellow highlighter slash; bottom warning pill flags `"RESULT: $0 MRR · 94% USER CHURN"`.
2. **Act 1 · Decisive Red `X` & Camera Whip-Pan to Painkiller Wedge (`5.0s–10.0s`)**:
   - Two heavy crimson chisel strokes (`width: 16`) slam an `X` across the feature bloat on the left side of the board.
   - The virtual camera whip-pans right to reveal a lightbulb founder (`pose: "idea"`) sketching one razor-sharp cobalt Painkiller Wedge splitting `"URGENT PAIN"`.
3. **Act 2 · Interlocking Marker Flywheel Gears (`10.0s–15.0s`)**:
   - Three hand-drawn 12-tooth marker gears mesh in counter-rotating directions (`1. SOLVE 1 PAIN` CW → `2. WORD OF MOUTH` CCW → `3. COMPOUND MRR` CW).
   - Curved return arrows close the self-reinforcing referral loop beneath the gear train.
4. **Act 3 · Celebrating Founder & `$1M ARR` Ribbon (`15.0s–20.0s`)**:
   - A double-bordered marker banner highlighted in warm amber proclaims `"$1M ARR · ZERO BLOAT"`.
   - Below, a celebrating founder (`pose: "celebrate"`) waves beside three highlighted execution rules and an upward cobalt hockey-stick ARR curve.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Spread tangled feature cards symmetrically left/right of the founder in Act 0, arrange the 3 meshed gears horizontally across center stage in Act 2, and keep bottom checklist badges above `y = 905` clear of `"vox_paper"` captions (`y ≈ 988`).
- **Portrait (`9:16`, `1080×1920`)**: Arrange feature bloat cards in two 3-row columns flanking the founder, cascade the 3 meshed gears diagonally down the vertical safe area (`y: 630..1250`) with alternating side callouts, and stack final checklist items vertically (`92px` spacing).
- During horizontal camera whip-pans (`useCamera`), fade outgoing text alpha below `0.35` before it nears the viewport edge and fade incoming text in once inside `safe` bounds.

## Anti-Patterns (Strict Prohibitions)
- **Never** render dark-mode neon cards, glassmorphism panels, or `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** use `Math.random()` or `Date.now()`—all stroke wobble and spark lines must be seeded deterministically.
- **Never** leave whiteboard scenes static after stroke completion—keep characters bobbing, gears meshing, and highlighter sweeps breathing.
- **Never** allow adjacent gear labels to collide in `9:16` portrait mode—alternate label columns cleanly opposite each gear center.

## Production Checklist & Readcheck Thresholds
- [ ] Duration set to `20` seconds with four distinct acts (`[0..5, 5..10, 10..15, 15..20]`) via `resolveScene(t, SCENES)`.
- [ ] Full narration string populated in `stage.meta.narration` and `bento_warm` assigned to `stage.meta.bgm`.
- [ ] Ten deterministic SFX cues (`highlighter`, `pop`, `paper`, `stamp`, `whoosh`, `ping`, `click`, `impact`, `chime`) registered in `EVENTS`.
- [ ] Zero calls to `Math.random()`, `Date.now()`, `stage.drawCaptions()`, or `stage.drawChapterRail()`.
- [ ] Verified with `node core/render/readcheck.mjs whiteboard-marker --aspect both` (`passed: true` on `16:9` and `9:16`).
- [ ] Minimum pixel standard deviation `> 20` and motion frame delta `> 8` across sampled frames.
- [ ] Outgoing whip-pan labels fade cleanly before crossing viewport bounds (`14px` margin).
