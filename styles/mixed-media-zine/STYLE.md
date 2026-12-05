# Night Run · Two inks, one dog

A print-shop trailer follows a hand-cut greyhound from a pencil proof to a gig poster. The dog keeps its silhouette through six changes of stock, tool and ink. Its collar and curved spine are the registration marks the eye follows.

## Press schedule

The artwork runs at 128 BPM. One beat lasts 0.46875 seconds. The first five shots last seven beats each, and the final poster holds to the 20-second out point.

| Cut | Process | Picture |
| --- | --- | --- |
| 0 | Trace | The pencil contour runs on kraft. |
| 3.28125 | Cut | A blade follows an enlarged section of the stencil. |
| 6.5625 | Blue pass | The roller deposits a solid blue impression. |
| 9.84375 | Red pass | A red plate lands several pixels off the blue. |
| 13.125 | Fold | A diagonal flap crosses the proof. |
| 16.40625 | Paste | The dark final impression lands beside the gig title. |

## Stock, ink and movement

Use warm newsprint, dry black, tomato red and faded blue. Keep the thin exposed edge of the blue plate visible under the second pass. Opaque clippings pair heavy sans with a serif cut from a different sheet. A few tilted strips of masking tape pin the proof down. In portrait the paper clippings stay above the illustrated plate.

Leg positions are sampled on sixteenth notes. Ink displacement pulses on the beat while the camera drifts continuously. The `kinetic_drums` bed and the foley event list accompany the picture. The 128 BPM timing comes from `BEAT` and the cut positions.

## Pull another edition

Set the title blocks and stock in `EDITS`. Keep the two plates on the same gait phase when changing `hound()` or `legs()`. Adjust the offset in `proof()` to control the red overprint. For a different tempo, update the cuts and the foley timestamps together.
