# 38 · 1984 Macintosh 1-Bit Dither Desktop (`mac-classic-1bit`)

## Visual DNA & Aesthetic Intent
Created for **UI/UX design essays, software minimalism manifestos, computing history explainers, and indie maker stories**, this style celebrates the 1984 Macintosh System 1.0 / MacPaint graphical user interface pioneered by Bill Atkinson and Susan Kare.
Every element honors strict 1-bit monochrome bitmap discipline: warm phosphor-beige `#FAF9F5` and `#D8D5CC` checkerboard dither patterns, pure `#141414` pixel ink, `6`-line pinstriped window title bars with square close boxes, hard `6px` drop shadows (zero Gaussian blur), expanding `ZoomRect` window animations, and a crisp pixel arrow cursor.

Core visual signatures:
- **1-Bit Checkerboard Desktop (`#D8D5CC` / `#52525B`)**: Crisp `2×2` pixel checkerboard dither substrate framed inside a rounded 1984 compact CRT bezel with top System 1 menu bar (`File  Edit  View  Special`).
- **Authentic System 1.0 Chrome**: Pinstriped title bars, `[□]` close boxes, double-bordered modal alert dialogs, dithered scrollbars, and inverting black/white button clicks.
- **Tactile Bitmap Iconography**: Blocky integer-grid pixel art for `Ideas.paint`, the MacPaint 12-tool palette, Lightbulb-to-Bicycle diagram, Alert Speech icon, and Happy Mac computer.

## Palette & 1-Bit Roles
| Token | Hex | Classic Desktop Role |
| :--- | :--- | :--- |
| **CRT Warm Gray** | `#D8D5CC` | Base desktop checkerboard tone and dithered scrollbar tracks. |
| **1-Bit Ink Black** | `#141414` | All window borders, pinstripes, hard drop shadows, pixel art, and typography. |
| **Phosphor Cream** | `#FAF9F5` | Menu bar, MacPaint canvas interior, alert dialog fill, and `rpg_pixel` caption card. |
| **Dither Charcoal** | `#52525B` | Checkerboard dither stipple and secondary tool-grid dividers. |
| **Click Spark Red** | `#EF4444` | Sparse double-click cursor burst and `[ OK ]` confirmation pulse accent. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Desktop Double-Click & `ZoomRects` Launch (`0.0s–5.0s`)**
   - Pixel arrow cursor glides across the checkerboard desktop to `Ideas.paint`, double-clicks with an inverted 1-bit flash, and expands dotted `ZoomRect` frames into a classic pinstriped window.
2. **Act II · MacPaint Lightbulb & Bicycle-for-the-Mind (`5.0s–10.0s`)**
   - Inside MacPaint (complete with 2-column pixel tool palette and pattern swatches), the pencil cursor sketches a 1-bit pixel Lightbulb linked to a spoked `"Bicycle for the Mind"` diagram.
3. **Act III · Cascading `128 KB` System Alert Dialogs (`10.0s–15.0s`)**
   - Cascading double-bordered System 1 alert boxes culminate in `"Memory: 128 KB — Ship Anyway?"`; the cursor moves to the bold default `[ OK ]` button and clicks to invert and ship.
4. **Act IV · Smiling Classic Computer & Thesis Window (`15.0s–20.0s`)**
   - Hero pinstriped window displays the smiling pixel-art classic computer icon alongside `"Constraints Breed Genius."` and monochrome bitmap spec badges.

## Typography, Audio & Cinema Grammar
- **Typography**: Crisp monospace/bitmap-inspired bold grotesque (`ui-monospace, "Courier New", Menlo`) and clean geometric headlines in solid `#141414`.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "rpg_pixel", { bg: "#FAF9F5", color: "#141414", accent: "#141414" })` — authentic 1-bit double-bordered dialog caption box.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "iris", { color: "#141414" })`.
- **Audio**: `"bento_warm"` tactile pulse paired with `"click"`, `"pop"`, `"type_tick"`, `"whoosh"`, and `"chime"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Mount the top menu bar inside safe viewport margins (`y >= 24`) and mark menu chrome (`File Edit View Special`) `decorative: true`.
- In Act II (`MacPaint`), place the tool palette on the left in `16:9` and as a compact horizontal tool strip above the canvas in `9:16` so the Lightbulb-to-Bicycle diagram stays wide and legible.
- Keep all windows and dialog buttons strictly above `H - 325` (`9:16`) and `H - 155` (`16:9`).

## Anti-Patterns (Strictly Forbidden)
- **Never** use soft drop-shadow blurs (`shadowBlur > 0`) or translucent glass gradients—all shadows must be crisp `1-bit` solid `#141414` pixel offsets!
- **Never** call `stage.drawCaptions` or `stage.drawChapterRail`, and **never** use `Math.random()`.

## Verification Checklist
- Run `node core/render/readcheck.mjs mac-classic-1bit --aspect both` and verify `passed: true` on both `16:9` and `9:16`.
- Confirm `4×4` checkerboard dither `createPattern` fills the rounded CRT desktop uniformly at both `1920×1080` and `1080×1920`.
- Confirm Act I cursor double-click triggers dotted `ZoomRects` before springing open the `Ideas.paint` pinstriped window.
- Confirm Act II MacPaint tool palette highlights the Pencil icon (`✎`) in inverted `#141414` while drawing the Bicycle diagram.
- Confirm Act III cascading System 1.0 alert headers maintain `76px` vertical separation with zero hidden bounding-box collisions.
- Confirm `[ OK ]` default button renders double-ring System 1.0 borders and inverts to `#141414` fill upon cursor click.
- Confirm `"rpg_pixel"` captions receive `{ bg: "#FAF9F5", color: "#141414", accent: "#141414" }` for authentic 1-bit monochrome framing.
