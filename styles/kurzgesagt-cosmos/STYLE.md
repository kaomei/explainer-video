# 17 · Vibrant Flat-Vector Cosmic Worlds (`kurzgesagt-cosmos`)

## Visual DNA & Aesthetic Intent
Inspired by modern European science-illustration studios, this style turns intimidating astrophysics into joyful, saturated, geometric wonder.
Every frame is built from crisp rounded capsules, multi-banded flat-vector exoplanets, crescent night-side shadows, 4-point diamond stars, and expressive mascot storytelling—completely free of muddy photorealism or sterile dark-mode SaaS boxes.

Core visual signatures:
- **Deep Violet-Magenta Space (`#1B0B3B` -> `#3B1064`)** layered with drifting rounded horizontal pill-nebula ribbons.
- **Tactile Rounded Geometry**: Every cloud, thruster puff, solar flare, and planetary stripe terminates in clean circular caps.
- **Character-Driven Scale**: A cute round bird-astronaut inside a glossy bubble helmet anchors human curiosity next to gargantuan stars and ringed giants.

## Palette & Chromatic Roles
| Token | Hex | Cosmic Illustration Role |
| :--- | :--- | :--- |
| **Deep Nebula** | `#1B0B3B` | Primary cosmic backdrop gradient (`#1B0B3B` to `#3B1064`) and crescent night shadows. |
| **Coral Giant** | `#FB7185` | Ringed gas-giant cloud bands, stellar flare prominences, and bird cheek accents. |
| **Magneto Sky** | `#38BDF8` | Planetary magnetosphere arcs, liquid oceans, bubble helmet glass, and solar wings. |
| **Stellar Gold** | `#FBBF24` | K-dwarf star core, thruster flame puffs, planetary rings, and active word pop pills. |
| **Goldilocks Mint** | `#34D399` | Habitable-zone orbital annulus, biosignature continents, and safe-zone badges. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Probe Flyby & Ringed Coral Giant (`0.0s–5.0s`)**
   - Geometric exoplanet hunter probe rockets diagonally across frame, puffing expanding golden-coral exhaust circles past a massive ringed coral gas giant.
   - Upper safe zone pairs the bird-astronaut comms badge with a bold geometric headline reveal.
2. **Act II · Orange K-Dwarf & Goldilocks Habitable Zone (`5.0s–10.0s`)**
   - Camera zooms into an orbital diagram centered on a warm Orange K-Dwarf star surrounded by an emerald `#34D399` habitable-zone annulus.
   - Three orbiting worlds illustrate thermal regimes: inner scorched rock (`780 K`), temperate ocean world (`288 K`), and outer ice world (`95 K`).
3. **Act III · Magnetosphere Shield & Atmosphere Cutaway (`10.0s–15.0s`)**
   - Cross-section view of an ocean exoplanet reveals concentric golden core, coral mantle, sky-blue ocean, and drifting pill clouds.
   - Streaming golden-coral solar wind particles deflect around glowing `#38BDF8` dipole magnetic field arcs while the bird astronaut inspects biosignature tags.
4. **Act IV · Joyful Cosmic Scale Lineup (`15.0s–20.0s`)**
   - Spring-staggered planetary comparison (`Earth 1.0 R⊕` -> `Super-Earth 1.8 R⊕` -> `Ringed Giant 5.4 R⊕`) bounces in beside the waving bird mascot.

## Typography, Audio & Cinema Grammar
- **Typography**: Ultra-bold geometric sans (`weight: 900`, `-1.8px` tracking) paired with high-contrast rounded telemetry pills.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "kinetic_pop", { accent: "#FBBF24", activeText: "#1B0B3B" })` — keep each caption concise (7–9 words) so single-line active word pop stays bold and inside `1080px` portrait width.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "iris", { color: "#120629" })` — playful circular telescope iris wipes.
- **Audio**: `"editorial_pulse"` upbeat synth-marimba groove accented by `"whoosh"`, `"pop"`, `"ping"`, and `"chime"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Use `stage.useCamera()` for smooth cosmic drift and zoom on pure vector illustration layers while anchoring HUD badges in safe screen space.
- In `9:16` Shorts mode, scale orbital radii to `W * 0.39` so the Goldilocks ring and planetary lineup never clip `1080px` horizontal bounds.
- Keep all lower chips strictly above `H - 340` on `9:16` and `H - 170` on `16:9` to prevent any collision with `"kinetic_pop"` captions.

## Anti-Patterns (Strictly Forbidden)
- **Never** use dull `#070a12` backgrounds, thin wireframe SaaS cards, or legacy `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** use `Math.random()`—generate starfields, nebulae, and thruster puffs deterministically via `createRng(seed)`.
- **Never** draw unclipped flat circles as planets; every world needs clipped atmospheric bands, pill clouds, and a crescent shadow overlay.
- **Never** draw planetary rings as a single oval on top of the planet; always split rings into back-half (`Math.PI..TAU`) behind the sphere and front-half (`0..Math.PI`) in front of the sphere.
- **Never** write overly long 15-word `"kinetic_pop"` cues that overflow `9:16` portrait width at minimum font size.
- **Never** stack pills or headlines closer than `1.55x` font size vertically, and always pass `maxWidth` to `stage.drawText`.
