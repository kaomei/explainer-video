# 42 · Three.js 3D Hardcover Book & Takeaways (`book-3d-summary`)

## Visual DNA & Editorial Premise
`book-3d-summary` transforms classic non-fiction summaries, author book trailers, and reading-club breakdowns into a tactile, sunlit 3D studio film.
Set inside a warm sunlit library studio (`#F4EDE2` -> `#E4D7C3` radial backdrop), a procedural **Three.js 3D Hardcover Book** bound in deep Royal Indigo (`#1E3A8A`) with embossed gold-foil cover art (`#F59E0B`) rotates under soft directional key lighting before swinging open on a physically accurate spine hinge (`coverPivot`).

Inside the open creamy 3D page block, a live `CanvasTexture` drives an animated golden highlighter sweep right across `"Chapter I: Specific Knowledge"`, followed by three crisp golden takeaway cards levitating out of the open spread.

## Palette & Tactile Materials
- **Sunlit Library Parchment (`#F4EDE2`)**:
  Warm radial studio backdrop (`#FFFDF8 -> #F4EDE2 -> #E4D7C3`), travertine reading plinth, and floating sunlit dust motes.
- **Royal Indigo Buckram (`#1E3A8A`)**:
  3D hardcover back board, rounded spine, and hinged front cover with subtle cloth/leather PBR roughness.
- **Embossed Gold Foil (`#F59E0B`)**:
  Foil-stamped cover medallion, spine bands, live page highlighter sweep, and shutter transition bars.
- **Archival Obsidian Ink (`#0F172A`)**:
  Monumental hero headlines, interior serif page typography, summary dossier cards, and `"swiss_brutal"` caption bar.
- **Compounding Emerald (`#10B981`)**:
  Verified takeaway accents, margin proof badges, and leverage growth bars.

## Typography, Captions & Audio Design
- **Display & Book Typography**:
  `56px–66px` bold editorial headlines paired with classic `Georgia / Times` serif book interiors and crisp tabular numerals.
- **Caption Preset**:
  `"swiss_brutal"` (`bg: "#0F172A"`, `accent: "#F59E0B"`, `color: "#FAF7F2"`) providing authoritative contrast over the warm sunlit backdrop.
- **Cut Transition**:
  `"shutter"` angled gold-and-indigo wipe at `[5.0, 10.0, 15.0]`.
- **Soundtrack & Foley**:
  `"bento_warm"` BGM paired with `"whoosh"`, `"shutter"`, `"highlighter"`, `"pop"`, and `"chime"` cues.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Closed Gold-Foil 3D Hardcover Reveal (`0.0s–5.0s`)**
   - The closed Royal Indigo hardcover (`THE ALMANACK OF LEVERAGE · TIMELESS MENTAL MODELS`) rotates heroically above a sunlit plinth, flanked by editorial dossier callouts.
2. **Act 1 · Spine-Hinged Cover Open & Live Highlighter (`5.0s–10.0s`)**
   - `coverPivot.rotation.y` swings open from `0` to `-2.55 rad` as the camera tilts over the creamy double-page spread while golden highlighter sweeps across `"Chapter I: Specific Knowledge"`.
3. **Act 2 · Three Levitating Golden Takeaway Cards (`10.0s–15.0s`)**
   - Golden light beams rise from the open 3D book to levitate three structured takeaway cards (`01 · Own Equity`, `02 · Code & Media`, `03 · Compounding Trust`).
4. **Act 3 · Prestigious Open-Book & 3-Law Summary Lockup (`15.0s–20.0s`)**
   - Angled hero open-book framing paired with a Royal-Navy & Gold summary dossier locking all three takeaways into one shareable poster frame.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Flanking metadata cards in Act 0; horizontal 3-card levitating row (`y = 208..452`) above the open 3D book in Act 2; split Left-3D-Book + Right-Summary-Dossier in Act 3.
- **Portrait (`1080×1920`)**:
  Pull `camera.z` back (`+3.4` units) so the wide `-2.55 rad` open spread fits cleanly inside `1080px` width; stack the 3 levitating takeaway cards above the open book in Act 2 and lock the summary dossier cleanly above captions in Act 3.

## Verification & Quality Checklist
- Closed Royal-Indigo & Gold-Foil hardcover rotates cleanly in Act 0 (`0s–5s`) with zero geometry clipping.
- Spine-hinged `coverPivot.rotation.y` opens smoothly to `-2.55 rad` in Act 1 while interior yellow highlighter sweeps `"Chapter I: Specific Knowledge"`.
- Three golden takeaway cards (`01 · Own Equity`, `02 · Code & Media`, `03 · Compounding Trust`) levitate in Act 2 and lock into a crisp summary dossier in Act 3.
- Verified zero text collisions and `minPixelStd > 80` across both `16:9` and `9:16`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** pivot the front cover around its center—always hinge `coverPivot` along the front-left spine edge `(0, 0, +thickness / 2)` so `-2.55 rad` opens outward without intersecting the page block.
- **NEVER** use dark void backgrounds—keep the studio bright, warm (`#F4EDE2`), and high-contrast throughout all 4 acts.
- **NEVER** use `Math.random()` or `Date.now()`—all dust motes and spring curves must be 100% deterministic.
