# 16 · Raymarched Gravitational Lensing Shader (`blackhole-glsl`)

## Visual DNA & Aesthetic Intent
Built for **hard-science documentaries, astrophysics explainers, frontier physics lectures, and high-compute engineering showcases**, this style pairs a real-time GPU geodesic raymarcher with precision observatory telemetry.
Instead of pre-rendered video loops or flat circle gradients, every pixel integrates curved photon trajectories around a Schwarzschild singularity, naturally bending the far side of the accretion disk into upper and lower relativistic halos while stretching background stars into tangential Einstein rings.

The visual tone balances cosmic awe with rigorous physical clarity:
- Absolute event-horizon shadow grounded in `#030308` void.
- Relativistic Doppler beaming shifting approaching plasma blue-cyan while retreating plasma glows deep amber.
- Crisp astronomical HUD overlays that frame rather than obstruct the central singularity.

## Palette & Light Architecture
| Token | Hex | Physical & Visual Role |
| :--- | :--- | :--- |
| **Horizon Void** | `#030308` | Photon-capture shadow inside $R_s = 2GM/c^2$ and deep intergalactic space. |
| **Redshift Ember** | `#FF6B00` | Relativistic redshift along the receding limb of the Keplerian plasma disk. |
| **Photon Gold** | `#FDE047` | Unstable photon sphere at $1.5\,R_s$, inner ISCO glow, and documentary subtitles. |
| **Doppler Cyan** | `#38BDF8` | Relativistic beaming ($D^{3+\alpha}$) on the approaching limb plus HUD callout pins. |
| **Singularity Core** | `#FFFFFF` | Peak relativistic flare, lensed starfield cores, and primary display headlines. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Gargantuan Cold Approach (`0.0s–5.0s`)**
   - `u_params` drives radial camera approach (`11.6 -> 7.5 Rs`) at a grazing inclination (`0.11 -> 0.20 rad`) with a `-12°` cinematic roll.
   - Observatory framing brackets, mission pill, and bold hero headline establish cosmic scale cleanly in the upper safe zone.
2. **Act II · Photon Sphere Grazing & Einstein Lensing (`5.0s–10.0s`)**
   - Camera pitches upward (`0.24 -> 0.42 rad`) and dives to `5.75 Rs`, amplifying gravitational deflection so background stars smear into Einstein arcs.
   - Precision 2D vector callout pins track three live features: the `1.5 Rs` Einstein photon ring, the `+0.58c` Doppler blueshift limb, and the redshifted receding limb.
3. **Act III · Relativistic Telemetry & Time Dilation (`10.0s–15.0s`)**
   - Translucent observatory HUD cards flank the singularity, plotting the Schwarzschild effective photon potential $V_{\text{eff}}(r) = (1 - R_s/r)/r^2$ peaking at $1.5\,R_s$.
   - Dual synchronized vector clocks compare distant observer coordinate time (`1.0x`) against horizon-grazing proper time (`64x` slower).
4. **Act IV · Horizon Pull-Back & Cosmic Thesis (`15.0s–20.0s`)**
   - Smooth orbital pull-back (`7.2 -> 11.8 Rs`) settles the glowing accretion disk into balanced horizon framing beneath the thesis lockup and invariant badges.

## Typography, Audio & Cinema Grammar
- **Headlines**: Heavy geometric sans (`weight: 900`, `letterSpacing: -1.8`) paired with serif mathematical invariants (`Rs = 2GM / c²`).
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "cinema_yellow")` — classic 35mm documentary italic yellow subtitles with crisp dark outline.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "flash", { color: "#FEF08A" })` simulating relativistic photon flares on cuts.
- **Audio**: `"docu_drone"` ambient score punctuated by `"sub_hit"`, `"riser"`, `"impact"`, `"shutter"`, and `"ping"` cues.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Normalize fragment coordinates by `min(u_resolution.x, u_resolution.y)` and add `+1.35 Rs` radial pullback in portrait mode so full accretion disk wings fit cleanly inside `1080px` width.
- Keep `stage.canvas` transparent above `stage.glContainer`; never fill an opaque 2D rectangle over the WebGL layer.
- In `16:9`, place Act III telemetry cards in left and right margins so the central black hole stays completely visible.
- In `9:16`, stack compact HUD cards in upper and lower safe zones strictly above `H - 335` (`1585px`) so nothing collides with captions.

## Anti-Patterns (Strictly Forbidden)
- **Never** call legacy `stage.drawCaptions` or `stage.drawChapterRail`.
- **Never** fake gravitational lensing with flat 2D ellipses—upper/lower disk arches and Einstein starlight arcs must arise from geodesic ray bending in GLSL.
- **Never** use `Math.random()`, `Date.now()`, or WebGL 2-only intrinsics (`tanh`, dynamic loop bounds) that break deterministic WebGL 1 capture.
- **Never** stack text or pills closer than `1.55x` font size vertically, or omit `maxWidth` on `stage.drawText`.
