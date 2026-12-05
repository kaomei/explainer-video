#!/usr/bin/env node
/**
 * explainer-video · scripts/build-launch-trailer.mjs
 * Compiles the 22.0-Second (128 BPM) 16:9 Official Launch Trailer ("The Last Boring Explainer"):
 * - 0.00s–2.81s: Fourth-Wall Meta Hook! Opens on a dull white Arial corporate PowerPoint slide
 *   whose red chart shoots through the ceiling, then PHYSICALLY RIPS THE PAPER SLIDE IN HALF
 *   with fibrous torn edges & cast shadows to reveal the sunlit 3D $1B Skyscraper world!
 * - 2.81s–11.25s: 9-World Day-and-Night 3D Physical-World Montage (Draining Glass Tank, 1.3km Desert Dominoes,
 *   Ocean Profit Iceberg, 32°F Melting Ice Cube, Brass Reel-to-Reel Wiretap, 4,000-Week Paper Cathedral,
 *   3D Crime Room Maquette, Alpine Relief Searchlight, Refractive Serif Sculpture).
 * - 11.25s–15.00s: Instant Repo-to-3D-Film (`$ npx explainer-video shadcn-ui/ui` -> Studio 3D MacBook & Skyline).
 * - 15.00s–18.28s: Clean 4×3 Gallery Mat Living 12-World Camera Pull-Back (zero popup banners!).
 * - 18.28s–22.00s: Pure Borderless Museum-Alabaster Finale (Apple / A24 / "The Last Boring Slide" restraint — zero popup boxes!).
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

  // Remove legacy 9:16 trailer if present (16:9 landscape master only)
  const legacy9 = path.join(SHOWCASE_DIR, "launch-trailer-9x16.mp4");
  if (fs.existsSync(legacy9)) fs.unlinkSync(legacy9);

  const specs16 = [
    { key: "tower", target: "wealth-scale-skyscraper?nocap=1", start: 7.5, dur: 4.0 },
    { key: "tank", target: "subscription-trap-leak?nocap=1", start: 6.5, dur: 3.8 },
    { key: "domino", target: "domino-chain-3d?nocap=1", start: 7.5, dur: 3.8 },
    { key: "iceberg", target: "hidden-monopoly-iceberg?nocap=1", start: 7.2, dur: 3.8 },
    { key: "icecube", target: "habit-plateau-valley?nocap=1", start: 8.5, dur: 3.8 },
    { key: "wiretap", target: "voice-tape-wiretap?nocap=1", start: 7.5, dur: 3.8 },
    { key: "weeks", target: "life-in-4000-weeks?nocap=1", start: 8.0, dur: 3.8 },
    { key: "crime", target: "fern-3d-crime-room?nocap=1", start: 7.5, dur: 3.8 },
    { key: "mapspot", target: "spotlight-map-flyover?nocap=1", start: 7.5, dur: 3.8 },
    { key: "glass", target: "liquid-glass-manifesto?nocap=1", start: 7.0, dur: 3.8 },
    { key: "scale", target: "hormozi-value-equation?nocap=1", start: 8.0, dur: 3.8 },
    { key: "shadcn_mac", target: `macbook-3d-showcase?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 6.5, dur: 3.8 },
    { key: "shadcn_sky", target: `github-3d-skyline?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 10.2, dur: 3.8 },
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
  } finally {
    await browser.close();
  }
}

function buildCompositedTrailerAndAudio(clipDir) {
  const pyScript = path.join(clipDir, "compose_22s_v6.py");
  const out16 = path.join(SHOWCASE_DIR, "launch-trailer-16x9.mp4");

  const pyCode = `
import math, os, subprocess, sys
import numpy as np
from scipy import signal
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

sys.path.insert(0, ${JSON.stringify(path.join(REPO_ROOT, "core/audio"))})
from synth_audio import SR, synth_sfx, write_wav_stereo

CLIP_DIR = ${JSON.stringify(clipDir)}
OUT_16 = ${JSON.stringify(out16)}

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

def load_serif_italic(size, bold=False):
    p = "/System/Library/Fonts/Supplemental/Georgia Bold Italic.ttf" if bold else "/System/Library/Fonts/Supplemental/Georgia Italic.ttf"
    return ImageFont.truetype(p, size)

def load_arial(size, bold=False):
    p = "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf"
    return ImageFont.truetype(p, size)

def load_mono(size):
    return ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", size)

# ---------------------------------------------------------------------------
# 1. Audio Score: 60Hz Office Hum -> Fibrous Paper Rip -> 128 BPM Sizzle -> Warm Gallery Chord!
# ---------------------------------------------------------------------------
def build_128bpm_tear_audio(out_wav):
    n = int(DUR * SR)
    mix = np.zeros((n, 2), dtype=np.float64)
    rng = np.random.default_rng(2028)

    # 0.00s - 1.50s: Subtle deadpan projector hum before the slide rips!
    hum_end = int(1.52 * SR)
    ht = np.arange(hum_end) / SR
    hum = (np.sin(2 * np.pi * 60.0 * ht) * 0.032 + np.sin(2 * np.pi * 120.0 * ht) * 0.018) * np.minimum(1.0, ht / 0.1)
    mix[:hum_end, 0] += hum
    mix[:hum_end, 1] += hum

    # Physical fibrous paper-rip burst at t = 1.48s..2.05s
    rip_i = int(1.48 * SR)
    rip_l = int(0.55 * SR)
    rt = np.arange(rip_l) / SR
    rnoise = rng.standard_normal(rip_l)
    br, ar = signal.butter(2, [1200 / (SR / 2), 7500 / (SR / 2)], btype="band")
    crackle = (rng.random(rip_l) > 0.82).astype(np.float64) * 1.4 + 0.35
    rip_wave = signal.lfilter(br, ar, rnoise * crackle) * np.sin(np.pi * (rt / 0.55)) * 0.50
    mix[rip_i:rip_i+rip_l, 0] += rip_wave
    mix[rip_i:rip_i+rip_l, 1] += np.roll(rip_wave, 24)

    # Stop drums cleanly right at Beat 39 (18.281s) for the pure museum-white finale!
    FINALE_SEC = 39 * BEAT
    total_beats = int(DUR / BEAT) + 1
    for b in range(4, total_beats):
        bt = b * BEAT
        idx = int(bt * SR)
        if idx >= n:
            break
        if bt < FINALE_SEC - 0.02:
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
                if si >= n or st >= FINALE_SEC - 0.02:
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

    # Warm, luminous acoustic-synth resolution chord @ Beat 39 (18.28s -> 22.0s)
    fin_i = int(FINALE_SEC * SR)
    fin_l = n - fin_i
    ft = np.arange(fin_l) / SR
    chord_freqs = [130.81, 196.00, 261.63, 329.63, 392.00, 493.88, 587.33]
    chord_l = np.zeros(fin_l)
    chord_r = np.zeros(fin_l)
    env_fin = np.minimum(1.0, ft / 0.06) * np.exp(-ft * 0.55)
    for ci, cf in enumerate(chord_freqs):
        det = 1.002 if ci % 2 == 0 else 0.998
        chord_l += np.sin(2 * np.pi * cf * ft) * 0.105
        chord_r += np.sin(2 * np.pi * (cf * det) * ft + 0.35) * 0.105
    mix[fin_i:, 0] += chord_l * env_fin
    mix[fin_i:, 1] += chord_r * env_fin

    cut_sfx = [
        (0.78, "riser", 0.70),
        (1.86, "sub_hit", 0.95),
        (2.81, "impact", 0.80),
        (3.75, "shutter", 0.62), (4.69, "whoosh", 0.65), (5.62, "shutter", 0.62),
        (6.56, "pop", 0.62), (7.50, "whoosh", 0.65), (8.44, "shutter", 0.62),
        (9.38, "impact", 0.68), (10.31, "shutter", 0.62),
        (11.25, "whoosh", 0.82), (11.55, "type_tick", 0.68), (11.90, "ping", 0.72),
        (13.12, "shutter", 0.75),
        (15.00, "whoosh", 0.82),
        (FINALE_SEC, "sub_hit", 0.78), (FINALE_SEC + 0.05, "chime", 0.75),
    ]
    for sec, kind, gain in cut_sfx:
        si = int(sec * SR)
        s = synth_sfx(kind, seed=int(sec * 100) + 13)
        el = min(n, si + len(s))
        if el > si:
            mix[si:el] += s[:el - si] * gain

    tail = int(0.60 * SR)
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
# 2. Decode 16:9 3D Clips & Build Paper-Tear + Museum Finale Helpers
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

print("  • Decoding 16:9 3D physical-world clips into memory...")
CLIPS_16 = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 1920, 1080)
    for k in [
        "tower", "tank", "domino", "iceberg", "icecube", "wiretap",
        "weeks", "crime", "mapspot", "glass", "scale",
        "shadcn_mac", "shadcn_sky"
    ]
}

# Prebuild tactile museum alabaster paper backdrop for the borderless finale!
def build_alabaster_canvas():
    rng = np.random.default_rng(99)
    w, h = 1920, 1080
    yy = np.linspace(0.0, 1.0, h)[:, None]
    xx = np.linspace(0.0, 1.0, w)[None, :]
    # Subtle warm gallery light falloff from top-center (#FCFBF8 -> #F2EFE7)
    dist = np.sqrt((xx - 0.5) ** 2 * 0.8 + (yy - 0.32) ** 2)
    base = np.zeros((h, w, 3), dtype=np.float64)
    base[:, :, 0] = 252.0 - dist * 12.0
    base[:, :, 1] = 250.0 - dist * 13.0
    base[:, :, 2] = 245.0 - dist * 16.0
    grain = rng.normal(0.0, 1.35, (h, w, 1))
    arr = np.clip(base + grain, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, mode="RGB")

ALABASTER_BG = build_alabaster_canvas()

def render_boring_ppt(w, h, chart_u):
    im = Image.new("RGB", (w, h), (255, 255, 255))
    d = ImageDraw.Draw(im)
    px = 130
    f_title = load_arial(52, True)
    f_sub = load_arial(24, False)
    f_bul = load_arial(27, False)
    f_foot = load_arial(17, False)

    d.rectangle((0, 0, w, 16), fill=(43, 87, 154))
    fh = 52
    d.rectangle((0, h - fh, w, h), fill=(229, 231, 235))
    d.text((px, h - fh + 16), "CONFIDENTIAL — Q3_Explainer_Deck_FINAL_v9.pptx", font=f_foot, fill=(107, 114, 128))
    d.text((w - px - 90, h - fh + 16), "Slide 1 / 42", font=f_foot, fill=(107, 114, 128))

    d.text((px, 92), "The Future of Video Explainers", font=f_title, fill=(31, 41, 55))
    d.text((px, 156), "Agenda & Key Takeaways  |  Default Slide Template", font=f_sub, fill=(107, 114, 128))
    d.line((px, 196, w - px, 196), fill=(209, 213, 219), width=2)

    bullets = [
        "• Bullet 1: Generic slideshows lose 74% of viewers in 3 seconds",
        "• Bullet 2: AI video models still garble real text, numbers, and code",
        "• Bullet 3: Please stay awake for the remaining 41 slides...",
    ]
    for bi, btxt in enumerate(bullets):
        d.text((px, 232 + bi * 50), btxt, font=f_bul, fill=(55, 65, 81))

    bx0, by0 = px, 420
    bx1, by1 = w - px, h - fh - 64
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

    segs = 44
    seam = []
    for i in range(segs + 1):
        v = i / segs
        jag = math.sin(v * 19.0 + 1.3) * (w * 0.026) + math.cos(v * 47.0 + 0.7) * (w * 0.011) + math.sin(v * 97.0) * (w * 0.004)
        seam.append((w * 0.5 + jag, v * h))

    for side in (-1, 1):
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

        dx = int(side * ease * w * 0.68)
        dy = int(ease * h * 0.07)
        angle = -side * ease * 12.0
        rot = layer.rotate(angle, resample=Image.Resampling.BILINEAR, center=(0 if side < 0 else w, int(h * 0.85)))

        alpha_ch = rot.split()[3]
        sh = Image.new("RGBA", (w, h), (8, 12, 22, 0))
        sh.putalpha(alpha_ch.point(lambda a: int(a * 0.44 * (1.0 - tear_p * 0.45))))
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

def paste_gallery_tile(base, sub_img, x, y, radius=14, border_col=(20, 20, 19, 26), shadow=False):
    w, h = sub_img.size
    if shadow:
        sh = Image.new("RGBA", (w + 56, h + 56), (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        sd.rounded_rectangle((28, 34, 28 + w, 34 + h), radius=radius, fill=(15, 23, 42, 46))
        sh = sh.filter(ImageFilter.GaussianBlur(16))
        base.paste(sh, (x - 28, y - 28), sh)
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    base.paste(sub_img, (x, y), mask)
    rim = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(rim).rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, outline=border_col, width=2)
    base.paste(rim, (x, y), rim)

F_HERO_16 = load_sf(76, 840)
F_ITAL_16 = load_serif_italic(82, True)
F_HEAD_16 = load_sf(48, 800)
F_HEAD_IT_16 = load_serif_italic(50, False)
F_PILL_16 = load_mono(19)
F_CMD_16 = load_mono(26)
F_SMALL_16 = load_sf(20, 520)
F_FIN_BIG_16 = load_sf(106, 840)
F_FIN_IT_16 = load_serif_italic(48, False)

PHYSICAL_9 = [
    ("tank",    "01 · DRAINING GLASS TANK",       True),
    ("domino",  "02 · 1.3 KM DESERT DOMINOES",    True),
    ("iceberg", "03 · BELOW THE WATERLINE",       False),
    ("icecube", "04 · 32°F LATENT POTENTIAL",     True),
    ("wiretap", "05 · REEL-TO-REEL WIRETAP",      False),
    ("weeks",   "06 · 4,000 WEEKS IN PAPER",      True),
    ("crime",   "07 · 3D CRIME ROOM MAQUETTE",    False),
    ("mapspot", "08 · ALPINE RELIEF SEARCHLIGHT", False),
    ("glass",   "09 · REFRACTIVE SERIF SCULPTURE",True),
]

WALL_12 = [
    "tower", "tank", "domino", "iceberg",
    "icecube", "wiretap", "weeks", "crime",
    "mapspot", "scale", "glass", "shadcn_mac"
]

def render_16x9(audio_wav):
    print("  • Compositing 660 frames of 16:9 'The Last Boring Explainer' Master Trailer...")
    proc = subprocess.Popen([
        "ffmpeg", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", str(FPS), "-i", "-",
        "-i", audio_wav,
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        OUT_16
    ], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    FINALE_SEC = 39 * BEAT  # 18.28125s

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

        # SECTION 2 (2.8125s - 11.25s): 9-World Day/Night Physical-Cinema Montage (ZERO heavy boxes!)
        elif t < 24 * BEAT:
            lt = t - 6 * BEAT
            seg_dur = 2 * BEAT
            s_idx = min(8, int(lt / seg_dur))
            su = (lt - s_idx * seg_dur) / seg_dur
            ckey, label_str, is_light = PHYSICAL_9[s_idx]
            frame = get_zoomed_frame(CLIPS_16[ckey], int(su * 28) + 4, zoom=1.0 + 0.055 * su)

            # Whisper-minimal borderless editorial index stamp at bottom-left
            txt_layer = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
            td = ImageDraw.Draw(txt_layer)
            if is_light:
                td.text((68, 1012), label_str, font=F_PILL_16, fill=(20, 22, 28, 215))
            else:
                td.text((69, 1014), label_str, font=F_PILL_16, fill=(0, 0, 0, 160))
                td.text((68, 1012), label_str, font=F_PILL_16, fill=(248, 250, 252, 230))
            frame = Image.alpha_composite(frame.convert("RGBA"), txt_layer).convert("RGB")

        # SECTION 3 (11.25s - 15.00s): Museum-Alabaster Split Studio (npx explainer-video shadcn-ui/ui -> 3D MacBook & Skyline)
        elif t < 32 * BEAT:
            lt = t - 24 * BEAT
            is_second = lt >= 4 * BEAT
            sub_t = lt - (4 * BEAT if is_second else 0.0)
            src_key = "shadcn_sky" if is_second else "shadcn_mac"
            sub_idx = int(sub_t * FPS)

            frame = ALABASTER_BG.copy()
            d = ImageDraw.Draw(frame)

            # Left clean editorial column (zero dark popup cards!)
            d.text((108, 228), "INSTANT REPO COMPILER", font=F_PILL_16, fill=(120, 113, 108))
            d.text((104, 274), "One command.", font=F_HEAD_16, fill=(20, 20, 19))
            d.text((104, 336), "Any repo to 3D film.", font=F_HEAD_IT_16, fill=(87, 83, 78))

            cmd_full = "npx explainer-video shadcn-ui/ui"
            typed_n = min(len(cmd_full), max(1, int((lt / 0.72) * len(cmd_full))))
            d.line((108, 434, 680, 434), fill=(214, 211, 205), width=2)
            d.text((108, 462), "$ " + cmd_full[:typed_n], font=F_CMD_16, fill=(20, 20, 19))
            d.line((108, 518, 680, 518), fill=(214, 211, 205), width=2)

            if lt > 0.60:
                d.text((108, 558), "86,400 GitHub Stars  ·  ACESFilmic 3D", font=F_PILL_16, fill=(87, 83, 78))
                d.text((108, 596), "-14 LUFS Studio Score  ·  $0.00 API Cost", font=F_PILL_16, fill=(120, 113, 108))

            # Right 3D Cinema Viewport cleanly matted on the alabaster gallery wall
            vid_sub = get_zoomed_frame(CLIPS_16[src_key], sub_idx, zoom=1.0 + 0.04 * (sub_t / 1.9), target_size=(1040, 585))
            paste_gallery_tile(frame, vid_sub, 776, 248, radius=18, border_col=(20, 20, 19, 34), shadow=True)

        # SECTION 4 (15.00s - 18.281s): Clean 4x3 Alabaster Gallery Mat 12-World Pull-Back (ZERO popup banner!)
        elif t < FINALE_SEC:
            lt = t - 32 * BEAT
            dur_s4 = FINALE_SEC - 32 * BEAT
            f_idx = int(lt * FPS)

            wall = ALABASTER_BG.copy()
            cw, ch = 452, 328
            gap_x, gap_y = 22, 22
            start_x = (1920 - (4 * cw + 3 * gap_x)) // 2
            start_y = (1080 - (3 * ch + 2 * gap_y)) // 2

            for wi, wkey in enumerate(WALL_12):
                r, c = wi // 4, wi % 4
                wx = start_x + c * (cw + gap_x)
                wy = start_y + r * (ch + gap_y)
                tile = get_zoomed_frame(CLIPS_16[wkey], f_idx + wi * 3, zoom=1.0, target_size=(cw, ch))
                paste_gallery_tile(wall, tile, wx, wy, radius=14, border_col=(20, 20, 19, 28), shadow=False)

            pu = min(1.0, lt / dur_s4)
            ease = 1.0 - (1.0 - pu) ** 3
            z = 1.46 - 0.46 * ease
            cw_z, ch_z = int(1920 / z), int(1080 / z)
            frame = wall.crop(((1920 - cw_z)//2, (1080 - ch_z)//2, (1920 + cw_z)//2, (1080 + ch_z)//2)).resize((1920, 1080), Image.Resampling.BILINEAR)

        # SECTION 5 (18.281s - 22.00s): Pure Borderless Museum-Alabaster Finale (ZERO popup modals!)
        else:
            fin_t = t - FINALE_SEC
            fade_u = min(1.0, fin_t / 0.28)
            rise_ease = 1.0 - (1.0 - min(1.0, fin_t / 0.55)) ** 3
            y_off = int(round((1.0 - rise_ease) * 18))

            fin_canvas = ALABASTER_BG.copy()
            d = ImageDraw.Draw(fin_canvas)

            # 1. Sculptural Centerpiece Title ("Explainer Video")
            title = "Explainer Video"
            tw = d.textlength(title, font=F_FIN_BIG_16)
            d.text((int(960 - tw / 2), 302 + y_off), title, font=F_FIN_BIG_16, fill=(17, 19, 24))

            # 2. Refined Georgia Italic Manifesto Line
            sub = "100 physical motion worlds, written in code."
            subw = d.textlength(sub, font=F_FIN_IT_16)
            d.text((int(960 - subw / 2), 446 + y_off), sub, font=F_FIN_IT_16, fill=(87, 83, 78))

            # 3. Delicate architectural hairline divider (zero box/popup!)
            d.line((880, 548 + y_off, 1040, 548 + y_off), fill=(196, 191, 182), width=2)

            # 4. Bare, razor-sharp CLI command in open space
            p_sym = "$ "
            cmd_body = "npx explainer-video <your-github-repo>"
            w_sym = d.textlength(p_sym, font=F_CMD_16)
            w_cmd = d.textlength(cmd_body, font=F_CMD_16)
            cx0 = int(960 - (w_sym + w_cmd) / 2)
            d.text((cx0, 592 + y_off), p_sym, font=F_CMD_16, fill=(156, 163, 175))
            d.text((int(cx0 + w_sym), 592 + y_off), cmd_body, font=F_CMD_16, fill=(24, 24, 27))

            # 5. Quiet museum colophon at bottom
            colophon = "MIT Open Source   ·   Claude Code · Codex · Antigravity   ·   github.com/kaomei/explainer-video"
            cw_col = d.textlength(colophon, font=F_SMALL_16)
            d.text((int(960 - cw_col / 2), 948), colophon, font=F_SMALL_16, fill=(138, 136, 129))

            if fade_u < 0.999:
                # Smooth 8-frame dissolve from the alabaster 12-world wall into the alabaster finale!
                wall_last = ALABASTER_BG.copy()
                cw, ch = 452, 328
                gap_x, gap_y = 22, 22
                start_x = (1920 - (4 * cw + 3 * gap_x)) // 2
                start_y = (1080 - (3 * ch + 2 * gap_y)) // 2
                for wi, wkey in enumerate(WALL_12):
                    r, c = wi // 4, wi % 4
                    tile = get_zoomed_frame(CLIPS_16[wkey], int(3.2 * FPS) + wi * 3, zoom=1.0, target_size=(cw, ch))
                    paste_gallery_tile(wall_last, tile, start_x + c * (cw + gap_x), start_y + r * (ch + gap_y), radius=14)
                frame = Image.blend(wall_last, fin_canvas, fade_u)
            else:
                frame = fin_canvas

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError("16:9 trailer FFmpeg encode failed")

wav_path = os.path.join(CLIP_DIR, "sizzle_tear_128bpm.wav")
print("  • Synthesizing 60Hz office hum -> fibrous paper rip -> 128 BPM electronic score -> warm gallery chord (-14 LUFS)...")
build_128bpm_tear_audio(wav_path)
render_16x9(wav_path)
print("  ✓ 22s 16:9 'The Last Boring Explainer' Master Trailer built successfully!")
`;

  fs.writeFileSync(pyScript, pyCode, "utf-8");
  execFileSync("python3", [pyScript], { stdio: "inherit" });
}

async function main() {
  console.log("◆ Building 22s 16:9 'The Last Boring Explainer' Master Launch Trailer...");
  const clipDir = path.join(os.tmpdir(), "explainer-sizzle-cache-v6");
  await captureCleanClips(clipDir);
  buildCompositedTrailerAndAudio(clipDir);
}

main().catch((err) => {
  console.error("Trailer build failed:", err);
  process.exit(1);
});
