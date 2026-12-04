# Style 15 · Cinema Code & State (`code-walkthrough`)

## 1. Visual DNA & Audience Fit
- **Archetype**: Cinema-grade macOS code window paired with a synchronized runtime memory/queue visualizer.
- **Primary Use Cases**: Concurrency & async patterns, data structures & algorithms, PR/refactoring deep dives, and systems-engineering tutorials.
- **Editorial Promise**: Replaces microscopic IDE screen captures with `22–26px` syntax-highlighted tokens and live state slots that mutate in lockstep with the active execution cursor.

## 2. Palette & Typography Tokens
- **Studio Ground**: `#0B0F17` with `42px` dot matrix and subtle violet/sky ambient backlights.
- **Editor Chrome**: `drawWindowChrome` dark glass (`rgba(13, 17, 26, 0.94)`) with macOS traffic lights.
- **Syntax Highlighting**:
  - Keywords (`async`, `const`, `for`, `await`): `#C084FC`
  - Functions & Constructors (`runPool`, `Promise.all`): `#38BDF8`
  - Strings & Constants (`'slot'`, `'DONE_O1'`, `4`): `#34D399`
  - Active Execution Highlight Bar: `#FACC15` (`0.14` alpha fill + `4px` left rail)
- **Typography**: `ui-monospace, SFMono-Regular, Menlo, monospace` (`700` weight) for code and worker slots; `Inter` (`900`) for benchmark headlines.

## 3. 3-Beat Choreography & Camera Rules
1. **Beat 1 (0–4s · Clean 7-Line Code Reveal)**:
   - Drop in the centered `worker-pool.ts` window and progressively reveal 7 concise lines of bounded concurrency code (`k = 4`) with zero mutex boilerplate.
2. **Beat 2 (4–8s · Active-Line Sweep & Worker Queue Sync)**:
   - Split the stage to pair the code window with 4 live worker slots (`WORKER 01`..`04`), sweeping the `#FACC15` execution highlight from line `02` to `07` while slot progress bars fill (`DONE ✓`, `RUNNING`, `LEASED`).
3. **Beat 3 (8–12s · O(n) -> O(1) Tail-Latency Drop)**:
   - Reveal the complexity upgrade card (`O(n) -> O(k) ≈ O(1)`) alongside comparative P99 latency bars (`840ms` unbounded vs `19ms` worker pool, `-97.7%`).

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**:
  - Centered `78%`-width editor in Beat 1; `56%` left editor + `41%` right stacked 4-slot state panel in Beat 2; full-width benchmark card in Beat 3.
- **`9:16` (1080×1920)**:
  - Full-width `safe.w` editor (`h: 540px`) stacked above a `520px` 2×2 worker-slot state card in Beat 2; tall `960px` complexity & P99 bar card in Beat 3.

## 5. Sound Cues
- `t=0.20s`: `click` — editor line reveal begins
- `t=1.40s`: `tick` — 7-line pool snippet completes
- `t=4.05s`: `whoosh` — companion state panel split
- `t=5.20s`: `pop` — worker slot lease activation
- `t=8.15s`: `chime` — `O(1)` latency drop confirmation

## 6. Determinism & QA Guardrails
- Keep every code line `<= 38` characters and advance token X positions using `drawText(...).width + gap` so adjacent colored tokens never overlap in `readcheck`.

## 7. Quick Parameter Checklist
- Duration: `12s` (`30fps` logical stage, deterministic `seekTo(t)`)
- BGM Preset: `bento_warm`
- Supported Aspects: `16:9` (`1920×1080`) & `9:16` (`1080×1920`)

