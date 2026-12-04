# Style 07 · Swiss International Grid (`swiss-kinetic`)

## 1. Visual DNA & Audience Fit
Rooted in the 1950s Zürich International Typographic Style (Josef Müller-Brockmann, Armin Hofmann, Bauhaus modularity). Exposed architectural grid lines, giant asymmetric index numerals (`01`, `02`, `03`), and solid `#FF3B00` International Orange geometry sliding along mathematical rails give frameworks museum-poster authority.
- **Primary Use Cases**: Design & product manifestos, 3-step creative frameworks, brand architecture breakdowns.
- **Mood**: Architectural, kinetic, modernist, unmistakable.

## 2. Palette & Typography Tokens
- **Gallery Off-White**: `#F2F0EB` matte poster stock divided by `#111111` (`2.2px` outer border) and `rgba(17,17,17,0.22)` (`1.4px` modular cell dividers).
- **Stark Grotesk Ink**: `#111111` for heavy display statements, giant numerals, and solid structural rail bars.
- **International Orange**: `#FF3B00` Bauhaus primary accent for circular discs, `4X` scale blocks, and manifesto emphasis words.
- **Typography**:
  - Giant Index Numerals (`01–03`): `Inter, "Helvetica Neue", sans-serif` (`900`, `168px–190px`, `-6px` tight tracking).
  - Manifesto Headlines: `Inter, "Helvetica Neue", sans-serif` (`900`, `68px–132px`, `-2px` to `-4px` tracking, flush-left to cell padding).
  - Grid Metadata: `ui-monospace, SFMono-Regular, Menlo, monospace` (`800`, `17px–20px`, `1.6px` tracking).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Module `01` — Structure Precedes Expression)**:
   - Lock the exposed modular poster grid; anchor giant `01` in cell `(0,0)` while an `#FF3B00` disc and `#111111` structural bar slide along spring rails (`stiffness: 190`) beside `"STRUCTURE PRECEDES EXPRESSION."`
2. **Beat 2 (4–8s · Module `02` — Scale Drives Hierarchy)**:
   - Shift asymmetric weight by placing giant `#FF3B00` `02` in the upper-right cell while three Bauhaus blocks (`1 : 2 : 4` height ratio) spring upward from the baseline beside `"CONTRAST DIRECTS THE HUMAN EYE."`
3. **Beat 3 (8–12s · Module `03` — Less Noise, More Signal)**:
   - Fill cell `(0,0)` solid accent color behind inverted `03`, and slide a full-width `#111111` architectural slab across the lower row revealing `#FF3B00` `"MORE SIGNAL."`

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - `4 columns × 2 rows` (`1728×750` poster grid); each giant numeral (`01`, `02`, `03`) owns a dedicated `432px`-wide column cell so kinetic statements span the remaining 3 columns collision-free.
- **`9:16` (1080×1920)**:
  - `2 columns × 3 rows` (`936×1320` vertical Kunsthalle poster inside `y: 192..1512`); Row 0 pairs the giant numeral cell with a geometric shape cell, while Rows 1–2 house stacked grotesk headlines and ratio bars.
- **Readcheck Guardrail**: Delay inverted text on sliding dark slabs until `slam > 0.45` so high-contrast text always sits over its solid backing block.

## 5. Sound Cues & BGM
- **BGM**: `editorial_pulse` (tight rhythmic percussion matching grid snaps)
- `t=0.15s`: `tick` — modular architectural grid snap
- `t=0.55s`: `pop` — `01` & International Orange disc rail lock
- `t=4.05s`: `whoosh` — asymmetric shift to Module `02`
- `t=4.60s`: `tick` — `1 : 2 : 4` Bauhaus blocks lock
- `t=8.10s`: `stamp` — Module `03` stark black & orange manifesto lockup

## 6. Determinism & Motion Notes
- Align all vertical and horizontal module dividers to `Math.round(pos) + 0.5` for razor-sharp 1px/1.4px strokes without subpixel blur.
- Drive sliding color slabs and discs via analytical `spring(localT, { stiffness: 190, damping: 19 })` for mechanical Bauhaus rail precision.
