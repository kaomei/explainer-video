# Style 29 · S-Tier Ranking Board (`tier-list-ranking`)

## 1. Visual DNA & Audience Fit
Modeled after YouTube's highest-retention ranking format, upgraded with studio typography, spring-damper card snaps, and subtle camera impact physics. Ideal for comparing AI models, software stacks, investment strategies, or product tiers.

## 2. Palette & Typography Tokens
- **Board Ground**: `#0F131C` deep charcoal-navy with `#181F2E` row tracks.
- **Tier Badges**:
  - `S`: `#F43F5E` crimson-rose + `#FACC15` gold winner halo
  - `A`: `#FB923C` vivid tangerine
  - `B`: `#FACC15` warm amber-yellow
  - `C`: `#34D399` mint emerald
- **Typography**: Heavy `Inter` (`weight: 900`) for tier letters and score pills.

## 3. Motion Choreography & Camera Rules
1. **Beat 1 (0–4s · Tier Matrix Reveal)**: Slide in the `S / A / B / C` tier rows with crisp spring stagger and establish the ranking criteria header.
2. **Beat 2 (4–8s · Contender Sorting)**: Snap candidate strategy cards cleanly into `C`, `B`, and `A` rows with score badges while leaving `S-TIER` tantalizingly open.
3. **Beat 3 (8–12s · S-Tier Slam & Shake)**: Slam the #1 winner card into `S-TIER` with decaying camera shake (`shake: 6`) and a glowing `9.8 / 10` crown badge.

## 4. Dual-Aspect Layout Contract (`16:9` & `9:16`)
- **`16:9` (1920×1080)**: Wide horizontal tier lanes holding multiple side-by-side contender cards with generous breathing room.
- **`9:16` (1080×1920)**: Tall 4-row vertical tier stack inside `safe` bounds with high-legibility single hero contender per row.

## 5. Sound Cues
- `t=0.2s`: `whoosh` (tier rows reveal)
- `t=4.3s`: `pop` (C/B/A contender snaps)
- `t=5.5s`: `pop` (A-tier lock)
- `t=8.35s`: `stamp` (S-Tier slam impact)
