# 50 · S-to-D Tier Slam & Crown Verdict (`tier-list-arena`)

## Visual DNA & Creator Showmanship
`tier-list-arena` transforms dry feature matrices and product comparisons into an electrifying esports-grade
**S-to-D Tier Ranking Showdown**.
Set inside a carbon-dark arena (`#10121A`) lit by overhead spotlights and Ben-Day halftone accents, five
unmistakable color-coded tier tracks (`S` Crimson-Gold, `A` Orange, `B` Yellow, `C` Emerald, `D` Slate)
slam into place, absorb rapid contender drops with physical impact recoil, build suspense with an `A-Tier`
fake-out hover, and detonate a golden shockwave when the champion claims `S-TIER · 9.9/10 CROWN`.

## Assigned Palette & Tier Row Encoding
- **Carbon Arena Floor (`#10121A`)**:
  Deep stage backdrop with subtle halftone texture and stadium spotlight beams.
- **S-Tier Sovereign Crimson (`#FF3B5C`)**:
  Flagship `S` badge paired with `#FACC15` gold rimming, magnetic launch trails, and champion energy glow.
- **A-Tier Contender Orange (`#FB923C`)**:
  High-effort `A` row (`40-Hr Manual Keyframing · 8.1/10`) and Act 2 fake-out hover zone.
- **B-Tier Electric Yellow (`#FACC15`)**:
  Mid-pack `B` row (`$4/sec AI Gacha · 6.6/10`), shockwave rings, and the vector `9.9/10 CROWN` seal.
- **C-Tier Verdict Emerald (`#22C55E`)**:
  Entry-level `C` row (`Cookie-Cutter Templates · 5.1/10`), paired with cold slate `#64748B` for `D-Tier`.

## Choreography, Typography & Audio Design
- **Caption Preset**: `"kinetic_pop"` punchy word-by-word active pop banner in `#FACC15`.
- **Cut Transition**: `"shutter"` high-speed angled crimson-slate shutter wipe at `[5.0, 10.0, 15.0]`.
- **Audio Bed & Foley**: `"kinetic_drums"` BGM driven by `"impact"`, `"pop"`, `"whoosh"`, `"shutter"`,
  `"riser"`, `"sub_hit"`, and `"chime"`.
- **Physical Slam Recoil**: Every contender card drop triggers a damped spring overshoot and deterministic
  `stage.useCamera({ shake })` impulse.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · 5-Row `S / A / B / C / D` Arena Board Slam (`0.0s–5.0s`)**
   - All five color-coded tier tracks cascade horizontally into the arena with neon left badges while the
     top `S` lane pulses with an unclaimed `[ ? CROWN SLOT ]` beacon.
2. **Act 1 · Rapid `D → A` Contender Placement (`5.0s–10.0s`)**
   - Four contender cards slam sequentially into `D` (`Wall-of-Text Slides · 2.8`), `C` (`Cookie-Cutter Templates · 5.1`),
     `B` (`$4/sec AI Gacha · 6.6`), and `A` (`40-Hr Manual Keyframing · 8.1`).
3. **Act 2 · Suspenseful `A-Tier` Fake-Out & Magnetic Launch (`10.0s–15.0s`)**
   - Hero card `Pure-Code Studio` hovers beside `A-Tier` with a pulsing reticle (`"PLACE IN A-TIER...?"`)
     before a crimson-gold magnetic surge launches it skyward toward `S-Tier`.
4. **Act 3 · Golden Shockwave `S-TIER · 9.9/10 CROWN` Verdict (`15.0s–20.0s`)**
   - `Pure-Code Studio` slams into `S-Tier` with camera shake, expanding golden shockwave rings, a gleaming
     vector crown, and the `S-TIER · 9.9/10 CROWN` champion lockup.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Five wide `132px`-tall tier lanes; in Act 2, `Pure-Code Studio` hovers cleanly in `A-Tier` Slot 2 to the
  right of Slot 1 with zero horizontal overlap.
- **Portrait (`1080×1920`)**:
  Five spacious `230px`-tall tier lanes; `A-Tier` splits cleanly into upper and lower sub-slots during the
  Act 2 hover and dims background rows during magnetic ascent.
- Always pass `maxWidth` on contender titles and score pills; keep all rows above `y = H - 355` in `9:16`.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** render plain monochrome table rows—every `S/A/B/C/D` tier badge must glow in its vivid signature hue.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
