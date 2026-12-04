# 19 · Fluorescent Confocal Microscope (`bio-cellular-micro`)

## Visual DNA & Aesthetic Intent
Tailored for **biotech startups, mRNA & CRISPR gene-editing explainers, clinical mechanism-of-action (MoA) films, and life-science documentaries**, this style emulates a multi-channel laser-scanning confocal fluorescence microscope (`488nm GFP / 561nm RFP / 405nm DAPI`).
Every frame immerses the viewer inside an aqueous `#021B1D` wet-lab specimen chamber filled with out-of-focus bokeh spores, organic noise-deformed membranes, additive bioluminescent halos, and calibrated optical objective reticles.

Core visual signatures:
- **Multi-Fluorophore Additive Glow**: Layered translucent fills and radial blooms mimic real GFP lime (`#A3E635`), CFP cyan (`#2DD4BF` / `#38BDF8`), and rhodamine pink (`#F472B6`) emission channels.
- **Living Soft-Body Motion**: Zero rigid boxes—cell membranes, lipid tails, and antibody arms undulate continuously via deterministic `noise2D` and harmonic phase waves.
- **Calibrated Optical Reticle**: Circular objective ring, degree ticks, `63x OIL / NA 1.40` metadata, and micrometer scale bars (`10 μm`).

## Palette & Fluorophore Channels
| Token | Hex | Biological & Optical Role |
| :--- | :--- | :--- |
| **Specimen Abyss** | `#021B1D` | Deep-teal aqueous confocal darkfield backdrop and aperture vignette. |
| **GFP Teal** | `#2DD4BF` | Cell plasma membranes, hydrophilic lipid heads, and IgG antibody heavy chains. |
| **Fluoro Lime** | `#A3E635` | mRNA cargo strands, Adenine (`A`) base rungs, chromatin glow, and Fab tips. |
| **Rhodamine Pink** | `#F472B6` | Cell nuclei, LNP outer corona, CRISPR-Cas9 complex, and Uracil (`U`) rungs. |
| **DAPI Sky** | `#38BDF8` | Cytosine (`C`) base rungs, receptor channels, and optical reticle ticks. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Confocal Lens Drift Across Living Cells (`0.0s–5.0s`)**
   - Circular confocal objective drifts across living bioluminescent cells with `noise2D`-wobbling membranes, filamentous cytoskeletons, and pulsing pink/lime nuclei.
   - Optical reticle and hero headline establish nanoscale immersion in the upper safe zone.
2. **Act II · Phospholipid Bilayer & LNP Docking (`5.0s–10.0s`)**
   - Macro zoom onto an undulating dual-layer phospholipid cell membrane (`#2DD4BF` hydrophilic heads + twin `#A3E635` hydrophobic tails).
   - A glowing pink-and-lime Lipid Nanoparticle (LNP) descends, binds a `#38BDF8` transmembrane receptor, and releases coiled mRNA strands into the cytoplasm.
3. **Act III · 3D Unzipping Helix & CRISPR Base Lock (`10.0s–15.0s`)**
   - Depth-projected 3D double helix rotates smoothly across frame while a glowing `#F472B6` CRISPR-Cas9 + guide-RNA lobe clamps the central locus, unzipping the strands to expose color-coded `A–U` and `G–C` base pairs.
4. **Act IV · Immune Antibody Cascade & Breakthrough Summary (`15.0s–20.0s`)**
   - Y-shaped bioluminescent IgG antibodies (`#2DD4BF` + `#A3E635`) swarm and neutralize spiked `#F472B6` viral antigens beneath the closing clinical breakthrough lockup.

## Typography, Audio & Cinema Grammar
- **Typography**: Crisp scientific sans headlines paired with monospace optical telemetry (`63x OIL · NA 1.40 · λ 488nm`).
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "cinema_yellow")` — high-contrast documentary italic yellow subtitles.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "iris", { color: "#010E10" })` — optical microscope diaphragm aperture cuts.
- **Audio**: `"docu_drone"` organic ambient bed accented by `"sub_hit"`, `"whoosh"`, `"ping"`, `"pop"`, and `"chime"` cues.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Scale the circular confocal objective reticle to `min(W, H) * 0.44` so degree ticks remain cleanly visible in both landscape and vertical Shorts.
- Orient the Act III 3D CRISPR helix horizontally on `16:9` and tilted diagonally (`-58°`) on `9:16` so base-pair rungs fill vertical space without clipping `1080px` side bounds.
- Keep all lower callout pills strictly above `H - 335` on `9:16` and `H - 165` on `16:9` to avoid colliding with `"cinema_yellow"` subtitles.

## Anti-Patterns (Strictly Forbidden)
- **Never** draw sterile corporate rectangles on `#070a12` or call legacy `stage.drawCaptions` / `stage.drawChapterRail`.
- **Never** use `Math.random()`—drive Brownian spore drift and membrane undulations via `createRng(seed)` and `noise2D`.
- **Never** render cell membranes as static geometric circles; always deform perimeter vertices organically with time-varying smooth noise.
- **Never** draw a flat static DNA ladder; compute 3D helical phase coordinates (`sin(phase)`, `cos(phase)`) and smoothly expand backbone separation inside the CRISPR cleavage bubble.
- **Never** leave edge micrometer/reticle numbers unmarked—pass `decorative: true` on small perimeter scale ticks while keeping primary scientific labels registered and collision-free.
- **Never** stack text closer than `1.55x` font size vertically, or omit `maxWidth` on `stage.drawText`.
