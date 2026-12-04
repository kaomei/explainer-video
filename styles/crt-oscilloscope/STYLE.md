# 36 · Curved Green Phosphor Vector Scope (`crt-oscilloscope`)

## Visual DNA & Aesthetic Intent
Built for **audio DSP tutorials, synthesizer and acoustics explainers, electrical engineering breakdowns, and physics demonstrations**, this style recreates a calibrated 1970s analog bench oscilloscope (`P31` green phosphor CRT) running at 60fps.
Instead of flat dark charts, every waveform is drawn as a multi-pass electron beam inside a barrel-curved glass cathode tube complete with calibrated `10×8` graticule crosshairs, phosphor persistence trails, amber trigger thresholds, and physical rotary potentiometers.

Core visual signatures:
- **Curved P31 Cathode Tube (`#031208` -> `#14532D`)**: Barrel-curved CRT bezel with recessed aluminum housing, corner hex bolts, and subtle glass specular reflection.
- **3-Pass Electron Beam Persistence**: Wide `#14532D` afterglow, crisp `#22C55E` phosphor body, and hot `#86EFAC` electron core with trailing phase ghosts.
- **Physical Bench Controls**: Turning rotary knobs (`TIME/DIV`, `XY PHASE`, `FM INDEX β`), BNC jacks, and `#FACC15` trigger lock indicators.

## Palette & Signal Roles
| Token | Hex | Oscilloscope & Signal Role |
| :--- | :--- | :--- |
| **Cathode Void** | `#031208` | Deep darkroom lab backdrop and unlit CRT glass substrate. |
| **P31 Phosphor** | `#22C55E` | Primary electron beam trace, calibrated graticule grid, and CLI border. |
| **Beam Core** | `#86EFAC` | High-intensity electron focal core, peak harmonic highlights, and readouts. |
| **Afterglow Moss** | `#14532D` | Phosphor decay persistence trails, recessed metal bezel, and knob housings. |
| **Trigger Amber** | `#FACC15` | Zero-crossing trigger crosshairs, FM modulator wave (`CH2`), and warning LEDs. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Anode Warm-Up & `440 Hz A4` Sine Lock (`0.0s–5.0s`)**
   - High-voltage CRT ignition expands from a hot center dot into a horizontal sweep before locking onto a `440 Hz A4` sine wave (`4.0 Vpp`) with `#FACC15` zero-crossing trigger calipers.
2. **Act II · Dual-Axis Lissajous `3:2` & `5:4` Harmonics (`5.0s–10.0s`)**
   - Scope switches to `X-Y PHASE MODE`, spinning hypnotic `3:2` (Perfect Fifth) and `5:4` (Major Third) Lissajous harmonic figures with glowing comet heads while physical rotary knobs turn in sync.
3. **Act III · FM Carrier + Modulator Synthesis Breakdown (`10.0s–15.0s`)**
   - Three synchronized oscilloscope traces decompose Frequency Modulation: `440 Hz` Carrier (`#22C55E`), `110 Hz` Modulator (`#FACC15`), and live `FM` output (`#86EFAC`) sweeping modulation index `β` from `0.5` to `4.6`.
4. **Act IV · Calibrated Lab Instrument Readout Lockup (`15.0s–20.0s`)**
   - Standing-wave harmonic rosette stabilizes behind high-contrast VFD telemetry panels (`440.00 Hz`, `THD 0.004%`, `SNR 114 dB`) and the thesis lockup `"See Sound as Living Geometry."`

## Typography, Audio & Cinema Grammar
- **Typography**: Crisp technical monospace (`ui-monospace, "SF Mono", Menlo`) for frequencies, voltages, and ratios paired with bold lab-instrument grotesque titles.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "terminal_cli", { bg: "rgba(3, 18, 8, 0.94)", accent: "#22C55E", color: "#86EFAC" })`.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "glitch")` — brief horizontal CRT sync-loss cuts.
- **Atmosphere & Audio**: `scanlines: 0.16` in `drawCinemaAtmosphere`; `"cyber_grid"` synth pulse with `"ping"`, `"click"`, `"glitch"`, `"riser"`, and `"chime"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- In `16:9`, mount the rotary control module (`ctrlBox`) to the right of the curved CRT tube; in `9:16`, stack the curved CRT tube above a horizontal 3-knob hardware strip so waveforms retain full width.
- In Act II (`XY Mode`), place `3:2` and `5:4` Lissajous figures side-by-side in `16:9` and stacked vertically inside the tall CRT in `9:16`.
- Mark graticule axis micro-ticks (`+2V`, `0V`, `-2V`) and bezel serial numbers with `decorative: true`, keeping all primary headlines and readouts above `H - 320` (`9:16`) and `H - 155` (`16:9`).

## Anti-Patterns (Strictly Forbidden)
- **Never** draw thin, glow-free 1px lines on a flat `#070a12` rectangle—always clip inside the barrel-curved CRT tube and render multi-pass phosphor bloom.
- **Never** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **Never** use `Math.random()` or `Date.now()`; drive jitter and grain strictly with `noise2D` or `createRng`.
- **Never** omit `maxWidth` on `stage.drawText` or stack labels closer than `1.55x` font size.

## Verification Checklist
- Run `node core/render/readcheck.mjs crt-oscilloscope --aspect both` and verify `passed: true` on both `16:9` and `9:16` with zero text collisions or out-of-bounds warnings.
- Confirm CRT barrel clip bounds prevent electron-beam bloom from leaking onto the brushed aluminum bezel.
- Confirm Act II `3:2` and `5:4` Lissajous figures maintain smooth closed loops with orbiting electron-head highlights.
- Confirm Act III `FM` modulation index `β` sweeps cleanly from `0.50` to `4.60` in sync with rotary dial #3.
- Confirm `"terminal_cli"` caption bar maintains `>= 36px` vertical clearance below the bottom instrument chassis edge on both aspect ratios.
- Confirm zero `Math.random()` or `Date.now()` usage across the entire deterministic 30fps/60fps render loop.
