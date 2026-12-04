# 37 · 1994 VHS Camcorder Found-Footage (`vhs-analog-archive`)

## Visual DNA & Aesthetic Intent
Designed for **tech history documentaries, lost-prototype investigations, archival mystery explainers, and 1990s cultural storytelling**, this style replicates an authentic 1994 Hi8 / VHS magnetic cassette playback deck.
Every frame carries tactile analog imperfections: `#14121D` magnetic-oxide black levels, cyan/rose horizontal chroma bleed, drifting tracking static bands, bottom head-switching jitter, and blocky VCR On-Screen Display (`PLAY ▶  SP`, `00:00:14:22`, `JAN 14 1994`) framing found-footage schematics and declassified lab memos.

Core visual signatures:
- **Magnetic Oxide & Chroma Bleed**: Deep `#14121D` tape substrate with `±3px` `#38BDF8` cyan and `#F43F5E` rose RGB ghosting on high-contrast edges.
- **Authentic VCR Camcorder HUD**: Persistent `PLAY ▶  SP` / `EJECT ⏏` status, running SMPTE timecode, battery meter, optical zoom bar `W [====|==] T`, and `JAN 14 1994` date stamp.
- **Tactile Analog Props**: Spinning dual-spool VHS/micro-cassette hubs, true 3D-projected 1990s wireframe HMD schematics, and torn dot-matrix archival memos.

## Palette & Analog Tape Roles
| Token | Hex | VHS & Archival Role |
| :--- | :--- | :--- |
| **Magnetic Oxide** | `#14121D` | Deep unexposed magnetic tape backdrop and cassette shell housing. |
| **Chroma Rose** | `#F43F5E` | Right-shifted VHS red-channel bleed, `REC ●` beacon, and `"DECLASSIFIED"` stamp. |
| **Chroma Cyan** | `#38BDF8` | Left-shifted VHS cyan bleed, 3D wireframe VR optics, and voiceprint spectrum. |
| **Archival Amber** | `#FDE047` | Memo highlighter sweep, camcorder zoom needle, and `JAN 14 1994` date stamp. |
| **OSD Phosphor** | `#F8FAFC` | Blocky VCR camcorder OSD characters, viewfinder brackets, and memo paper stock. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · Tape Insert Static Burst & Case Dossier (`0.0s–5.0s`)**
   - Heavy VHS tracking snow and `"TRACKING AUTO"` bars stabilize over `1.0s` to reveal `"CASE #94-B: THE LOST PROTOTYPE"` over a spinning dual-reel VHS cassette window.
2. **Act II · 1994 Wireframe VR Prototype & Camcorder Zoom (`5.0s–10.0s`)**
   - A 3D perspective wireframe of a chunky 1994 VR headset (`AETHER-94 HMD`) rotates inside the camcorder reticle while the optical zoom slider sweeps `W [===|====] T` from `1.0x` to `2.8x`.
3. **Act III · Micro-Cassette Voice Log & Declassified Budget Memo (`10.0s–15.0s`)**
   - Dual-panel investigation: spinning micro-cassette tape with live voiceprint oscillator bars alongside a torn 1994 R&D budget memo highlighted in `#FDE047` and slammed with a `#F43F5E` `"DECLASSIFIED"` stamp.
4. **Act IV · `END OF REEL · EJECT ⏏` Archival Sign-Off (`15.0s–20.0s`)**
   - Deck shifts to blue-charcoal VCR standby mode as reels decelerate, displaying `"END OF REEL · EJECT ⏏"` and the documentary thesis `"Every Modern Breakthrough Left an Analog Trail."`

## Typography, Audio & Cinema Grammar
- **Typography**: Blocky VCR monospace (`ui-monospace, "Courier New", monospace`) with dark outline strokes for OSD telemetry and dot-matrix memos, paired with bold condensed archival headlines.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "vhs_osd")` — authentic chromatic-fringed VCR subtitles.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "glitch")` — magnetic tape splice cuts.
- **Atmosphere & Audio**: `scanlines: 0.14, grain: 0.8` in `drawCinemaAtmosphere`; `"docu_drone"` underscore with `"glitch"`, `"type_tick"`, `"shutter"`, `"highlighter"`, `"stamp"`, and `"click"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Anchor camcorder OSD corners (`PLAY ▶  SP`, timecode, `JAN 14 1994`) inside `safe.left` / `safe.right` and strictly above `floorY` (`H - 325` in `9:16`, `H - 155` in `16:9`) so OSD never collides with `"vhs_osd"` captions.
- In Act III, arrange the micro-cassette voiceprint and declassified memo side-by-side on `16:9` and stacked vertically on `9:16`.
- Keep all `stage.drawText` calls constrained with explicit `maxWidth` and `>= 1.55x` vertical spacing.

## Anti-Patterns (Strictly Forbidden)
- **Never** render clean modern SaaS rounded glass cards—keep corners crisp, analog-fringed, or torn-paper archival.
- **Never** call `stage.drawCaptions` or `stage.drawChapterRail`, and **never** use `Math.random()`.

## Verification Checklist
- Run `node core/render/readcheck.mjs vhs-analog-archive --aspect both` and confirm `passed: true` on both `16:9` and `9:16`.
- Confirm Act I tape-insert tracking static (`TRACKING AUTO`) clears cleanly into the `CASE #94-B` dossier by `t = 1.1s`.
- Confirm Act II 3D HMD wireframe renders three chromatic passes (`-4px` `#38BDF8`, `+4px` `#F43F5E`, `0px` `#F8FAFC`).
- Confirm Act III yellow highlighter sweep completes before the `"DECLASSIFIED"` stamp lands on the torn budget memo.
- Confirm Act IV transitions background oxide tone to VCR standby indigo (`#1D2448`) and switches OSD to `EJECT ⏏  SP`.
- Confirm bottom 10px rotary head-switching ribbon and corner `JAN 14 1994` OSD never overlap `"vhs_osd"` subtitles.
- Confirm 100% deterministic `createRng` and `noise2D` seeding with zero `Math.random()` calls.
