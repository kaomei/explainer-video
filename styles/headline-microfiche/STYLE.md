# 10 · Archival Newspaper & Optical Loupe (`headline-microfiche`)

## Visual DNA & Historical Perspective
`headline-microfiche` brings museum-grade archival authority to technology history, market cycles, and
paradigm-shift essays.
Set atop a warm sepia microfiche inspection table with brass millimeter calibration ticks, stories unfold
through physical century-old newspaper clippings, a sweeping `1.55×` optical glass loupe with real Canvas
clip refraction, fountain-pen ink S-curves, and hand-underlined pull-quote verdicts.

## Assigned Palette & Archival Materials
- **Sepia Press Table (`#E5DCC5`)**:
  Warm aged cotton desk surface (`drawPaperBackground`) framed by brass microfiche ruler ticks.
- **Iron-Gall Ink (`#1C1917`)**:
  Crisp century serif mastheads, fountain-pen adoption curves, and turned-wood magnifier handle.
- **Editorial Crimson (`#B91C1C`)**:
  Moral-panic waves, magnified hidden highlights, fountain-ink underlines, and `VERIFIED ARCHIVE` seals.
- **Turned Brass (`#CA8A04`)**:
  Optical magnifying bezel rim, folio corner brackets, broadsheet borders, and milestone rings.
- **Rag Newsprint (`#FAF5EB`)**:
  Cream historic newspaper front pages, specimen sheets, and torn archival pull-quote cards.

## Optical Engineering & Sound Design
- **Optical Loupe (`ctx.clip()`)**: Circular clipping path scaling underlying broadsheet geometry by `1.55×`,
  revealing hidden crimson highlight bars beneath a curved white specular reflection arc and brass bezel.
- **Caption Preset**: `"cinema_yellow"` warm archival documentary subtitles.
- **Cut Transition**: `"flash"` microfiche bulb flash at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"editorial_pulse"` BGM with `"impact"`, `"paper"`, `"shutter"`, `"highlighter"`, and `"stamp"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Historic Front-Page Cascade (`0.0s–5.0s`)**
   - Four historic newspaper front pages (`1880 ELECTRICITY PANIC`, `1995 INTERNET FAD`,
     `2007 SMARTPHONE TOY`, `2026 AI AGENTS`) cascade-slam onto the press table in a 2×2 grid.
2. **Act 1 · 1.55× Optical Magnifying Glass Loupe (`5.0s–10.0s`)**
   - A brass-rimmed optical magnifying glass sweeps smoothly across a three-band archival specimen sheet.
   - Inside the circular lens, text and hidden crimson marginalia refract at `1.55×` scale with glass glare.
3. **Act 2 · Fountain-Ink Hype vs. Adoption S-Curve (`10.0s–15.0s`)**
   - On ruled rag parchment, a crimson Moral-Panic wave spikes early and subsides while a bold iron-gall
     Adoption S-curve compounds steeply (`45 YRS -> 14 YRS -> 7 YRS -> <4 YRS`).
4. **Act 3 · Red-Underlined Archival Pull-Quote Verdict (`15.0s–20.0s`)**
   - Torn rag clipping framed by brass corner brackets delivers `"Pessimism Sounds Smart. Compounding Builds History."`
   - Live progressive crimson & brass double underlines sweep beneath the thesis before `VERIFIED ARCHIVE` stamps.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Wide 2×2 front-page grid in Act 0; expansive horizontal specimen sheet for the `168px`-radius loupe
  in Act 1; wide parchment S-curve in Act 2.
- **Portrait (`1080×1920`)**:
  Balanced 2×2 broadsheet cards sized to `safe.w`; tall specimen sheet for the `148px`-radius loupe;
  Act 3 verdict clipping centered comfortably above `y = H - 330`.
- Mark all `1.55×` refracted text inside the clipped loupe pass with `decorative: true` to prevent false
  QA collision reports against unmagnified specimen text underneath.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** use dark sci-fi HUDs, glowing neon grids, or generic dark cards.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
