# 01 · Three.js Titanium Laptop Launch (`macbook-3d-showcase`)

## Aesthetic & Practical Use Case
The #1 highest-converting format for **SaaS launches, AI developer tools, indie hacker X announcements, and Product Hunt hero videos**. Instead of flat screen recordings, this style renders an anodized metallic 3D laptop in Three.js with studio environment reflections, opens the hinged display in real time, and drives a live 60fps HTML5 `CanvasTexture` UI directly on the 3D screen.

## 4-Act Camera Choreography (20s Reference)
1. **Act I · Lid-Open Cold Reveal (`0s–5s`)**: Low-angle dramatic rim-lit silhouette; hinged lid opens from closed (`1.42 rad`) to ergonomic viewing angle (`-0.18 rad`) as the live dashboard boots.
2. **Act II · Angled Macro UI Glide (`5s–10s`)**: Camera dollies in and orbits right (`x: +2.6, z: 5.8`) while live code & telemetry bars animate inside the 3D screen texture, anchored by 3D-projected vector callouts.
3. **Act III · Exploded Spatial UI Layers (`10s–15s`)**: Translucent floating HUD cards elevate `0.65m` off the display surface in 3D space, demonstrating multi-layer product architecture.
4. **Act IV · Keynote Hero Lockup (`15s–20s`)**: Smooth crane pull-back to balanced hero framing with launch headline, metric chips, and CTA badge.

## Anti-Template Rules
- **Never** draw a static 2D box over a dark background—always drive the 3D `lidPivot`, 3D `camera.position`, and live `laptop.updateScreen()` on every frame `t`.
- In `9:16` Shorts mode, pull `camera.z` slightly back (`+2.4`) and frame headline typography cleanly in the upper safe third above the 3D device.
