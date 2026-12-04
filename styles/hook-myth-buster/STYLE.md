# 13 · Viral Myth-vs-Truth Rip Reveal (`hook-myth-buster`)

## Visual DNA & Creator Use Case
Engineered for **high-retention YouTube Shorts, TikToks, Instagram Reels, and contrarian X video hooks** where the first `0.8s` decides whether viewers swipe or stay.
Instead of sparse text floating in empty space, this style commands `85%–90%` of the viewport from frame one with full-bleed editorial poster energy:
a hazard-striped crimson myth poster slammed with a giant `✕ MYTH` rubber stamp, a crackling diagonal lightning rip that tears the screen open into an emerald telemetry lab, three spring-fanned golden playbook cards, and a bookmark-baity retention vault board.

## Color Palette & Material System
| Role | Hex | Visual Usage |
| :--- | :--- | :--- |
| **Myth Crimson** | `#DC2626` | Full-bleed Act 0 poster backdrop, rubber stamp ink, and slop cliff curve |
| **Verified Emerald** | `#10B981` | Act 1 truth lab glow, 78% retention curve, and verified telemetry badges |
| **Hazard Obsidian** | `#09090B` | Deep contrast card chassis, caution stripes, and vault background |
| **Playbook Gold** | `#FACC15` | Hazard tape, headline word highlights, Act 2 playbook headers, and vault trim |
| **Poster White** | `#FFFFFF` | High-contrast tilted myth card surface and crisp display headlines |

## Typography, Audio & Transition Spec
- **Display Headlines**: `Inter` / `SF Pro Display` `900` ultra-black uppercase (`58px–84px`) with tight `-2px` tracking and crisp hard shadows.
- **Data & Telemetry**: `ui-monospace` / `SF Mono` `700–800` for retention percentages, timestamps, and formula tokens.
- **Caption Preset**: `"kinetic_pop"` word-by-word active yellow highlight synced along the bottom safe zone.
- **Cut Mode**: `"shutter"` (`#DC2626` + `#FACC15`, `0.20s` window) driving punchy rhythmic whip cuts between acts.
- **Soundtrack & SFX**: `"kinetic_drums"` paired with deterministic impact, rip, whoosh, and chime cues.

## 4-Act Retention Choreography (20 Seconds)
1. **Act 0 · Crimson Myth Slam (`0.0s–5.0s`)**
   - Full-bleed crimson & scrolling hazard-tape poster with `"93% OF CREATORS BELIEVE THIS LIE"`.
   - Giant 3D-tilted white guru card (`"More Uploads = More Views"`) gets slammed at `t = 0.7s` by a heavy `✕ MYTH` stamp with Canvas shockwave sparks and micro-shake.
2. **Act 1 · Diagonal Lightning Rip -> Emerald Data Lab (`5.0s–10.0s`)**
   - Jagged crimson poster halves rip diagonally apart along a live Canvas lightning bolt, unveiling the `✓ VERIFIED TRUTH` emerald telemetry lab.
   - Side-by-side (or stacked `9:16`) retention curves pit `Daily Slop: 11% Retention 💀` against `High-Craft Hook: 78% Retention 🚀`.
3. **Act 2 · Golden Playbook Fan-Out (`10.0s–15.0s`)**
   - Three bold obsidian-and-gold cards spring-fan into 3D perspective: `01 · Pattern Interrupt @ 0.8s`, `02 · Visual Reset Every 4s`, and `03 · Payoff Climax`.
4. **Act 3 · Bookmark Vault Payoff (`15.0s–20.0s`)**
   - Full-viewport emerald-and-gold `"SAVE THIS RETENTION FORMULA"` vault lockup with equation banner, 4-point checklist, and pulsing bookmark CTA.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Wide tilted hero myth card in Act 0, 2-column retention lab in Act 1, 3-column fanned playbook cards in Act 2, and 2×2 checklist vault in Act 3; all content clears `y <= 930` above captions.
- **Vertical Shorts (`9:16`, `1080×1920`)**: Tall poster stack in Act 0, 2-row stacked lab cards in Act 1, 3 stacked horizontal playbook cards in Act 2, and tall bookmark vault clearing `y <= 1590`.
- Only leaf headlines/titles carry `data-rc` attributes, and inactive act containers enforce `display: none` so headless readcheck passes with zero overlaps.

## Anti-Patterns (Strictly Forbidden)
- **Never** leave sparse dark margins around small floating icons; every act must fill `75%–90%` of the frame.
- **Never** fill an opaque rect on `stage.ctx` over `stage.domLayer`; render backdrops inside `domLayer` and reserve `stage.ctx` for rip bolts, sparks, captions, and shutter cuts.
- **Never** use `Math.random()` or `Date.now()`; drive all sparks, lightning jitter, and spring motion deterministically from `t` and `createRng(seed)`.

## Production Adaptation Checklist
1. Swap the Act 0 lie headline and tilted white card claim to target your niche's #1 misconception.
2. Replace Act 1's `11%` vs `78%` SVG curve coordinates and metric pills with real benchmark numbers.
3. Customize the three Act 2 golden cards with concrete timestamps or actionable rules.
4. Update Act 3's equation banner so viewers screenshot or bookmark the final frame.
5. Run `node core/render/readcheck.mjs hook-myth-buster --aspect both` to verify zero text collisions and `minPixelStd > 18`.
