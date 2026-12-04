# Style 04 · Press Cutout Montage (`headline-collage`)

## 1. Visual DNA & Audience Fit
Crafted for media-cycle recaps, consumer protection investigations, legal fine-print breakdowns, and cultural retrospectives. Tactile torn newsprint clippings (`drawRippedPaperCard`), halftone desk grain, and an optical magnifying glass loupe bring documentary tactility to text-heavy evidence.
- **Primary Use Cases**: Subscription dark-pattern exposés, public backlash timelines, regulatory/legal clause walk-throughs.
- **Mood**: Urgent, investigative, print-tactile, punchy.

## 2. Palette & Typography Tokens
- **Press Table Ground**: `#EDE8DC` warm slate-ivory newsdesk (`drawPaperBackground`) overlaid with `36px` halftone dots (`rgba(24,24,27,0.065)`).
- **Newsprint Cutouts**: `#FCFBF7` bright torn-edge clippings (`jag: 6–8`) casting soft charcoal shadows (`rgba(24,24,27,0.22)`).
- **Editorial Accents**: `#DC2626` breaking-news masthead rules and pull-quote underlines; `#FACC15` marker wash behind key claims.
- **Optical Loupe Chrome**: `#18181B` heavy lens bezel, `#DC2626` inner optical ring, and `#FFFBEB` magnified interior fill.
- **Typography**:
  - Newspaper Headlines & Pull-Quotes: `Georgia, "Iowan Old Style", "Times New Roman", serif` (`700–900`, `33px–52px`).
  - Mastheads, Clause Tags & Subheads: `Inter, -apple-system, sans-serif` (`600–800`, uppercase masthead tracking `1.5px`).

## 3. 3-Beat Choreography
1. **Beat 1 (0–4s · Breaking Press Clippings Montage)**:
   - Three torn newspaper masthead cutouts (`THE DAILY LEDGER`, `METRO CONSUMER WATCH`, `TECH CHRONICLE`) land sequentially with `spring` scale settle (`1.08 -> 1.0`) and organic `±1.2°` tilt, swept by a yellow highlighter on clipping #3.
2. **Beat 2 (4–8s · Magnifying Loupe Over Contract Fine Print)**:
   - Reveal `SUBSCRIPTION AGREEMENT — EXHIBIT B` rendered with muted procedural contract lines (`rgba(24,24,27,0.08)`).
   - Glide a circular optical magnifying glass (`arc` clip + specular highlight + handle) across the page to lock onto `CLAUSE 14.2: AUTO-BILLS $89/MO`.
3. **Beat 3 (8–12s · Bold Pull-Quote Summary Banner)**:
   - Assemble a torn newsprint backing housing a stark `#18181B` pull-quote block, crimson underline sweep, and `73%` breakage headline stat.

## 4. Dual-Aspect 16:9 & 9:16 Rules
- **`16:9` (1920×1080)**:
  - Beat 1 places the three clippings in non-overlapping stepped quadrants (`top-left`, `mid-right`, `bottom-left`); Beat 3 places the `73%` stat left of its two-line summary.
- **`9:16` (1080×1920)**:
  - Beat 1 stacks all three torn clippings cleanly inside `y: 236..1344` (`340px` height each + `44px` vertical gap); Beat 2 places a high-contrast dark summary card directly beneath the contract sheet.
- **Readcheck Guardrail**: Render background contract filler as geometric rounded bars rather than overlapping micro-text, and mark giant decorative `"“` quotes `decorative: true`.

## 5. Sound Cues & BGM
- **BGM**: `editorial_pulse` (crisp investigative percussion & upright bass)
- `t=0.18s`: `paper_flip` — first front-page clipping slap
- `t=0.65s`: `paper_flip` — second & third press clippings stack
- `t=4.05s`: `whoosh` — transition to contract fine-print exhibit
- `t=5.55s`: `ping` — optical magnifying loupe lock on Clause 14.2
- `t=8.15s`: `marker` — pull-quote underline & `73%` highlighter sweep

## 6. Determinism & Motion Notes
- Seed `drawPaperBackground(..., 204)` and `drawRippedPaperCard(..., { seed })` per clipping so torn newsprint silhouettes remain 100% identical across `seekTo(t)` renders.
- Drive the magnifying loupe glide with `Easing.easeInOutCubic` plus a gentle `Math.sin(glide * Math.PI)` arc for natural hand-guided inspection.
