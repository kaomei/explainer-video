# 09 · Two-Tone Risograph Print Studio (`risograph-zine`)

## Visual DNA & Printmaking Craft
`risograph-zine` channels independent Tokyo and Brooklyn Risograph print studios, punk zines, and
tactile silkscreen poster art.
Rather than digital gradients or dark UI boxes, visuals are composed from separate soy-ink color plates
printed onto warm oatmeal rag paper using Canvas `globalCompositeOperation = "multiply"`.
Intentional `3px–5px` plate misregistration creates vibrant violet and vermilion third-color overprints
where Fluorescent Pink, Cobalt Blue, and Soy Yellow intersect.

## Assigned Palette & Ink Plates
- **Oatmeal Rag Paper (`#F2EAD8`)**:
  Uncoated fibrous printmaking stock rendered via `drawPaperBackground` with corner registration targets (`⊕`).
- **Fluorescent Pink (`#FF3366`)**:
  Primary warm Risograph stencil drum ink, halftone sun washes, and offset ghost typography.
- **Cobalt Blue (`#1D4ED8`)**:
  Secondary cool stencil ink, jagged paper-cutout collage waves, and vinyl/book linework.
- **Soy Yellow (`#FACC15`)**:
  Radiant underbase highlight plate for sunburst rays, poster blocks, and vinyl record labels.
- **Registration Black (`#18181B`)**:
  Heavy brutalist display type, stencil drum hardware, ink swatches, and `swiss_brutal` caption bars.

## Print Mechanics & Sound Design
- **Misregistration Helper**: Ghost ink plate offset `(+4px, +3px)` marked `decorative: true` under primary type.
- **Halftone Matrix**: `drawHalftoneDots` layered inside suns, poster backgrounds, and comparison cards.
- **Caption Preset**: `"swiss_brutal"` full-width brutalist ink bar with fluorescent pink tab.
- **Cut Transition**: `"shutter"` angled two-tone pink/cobalt press wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"kinetic_drums"` BGM paired with `"impact"`, `"shutter"`, `"whoosh"`, `"pop"`, and `"stamp"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Zine Cover Cutout Collage (`0.0s–5.0s`)**
   - Full-bleed zine cover (`ISSUE Nº 09`) with rotating Soy Yellow sunburst rays, a multiply-printed
     Fluorescent Pink halftone sun, and Cobalt `drawPaperCutout` waves.
   - Crowned by giant offset-printed headline `DITCH THE FEED.`
2. **Act 1 · Rolling Mechanical Printing Drum (`5.0s–10.0s`)**
   - A cylindrical Risograph stencil drum with rotating gear hub rolls across three creator-economy
     posters (`1.4% Social Reach`, `46% Direct Open`, `11× Superfan Value`), depositing fresh ink as it passes.
3. **Act 2 · Split Overprint Comparison (`10.0s–15.0s`)**
   - Pits `ALGORITHM RENT-SEEKING` (`45% PLATFORM TOLL`, pink/black locked funnel cage) against
     `DIRECT ZINE & VINYL CLUB` (`100% OWNED LIST`, spinning cobalt/yellow vinyl record + bound zine book).
4. **Act 3 · Collectible Zine Stamp & Manifesto Lockup (`15.0s–20.0s`)**
   - Collector's manifesto print (`EDITION 09/50`) with Bauhaus multiply plates, `OWN YOUR INK. OWN YOUR CROWD.`,
     three brutalist spec chips, and a pink `FIRST EDITION` rubber stamp slam.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Stencil drum rolls horizontally left-to-right across three vertical posters in Act 1; Act 2 comparison
  cards sit side-by-side; Act 3 chips align in a clean 3-column row.
- **Portrait (`1080×1920`)**:
  Vertical zine proportion; stencil drum rolls top-to-bottom down three stacked posters in Act 1;
  Act 2 panels and Act 3 chips stack cleanly above `y = H - 330`.
- Always mark offset ghost text passes with `decorative: true` so readcheck validates crisp primary bounds.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** use dark mode `#070a12` backdrops, soft SaaS drop-shadows, or 3D glossy renders.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
