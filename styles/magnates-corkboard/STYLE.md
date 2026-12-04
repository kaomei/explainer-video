# 22 · True-Crime Corkboard & Polaroid Trail (`magnates-corkboard`)

## Aesthetic & Creator Use Case
Inspired by **MagnatesMedia, Netflix financial thrillers, ColdFusion scandals, and investigative journalism channels**, this style transforms complex corporate fraud and true-crime timelines into a tactile **88%-fill detective evidence corkboard** right from frame zero.

Rather than floating a single lonely card in empty brown space, the entire mahogany-framed corkboard is packed from `t = 0.0s` with **5 custom-illustrated `drawPolaroidCard` exhibits**, torn newsprint clippings, canary yellow sticky notes, offshore SWIFT wire slips, and a metallic micro-cassette recorder.

## Color Palette & Forensic Atmosphere
- **Dark Mahogany & Warm Cork (`#2A1A11` / `#D97706`)**: Mitered wood border framing a warm, textured cork surface with tactile grain flecks, chalk grid lines, and coffee-ring stains.
- **Forensic Crimson (`#DC2626`)**: Push-pins, taut `drawRedYarn` conspiracy strings, redacted eye bars, deficit totals, and the final `SEIZED BY DOJ` stamp.
- **Archival Photo Cream (`#FAF7F0`)**: Thick Polaroid frames, torn newspaper clippings, and SWIFT wire-transfer ledgers.
- **Tungsten & Canary (`#FDE047`)**: Volumetric flashlight beam hotspot, sticky notes (`Audit Missing?`), and live wiretap audio waveform bars.

## 5 Procedural Polaroid Exhibits (Mounted From `t = 0`)
1. **`THE $9B GOLDEN BOY`**: Dusk skyscraper skyline, tailored dark suit silhouette, crimson tie, and red `[REDACTED]` bar.
2. **`JET · N409X`**: Swept-wing private Gulfstream banking above golden midnight runway lights.
3. **`CAYMAN VAULT #409`**: Neoclassical marble bank pediment with five fluted offshore columns.
4. **`SHREDDED LEDGER`**: Balance sheet fed halfway through steel shredder teeth into curling paper strips.
5. **`FEDERAL COURT`**: Courthouse dome and steps illuminated by red-and-blue federal cruiser lights.

## 4-Act Camera & Lighting Choreography (20s Reference)
1. **Act I · Flashlight Sweep on Full Board (`0.0s–5.0s`)**
   - Wide-medium shot of the packed 10-prop corkboard as a warm tungsten flashlight cone sweeps across and locks onto Polaroid #1 (`THE $9B GOLDEN BOY`) and the pinned `"Audit Missing?"` sticky note.
2. **Act II · Shooting Crimson Yarn Trail (`5.0s–10.0s`)**
   - Taut crimson `drawRedYarn` strings shoot sequentially across the board (`Founder → Private Jet → Cayman Vault #409 → Panama Shell Memo → Shredded Ledger`) while the virtual camera and spotlight track along the red thread.
3. **Act III · Macro Wire Ledger & Spinning Cassette (`10.0s–15.0s`)**
   - Forensic close-up onto the pinned SWIFT wire-transfer ledger ticking up to `$3,420,000,000 VANISHED` beside a spinning micro-cassette tape (`LEAKED CALL · 02:14 AM`) with dual rotating reels and a live 28-bar yellow waveform.
4. **Act IV · Full Conspiracy Web & DOJ Stamp Slam (`15.0s–20.0s`)**
   - Overhead evidence lamp illuminates the entire 5-Polaroid crimson web as a giant red `SEIZED BY DOJ` stamp slams down with physical camera shake.

## Dual-Aspect Layout Strategy (`16:9` & `9:16`)
- **`16:9` Landscape (`1920×1080`)**: 2-row wide detective mosaic (`1752×774`) housing all 5 Polaroids, sticky notes, newspaper clipping, Panama memo, and center cassette/ledger cluster; side-by-side macro inspection in Act III.
- **`9:16` Portrait (`1080×1920`)**: 4-band vertical corkboard mosaic (`952×1320`) preserving all 10 tactile props with clean non-overlapping margins above the `cinema_yellow` subtitle zone; stacked macro inspection in Act III.

## Sound Design & Event Cue Map (`EVENTS`)
| Timestamp | SFX Stem | Visual Trigger |
| :---: | :--- | :--- |
| `0.20s` | `click` | Tungsten detective flashlight clicks on over packed board |
| `0.95s` | `whoosh` | Beam locks onto `THE $9B GOLDEN BOY` & `Audit Missing?` |
| `5.00s` | `shutter` | Flash cut into shooting crimson `drawRedYarn` sequence |
| `6.20s` | `paper` | Red string snaps onto `CAYMAN VAULT #409` & `PANAMA MEMO` |
| `10.00s` | `shutter` | Macro zoom onto SWIFT Ledger & `LEAKED CALL · 02:14 AM` tape |
| `10.80s` | `type_tick` | Spinning micro-cassette reels & ticking `$3,420,000,000` counter |
| `15.00s` | `sub_hit` | Full conspiracy web illumination reveal |
| `15.70s` | `stamp` | Giant red `SEIZED BY DOJ` stamp slam + camera shake |

## Anti-Template & Readcheck Guardrails
- Keep ambient cork illumination warm enough (`minPixelStd > 25`) outside the spotlight cone so all 5 Polaroids remain visibly grounded rather than disappearing into pure black.
- Suppress background Polaroid text labels (`showLabels = false`) during the Act III macro overlay so foreground ledger and cassette typography have zero bounding-box overlap.

## Creator Customization Checklist
1. **Swap the 5 Polaroid Exhibits (`L.polaroids` & `PHOTOS`)**: Replace `founder`, `jet`, `cayman`, `shredded`, and `courthouse` labels and procedural canvas vignettes with your investigation's key actors, shell entities, and physical locations.
2. **Update Newspaper & Sticky Notes**: Edit the `WALL ST. CHRONICLE` headline, `Audit Missing?` sticky note, and `PANAMA MEMO` routing slip to match real court filings.
3. **Customize Wire Ledger & Cassette Quote**: Adjust the three timestamped SWIFT wire amounts, final vanished total (`3420000000`), and leaked call quote in Act III.
4. **Final Stamp Text**: Change `"SEIZED BY DOJ"` in `drawStamp(...)` to `"INDICTED"`, `"BANKRUPT"`, `"DECLASSIFIED"`, or `"GUILTY ON ALL COUNTS"`.
