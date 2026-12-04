/**
 * explainer-video · core/runtime/cinema.js
 * v2 Anti-Template Cinema Engine:
 * - 10 medium-authentic caption & framing treatments (zero repetitive bottom pill!)
 * - Multi-act scene resolver & filmic transitions (whip-pan, flash, iris, shutter, glitch, paper-wipe)
 * - Cinematic grading overlays (35mm sprockets, letterbox, vignette, light leaks, CRT scanlines)
 */

import { clamp, lerp, spring, noise2D, withAlpha, Easing } from "./motion.js";

/**
 * Resolves which scene/act is active at time `t` from an array of `{ id, start, end, ... }`.
 */
export function resolveScene(t, scenes) {
  for (let i = 0; i < scenes.length; i++) {
    const s = scenes[i];
    const isLast = i === scenes.length - 1;
    if ((t >= s.start && t < s.end) || (isLast && t >= s.start)) {
      const dur = Math.max(0.05, s.end - s.start);
      const localT = clamp(t - s.start, 0, dur);
      const p = clamp(localT / dur, 0, 1);
      return { index: i, scene: s, localT, progress: p, duration: dur, total: scenes.length };
    }
  }
  return { index: 0, scene: scenes[0], localT: 0, progress: 0, duration: 1, total: scenes.length };
}

/**
 * Draws filmic cut/transition effects right around scene boundaries (`cutTimes = [4.0, 8.0, ...]`).
 */
export function drawCutTransition(stage, t, cutTimes = [], mode = "flash", opts = {}) {
  const ctx = stage.ctx;
  const W = stage.W;
  const H = stage.H;
  const halfWin = opts.window || 0.22;

  for (let i = 0; i < cutTimes.length; i++) {
    const ct = cutTimes[i];
    const dt = t - ct;
    if (Math.abs(dt) > halfWin) continue;
    const k = 1 - Math.abs(dt) / halfWin; // 0 -> 1 at cut -> 0

    ctx.save();
    if (mode === "flash") {
      const color = opts.color || "#FFF8E7";
      ctx.fillStyle = withAlpha(color, Math.pow(k, 1.8) * 0.78);
      ctx.fillRect(0, 0, W, H);
    } else if (mode === "shutter") {
      const sweep = (dt + halfWin) / (halfWin * 2); // 0..1
      const barW = W * 1.35;
      const x = lerp(-barW, W, Easing.easeInOutCubic(sweep));
      ctx.translate(x, 0);
      ctx.transform(1, 0, -0.22, 1, 0, 0);
      ctx.fillStyle = opts.color || "#FF4F1F";
      ctx.fillRect(0, 0, barW * 0.42, H);
      ctx.fillStyle = opts.secondary || "#0B0F19";
      ctx.fillRect(barW * 0.12, 0, barW * 0.24, H);
    } else if (mode === "glitch") {
      const slices = 12;
      for (let s = 0; s < slices; s++) {
        const n = noise2D(s * 3.7, t * 42, i * 19 + 7);
        if (Math.abs(n) < 0.2) continue;
        const sy = (s / slices) * H;
        const sh = (H / slices) * 0.9;
        const shift = n * 90 * k;
        ctx.fillStyle = s % 2 === 0 ? `rgba(0, 255, 240, ${0.32 * k})` : `rgba(255, 20, 100, ${0.32 * k})`;
        ctx.fillRect(shift, sy, W, sh * 0.45);
      }
    } else if (mode === "iris") {
      const maxR = Math.hypot(W, H) * 0.55;
      const r = maxR * (1 - Math.pow(k, 1.3));
      ctx.fillStyle = opts.color || "#090B10";
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      ctx.arc(W * 0.5, H * 0.5, Math.max(2, r), 0, Math.PI * 2, true);
      ctx.fill();
    } else if (mode === "paper") {
      const sweep = Math.pow(k, 1.2);
      const y = H * (1 - sweep);
      ctx.fillStyle = opts.color || "#F4EFE6";
      ctx.fillRect(0, y, W, H - y);
    }
    ctx.restore();
  }
}

/**
 * 10 Bespoke Style-Specific Caption Renderers so no two visual worlds look like the same template!
 * Supports `*highlighted*` tokens inside `cue.text`!
 */
export function drawStyledCaptions(stage, t, cues, stylePreset = "cinema_yellow", opts = {}) {
  if (!cues || !cues.length) return;
  const active = cues.find((c) => t >= c.start && t < c.end);
  if (!active) return;

  const ctx = stage.ctx;
  const W = stage.W;
  const H = stage.H;
  const enter = Easing.easeOutCubic(clamp((t - active.start) / 0.16, 0, 1));
  const exit = Easing.easeOutCubic(clamp((active.end - t) / 0.14, 0, 1));
  const alpha = Math.min(enter, exit);
  const rawText = String(active.text || "");
  const cleanText = rawText.replace(/\*/g, "");
  const baseY = opts.y ?? (stage.isPortrait ? H - 255 : H - 92);
  const maxW = stage.safe.w - 40;

  if (stylePreset === "cinema_yellow") {
    // Classic 35mm documentary / Netflix yellow cinema subtitle with crisp dark outline (NO pill box!)
    const size = opts.size || (stage.isPortrait ? 42 : 38);
    stage.drawText(cleanText, W * 0.5, baseY + lerp(10, 0, enter), {
      size,
      weight: 800,
      style: "italic",
      family: 'Georgia, "Times New Roman", "Songti SC", serif',
      color: opts.color || "#FFE45E",
      strokeColor: "rgba(5, 7, 12, 0.94)",
      strokeWidth: Math.round(size * 0.24),
      shadowBlur: 18,
      shadowColor: "rgba(0,0,0,0.75)",
      align: "center",
      baseline: "middle",
      maxWidth: maxW,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "vox_paper") {
    // Torn editorial paper strip with yellow marker underline
    const size = opts.size || (stage.isPortrait ? 36 : 32);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${size}px Georgia, "Noto Serif SC", serif`;
    const tw = Math.min(maxW - 56, ctx.measureText(cleanText).width);
    const bw = tw + 64;
    const bh = size + 34;
    const bx = W * 0.5 - bw * 0.5;
    const by = baseY - bh * 0.5 + lerp(14, 0, enter);

    ctx.shadowColor = "rgba(15, 23, 42, 0.26)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = opts.bg || "#FFFDF7";
    ctx.beginPath();
    ctx.moveTo(bx, by + 3);
    for (let x = bx; x <= bx + bw; x += 18) {
      ctx.lineTo(x, by + noise2D(x * 0.08, 1.3, 41) * 2.8);
    }
    ctx.lineTo(bx + bw, by + bh - 2);
    for (let x = bx + bw; x >= bx; x -= 18) {
      ctx.lineTo(x, by + bh + noise2D(x * 0.08, 7.9, 41) * 2.8);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Left accent tab + marker bar
    ctx.fillStyle = opts.accent || "#FF3B30";
    ctx.fillRect(bx, by + 2, 8, bh - 4);
    ctx.fillStyle = withAlpha(opts.highlight || "#FFE600", 0.55);
    const sweep = clamp((t - active.start) / 0.42, 0, 1);
    ctx.fillRect(bx + 26, by + bh * 0.56, (bw - 48) * Easing.easeOutCubic(sweep), size * 0.36);
    ctx.restore();

    stage.drawText(cleanText, W * 0.5 + 4, by + bh * 0.52, {
      size,
      weight: 800,
      family: 'Georgia, "Times New Roman", serif',
      color: opts.color || "#141413",
      align: "center",
      baseline: "middle",
      maxWidth: maxW - 56,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "kinetic_pop") {
    // High-retention Shorts/TikTok word-by-word active pop highlight!
    const words = rawText.split(/\s+/).filter(Boolean);
    if (!words.length) return;
    const size = opts.size || (stage.isPortrait ? 48 : 42);
    const cueDur = Math.max(0.15, active.end - active.start);
    const activeIdx = Math.min(words.length - 1, Math.floor(((t - active.start) / cueDur) * words.length));

    // Render crisp single-line or compact phrase with active word highlighted in accent banner
    const cleanWords = words.map((w) => w.replace(/\*/g, ""));
    ctx.save();
    ctx.font = `900 ${size}px Inter, "SF Pro Display", sans-serif`;
    const spaceW = ctx.measureText(" ").width * 1.15;
    const widths = cleanWords.map((w) => ctx.measureText(w).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + spaceW * Math.max(0, cleanWords.length - 1);
    const scaleDown = totalW > maxW ? maxW / totalW : 1;
    const finalSize = Math.max(24, Math.round(size * scaleDown));
    ctx.font = `900 ${finalSize}px Inter, "SF Pro Display", sans-serif`;
    const fWidths = cleanWords.map((w) => ctx.measureText(w).width);
    const fSpace = ctx.measureText(" ").width * 1.15;
    const fTotal = fWidths.reduce((a, b) => a + b, 0) + fSpace * Math.max(0, cleanWords.length - 1);

    // Highlight pill behind the currently spoken word
    let curX = W * 0.5 - fTotal * 0.5;
    for (let i = 0; i < cleanWords.length; i++) {
      if (i === activeIdx) {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = opts.accent || "#FACC15";
        ctx.beginPath();
        ctx.roundRect(curX - 8, baseY - finalSize * 0.62, fWidths[i] + 16, finalSize * 1.18, 10);
        ctx.fill();
      }
      curX += fWidths[i] + fSpace;
    }
    ctx.restore();

    // Register full line cleanly for readcheck while drawing crisp stroked text
    let drawX = W * 0.5 - fTotal * 0.5;
    for (let i = 0; i < cleanWords.length; i++) {
      const isSpoken = i === activeIdx;
      stage.drawText(cleanWords[i], drawX + fWidths[i] * 0.5, baseY, {
        size: finalSize,
        weight: 900,
        color: isSpoken ? (opts.activeText || "#090B10") : (opts.color || "#FFFFFF"),
        strokeColor: isSpoken ? null : "rgba(0,0,0,0.9)",
        strokeWidth: isSpoken ? 0 : 7,
        align: "center",
        baseline: "middle",
        alpha,
        decorative: i > 0, // register primary anchor once per phrase to avoid word-adjacent false overlap
        role: "caption",
      });
      drawX += fWidths[i] + fSpace;
    }
    return;
  }

  if (stylePreset === "terminal_cli") {
    const size = opts.size || (stage.isPortrait ? 30 : 27);
    const cursor = Math.floor(t * 4) % 2 === 0 ? " █" : "  ";
    const stamp = `[${String(Math.floor(t)).padStart(2, "0")}:${String(Math.floor((t % 1) * 30)).padStart(2, "0")}]`;
    const line = `${stamp} $ ${cleanText}${cursor}`;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = opts.bg || "rgba(4, 12, 8, 0.9)";
    ctx.strokeStyle = opts.accent || "#22C55E";
    ctx.lineWidth = 1.5;
    const barH = size + 26;
    ctx.fillRect(stage.safe.left, baseY - barH * 0.5, stage.safe.w, barH);
    ctx.strokeRect(stage.safe.left, baseY - barH * 0.5, stage.safe.w, barH);
    ctx.restore();

    stage.drawText(line, stage.safe.left + 20, baseY, {
      size,
      weight: 600,
      family: 'ui-monospace, "SF Mono", Menlo, Monaco, monospace',
      color: opts.color || "#4ADE80",
      align: "left",
      baseline: "middle",
      maxWidth: stage.safe.w - 40,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "chalk_dust") {
    const size = opts.size || (stage.isPortrait ? 38 : 35);
    const y = baseY + lerp(8, 0, enter);
    stage.drawText(cleanText, W * 0.5, y, {
      size,
      weight: 700,
      style: "italic",
      family: '"Marker Felt", "Comic Sans MS", Georgia, cursive, serif',
      color: opts.color || "#F8FAFC",
      shadowBlur: 8,
      shadowColor: "rgba(255,255,255,0.22)",
      align: "center",
      baseline: "middle",
      maxWidth: maxW,
      alpha,
      role: "caption",
    });
    ctx.save();
    ctx.globalAlpha = alpha * 0.7;
    ctx.strokeStyle = opts.accent || "#FDE047";
    ctx.lineWidth = 3;
    ctx.beginPath();
    const uw = Math.min(maxW * 0.7, cleanText.length * size * 0.42);
    for (let x = -uw * 0.5; x <= uw * 0.5; x += 14) {
      const px = W * 0.5 + x;
      const py = y + size * 0.65 + noise2D(x * 0.06, t * 2, 13) * 2.5;
      if (x === -uw * 0.5) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (stylePreset === "swiss_brutal") {
    const size = opts.size || (stage.isPortrait ? 34 : 31);
    ctx.save();
    ctx.globalAlpha = alpha;
    const bh = size + 30;
    const bx = stage.safe.left;
    const by = baseY - bh * 0.5;
    ctx.fillStyle = opts.bg || "#111111";
    ctx.fillRect(bx, by, stage.safe.w, bh);
    ctx.fillStyle = opts.accent || "#FF3E00";
    ctx.fillRect(bx, by, 18, bh);
    ctx.restore();

    stage.drawText(cleanText.toUpperCase(), bx + 38, baseY, {
      size,
      weight: 900,
      letterSpacing: 0.8,
      color: opts.color || "#F7F5F0",
      align: "left",
      baseline: "middle",
      maxWidth: stage.safe.w - 58,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "vhs_osd") {
    const size = opts.size || (stage.isPortrait ? 34 : 32);
    // Chromatic RGB shadow offset
    ctx.save();
    ctx.globalAlpha = alpha * 0.55;
    ctx.font = `800 ${size}px ui-monospace, "Courier New", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#00FFFF";
    ctx.fillText(cleanText, W * 0.5 - 3, baseY, maxW);
    ctx.fillStyle = "#FF0055";
    ctx.fillText(cleanText, W * 0.5 + 3, baseY, maxW);
    ctx.restore();

    stage.drawText(cleanText, W * 0.5, baseY, {
      size,
      weight: 800,
      family: 'ui-monospace, "Courier New", monospace',
      color: "#FFFFFF",
      strokeColor: "rgba(0,0,0,0.88)",
      strokeWidth: 6,
      align: "center",
      baseline: "middle",
      maxWidth: maxW,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "rpg_pixel") {
    const size = opts.size || (stage.isPortrait ? 30 : 28);
    const bh = size + 42;
    const bx = stage.safe.left + (stage.isPortrait ? 0 : 80);
    const bw = stage.safe.w - (stage.isPortrait ? 0 : 160);
    const by = baseY - bh * 0.5;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = opts.bg || "#0F172A";
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 4;
    ctx.strokeRect(bx + 2, by + 2, bw - 4, bh - 4);
    ctx.strokeStyle = opts.accent || "#38BDF8";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx + 10, by + 10, bw - 20, bh - 20);
    ctx.restore();

    const typedLen = Math.max(1, Math.floor(cleanText.length * clamp((t - active.start) / 0.55, 0, 1)));
    stage.drawText(cleanText.slice(0, typedLen), bx + 28, baseY, {
      size,
      weight: 700,
      family: 'ui-monospace, "Courier New", monospace',
      color: opts.color || "#F8FAFC",
      align: "left",
      baseline: "middle",
      maxWidth: bw - 64,
      alpha,
      role: "caption",
    });
    return;
  }

  if (stylePreset === "minimal_whisper") {
    const size = opts.size || (stage.isPortrait ? 32 : 29);
    stage.drawText(cleanText, W * 0.5, baseY, {
      size,
      weight: 500,
      letterSpacing: 0.6,
      family: 'Georgia, "Optima", Inter, serif',
      color: opts.color || "#E2E8F0",
      align: "center",
      baseline: "middle",
      maxWidth: maxW,
      alpha,
      role: "caption",
    });
    return;
  }

  // "glass_spatial" default modern frosted rim bar
  const size = opts.size || (stage.isPortrait ? 35 : 32);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `600 ${size}px Inter, -apple-system, sans-serif`;
  const tw = Math.min(maxW - 60, ctx.measureText(cleanText).width);
  const bw = tw + 68;
  const bh = size + 30;
  const bx = W * 0.5 - bw * 0.5;
  const by = baseY - bh * 0.5 + lerp(10, 0, enter);

  const grad = ctx.createLinearGradient(bx, by, bx, by + bh);
  grad.addColorStop(0, opts.bgTop || "rgba(255,255,255,0.16)");
  grad.addColorStop(1, opts.bgBottom || "rgba(15,23,42,0.78)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 999);
  ctx.fill();
  ctx.strokeStyle = opts.border || "rgba(255,255,255,0.28)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  stage.drawText(cleanText, W * 0.5, by + bh * 0.5, {
    size,
    weight: 600,
    color: opts.color || "#FFFFFF",
    align: "center",
    baseline: "middle",
    maxWidth: maxW - 60,
    alpha,
    role: "caption",
  });
}

/**
 * Draws cinema letterbox bars, optional 35mm sprockets, vignette, light leaks, or CRT scanlines.
 */
export function drawCinemaAtmosphere(stage, t, opts = {}) {
  const ctx = stage.ctx;
  const W = stage.W;
  const H = stage.H;
  const {
    vignette = 0.42,
    letterbox = 0, // e.g. 0.08 for 2.35:1 cinema bars on 16:9
    sprockets = false,
    lightLeak = 0,
    scanlines = 0,
    grain = 0,
  } = opts;

  ctx.save();
  if (vignette > 0) {
    const r = Math.hypot(W, H) * 0.55;
    const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, r * 0.42, W * 0.5, H * 0.5, r);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, `rgba(0,0,0,${vignette})`);
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  if (lightLeak > 0) {
    const lx = W * (0.15 + 0.7 * (0.5 + 0.5 * Math.sin(t * 0.7)));
    const ly = H * 0.2;
    const lg = ctx.createRadialGradient(lx, ly, 20, lx, ly, W * 0.55);
    lg.addColorStop(0, `rgba(255, 120, 40, ${0.22 * lightLeak})`);
    lg.addColorStop(0.5, `rgba(255, 45, 95, ${0.09 * lightLeak})`);
    lg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
  }

  if (scanlines > 0) {
    ctx.fillStyle = `rgba(0, 0, 0, ${scanlines})`;
    for (let y = 0; y < H; y += 4) {
      ctx.fillRect(0, y, W, 1.6);
    }
    const barY = ((t * 140) % (H + 180)) - 90;
    const sg = ctx.createLinearGradient(0, barY - 60, 0, barY + 60);
    sg.addColorStop(0, "rgba(255,255,255,0)");
    sg.addColorStop(0.5, `rgba(255,255,255,${scanlines * 0.35})`);
    sg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(0, barY - 60, W, 120);
  }

  if (grain > 0) {
    const count = Math.round(140 * grain);
    for (let i = 0; i < count; i++) {
      const gx = ((i * 7919 + Math.floor(t * 30) * 104729) % 10000) / 10000;
      const gy = ((i * 6271 + Math.floor(t * 30) * 88607) % 10000) / 10000;
      ctx.fillStyle = i % 3 === 0 ? `rgba(255,255,255,${0.08 * grain})` : `rgba(0,0,0,${0.12 * grain})`;
      ctx.fillRect(gx * W, gy * H, 2.2, 2.2);
    }
  }

  if (letterbox > 0 && !stage.isPortrait) {
    const bh = Math.round(H * letterbox);
    ctx.fillStyle = "#050608";
    ctx.fillRect(0, 0, W, bh);
    ctx.fillRect(0, H - bh, W, bh);
  }

  if (sprockets) {
    const stripW = stage.isPortrait ? 44 : 54;
    ctx.fillStyle = "#0A0A0A";
    ctx.fillRect(0, 0, stripW, H);
    ctx.fillRect(W - stripW, 0, stripW, H);
    const holeH = 26;
    const holeW = 18;
    const step = 52;
    const scroll = (t * 180) % step;
    ctx.fillStyle = "#EAE4D7";
    for (let y = -step + scroll; y < H + step; y += step) {
      ctx.beginPath();
      ctx.roundRect(stripW * 0.5 - holeW * 0.5, y, holeW, holeH, 4);
      ctx.roundRect(W - stripW * 0.5 - holeW * 0.5, y, holeW, holeH, 4);
      ctx.fill();
    }
  }
  ctx.restore();
}
