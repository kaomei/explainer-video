# 55 · Flight Radar & Black-Box Timeline

航班雷达与黑匣子复盘

A fictional flight reconstruction ties the scope, ground track, altitude and indicated airspeed to the same recorder clock. The surveillance return freezes at T−36 seconds while the recorder continues.

## Twenty-second cut

| Time | Shot | Action |
| --- | --- | --- |
| 0–3.35 s | Contact | A polar sweep finds N721 on the inbound leg. |
| 3.35–6.65 s | The turn | A tighter scope follows the aircraft as the heading changes. |
| 6.65–10 s | Flight profile | Altitude and indicated airspeed plot against one recorder cursor. |
| 10–13.35 s | Return lost | The last surveillance fix freezes and the transponder warning appears. |
| 13.35–16.7 s | Recorder still rolling | The recorder continues through the end of the excerpt. |
| 16.7–20 s | The final 120 seconds | A compressed replay synchronizes the last 120 seconds on the scope and both plots. |

## Art direction and reuse

Emerald represents live surveillance and altitude. Amber denotes the lost fix, recorder enclosure and speed channel. The time ruler changes to a broken line after the last radar return. Portrait adds a source-status readout beneath it.

Replace the `TRACK` samples in ascending recorder seconds. Each row supplies time, two ground coordinates, altitude in feet and indicated airspeed in knots. Keep `LOSS`, `boundaries`, plot ranges and captions aligned with the record.

The demo uses a fictional reconstruction. The four caption cues also supply the narration text. The `cyber_grid` bed and timed Foley are exposed through stage metadata. All artwork is drawn locally from elapsed film time.

[Open the demo](demo/index.html) · [Style metadata](style.json)
