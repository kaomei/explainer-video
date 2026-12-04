# 45 · Bauhaus Primary Geometry & Rhythm (`bauhaus-construct`)

## Visual DNA & Curatorial Purpose
Inspired by Walter Gropius's Staatliches Bauhaus (Weimar 1919 / Dessau 1925), Wassily Kandinsky's
primary shape-color correspondence, and László Moholy-Nagy's constructivist compositions,
`bauhaus-construct` turns design philosophy into kinetic museum installations. Over warm Weimar
exhibition cream stock (`#F3ECE0`) framed by heavy `#111111` `4px` architectural rules, primary
geometric forms slide along mechanical drafting rails into dynamic equilibrium.

## Assigned Palette & Constructivist Roles
- **Weimar Exhibition Cream (`#F3ECE0`)**:
  Tactile cotton lithography surface (`drawPaperBackground`) with subtle natural paper fibers.
- **Bauhaus Red (`#D92B2B`)**:
  Primary solar circles, swinging pendulum bobs, and diagonal constructivist crossbars.
- **Mustard Yellow (`#F2B705`)**:
  Acute Kandinsky equilateral triangles, counter-rotating escapement gears, and exhibition solar discs.
- **Prussian Blue (`#1B4965`)**:
  Horizontal structural beams, semicircular protractor arcs, and Dessau curtain-wall grids.
- **Architectural Black (`#111111`)**:
  Heavy `3.5px–7px` borders, mechanical pendulum rods, diagonal tension bars, and geometric headlines.

## Typography & Sound Direction
- **Geometric Display**: `Inter, "Futura", "Helvetica Neue", sans-serif` (`weight: 900`, uppercase).
- **Curatorial Folio**: `ui-monospace, "SF Mono", Menlo, monospace` (`weight: 800`, modular tags).
- **Caption Preset**: `"swiss_brutal"` `#111111` architectural bar with `#D92B2B` Bauhaus Red tab.
- **Cut Transition**: `"shutter"` (`#D92B2B` & `#111111` angled constructivist wipe at `[5.0, 10.0, 15.0]`).
- **Audio Bed & Foley**: `"bento_warm"` BGM paired with `"whoosh"`, `"stamp"`, `"shutter"`, `"click"`, and `"impact"`.

## 4-Act Short Film Choreography (20 Seconds)
1. **Act 0 · Interlocking Primary Geometry on Mechanical Tracks (`0.0s–5.0s`)**
   - Dashed drafting rails and a compass circle guide a `#D92B2B` circle, `#F2B705` triangle,
     `#1B4965` horizontal beam, and `#111111` diagonal bar into pinned equilibrium under `"FORM FOLLOWS FUNCTION."`
2. **Act 1 · Geometric Pendulum Clock & Functional Triad (`5.0s–10.0s`)**
   - A mechanical Bauhaus pendulum (`#111111` rod + `#D92B2B` bob + `#F2B705` rotating gear +
     `#1B4965` degree arc) swings rhythmically alongside Kandinsky's functional triad badges.
3. **Act 2 · 3-Module Architectural Proportion Breakdown (`10.0s–15.0s`)**
   - Heavy `#111111` rules partition three proportional bays (`01 · CRAFT`, `02 · GEOMETRY`,
     `03 · UTILITY`) swept by a live dashed drafting T-square caliper.
4. **Act 3 · Museum Exhibition Poster Lockup (`15.0s–20.0s`)**
   - Stepped Prussian Blue blocks, a Mustard Yellow solar disc, and a tilted Bauhaus Red crossbar
     anchor `"BAUHAUS 1919–2026 · UNITY OF ART & TECHNOLOGY."`

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`1920×1080`)**:
  Exhibition border spans above `y = 930`; Act 1 flanks the pendulum left/right with triad chips;
  Act 2 presents 3 side-by-side architectural columns; Act 3 pairs left poster lockup with right monument.
- **Portrait (`1080×1920`)**:
  Exhibition frame ends at `y = 1585` cleanly above `"swiss_brutal"` captions (`y = 1665`); Act 1
  stacks triad chips beneath the pendulum; Act 2 stacks 3 horizontal elevation bays for generous copy width.
- Maintain `>= 1.55×` font-size vertical spacing and pass explicit `maxWidth` on all `stage.drawText` calls.

## Anti-Patterns (Strict Prohibitions)
- **NEVER** use dark neon tech grids, soft drop-shadow SaaS cards, or pastel gradients.
- **NEVER** call `stage.drawCaptions` or `stage.drawChapterRail`.
- **NEVER** use `Math.random()` or `Date.now()`.
