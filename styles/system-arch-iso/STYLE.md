# 35 · 2.5D Cloud Microservices Architecture (`system-arch-iso`)

## Visual DNA & Aesthetic Direction
Designed for **system design explainers, ByteByteGo-style architecture breakdowns, cloud infrastructure launches, and SRE high-availability case studies**.
Breaking completely away from dark neon tech clichés, this style uses a **clean architectural light slate (`#F1F5F9`)** drafting board with crisp 30-degree isometric diamond grid lines and high-contrast `#0F172A` blueprint ink.
Every microservice tier is rendered as a tactile 2.5D shaded volume (`drawIsoPrism` cubes, plinths, and custom stacked database cylinders) linked by deterministic live request streams (`drawFlowEdge`).

## Color Palette & Material System
| Role | Hex | Visual Usage |
| :--- | :--- | :--- |
| **Architectural Light Slate** | `#F1F5F9` | Primary daylight drafting board backdrop with subtle `#CBD5E1` isometric grid |
| **Blueprint Deep Ink** | `#0F172A` | Headlines, leader lines, DB cylinder caps, and `"swiss_brutal"` caption frame |
| **Compute Sky Blue** | `#0284C7` | API Gateway tower, autoscaling Worker Pods (`Pod 1–3`), and core RPC conduits |
| **Edge Shield Emerald** | `#10B981` | Edge CDN Shield prisms, `88% Cache Hit` shockwave rings, and `99.999%` SLA badges |
| **Queue & Cache Amber** | `#F59E0B` | Redis In-Memory Cube, Kafka/SQS async burst micro-blocks, and fallback arcs |

## Typography, Audio & Transition Spec
- **Blueprint Headlines**: `Inter` `900` weight in `#0F172A` deep ink with tight `-1.5px` architectural kerning.
- **Tier Callouts & Telemetry**: `ui-monospace` / `SF Mono` `700–800` badges for `RPS`, `P99 ms`, and cache-hit ratios.
- **Caption Preset**: `"swiss_brutal"` bold `#0F172A` architectural bar with `#0284C7` accent stripe along the lower safe edge.
- **Cut Mode**: `"shutter"` (`#0284C7` & `#0F172A`, `0.2s` window) matching clean engineering drafting wipes.
- **Soundtrack & SFX**: `"bento_warm"` BGM paired with crisp `pop`, `click`, `shutter`, `whoosh`, `ping`, `impact`, and `chime` cues.

## 4-Act Short-Film Choreography (20 Seconds)
1. **Act 0 · Isometric Cloud Stack Extrusion (`0.0s–5.0s`)**
   - On the `#F1F5F9` isometric grid, a base sand-table plinth settles while `Edge CDN`, `API Gateway`, `3 Worker Cubes`, `Redis Cache`, and `Primary/Replica DB Cylinders` extrude upward from `height = 0` with spring stagger physics.
2. **Act 1 · `100,000 RPS` Surge & `88% Edge Cache Hit` (`5.0s–10.0s`)**
   - Live traffic counter surges to `100,000 RPS`!
   - Multi-lane streams flood the **Edge CDN Shield**, which glows `#10B981` emerald and absorbs **`88% CACHE HIT`** at the edge while forwarding `12K RPS` to `API Gateway` and autoscaling `Worker Pods 1–3`.
3. **Act 2 · Redis Fallback & Async Queue Burst Smoothing (`10.0s–15.0s`)**
   - Macro focus on the persistence tier: **Redis In-Memory Cube** serves sub-millisecond hot reads (`0.4ms`), while cache misses and write bursts enter an amber **Async Message Queue** (`5` moving micro-prisms) that drains steadily into **Primary & Read Replica DB Cylinders**.
4. **Act 3 · `99.999% Uptime · 11ms P99` Blueprint Lockup (`15.0s–20.0s`)**
   - Full bird's-eye architectural sand-table with emerald health badges across every tier and a bold Swiss KPI summary strip (`99.999% UPTIME · 11ms P99 · 100K RPS`).

## Dual-Aspect Layout Rules (`16:9` & `9:16`)
- **Landscape (`16:9`, `1920×1080`)**: Wide isometric sand-table spanning left-to-right (`Edge CDN -> Gateway -> 3 Workers -> Redis/Queue -> Primary/Replica DB`) with non-overlapping upper/lower leader callouts.
- **Vertical Shorts (`9:16`, `1080×1920`)**: Top-to-bottom isometric cascade (`Edge CDN` top, `Gateway + 3 Workers` upper-mid, `Redis + Queue` lower-mid, `DB Cylinders` bottom above `y=1540`), keeping generous vertical clearance above `"swiss_brutal"` captions (`y=1665`).

## Anti-Patterns (Strictly Forbidden)
- **Never** revert to a `#070a12` dark background on this style—maintain the signature `#F1F5F9` daylight architectural slate throughout all 4 acts.
- **Never** apply heavy dark vignettes (`vignette <= 0.08`) that muddy the clean `#F1F5F9` drafting paper.
- **Never** use `Math.random()`, `Date.now()`, `stage.drawCaptions`, or `stage.drawChapterRail`.

## Production Adaptation Checklist
1. Map your real system topology onto the 5–7 isometric tiers (Edge/WAF, Ingress/Gateway, Stateless Compute, Cache/Queue, Primary/Replica Storage).
2. Color-code prisms strictly by architectural responsibility: `#10B981` edge protection, `#0284C7` stateless compute, `#F59E0B` state/buffering, `#0F172A` durable persistence.
3. Draw `drawFlowEdge` conduits *before* `drawIsoPrism` blocks so request lines tuck cleanly beneath 2.5D plinth bases.
4. Keep node chips concise (`<= 14` uppercase monospace characters) anchored consistently below each prism base (`cy + 24`).
5. Run `node core/render/readcheck.mjs system-arch-iso --aspect both` to guarantee zero chip collisions in `16:9` and `9:16`.

