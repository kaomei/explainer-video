# Style 19 · Radar & Telemetry Briefing (`tactical-radar`)

## 1. Visual DNA & Audience Fit
Tailored for aviation reconstructions, maritime AIS spoofing investigations, defense briefings, and real-time sensor telemetry explainers. Built on high-contrast phosphor emerald and cyan polar geometry over a deep obsidian CRT field with subtle scanlines and crisp vector track symbology.

## 2. Palette & Typography Tokens
- **CRT Phosphor Ground**: `#051014` layered with subtle horizontal scanlines and dark teal grid hairlines.
- **Radar Scope & Sweep**: `#10B981` (emerald range rings & sweep wedge) paired with `#22D3EE` (cooperative transponder tracks).
- **Anomaly & Lock Accents**: `#F59E0B` (transponder dropout warning) and `#EF4444` (dark-vessel SAR radar lock `[TRK-04]`).
- **Typography**: All-caps tactical monospace (`SFMono-Regular, Menlo, Consolas, monospace`) for track IDs, headings, knots, and coordinates.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · Wide Sector Sweep)**: Rotate the radar beam at `2.1 rad/s` across four polar range rings while illuminating commercial shipping lanes and logging contact bearings.
2. **Beat 2 (4–8s · AIS Dark Dropout & SAR Lock)**: Highlight `[TRK-04]` disabling its AIS transponder while synthetic-aperture radar locks onto a ship-to-ship rendezvous (`HDG 048° · AIS DARK`).
3. **Beat 3 (8–12s · Telemetry Signature Verification)**: Pair the live radar scope with a multi-channel telemetry panel showing transponder gap duration, draft change (`+14.2 m`), and RF signature match.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: Circular polar radar scope anchored on the left 50% with structured tactical readout cards and RF waveform panels on the right 46%.
- **`9:16` (1080×1920)**: Centered polar radar scope in the upper half (`cy: 670`) with full-width telemetry briefing cards stacked cleanly underneath (`y: 1080..1560`).

## 5. Sound Cues
- `t=0.2s`: `ping` (initial radar sweep echo)
- `t=2.0s`: `ping` (secondary contact echo)
- `t=4.1s`: `alert` (AIS dark anomaly lock on `[TRK-04]`)
- `t=8.1s`: `click` (RF signature correlation panel lock)
