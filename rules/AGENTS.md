# Explainer Video Studio Rules

- When creating or editing explainer scenes (`ExplainerStage`), keep `render(t)` / `seekTo(t)` 100% deterministic: use `createRng(seed)` and `noise2D` from `/core/runtime/motion.js`, never `Math.random()` or `Date.now()`.
- Support both `16:9` (`1920x1080`) and `9:16` (`1080x1920`) layouts via `st.isPortrait` and `st.safe`.
- Run `node core/render/readcheck.mjs <target> --aspect both` to verify zero out-of-frame text and zero text collisions before final MP4 rendering.
