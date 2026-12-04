# 26 · Multi-Cam Crisis Countdown Split-Screen (`split-timeline-heist`)

## Visual DNA & Crisis-Reconstruction Atmosphere
Inspired by prestige Netflix and HBO disaster/financial-heist documentaries, this style turns
complex multi-threaded failures into edge-of-your-seat visual suspense. Built on `stage.domLayer`
with frosted CSS3 glassmorphism, subtle 3D monitor perspective, inline SVG telemetry vectors,
and a relentless crimson digital millisecond clock (`T-MINUS 00:03:42.18 -> 00:00:00.00`), it keeps
three simultaneous evidence feeds locked in frame across every second of the crisis.

## Assigned Palette & Surveillance Semantics
- **Command Void (`#07090E`)**:
  Deep control-room obsidian canvas layered with radial emergency glow and tactical crosshair grid.
- **Crisis Crimson (`#EF4444`)**:
  Digital millisecond T-minus clock, Act 2 high-alert panel border strobes, and tripped breaker banners.
- **Anomaly Amber (`#FACC15`)**:
  Act 1 off-course transponder drift cone, audio clipping warnings, and `<40%` reserve alerts.
- **Telemetry Cyan (`#38BDF8`)**:
  Surveillance timecodes, radar range rings, harmonic spectrogram mids, and forensic timeline rail.
- **Nominal Emerald (`#10B981`)**:
  Act 0 baseline corridor lock, clear voice channel hum, and healthy `94.6%` liquidity/core pressure.

## DOM Layer Architecture, Captions & Transitions
- **Deterministic `stage.domLayer`**:
  Full `1920×1080` (`16:9`) or `1080×1920` (`9:16`) CSS Grid multi-cam layout updated purely from `t`
  with `backdrop-filter: blur(22px)`, 3D `perspective(1400px)` cards, and inline `<svg>` instruments.
- **2D Canvas Overlay (`stage.ctx`)**:
  Renders CRT scanline atmosphere, `"vhs_osd"` chromatic-aberration subtitles, and `"glitch"` cuts.
- **Audio Bed & Foley**:
  `"kinetic_drums"` pulse with `"click"`, `"ping"`, `"riser"`, `"shutter"`, and `"impact"` cues.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Three-Cam Nominal Sync (`0.0s–5.0s`, `03:42.18 -> 02:15.00`)**
   - `CAM 01 · FLIGHT/VESSEL TRANSPONDER`, `CAM 02 · CONTROL ROOM AUDIO WAVE`, and
     `CAM 03 · LIQUIDITY / CORE PRESSURE` snap open simultaneously in calm emerald green.
2. **Act 1 · Multi-Feed Anomaly Strike (`5.0s–10.0s`, `02:15.00 -> 00:45.00`)**
   - At `02:15.00`, Panel 1 blinks with an amber `+19.4°` vector deviation; Panel 2's audio spectrogram
     spikes with an urgent `"PRESSURE FAILING"` transcript; Panel 3 plunges below `40%` reserve.
3. **Act 2 · Crimson Circuit-Breaker Cascade (`10.0s–15.0s`, `00:45.00 -> 00:00.00`)**
   - High-alert crimson borders strobe across all three split monitors as circuit-breakers trip sequentially:
     `NODE A OFFLINE`, `NODE B OFFLINE`, and `$48B OUTFLOW/HR`.
4. **Act 3 · Zero-Hour Forensic Timeline Freeze (`15.0s–20.0s`, `00:00.00`)**
   - Clock locks at `00:00.00` as a full-width 4-node forensic reconstruction bar maps the exact
     4-minute chain of failure from green baseline to systemic halt.

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Top T-minus countdown bar + bold `60px` headline above a wide 3-column surveillance monitor array
  filling 92% of the horizontal safe frame; 4 horizontal milestone cards in Act 3.
- **Portrait (`1080×1920`)**:
  Vertical command stack with T-minus clock + `56px` headline on top and 3 full-width stacked
  surveillance monitors (`y = 330..1575`) cleanly above the `"vhs_osd"` caption zone.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** paint an opaque `ctx.fillRect` over `stage.ctx` that hides `stage.domLayer` underneath.
- **NEVER** nest `data-rc` attributes on both parent containers and child nodes (causes self-overlap).
- **NEVER** use CSS keyframe timers or `Math.random()`; compute every bar height and clock digit from `t`.
