#!/usr/bin/env node
/**
 * explainer-video · scripts/build-launch-trailer.mjs
 * Compiles the 22.0-Second (128 BPM) "The Last Boring Explainer" Official Launch Trailer
 * in BOTH `16:9` (1920×1080) and `9:16` (1080×1920):
 * - 0.00s–2.81s: Fourth-Wall Meta Hook! Opens on a dull white Arial corporate PowerPoint slide
 *   whose red chart explodes through the slide ceiling, then PHYSICALLY RIPS THE PAPER SLIDE IN HALF
 *   with fibrous torn edges & cast drop shadows to reveal the sunlit 3D $1B Skyscraper world!
 * - 2.81s–11.25s: Day-and-Night 3D Physical-World Montage (Stratosphere Tower -> Draining Glass Tank ->
 *   Desert Dominoes -> Sunset Ocean Iceberg -> Sunlit Archimedes Lever -> 4,000-Week Paper Wave ->
 *   3D Crime Maquette -> Alpine Spotlight Map -> Refractive Glass Manifesto).
 * - 11.25s–15.00s: Live Split-Screen `$ npx explainer-video shadcn-ui/ui` -> Daylight 3D MacBook & 3D Skyline.
 * - 15.00s–18.75s: Native 9:16 Trio + 4×3 Day/Night Living 12-World Camera Pull-Back.
 * - 18.75s–22.00s: Sculptural Keynote Finale ("Explainer Video — Never ship a boring frame again.").
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderExplainer } from "../core/render/render-video.mjs";
import { launchHeadlessBrowser } from "../core/render/browser.mjs";
import { encodePayloadBase64Url } from "../core/repo-ingest.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SHOWCASE_DIR = path.join(REPO_ROOT, "out/showcase");

const SHADCN_PAYLOAD = encodePayloadBase64Url({
  owner: "shadcn-ui",
  name: "shadcn/ui",
  fullName: "shadcn-ui/ui",
  tagline: "Beautifully designed components built with Radix & Tailwind.",
  stars: 86400,
  language: "TypeScript",
  license: "MIT",
  version: "v2.4",
  installCmd: "npx shadcn@latest init",
  cloneCmd: "git clone https://github.com/shadcn-ui/ui",
  pills: ["86,400 GitHub Stars", "MIT · TypeScript", "16:9 & 9:16 Ready"],
});

async function captureCleanClips(clipDir) {
  fs.mkdirSync(clipDir, { recursive: true });
  fs.mkdirSync(SHOWCASE_DIR, { recursive: true });

  const specs16 = [
    { key: "tower", target: "wealth-scale-skyscraper?nocap=1", start: 7.5, dur: 4.0 },
    { key: "tank", target: "subscription-trap-leak?nocap=1", start: 6.5, dur: 3.8 },
    { key: "domino", target: "domino-chain-3d?nocap=1", start: 7.5, dur: 3.8 },
    { key: "iceberg", target: "hidden-monopoly-iceberg?nocap=1", start: 7.2, dur: 3.8 },
    { key: "lever", target: "pareto-80-20-lever?nocap=1", start: 7.5, dur: 3.8 },
    { key: "weeks", target: "life-in-4000-weeks?nocap=1", start: 8.0, dur: 3.8 },
    { key: "crime", target: "fern-3d-crime-room?nocap=1", start: 7.5, dur: 3.8 },
    { key: "mapspot", target: "spotlight-map-flyover?nocap=1", start: 7.5, dur: 3.8 },
    { key: "sunny", target: "sunnyv2-rise-fall?nocap=1", start: 9.0, dur: 3.6 },
    { key: "foundry", target: "ai-automation-pipeline?nocap=1", start: 7.5, dur: 3.6 },
    { key: "glass", target: "liquid-glass-manifesto?nocap=1", start: 7.0, dur: 3.8 },
    { key: "blackhole", target: "blackhole-glsl?nocap=1", start: 5.5, dur: 3.8 },
    { key: "shadcn_mac", target: `macbook-3d-showcase?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 6.5, dur: 3.6 },
    { key: "shadcn_sky", target: `github-3d-skyline?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 10.2, dur: 3.6 },
  ];

  const specs9 = [
    { key: "p_tower", target: "wealth-scale-skyscraper?nocap=1", start: 7.5, dur: 4.2 },
    { key: "p_tank", target: "subscription-trap-leak?nocap=1", start: 6.5, dur: 4.2 },
    { key: "p_domino", target: "domino-chain-3d?nocap=1", start: 7.5, dur: 4.0 },
    { key: "p_iceberg", target: "hidden-monopoly-iceberg?nocap=1", start: 7.2, dur: 3.8 },
    { key: "p_crime", target: "fern-3d-crime-room?nocap=1", start: 7.5, dur: 4.2 },
    { key: "p_weeks", target: "life-in-4000-weeks?nocap=1", start: 8.0, dur: 3.8 },
    { key: "p_shadcn", target: `macbook-3d-showcase?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 6.5, dur: 4.2 },
    { key: "p_blackhole", target: "blackhole-glsl?nocap=1", start: 5.5, dur: 3.6 },
  ];

  const browser = await launchHeadlessBrowser();
  try {
    const concurrency = 4;
    for (let i = 0; i < specs16.length; i += concurrency) {
      const batch = specs16.slice(i, i + concurrency);
      await Promise.all(
        batch.map(async (sp) => {
          const out = path.join(clipDir, `${sp.key}.mp4`);
          if (fs.existsSync(out)) return;
          console.log(`  • Capturing clean 16:9 3D world shot: ${sp.key}`);
          await renderExplainer({
            target: sp.target,
            aspect: "16:9",
            fps: 30,
            startTime: sp.start,
            duration: sp.dur,
            outMp4: out,
            browserInstance: browser,
          });
        })
      );
    }

    for (let i = 0; i < specs9.length; i += concurrency) {
      const batch = specs9.slice(i, i + concurrency);
      await Promise.all(
        batch.map(async (sp) => {
          const out = path.join(clipDir, `${sp.key}.mp4`);
          if (fs.existsSync(out)) return;
          console.log(`  • Capturing clean 9:16 vertical 3D shot: ${sp.key}`);
          await renderExplainer({
            target: sp.target,
            aspect: "9:16",
            fps: 30,
            startTime: sp.start,
            duration: sp.dur,
            outMp4: out,
            browserInstance: browser,
          });
        })
      );
    }
  } finally {
    await browser.close();
  }
}

function buildCompositedTrailersAndAudio(clipDir) {
  const pyScript = path.join(clipDir, "compose_22s_v5.py");
  const out16 = path.join(SHOWCASE_DIR, "launch-trailer-16x9.mp4");
  const out9 = path.join(SHOWCASE_DIR, "launch-trailer-9x16.mp4");

  const pyCode = `
import math, os, subprocess, sys
import numpy as np
from scipy import signal
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

sys.path.insert(0, ${JSON.stringify(path.join(REPO_ROOT, "core/audio"))})
from synth_audio import SR, synth_sfx, write_wav_stereo

CLIP_DIR = ${JSON.stringify(clipDir)}
OUT_16 = ${JSON.stringify(out16)}
OUT_9 = ${JSON.stringify(out9)}

DUR = 22.0
FPS = 30
TOTAL_FRAMES = int(DUR * FPS)  # 660 frames
BEAT = 60.0 / 128.0            # 0.46875s per beat @ 128 BPM

def load_sf(size, weight=800):
    f = ImageFont.truetype("/System/Library/Fonts/SFNS.ttf", size)
    try:
        f.set_variation_by_axes([100, min(96, max(17, size)), 400, weight])
    except Exception:
        pass
    return f

def load_serif_italic(size, bold=True):
    p = "/System/Library/Fonts/Supplemental/Georgia Bold Italic.ttf" if bold else "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"
    return ImageFont.truetype(p, size)

def load_arial(size, bold=False):
    p = "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf"
    return ImageFont.truetype(p, size)

def load_mono(size):
    return ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", size)

# ---------------------------------------------------------------------------
# 1. Audio Score: Deadpan Office Hum (0-1.4s) -> Paper-Rip Sub-Drop -> 128 BPM Sizzle!
# ---------------------------------------------------------------------------
def build_128bpm_tear_audio(out_wav):
    n = int(DUR * SR)
    t = np.arange(n, dtype=np.float64) / SR
    mix = np.zeros((n, 2), dtype=np.float64)
    rng = np.random.default_rng(2027)

    # 0.00s - 1.50s: Subtle deadpan fluorescent projector hum before the slide rips!
    hum_end = int(1.52 * SR)
    ht = np.arange(hum_end) / SR
    hum = (np.sin(2 * np.pi * 60.0 * ht) * 0.035 + np.sin(2 * np.pi * 120.0 * ht) * 0.02) * np.minimum(1.0, ht / 0.1)
    mix[:hum_end, 0] += hum
    mix[:hum_end, 1] += hum

    # Synthesize physical fibrous paper-rip burst at t = 1.48s..2.05s!
    rip_i = int(1.48 * SR)
    rip_l = int(0.55 * SR)
    rt = np.arange(rip_l) / SR
    rnoise = rng.standard_normal(rip_l)
    br, ar = signal.butter(2, [1200 / (SR / 2), 7500 / (SR / 2)], btype="band")
    crackle = (rng.random(rip_l) > 0.82).astype(np.float64) * 1.4 + 0.35
    rip_wave = signal.lfilter(br, ar, rnoise * crackle) * np.sin(np.pi * (rt / 0.55)) * 0.52
    mix[rip_i:rip_i+rip_l, 0] += rip_wave
    mix[rip_i:rip_i+rip_l, 1] += np.roll(rip_wave, 24)

    # Kick in the full 128 BPM electronic score right on Beat 4 (1.875s) as the 3D world explodes open!
    total_beats = int(DUR / BEAT) + 1
    for b in range(4, total_beats):
        bt = b * BEAT
        idx = int(bt * SR)
        if idx >= n:
            break
        in_finale = bt >= 18.74
        if not in_finale:
            kl = min(int(0.24 * SR), n - idx)
            kt = np.arange(kl) / SR
            f_env = 52.0 + 140.0 * np.exp(-kt * 34.0)
            phase = 2 * np.pi * np.cumsum(f_env) / SR
            kick = np.sin(phase) * np.exp(-kt * 9.2) * 0.64
            click = np.sin(2 * np.pi * 1850 * kt) * np.exp(-kt * 90.0) * 0.18
            k_wave = np.tanh((kick + click) * 1.38) * 0.56
            mix[idx:idx+kl, 0] += k_wave
            mix[idx:idx+kl, 1] += k_wave

            if b % 2 == 1:
                cl = min(int(0.16 * SR), n - idx)
                ct = np.arange(cl) / SR
                noise = rng.standard_normal(cl)
                b_filt, a_filt = signal.butter(2, [950 / (SR / 2), 5000 / (SR / 2)], btype="band")
                clap = signal.lfilter(b_filt, a_filt, noise) * np.exp(-ct * 26.0) * 0.42
                mix[idx:idx+cl, 0] += clap * 1.05
                mix[idx:idx+cl, 1] += np.roll(clap, 18) * 0.98

            for sub in range(4):
                st = bt + sub * (BEAT / 4.0)
                si = int(st * SR)
                if si >= n or st >= 18.74:
                    continue
                if sub in (1, 2, 3):
                    hl = min(int(0.055 * SR), n - si)
                    ht2 = np.arange(hl) / SR
                    hnoise = rng.standard_normal(hl)
                    bh, ah = signal.butter(2, 6500 / (SR / 2), btype="high")
                    hat = signal.lfilter(bh, ah, hnoise) * np.exp(-ht2 * (55.0 if sub == 2 else 85.0)) * (0.14 if sub == 2 else 0.08)
                    pan = 0.18 if sub % 2 == 0 else -0.18
                    mix[si:si+hl, 0] += hat * (1 - pan)
                    mix[si:si+hl, 1] += hat * (1 + pan)

                prog_notes = [65.41, 77.78, 58.27, 65.41]
                root_f = prog_notes[(b // 4) % 4] * (2.0 if sub == 2 else 1.0)
                bl = min(int((BEAT / 4.0) * 0.92 * SR), n - si)
                bt_arr = np.arange(bl) / SR
                saw = 2.0 * ((bt_arr * root_f) % 1.0) - 1.0
                bb, ab = signal.butter(2, 430 / (SR / 2), btype="low")
                bass = signal.lfilter(bb, ab, saw) * np.exp(-bt_arr * 12.0) * 0.28
                mix[si:si+bl, 0] += bass
                mix[si:si+bl, 1] += bass

    # Warm Lush Finale Chord @ 18.75s -> 22.0s
    fin_i = int(18.75 * SR)
    fin_l = n - fin_i
    ft = np.arange(fin_l) / SR
    chord_freqs = [130.81, 196.00, 261.63, 293.66, 329.63, 392.00, 523.25]
    chord_l = np.zeros(fin_l)
    chord_r = np.zeros(fin_l)
    env_fin = np.minimum(1.0, ft / 0.08) * np.exp(-ft * 0.56)
    for ci, cf in enumerate(chord_freqs):
        det = 1.0025 if ci % 2 == 0 else 0.9975
        chord_l += np.sin(2 * np.pi * cf * ft) * 0.11
        chord_r += np.sin(2 * np.pi * (cf * det) * ft + 0.4) * 0.11
    mix[fin_i:, 0] += chord_l * env_fin
    mix[fin_i:, 1] += chord_r * env_fin

    cut_sfx = [
        (0.78, "riser", 0.72),
        (1.86, "sub_hit", 0.98),
        (2.81, "impact", 0.82),
        (3.75, "shutter", 0.65), (4.69, "whoosh", 0.68), (5.62, "shutter", 0.65),
        (6.56, "pop", 0.65), (7.50, "whoosh", 0.68), (8.44, "shutter", 0.65),
        (9.38, "impact", 0.70), (10.31, "shutter", 0.65),
        (11.25, "whoosh", 0.85), (11.55, "type_tick", 0.70), (11.90, "ping", 0.75),
        (13.12, "shutter", 0.78),
        (15.00, "sub_hit", 0.85), (16.88, "whoosh", 0.85),
        (18.75, "sub_hit", 0.95), (18.82, "chime", 0.85),
    ]
    for sec, kind, gain in cut_sfx:
        si = int(sec * SR)
        s = synth_sfx(kind, seed=int(sec * 100) + 11)
        el = min(n, si + len(s))
        if el > si:
            mix[si:el] += s[:el - si] * gain

    tail = int(0.55 * SR)
    mix[-tail:] *= np.linspace(1.0, 0.0, tail)[:, None]
    peak = np.max(np.abs(mix))
    if peak > 0.95:
        mix *= (0.93 / peak)

    raw_wav = os.path.join(CLIP_DIR, "sizzle_raw.wav")
    write_wav_stereo(raw_wav, mix)
    subprocess.run([
        "ffmpeg", "-y", "-i", raw_wav,
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=9",
        "-ar", "48000", "-ac", "2", out_wav
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# ---------------------------------------------------------------------------
# 2. Decode Clean 3D Clips & Build Boring Corporate Slide + Fibrous Tear Helper
# ---------------------------------------------------------------------------
def decode_frames(mp4_path, w, h, max_frames=125):
    cmd = [
        "ffmpeg", "-i", mp4_path,
        "-vf", f"scale={w}:{h},fps={FPS}",
        "-frames:v", str(max_frames),
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-"
    ]
    raw = subprocess.check_output(cmd, stderr=subprocess.DEVNULL)
    frame_sz = w * h * 3
    cnt = len(raw) // frame_sz
    return [Image.frombytes("RGB", (w, h), raw[i*frame_sz:(i+1)*frame_sz]) for i in range(cnt)]

print("  • Decoding 3D physical-world clips into memory...")
CLIPS_16 = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 1920, 1080)
    for k in [
        "tower", "tank", "domino", "iceberg", "lever", "weeks",
        "crime", "mapspot", "sunny", "foundry", "glass", "blackhole",
        "shadcn_mac", "shadcn_sky"
    ]
}
CLIPS_9 = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 540, 960)
    for k in ["p_tower", "p_tank", "p_crime"]
}
CLIPS_9_FULL = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 1080, 1920)
    for k in ["p_tower", "p_tank", "p_domino", "p_iceberg", "p_crime", "p_weeks", "p_shadcn", "p_blackhole"]
}

def render_boring_ppt(w, h, chart_u):
    im = Image.new("RGB", (w, h), (255, 255, 255))
    d = ImageDraw.Draw(im)
    is_p = h > w
    px = 74 if is_p else 130
    f_title = load_arial(44 if is_p else 52, True)
    f_sub = load_arial(22 if is_p else 24, False)
    f_bul = load_arial(24 if is_p else 27, False)
    f_foot = load_arial(17 if is_p else 17, False)

    # Ugly corporate blue bar & grey footer
    d.rectangle((0, 0, w, 20 if is_p else 16), fill=(43, 87, 154))
    fh = 64 if is_p else 52
    d.rectangle((0, h - fh, w, h), fill=(229, 231, 235))
    d.text((px, h - fh + 16), "CONFIDENTIAL — Q3_Explainer_Deck_FINAL_v9.pptx", font=f_foot, fill=(107, 114, 128))
    d.text((w - px - 80, h - fh + 16), "Slide 1 / 42", font=f_foot, fill=(107, 114, 128))

    d.text((px, 108 if is_p else 92), "The Future of Video Explainers", font=f_title, fill=(31, 41, 55))
    d.text((px, 168 if is_p else 156), "Agenda & Key Takeaways  |  Corporate Template", font=f_sub, fill=(107, 114, 128))
    d.line((px, 210 if is_p else 196, w - px, 210 if is_p else 196), fill=(209, 213, 219), width=2)

    bullets = [
        "• Bullet 1: Generic slideshows lose 74% of viewers in 3 seconds",
        "• Bullet 2: AI video generators still garble text and real data",
        "• Bullet 3: Please stay awake for the remaining 41 slides...",
    ]
    for bi, btxt in enumerate(bullets):
        d.text((px, (256 if is_p else 232) + bi * (64 if is_p else 50)), btxt[:48] if is_p else btxt, font=f_bul, fill=(55, 65, 81))

    # Cramped Excel chart whose red curve suddenly punches right through the top of the slide!
    bx0, by0 = px, (490 if is_p else 420)
    bx1, by1 = w - px, h - fh - (110 if is_p else 64)
    d.rectangle((bx0, by0, bx1, by1), fill=(249, 250, 251), outline=(156, 163, 175), width=2)
    for gi in range(1, 5):
        gy = by0 + (by1 - by0) * gi // 5
        d.line((bx0, gy, bx1, gy), fill=(229, 231, 235), width=1)

    pts = []
    steps = 60
    max_s = max(2, int(steps * min(1.0, chart_u)))
    bw = (bx1 - bx0) - 56
    bh = (by1 - by0) - 48
    for i in range(max_s + 1):
        u = i / steps
        x = bx0 + 28 + u * bw
        spike = (max(0.0, (u - 0.36) / 0.64) ** 3.7) * (bh * 2.35)
        y = by1 - 24 - u * 22 - spike
        pts.append((x, y))
    if len(pts) >= 2:
        d.line(pts, fill=(220, 38, 38), width=6)
    return im

def composite_paper_tear(world_im, ppt_im, tear_p):
    if tear_p <= 0.001:
        return ppt_im.copy()
    if tear_p >= 0.999:
        return world_im.copy()
    w, h = world_im.size
    out = world_im.convert("RGBA")
    ease = tear_p * tear_p * (3.0 - 2.0 * tear_p)

    # Deterministic fibrous jagged seam down the center
    segs = 44
    seam = []
    for i in range(segs + 1):
        v = i / segs
        jag = math.sin(v * 19.0 + 1.3) * (w * 0.026) + math.cos(v * 47.0 + 0.7) * (w * 0.011) + math.sin(v * 97.0) * (w * 0.004)
        seam.append((w * 0.5 + jag, v * h))

    for side in (-1, 1):
        # Build half-sheet RGBA with white fibrous paper core extending 12px past ink edge
        layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        fiber_poly = []
        ink_poly = []
        if side < 0:
            fiber_poly.append((0, 0))
            ink_poly.append((0, 0))
            for idx, (sx, sy) in enumerate(seam):
                fiber_poly.append((sx + 13 + (idx % 3) * 3, sy))
                ink_poly.append((sx, sy))
            fiber_poly.append((0, h))
            ink_poly.append((0, h))
        else:
            fiber_poly.append((w, 0))
            ink_poly.append((w, 0))
            for idx, (sx, sy) in enumerate(seam):
                fiber_poly.append((sx - 13 - (idx % 3) * 3, sy))
                ink_poly.append((sx, sy))
            fiber_poly.append((w, h))
            ink_poly.append((w, h))

        ld.polygon(fiber_poly, fill=(242, 238, 229, 255))
        mask = Image.new("L", (w, h), 0)
        ImageDraw.Draw(mask).polygon(ink_poly, fill=255)
        layer.paste(ppt_im.convert("RGBA"), (0, 0), mask)

        # Rotate & translate each torn half outward!
        dx = int(side * ease * w * 0.64)
        dy = int(ease * h * 0.07)
        angle = -side * ease * 11.5
        rot = layer.rotate(angle, resample=Image.Resampling.BILINEAR, center=(0 if side < 0 else w, int(h * 0.85)))

        # Soft cast shadow onto the sunlit 3D world underneath
        alpha_ch = rot.split()[3]
        sh = Image.new("RGBA", (w, h), (8, 12, 22, 0))
        sh.putalpha(alpha_ch.point(lambda a: int(a * 0.46 * (1.0 - tear_p * 0.4))))
        sh = sh.filter(ImageFilter.GaussianBlur(16))
        out.alpha_composite(sh, dest=(dx + side * 14, dy + 22))
        out.alpha_composite(rot, dest=(dx, dy))

    return out.convert("RGB")

def get_zoomed_frame(frames, idx, zoom=1.0, target_size=(1920, 1080)):
    im = frames[idx % len(frames)]
    tw, th = target_size
    if im.size != (tw, th):
        iw, ih = im.size
        sc = max(tw / iw, th / ih) * zoom
        nw, nh = int(round(iw * sc)), int(round(ih * sc))
        resized = im.resize((nw, nh), Image.Resampling.BILINEAR)
        x0 = (nw - tw) // 2
        y0 = (nh - th) // 2
        return resized.crop((x0, y0, x0 + tw, y0 + th))
    if abs(zoom - 1.0) < 0.002:
        return im.copy()
    cw = int(round(tw / zoom))
    ch = int(round(th / zoom))
    x0 = (tw - cw) // 2
    y0 = (th - ch) // 2
    return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((tw, th), Image.Resampling.BILINEAR)

def paste_rounded_bezel(base, sub_img, x, y, radius=24, border_col=(255, 255, 255, 68), shadow=True):
    w, h = sub_img.size
    if shadow:
        sh = Image.new("RGBA", (w + 64, h + 64), (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        sd.rounded_rectangle((32, 38, 32 + w, 38 + h), radius=radius, fill=(0, 0, 0, 165))
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        base.paste(sh, (x - 32, y - 32), sh)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    base.paste(sub_img, (x, y), mask)
    rim = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(rim).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, outline=border_col, width=2)
    base.paste(rim, (x, y), rim)

def draw_frosted_pill(base, box, radius=28, tint=(10, 14, 24, 198), border=(255, 255, 255, 64), blur=18):
    x0, y0, x1, y1 = [int(round(v)) for v in box]
    x0 = max(0, x0); y0 = max(0, y0); x1 = min(base.width, x1); y1 = min(base.height, y1)
    w, h = x1 - x0, y1 - y0
    if w <= 4 or h <= 4:
        return
    crop = base.crop((x0, y0, x1, y1)).filter(ImageFilter.GaussianBlur(blur))
    overlay = Image.new("RGBA", (w, h), tint)
    merged = Image.alpha_composite(crop.convert("RGBA"), overlay)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    base.paste(merged.convert("RGB"), (x0, y0), mask)
    rim = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(rim).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, outline=border, width=2)
    base.paste(rim, (x0, y0), rim)

F_HERO_16 = load_sf(74, 860)
F_ITAL_16 = load_serif_italic(80, True)
F_HEAD_16 = load_sf(52, 820)
F_HEAD_IT_16 = load_serif_italic(54, False)
F_PILL_16 = load_mono(20)
F_CMD_16 = load_mono(26)
F_SMALL_16 = load_sf(22, 650)
F_FIN_BIG_16 = load_sf(94, 860)
F_FIN_IT_16 = load_serif_italic(52, False)

F_HERO_9 = load_sf(54, 860)
F_ITAL_9 = load_serif_italic(60, True)
F_HEAD_9 = load_sf(44, 820)
F_PILL_9 = load_mono(19)
F_CMD_9 = load_mono(23)
F_FIN_BIG_9 = load_sf(74, 860)
F_FIN_IT_9 = load_serif_italic(42, False)

# 9-Cut Day-and-Night Physical World Montage (2.8125s -> 11.25s = 18 beats = 9 x 2-beat cuts!)
PHYSICAL_9 = [
    ("tank",     "DRAINING GLASS TANK · 3D REFRACTION"),
    ("domino",   "1.3 KM DESERT DOMINOES · SHADOWS"),
    ("iceberg",  "BELOW THE WATERLINE · 3D OCEAN"),
    ("lever",    "ARCHIMEDES FULCRUM · SUNLIT CONCRETE"),
    ("weeks",    "4,000 WEEKS CATHEDRAL · INSTANCED 3D"),
    ("crime",    "FORENSIC CRIME CUTAWAY · MAQUETTE"),
    ("mapspot",  "ALPINE RELIEF SEARCHLIGHT · 3D MESH"),
    ("glass",    "REFRACTIVE SERIF SCULPTURE · GALLERY"),
    ("blackhole","SCHWARZSCHILD RAYMARCHING · GLSL"),
]

WALL_12 = [
    "tower", "tank", "domino", "iceberg",
    "lever", "weeks", "crime", "mapspot",
    "sunny", "foundry", "glass", "shadcn_mac"
]

# ---------------------------------------------------------------------------
# 3. Render 16:9 Master 22s "The Last Boring Explainer" Trailer
# ---------------------------------------------------------------------------
def render_16x9(audio_wav):
    print("  • Compositing 660 frames of 16:9 'The Last Boring Explainer' Trailer...")
    proc = subprocess.Popen([
        "ffmpeg", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", str(FPS), "-i", "-",
        "-i", audio_wav,
        "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        OUT_16
    ], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    for f in range(TOTAL_FRAMES):
        t = f / FPS

        # SECTION 1 (0.00s - 2.8125s): Boring White Corporate PPT -> Red Curve Pierces Ceiling -> Physical Paper Tear!
        if t < 6 * BEAT:
            chart_u = min(1.0, max(0.0, (t - 0.15) / 1.28))
            ppt = render_boring_ppt(1920, 1080, chart_u)
            world_u = max(0.0, (t - 1.45) / (6 * BEAT - 1.45))
            world = get_zoomed_frame(CLIPS_16["tower"], int(world_u * 38), zoom=1.0 + 0.06 * world_u)

            tear_p = min(1.0, max(0.0, (t - 1.48) / 0.72))
            frame = composite_paper_tear(world, ppt, tear_p)

            # Once torn open (1.95s..2.81s), stamp bold sculptural statement!
            if t >= 1.92:
                draw_frosted_pill(frame, (370, 446, 1550, 634), radius=34, tint=(12, 16, 28, 212), border=(255, 255, 255, 92), blur=20)
                d = ImageDraw.Draw(frame)
                p1, p2 = "The Last ", "Boring Explainer."
                w1 = d.textlength(p1, font=F_HERO_16)
                w2 = d.textlength(p2, font=F_ITAL_16)
                sx = int(960 - (w1 + w2) / 2)
                d.text((sx, 496), p1, font=F_HERO_16, fill=(255, 255, 255))
                d.text((int(sx + w1), 492), p2, font=F_ITAL_16, fill=(253, 224, 71))

        # SECTION 2 (2.8125s - 11.25s): 9-World Day/Night Physical-Cinema Montage (0.9375s cuts!)
        elif t < 24 * BEAT:
            lt = t - 6 * BEAT
            seg_dur = 2 * BEAT
            s_idx = min(8, int(lt / seg_dur))
            su = (lt - s_idx * seg_dur) / seg_dur
            ckey, label_str = PHYSICAL_9[s_idx]
            frame = get_zoomed_frame(CLIPS_16[ckey], int(su * 28) + 4, zoom=1.0 + 0.055 * su)
            if su < 0.09:
                frame = ImageEnhance.Brightness(frame).enhance(1.14)

            # Minimalist quiet gallery tag in bottom-left
            draw_frosted_pill(frame, (54, 964, 660, 1028), radius=20, tint=(10, 14, 22, 195), border=(255, 255, 255, 70), blur=16)
            d = ImageDraw.Draw(frame)
            d.text((82, 984), f"●  {label_str}", font=F_PILL_16, fill=(248, 250, 252))

        # SECTION 3 (11.25s - 15.00s): 1 Command -> Instant 3D Repo Film (Daylight MacBook + 3D Skyline)
        elif t < 32 * BEAT:
            lt = t - 24 * BEAT
            is_second = lt >= 4 * BEAT
            sub_t = lt - (4 * BEAT if is_second else 0.0)
            src_key = "shadcn_sky" if is_second else "shadcn_mac"
            sub_idx = int(sub_t * FPS)

            bg_blur = get_zoomed_frame(CLIPS_16[src_key], sub_idx, zoom=1.18).filter(ImageFilter.GaussianBlur(38))
            frame = ImageEnhance.Brightness(bg_blur).enhance(0.28)
            d = ImageDraw.Draw(frame)

            h1, h2 = "One Command. ", "Any GitHub Repo to 3D Film."
            wh1 = d.textlength(h1, font=F_HEAD_16)
            wh2 = d.textlength(h2, font=F_HEAD_IT_16)
            hx = int(960 - (wh1 + wh2) / 2)
            d.text((hx, 52), h1, font=F_HEAD_16, fill=(248, 250, 252))
            d.text((int(hx + wh1), 50), h2, font=F_HEAD_IT_16, fill=(125, 211, 252))

            draw_frosted_pill(frame, (72, 210, 748, 868), radius=28, tint=(9, 13, 26, 226), border=(56, 189, 248, 92), blur=20)
            d = ImageDraw.Draw(frame)
            for ci, col in enumerate([(239, 68, 68), (245, 158, 11), (16, 185, 129)]):
                d.ellipse((106 + ci * 24, 242, 120 + ci * 24, 256), fill=col)
            d.text((192, 237), "zsh — instant-repo-film", font=F_PILL_16, fill=(148, 163, 184))

            cmd_full = "npx explainer-video shadcn-ui/ui"
            typed_n = min(len(cmd_full), max(1, int((lt / 0.72) * len(cmd_full))))
            d.text((108, 322), "$ " + cmd_full[:typed_n], font=F_CMD_16, fill=(56, 189, 248))

            if lt > 0.65:
                d.text((108, 398), "✓ Repo     shadcn-ui/ui · 86.4k Stars", font=F_PILL_16, fill=(250, 204, 21))
                d.text((108, 442), "✓ Lighting ACESFilmic + Soft Shadows", font=F_PILL_16, fill=(110, 231, 183))
                d.text((108, 486), "✓ Cost     $0.00 Image/Video API", font=F_PILL_16, fill=(125, 211, 252))

            draw_frosted_pill(frame, (104, 736, 716, 826), radius=18, tint=(16, 185, 129, 44), border=(16, 185, 129, 130), blur=6)
            d = ImageDraw.Draw(frame)
            mode_lbl = "LIVE OUTPUT · 3D COMMIT SKYLINE" if is_second else "LIVE OUTPUT · STUDIO 3D MACBOOK"
            d.text((132, 768), f"● {mode_lbl}", font=F_PILL_16, fill=(167, 243, 208))

            vid_sub = get_zoomed_frame(CLIPS_16[src_key], sub_idx, zoom=1.0 + 0.04 * (sub_t / 1.9), target_size=(1064, 598))
            paste_rounded_bezel(frame, vid_sub, 784, 240, radius=28, border_col=(255, 255, 255, 120), shadow=True)

        # SECTION 4A (15.00s - 16.875s): Daylight + Noir 9:16 Vertical Physical Worlds Trio
        elif t < 36 * BEAT:
            lt = t - 32 * BEAT
            su = lt / (4 * BEAT)
            f_idx = int(lt * FPS)

            bg = get_zoomed_frame(CLIPS_16["iceberg"], f_idx, zoom=1.2).filter(ImageFilter.GaussianBlur(42))
            frame = ImageEnhance.Brightness(bg).enhance(0.28)
            d = ImageDraw.Draw(frame)

            h1, h2 = "Native 16:9 & 9:16. ", "Voice + -14 LUFS Foley."
            wh1 = d.textlength(h1, font=F_HEAD_16)
            wh2 = d.textlength(h2, font=F_HEAD_IT_16)
            hx = int(960 - (wh1 + wh2) / 2)
            d.text((hx, 46), h1, font=F_HEAD_16, fill=(255, 255, 255))
            d.text((int(hx + wh1), 44), h2, font=F_HEAD_IT_16, fill=(253, 186, 116))

            pw, ph = 436, 775
            xs = [212, 742, 1272]
            ys = [184 - int(10 * math.sin(su * math.pi)), 156 - int(14 * math.sin(su * math.pi)), 184 - int(10 * math.sin(su * math.pi))]
            for pi, (pkey, rim_c) in enumerate([
                ("p_tower", (255, 255, 255, 175)),
                ("p_tank", (56, 189, 248, 175)),
                ("p_crime", (244, 63, 94, 175)),
            ]):
                sub_p = get_zoomed_frame(CLIPS_9[pkey], f_idx + pi * 4, zoom=1.02, target_size=(pw, ph))
                paste_rounded_bezel(frame, sub_p, xs[pi], ys[pi], radius=38, border_col=rim_c, shadow=True)

        # SECTION 4B & 5 (16.875s - 22.00s): 4x3 Day-and-Night 12-World Pull-Back -> Finale!
        else:
            lt = t - 36 * BEAT
            in_finale = t >= 40 * BEAT
            f_idx = int(lt * FPS)

            wall = Image.new("RGB", (1920, 1080), (10, 12, 18))
            cw, ch = 456, 336
            gap_x, gap_y = 20, 20
            start_x = (1920 - (4 * cw + 3 * gap_x)) // 2
            start_y = (1080 - (3 * ch + 2 * gap_y)) // 2

            for wi, wkey in enumerate(WALL_12):
                r, c = wi // 4, wi % 4
                wx = start_x + c * (cw + gap_x)
                wy = start_y + r * (ch + gap_y)
                tile = get_zoomed_frame(CLIPS_16[wkey], f_idx + wi * 3, zoom=1.0, target_size=(cw, ch))
                paste_rounded_bezel(wall, tile, wx, wy, radius=18, border_col=(255, 255, 255, 64), shadow=False)

            if not in_finale:
                pu = min(1.0, lt / (4 * BEAT))
                ease = 1.0 - (1.0 - pu) ** 3
                z = 1.44 - 0.44 * ease
                cw_z, ch_z = int(1920 / z), int(1080 / z)
                frame = wall.crop(((1920 - cw_z)//2, (1080 - ch_z)//2, (1920 + cw_z)//2, (1080 + ch_z)//2)).resize((1920, 1080), Image.Resampling.BILINEAR)

                draw_frosted_pill(frame, (440, 456, 1480, 624), radius=34, tint=(8, 11, 20, 222), border=(253, 224, 71, 130), blur=22)
                d = ImageDraw.Draw(frame)
                s_txt = "100 Worlds  ·  $0 API Cost"
                sw = d.textlength(s_txt, font=F_HEAD_16)
                d.text((int(960 - sw / 2), 508), s_txt, font=F_HEAD_16, fill=(255, 255, 255))
            else:
                fin_t = t - 40 * BEAT
                fin_u = min(1.0, fin_t / 0.45)
                ease = 1.0 - (1.0 - fin_u) ** 3
                frame = ImageEnhance.Brightness(wall.filter(ImageFilter.GaussianBlur(4 + 14 * ease))).enhance(0.74 - 0.46 * ease)

                draw_frosted_pill(frame, (300, 218, 1620, 862), radius=38, tint=(8, 11, 20, 222), border=(255, 255, 255, 72), blur=24)
                d = ImageDraw.Draw(frame)

                badge = "●  MIT OPEN SOURCE  ·  CLAUDE CODE  ·  CODEX  ·  ANTIGRAVITY"
                bw = d.textlength(badge, font=F_PILL_16)
                d.text((int(960 - bw / 2), 292), badge, font=F_PILL_16, fill=(110, 231, 183))

                title = "Explainer Video"
                tw = d.textlength(title, font=F_FIN_BIG_16)
                d.text((int(960 - tw / 2), 368), title, font=F_FIN_BIG_16, fill=(255, 255, 255))

                sub = "Never ship a boring slide again."
                subw = d.textlength(sub, font=F_FIN_IT_16)
                d.text((int(960 - subw / 2), 498), sub, font=F_FIN_IT_16, fill=(253, 224, 71))

                draw_frosted_pill(frame, (500, 624, 1420, 722), radius=22, tint=(12, 19, 38, 240), border=(56, 189, 248, 140), blur=8)
                d = ImageDraw.Draw(frame)
                cmd = "$ npx explainer-video <your-github-repo>"
                cw_t = d.textlength(cmd, font=F_CMD_16)
                d.text((int(960 - cw_t / 2), 656), cmd, font=F_CMD_16, fill=(248, 250, 252))

                url_txt = "github.com/kaomei/explainer-video"
                uw = d.textlength(url_txt, font=F_SMALL_16)
                d.text((int(960 - uw / 2), 772), url_txt, font=F_SMALL_16, fill=(148, 163, 184))

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError("16:9 trailer FFmpeg encode failed")

# ---------------------------------------------------------------------------
# 4. Render Native 9:16 Master 22s Vertical "The Last Boring Explainer" Trailer
# ---------------------------------------------------------------------------
def render_9x16(audio_wav):
    print("  • Compositing 660 frames of native 9:16 Vertical Trailer...")
    proc = subprocess.Popen([
        "ffmpeg", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", str(FPS), "-i", "-",
        "-i", audio_wav,
        "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        OUT_9
    ], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    p_rapid = [
        ("p_tank",      "DRAINING GLASS TANK · 3D"),
        ("p_domino",    "1.3 KM DESERT DOMINOES"),
        ("p_iceberg",   "OCEAN PROFIT ICEBERG"),
        ("p_weeks",     "4,000 WEEKS CATHEDRAL"),
        ("p_crime",     "3D CRIME ROOM CUTAWAY"),
        ("p_blackhole", "BLACK HOLE RAYMARCHING"),
        ("p_tower",     "$1B STRATOSPHERE TOWER"),
        ("p_shadcn",    "STUDIO 3D MACBOOK PBR"),
    ]
    p_wall6 = ["p_tower", "p_tank", "p_domino", "p_iceberg", "p_crime", "p_weeks"]

    for f in range(TOTAL_FRAMES):
        t = f / FPS
        if t < 6 * BEAT:
            chart_u = min(1.0, max(0.0, (t - 0.15) / 1.28))
            ppt = render_boring_ppt(1080, 1920, chart_u)
            world_u = max(0.0, (t - 1.45) / (6 * BEAT - 1.45))
            world = get_zoomed_frame(CLIPS_9_FULL["p_tower"], int(world_u * 38), zoom=1.0 + 0.06 * world_u, target_size=(1080, 1920))
            tear_p = min(1.0, max(0.0, (t - 1.48) / 0.72))
            frame = composite_paper_tear(world, ppt, tear_p)

            if t >= 1.92:
                draw_frosted_pill(frame, (68, 860, 1012, 1060), radius=34, tint=(10, 14, 24, 218), border=(255, 255, 255, 92), blur=20)
                d = ImageDraw.Draw(frame)
                p1, p2 = "The Last ", "Boring Slide."
                w1 = d.textlength(p1, font=F_HERO_9)
                w2 = d.textlength(p2, font=F_ITAL_9)
                sx = int(540 - (w1 + w2) / 2)
                d.text((sx, 928), p1, font=F_HERO_9, fill=(255, 255, 255))
                d.text((int(sx + w1), 924), p2, font=F_ITAL_9, fill=(253, 224, 71))

        elif t < 22 * BEAT:
            lt = t - 6 * BEAT
            seg_dur = 2 * BEAT
            s_idx = min(7, int(lt / seg_dur))
            su = (lt - s_idx * seg_dur) / seg_dur
            ckey, lbl = p_rapid[s_idx]
            frame = get_zoomed_frame(CLIPS_9_FULL[ckey], int(su * 26) + 4, zoom=1.0 + 0.05 * su, target_size=(1080, 1920))
            if su < 0.09:
                frame = ImageEnhance.Brightness(frame).enhance(1.14)
            draw_frosted_pill(frame, (84, 1730, 996, 1812), radius=24, tint=(10, 14, 22, 206), border=(255, 255, 255, 76), blur=16)
            d = ImageDraw.Draw(frame)
            tw = d.textlength(lbl, font=F_PILL_9)
            d.text((int(540 - tw/2), 1758), lbl, font=F_PILL_9, fill=(253, 224, 71))

        elif t < 32 * BEAT:
            lt = t - 22 * BEAT
            f_idx = int(lt * FPS)
            bg = get_zoomed_frame(CLIPS_9_FULL["p_shadcn"], f_idx, zoom=1.18, target_size=(1080, 1920)).filter(ImageFilter.GaussianBlur(36))
            frame = ImageEnhance.Brightness(bg).enhance(0.32)
            d = ImageDraw.Draw(frame)
            title = "1 Command to 3D Repo Film"
            tw = d.textlength(title, font=F_HEAD_9)
            d.text((int(540 - tw/2), 118), title, font=F_HEAD_9, fill=(255, 255, 255))

            draw_frosted_pill(frame, (68, 220, 1012, 520), radius=28, tint=(9, 13, 26, 226), border=(56, 189, 248, 95), blur=18)
            d = ImageDraw.Draw(frame)
            cmd_full = "npx explainer-video shadcn-ui/ui"
            typed_n = min(len(cmd_full), max(1, int((lt / 0.80) * len(cmd_full))))
            d.text((104, 276), "$ " + cmd_full[:typed_n], font=F_CMD_9, fill=(56, 189, 248))
            if lt > 0.65:
                d.text((104, 356), "✓ 86,400 GitHub Stars · TypeScript", font=F_PILL_9, fill=(250, 204, 21))
                d.text((104, 412), "✓ ACESFilmic 3D + -14 LUFS Audio", font=F_PILL_9, fill=(110, 231, 183))

            vid_sub = get_zoomed_frame(CLIPS_9_FULL["p_shadcn"], f_idx, zoom=1.02, target_size=(944, 1220))
            paste_rounded_bezel(frame, vid_sub, 68, 576, radius=34, border_col=(255, 255, 255, 130), shadow=True)

        else:
            lt = t - 32 * BEAT
            in_finale = t >= 40 * BEAT
            f_idx = int(lt * FPS)
            wall = Image.new("RGB", (1080, 1920), (10, 12, 18))
            cw, ch = 500, 604
            for wi, wkey in enumerate(p_wall6):
                r, c = wi // 2, wi % 2
                wx = 28 + c * 524
                wy = 36 + r * 624
                tile = get_zoomed_frame(CLIPS_9_FULL[wkey], f_idx + wi * 4, zoom=1.0, target_size=(cw, ch))
                paste_rounded_bezel(wall, tile, wx, wy, radius=24, border_col=(255, 255, 255, 64), shadow=False)

            if not in_finale:
                pu = min(1.0, lt / (8 * BEAT))
                z = 1.32 - 0.32 * (1.0 - (1.0 - pu) ** 3)
                cw_z, ch_z = int(1080 / z), int(1920 / z)
                frame = wall.crop(((1080 - cw_z)//2, (1920 - ch_z)//2, (1080 + cw_z)//2, (1920 + ch_z)//2)).resize((1080, 1920), Image.Resampling.BILINEAR)
                draw_frosted_pill(frame, (72, 868, 1008, 1052), radius=34, tint=(8, 11, 20, 222), border=(253, 224, 71, 130), blur=22)
                d = ImageDraw.Draw(frame)
                st = "100 Worlds · $0 API Cost"
                sw = d.textlength(st, font=F_HEAD_9)
                d.text((int(540 - sw/2), 932), st, font=F_HEAD_9, fill=(255, 255, 255))
            else:
                fin_t = t - 40 * BEAT
                ease = 1.0 - (1.0 - min(1.0, fin_t / 0.45)) ** 3
                frame = ImageEnhance.Brightness(wall.filter(ImageFilter.GaussianBlur(4 + 14 * ease))).enhance(0.72 - 0.44 * ease)
                draw_frosted_pill(frame, (64, 590, 1016, 1330), radius=38, tint=(8, 11, 20, 224), border=(255, 255, 255, 72), blur=24)
                d = ImageDraw.Draw(frame)

                b_txt = "● MIT OPEN SOURCE · PURE CODE"
                bw = d.textlength(b_txt, font=F_PILL_9)
                d.text((int(540 - bw/2), 680), b_txt, font=F_PILL_9, fill=(110, 231, 183))

                t_txt = "Explainer Video"
                tw = d.textlength(t_txt, font=F_FIN_BIG_9)
                d.text((int(540 - tw/2), 775), t_txt, font=F_FIN_BIG_9, fill=(255, 255, 255))

                s_txt = "Never ship a boring slide again."
                sw = d.textlength(s_txt, font=F_FIN_IT_9)
                d.text((int(540 - sw/2), 895), s_txt, font=F_FIN_IT_9, fill=(253, 224, 71))

                draw_frosted_pill(frame, (104, 1030, 976, 1138), radius=22, tint=(12, 19, 38, 240), border=(56, 189, 248, 140), blur=8)
                d = ImageDraw.Draw(frame)
                c_txt = "$ npx explainer-video owner/repo"
                cw_t = d.textlength(c_txt, font=F_CMD_9)
                d.text((int(540 - cw_t/2), 1068), c_txt, font=F_CMD_9, fill=(248, 250, 252))

                u_txt = "github.com/kaomei/explainer-video"
                uw = d.textlength(u_txt, font=F_PILL_9)
                d.text((int(540 - uw/2), 1208), u_txt, font=F_PILL_9, fill=(148, 163, 184))

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError("9:16 trailer FFmpeg encode failed")

wav_path = os.path.join(CLIP_DIR, "sizzle_tear_128bpm.wav")
print("  • Synthesizing 60Hz office hum -> fibrous paper rip -> 128 BPM electronic score (-14 LUFS)...")
build_128bpm_tear_audio(wav_path)
render_16x9(wav_path)
render_9x16(wav_path)
print("  ✓ Both 22s 16:9 & 9:16 'The Last Boring Explainer' Trailers built successfully!")
`;

  fs.writeFileSync(pyScript, pyCode, "utf-8");
  execFileSync("python3", [pyScript], { stdio: "inherit" });
}

async function main() {
  console.log("◆ Building 22s 'The Last Boring Explainer' (Tear-the-Slide) Launch Trailer (16:9 & 9:16)...");
  const clipDir = path.join(os.tmpdir(), "explainer-sizzle-cache-v5");
  await captureCleanClips(clipDir);
  buildCompositedTrailersAndAudio(clipDir);
}

main().catch((err) => {
  console.error("Trailer build failed:", err);
  process.exit(1);
});
