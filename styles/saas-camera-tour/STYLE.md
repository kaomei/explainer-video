# Style 25 · Camera-Guided UI Tour (`saas-camera-tour`)

## 1. Visual DNA & Audience Fit
Built for SaaS launches, changelog reels, and B2B product walkthroughs inspired by Linear, Stripe, and Raycast launch films. Instead of flat static screen recordings with tiny unreadable text, stylized vector UI chrome pairs with intentional virtual-camera framing and crisp cursor choreography.

## 2. Palette & Typography Tokens
- **Stage Ground**: `#0B0D17` deep violet-slate with dual ambient glows (`#6366F1` indigo & `#A855F7` orchid).
- **Surface Chrome**: `rgba(15, 19, 34, 0.94)` window cards with `rgba(255, 255, 255, 0.14)` 1.5px hairline borders.
- **Action & Uplift Accents**: `#6366F1` primary action button, `#10B981` emerald uplift curve and verified status pills.
- **Typography**: Geometric sans (`Inter`, `"SF Pro Display"`) with tight headline tracking and tabular figures for live MRR metrics.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · Cursor Glide & Deploy Trigger)**: Frame the SaaS workspace window; glide a crisp vector cursor arrow along a curved path onto `"Deploy AI Workflow"` and fire concentric click ripples on press.
2. **Beat 2 (4–8s · Camera Push Into Live Uplift)**: Push `st.useCamera` smoothly into the hero conversion card (`+184%` uplift & live sparkline) while peripheral UI dims so viewer focus locks onto the metric jump.
3. **Beat 3 (8–12s · Pull-Back & Automated Status Pills)**: Pull camera back to balanced framing and spring-stagger three live orchestration pills (`✓ Synced`, `✓ Verified`, `✓ Live`).

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: Wide desktop SaaS studio window with side-by-side workflow controls and KPI telemetry tiles.
- **`9:16` (1080×1920)**: Tall mobile-first workspace sheet inside `safe` bounds with stacked CTA header, uplift chart card, and vertical/wrapped status pills.

## 5. Sound Cues
- `t=0.25s`: `whoosh` (workspace entrance)
- `t=1.85s`: `click` (cursor triggers `"Deploy AI Workflow"`)
- `t=4.05s`: `whoosh` (camera push into uplift metric)
- `t=8.15s`: `pop` (automated status pills lock in)
