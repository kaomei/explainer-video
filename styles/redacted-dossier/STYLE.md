# Style 03 · Classified Investigation (`redacted-dossier`)

## 1. Visual DNA & Audience Fit
Built for investigative exposés, corporate fraud breakdowns, leaked memo walk-throughs, and geopolitical documentaries. A moody overhead desk spotlight illuminates tactile manila dossiers against dark slate, turning dry audit records into high-tension forensic storytelling.
- **Primary Use Cases**: Financial shell-company trails, cybersecurity incident postmortems, FOIA document reveals.
- **Mood**: Forensic, suspenseful, tactile, high-clearance.

## 2. Palette & Typography Tokens
- **Investigative Desk**: `#111318` deep charcoal-slate with `#1E2430` cutting-mat grid (`drawTechGrid`) and warm `#F59E0B` (`0.09` alpha) radial lamp falloff.
- **Manila Dossier Stock**: `#E7DEC8` aged folder card stock with `#D4C7AA` top folder tab and `#18181B` typewriter ink.
- **Redaction Censor Bars**: `#0A0B0E` solid censor blocks with a `4px` `#EF4444` peel razor edge revealing `#FEF08A` / `#FECACA` forensic highlights underneath.
- **Forensic Crimson**: `#EF4444` taut investigation yarn, metallic pushpin heads, and heavy `DECLASSIFIED` ink stamps.
- **Typography**:
  - Dossier Fields, Wire IDs & Headers: `ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace` (`700–800`, `17px–32px`).
  - Entity Titles & Impact Amounts: `Inter, -apple-system, sans-serif` (`900`, tight tracking).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Classified Memo & Redaction Peel)**:
   - Drop `FOIA EXHIBIT A-19` manila folder onto the cutting mat (`spring` stiffness `175`).
   - Three black censor bars peel rightward (`easeInOutQuart`, staggered by `0.6s`) to expose the Zurich vault, Cayman conduit, and `$4,200,000,000` wire gap.
2. **Beat 2 (4–8s · Evidence Pinboard & Crimson Strings)**:
   - Pan across three pinned dossier cards (`NODE 01 · ZURICH`, `NODE 02 · CAYMAN`, `NODE 03 · FREEPORT`).
   - Draw quadratic-bezier crimson strings with subtle downward catenary sag from pushpin to pushpin, followed by the `47 MINUTES` settlement badge.
3. **Beat 3 (8–12s · Smoking-Gun Ledger & Stamp Slam)**:
   - Present the Beneficial Owner match card (`ACCOUNT #9941-X`); at `localT = 1.25s`, slam `DECLASSIFIED` (`drawStamp`) with an exponentially decaying deterministic camera shake.

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - Beat 1 places field labels inline on the left (`w: 260px`) and redaction boxes on the right; Beat 2 arranges the three evidence cards in a wide V-shaped horizontal triad.
- **`9:16` (1080×1920)**:
  - Beat 1 stacks each monospace field label above its full-width redaction bar; Beat 2 reflows the three evidence cards into an alternating left/right vertical cascade inside `y: 230..1480`.
- **Readcheck Guardrail**: Register secret text beneath redaction bars only after `peel > 0.35`, and mark stamp role `"stamp"` via `drawStamp`.

## 5. Sound Cues & BGM
- **BGM**: `docu_drone` (tense low investigative pulse)
- `t=0.20s`: `paper_flip` — manila FOIA folder drop onto desk
- `t=1.15s`: `marker` — staggered black redaction peel reveal
- `t=4.05s`: `whoosh` — camera pan across evidence pinboard
- `t=5.30s`: `tick` — crimson investigation string tension snap
- `t=9.25s`: `stamp` — `DECLASSIFIED` heavy ink slam + micro-shake
