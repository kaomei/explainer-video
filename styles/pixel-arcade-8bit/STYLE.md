# 39 · 16-Bit Pixel RPG Explainer Quest (`pixel-arcade-8bit`)

## Visual DNA & Aesthetic Intent
Built for **gamified product explainers, developer tool launches, coding tutorials, and high-retention Shorts/Reels**, this style turns tedious workflow pain points into an energetic 16-bit / PICO-8 RPG dungeon quest.
Every character, heart icon, boss monster, treasure chest, sword, castle turret, and dungeon brick is rendered strictly with crisp integer `ctx.fillRect` pixel matrices on a vibrant `#1D2B53` arcade navy stage—delivering authentic retro console charm without a single external sprite sheet.

Core visual signatures:
- **Authentic PICO-8 5-Color Punch**: High-contrast `#1D2B53` midnight dungeon sky, `#FF004D` boss/heart crimson, `#00E436` victory emerald, `#FFEC27` loot gold, and `#29ADFF` hero/blade cyan.
- **Persistent Arcade RPG HUD**: Top status bar featuring `HERO LV.01 -> LV.99`, three pixel hearts (`♥ ♥ ♥`), animated `XP` gauge, and ticking arcade score counter.
- **Pure Integer Pixel Sprites**: Custom deterministic sprite renderer (`drawSprite`) for the bouncing Indie Dev Hero, Timeline Golem Boss, Golden Skill Chest, and `+99 Code Automation Sword`.

## Palette & Arcade Roles
| Token | Hex | RPG Quest Role |
| :--- | :--- | :--- |
| **Dungeon Navy** | `#1D2B53` | Starfield arcade sky, server-castle battlements, and RPG dialog fill. |
| **Boss Crimson** | `#FF004D` | Pixel hearts `♥ ♥ ♥`, `9,999 HP` Boss Golem, stamina drain, and critical hit sparks. |
| **Emerald XP** | `#00E436` | Level-up XP bar, victory stats, and `"SHIPPED IN 30s"` quest clear badges. |
| **Treasure Gold** | `#FFEC27` | `"STAGE 1"` arcade title, Golden Skill Chest, sword hilt, and `"LEVEL UP!"` banner. |
| **Mana Sky Blue** | `#29ADFF` | Hero cape/visor, `+99 Code Sword` blade arc, and server dungeon brick trim. |

## 4-Act Film Choreography (20 Seconds)
1. **Act I · `"STAGE 1 · SOLO DEV QUEST"` Title Screen (`0.0s–5.0s`)**
   - Twinkling pixel starfield and silhouette server-castle towers frame the double-bordered arcade plaque `"STAGE 1 · SOLO DEV QUEST"` while the pixel Hero bounces across the dungeon bricks.
2. **Act II · Boss Encounter: `"MANUAL VIDEO EDITING (9,999 HP)"` (`5.0s–10.0s`)**
   - Hero confronts the towering crimson Timeline Golem (`9,999 HP`), dodging pixel error fireballs as the `"CLOCK STAMINA"` meter drains down to `14%`.
3. **Act III · Golden Skill Chest & `+99 Code Sword` (`10.0s–15.0s`)**
   - Hero pops open a glowing `#FFEC27` Golden Skill Chest, erupting a deterministic rainbow PICO-8 pixel fountain and levitating the legendary `"+99 CODE AUTOMATION SWORD"`.
4. **Act IV · `9,999 DMG!` Critical Hit & `LEVEL UP!` Fanfare (`15.0s–20.0s`)**
   - Sweeping `#29ADFF` sword slash shatters the Boss into pixel blocks with a `"9,999 DMG! CRITICAL!"` callout, maxing the XP bar to `LV.99` under `"LEVEL UP! SHIPPED IN 30s"`.

## Typography, Audio & Cinema Grammar
- **Typography**: Bold blocky monospace (`ui-monospace, "Courier New", Menlo`) with crisp dark pixel outlines for damage numbers, HUD counters, and RPG item cards.
- **Captions**: `drawStyledCaptions(stage, t, CAPTIONS, "rpg_pixel", { bg: "#121B36", accent: "#FFEC27", color: "#FFFFFF" })`.
- **Transitions**: `drawCutTransition(stage, t, [5.0, 10.0, 15.0], "iris", { color: "#0B1021" })` — classic retro arcade iris wipe.
- **Audio**: `"kinetic_drums"` arcade beat paired with `"pop"`, `"whoosh"`, `"impact"`, `"chime"`, `"riser"`, and `"click"` SFX.

## Dual-Aspect Framing Rules (`16:9` & `9:16`)
- Position the dungeon brick floor right above `floorY` (`H - 325` on `9:16`, `H - 155` on `16:9`) so the entire quest arena sits cleanly above the `"rpg_pixel"` dialogue box.
- Scale sprite pixel size dynamically (`px = isPortrait ? 9 : 10`) and keep combat callouts (`9,999 DMG!`) and victory banners (`LEVEL UP!`) in distinct vertical bands with `>= 1.55x` spacing.

## Anti-Patterns (Strictly Forbidden)
- **Never** draw blurry anti-aliased vector circles for sprites or particles—use integer `Math.round` `ctx.fillRect` blocks!
- **Never** call `stage.drawCaptions` or `stage.drawChapterRail`, and **never** use `Math.random()`.

## Verification Checklist
- Run `node core/render/readcheck.mjs pixel-arcade-8bit --aspect both` and verify `passed: true` on both `16:9` and `9:16`.
- Confirm all character, heart, boss, chest, and sword sprites snap to integer pixel coordinates (`Math.round`) with crisp edges.
- Confirm persistent top RPG HUD (`HERO LV`, `♥♥♥`, `XP` gauge) remains anchored inside `safe.top` across all four acts.
- Confirm Act II `9,999 HP` Timeline Golem Boss fireballs and draining stamina chip never collide with the top Boss HP bar.
- Confirm Act III Golden Skill Chest fountain uses deterministic `createRng(9999)` velocities for repeatable frame capture.
- Confirm Act IV `"CRITICAL HIT · 9,999 DMG!"` chip and `"LEVEL UP! SHIPPED IN 30s"` plaque sit in separate vertical bands.
- Confirm `"iris"` scene transitions at `[5.0, 10.0, 15.0]` pair cleanly with `"kinetic_drums"` BGM and arcade SFX cues.
