#!/usr/bin/env node
/**
 * explainer-video · scripts/build-launch-trailer.mjs
 * Compiles the High-Impact 22-Second (128 BPM, "Don't Blink" × Linear) Official Launch Trailer
 * in BOTH `16:9` (1920×1080) and `9:16` (1080×1920):
 * - 0.00s–2.81s: 6-World Cold-Open Visual Whiplash Hook ("NO AI SLOP · NO AFTER EFFECTS · 100% Pure Code.")
 * - 2.81s–7.50s: Live Split-Screen `npx explainer-video shadcn-ui/ui` -> Instant 3D MacBook & 3D Commit Skyline
 * - 7.50s–15.00s: 8-Discipline Beat-Synced Rapid Showcase (0.94s cuts, optical punch-in zooms, 01/50..50/50 counter)
 * - 15.00s–18.75s: Rounded Titanium 9:16 Trio + 4×3 Living 12-World Camera Pull-Back Bento Wall
 * - 18.75s–22.00s: Frosted Living-Motion Finale Lockup (`$ npx explainer-video <your-github-repo>`)
 * - Custom 128 BPM Percussive Kick/Clap/Sub-Bass Electronic Sizzle Track mastered to -14 LUFS!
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
  pills: ["★ 86,400 GitHub Stars", "MIT · TypeScript", "16:9 & 9:16 Ready"],
});

async function captureCleanClips(clipDir) {
  fs.mkdirSync(clipDir, { recursive: true });
  fs.mkdirSync(SHOWCASE_DIR, { recursive: true });

  const specs16 = [
    { key: "blackhole", target: "blackhole-glsl?nocap=1", start: 5.5, dur: 4.0 },
    { key: "macbook", target: "macbook-3d-showcase?nocap=1", start: 0.5, dur: 4.0 },
    { key: "domino", target: "domino-chain-3d?nocap=1", start: 11.2, dur: 3.8 },
    { key: "lidar", target: "lidar-point-cloud?nocap=1", start: 10.4, dur: 4.0 },
    { key: "book3d", target: "book-3d-summary?nocap=1", start: 10.3, dur: 4.0 },
    { key: "cosmos", target: "kurzgesagt-cosmos?nocap=1", start: 5.4, dur: 4.0 },
    { key: "shadcn_mac", target: `macbook-3d-showcase?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 10.2, dur: 3.2 },
    { key: "shadcn_sky", target: `github-3d-skyline?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 10.2, dur: 3.2 },
    { key: "spatial", target: "saas-spatial-tour?nocap=1", start: 5.2, dur: 4.0 },
    { key: "vox", target: "vox-halftone?nocap=1", start: 5.2, dur: 3.8 },
    { key: "quant", target: "bloomberg-quant?nocap=1", start: 10.3, dur: 3.8 },
    { key: "sketch", target: "rsa-whiteboard-story?nocap=1", start: 10.3, dur: 3.8 },
    { key: "quantum", target: "quantum-fluid-shader?nocap=1", start: 10.3, dur: 4.0 },
    { key: "corkboard", target: "magnates-corkboard?nocap=1", start: 5.3, dur: 4.0 },
    { key: "chalk", target: "mit-chalkboard-pro?nocap=1", start: 5.3, dur: 4.0 },
    { key: "paper", target: "papercraft-diorama?nocap=1", start: 5.3, dur: 4.0 },
  ];

  const specs9 = [
    { key: "p_iphone", target: "iphone-spatial-reel?nocap=1", start: 5.2, dur: 4.2 },
    { key: "p_stomp", target: "kinetic-stomp-drums?nocap=1", start: 5.2, dur: 4.2 },
    { key: "p_wrapped", target: "year-wrapped-recap?nocap=1", start: 5.2, dur: 4.2 },
    { key: "p_blackhole", target: "blackhole-glsl?nocap=1", start: 5.5, dur: 3.2 },
    { key: "p_shadcn", target: `macbook-3d-showcase?nocap=1&payload=${SHADCN_PAYLOAD}`, start: 10.2, dur: 4.8 },
    { key: "p_domino", target: "domino-chain-3d?nocap=1", start: 11.2, dur: 3.2 },
    { key: "p_book", target: "book-3d-summary?nocap=1", start: 10.3, dur: 3.2 },
    { key: "p_cosmos", target: "kurzgesagt-cosmos?nocap=1", start: 5.4, dur: 3.2 },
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
          console.log(`  • Capturing clean 16:9 action shot: ${sp.key}`);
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
          console.log(`  • Capturing clean 9:16 vertical shot: ${sp.key}`);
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
  const pyScript = path.join(clipDir, "compose_22s.py");
  const out16 = path.join(SHOWCASE_DIR, "launch-trailer-16x9.mp4");
  const out9 = path.join(SHOWCASE_DIR, "launch-trailer-9x16.mp4");

  const pyCode = `
import math, os, subprocess, sys, wave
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

# Load macOS Apple Keynote-grade typography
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

def load_mono(size):
    return ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", size)

# ---------------------------------------------------------------------------
# 1. Synthesize High-Energy 128 BPM Percussive Electronic Sizzle Score (-14 LUFS)
# ---------------------------------------------------------------------------
def build_128bpm_sizzle_audio(out_wav):
    n = int(DUR * SR)
    t = np.arange(n, dtype=np.float64) / SR
    mix = np.zeros((n, 2), dtype=np.float64)
    rng = np.random.default_rng(2026)

    total_beats = int(DUR / BEAT) + 1
    for b in range(total_beats):
        bt = b * BEAT
        idx = int(bt * SR)
        if idx >= n:
            break
        # Stop heavy drums right on beat 40 (18.75s) for resonant finale chord!
        in_finale = bt >= 18.74

        if not in_finale:
            # Punchy 808/Techno Kick on every beat
            kl = min(int(0.24 * SR), n - idx)
            kt = np.arange(kl) / SR
            f_env = 52.0 + 135.0 * np.exp(-kt * 34.0)
            phase = 2 * np.pi * np.cumsum(f_env) / SR
            kick = np.sin(phase) * np.exp(-kt * 9.5) * 0.62
            click = np.sin(2 * np.pi * 1800 * kt) * np.exp(-kt * 90.0) * 0.18
            k_wave = np.tanh((kick + click) * 1.35) * 0.55
            mix[idx:idx+kl, 0] += k_wave
            mix[idx:idx+kl, 1] += k_wave

            # Crisp Stereo Clap / Snap on odd beats (beats 1, 3, 5...)
            if b % 2 == 1:
                cl = min(int(0.16 * SR), n - idx)
                ct = np.arange(cl) / SR
                noise = rng.standard_normal(cl)
                b_filt, a_filt = signal.butter(2, [900 / (SR / 2), 4800 / (SR / 2)], btype="band")
                clap = signal.lfilter(b_filt, a_filt, noise) * np.exp(-ct * 26.0) * 0.42
                mix[idx:idx+cl, 0] += clap * 1.05
                mix[idx:idx+cl, 1] += np.roll(clap, 18) * 0.98

            # 16th-note driving bass & hi-hat groove
            for sub in range(4):
                st = bt + sub * (BEAT / 4.0)
                si = int(st * SR)
                if si >= n or st >= 18.74:
                    continue
                # Crisp closed hat on off-16ths
                if sub in (1, 2, 3):
                    hl = min(int(0.055 * SR), n - si)
                    ht = np.arange(hl) / SR
                    hnoise = rng.standard_normal(hl)
                    bh, ah = signal.butter(2, 6500 / (SR / 2), btype="high")
                    hat = signal.lfilter(bh, ah, hnoise) * np.exp(-ht * (55.0 if sub == 2 else 85.0)) * (0.14 if sub == 2 else 0.08)
                    pan = 0.18 if sub % 2 == 0 else -0.18
                    mix[si:si+hl, 0] += hat * (1 - pan)
                    mix[si:si+hl, 1] += hat * (1 + pan)

                # Plucky saw-sub bassline progression (C2 -> G#1 -> F1 -> G1)
                prog_notes = [65.41, 65.41, 51.91, 58.27]
                root_f = prog_notes[(b // 4) % 4] * (2.0 if sub == 2 else 1.0)
                bl = min(int((BEAT / 4.0) * 0.92 * SR), n - si)
                bt_arr = np.arange(bl) / SR
                saw = 2.0 * ((bt_arr * root_f) % 1.0) - 1.0
                bb, ab = signal.butter(2, 420 / (SR / 2), btype="low")
                bass = signal.lfilter(bb, ab, saw) * np.exp(-bt_arr * 12.0) * 0.28
                mix[si:si+bl, 0] += bass
                mix[si:si+bl, 1] += bass

    # Warm Lush Finale Synth Chord @ 18.75s -> 22.0s (C minor 9th -> Picardy C add9 shimmer!)
    fin_i = int(18.75 * SR)
    fin_l = n - fin_i
    ft = np.arange(fin_l) / SR
    chord_freqs = [130.81, 196.00, 261.63, 293.66, 329.63, 392.00, 523.25]
    chord_l = np.zeros(fin_l)
    chord_r = np.zeros(fin_l)
    env_fin = np.minimum(1.0, ft / 0.08) * np.exp(-ft * 0.58)
    for ci, cf in enumerate(chord_freqs):
        det = 1.0025 if ci % 2 == 0 else 0.9975
        chord_l += np.sin(2 * np.pi * cf * ft) * 0.11
        chord_r += np.sin(2 * np.pi * (cf * det) * ft + 0.4) * 0.11
    mix[fin_i:, 0] += chord_l * env_fin
    mix[fin_i:, 1] += chord_r * env_fin

    # Frame-accurate Foley Cut Accent Stems
    cut_sfx = [
        (0.02, "sub_hit", 0.95),
        (0.47, "shutter", 0.65), (0.94, "shutter", 0.65), (1.41, "shutter", 0.65), (1.88, "shutter", 0.65), (2.34, "impact", 0.78),
        (2.81, "whoosh", 0.85), (3.10, "type_tick", 0.70), (3.45, "type_tick", 0.70), (3.85, "ping", 0.75),
        (5.16, "shutter", 0.80), (6.90, "riser", 0.65),
        (7.50, "impact", 0.85),
        (8.44, "shutter", 0.62), (9.38, "whoosh", 0.62), (10.31, "pop", 0.65),
        (11.25, "shutter", 0.62), (12.19, "whoosh", 0.62), (13.12, "shutter", 0.62), (14.06, "pop", 0.65),
        (15.00, "sub_hit", 0.85), (16.88, "whoosh", 0.85),
        (18.75, "sub_hit", 0.95), (18.82, "chime", 0.85),
    ]
    for sec, kind, gain in cut_sfx:
        si = int(sec * SR)
        s = synth_sfx(kind, seed=int(sec * 100) + 7)
        el = min(n, si + len(s))
        if el > si:
            mix[si:el] += s[:el - si] * gain

    # Gentle fade-out on final 0.55s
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
# 2. Load Clips Into Fast RAM Frame Buffers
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

print("  • Decoding clean source clips into memory...")
CLIPS_16 = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 1920, 1080)
    for k in [
        "blackhole", "macbook", "domino", "lidar", "book3d", "cosmos",
        "shadcn_mac", "shadcn_sky", "spatial", "vox", "quant", "sketch",
        "quantum", "corkboard", "chalk", "paper"
    ]
}
CLIPS_9 = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 540, 960)
    for k in ["p_iphone", "p_stomp", "p_wrapped"]
}
CLIPS_9_FULL = {
    k: decode_frames(os.path.join(CLIP_DIR, f"{k}.mp4"), 1080, 1920)
    for k in ["p_iphone", "p_stomp", "p_wrapped", "p_blackhole", "p_shadcn", "p_domino", "p_book", "p_cosmos"]
}

def get_zoomed_frame(frames, idx, zoom=1.0, target_size=(1920, 1080)):
    im = frames[idx % len(frames)]
    tw, th = target_size
    if im.size != (tw, th):
        # Cover crop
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
        sd.rounded_rectangle((32, 38, 32 + w, 38 + h), radius=radius, fill=(0, 0, 0, 175))
        sh = sh.filter(ImageFilter.GaussianBlur(18))
        base.paste(sh, (x - 32, y - 32), sh)

    mask = Image.new("L", (w, h), 0)
    md = ImageDraw.Draw(mask)
    md.rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, fill=255)
    base.paste(sub_img, (x, y), mask)

    rim = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim)
    rd.rounded_rectangle((0, 0, w - 1, h - 1), radius=radius, outline=border_col, width=2)
    base.paste(rim, (x, y), rim)

def draw_frosted_pill(base, box, radius=28, tint=(8, 12, 24, 198), border=(255, 255, 255, 64), blur=18):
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

# Preload fonts
F_HERO_16 = load_sf(76, 860)
F_ITAL_16 = load_serif_italic(82, True)
F_HEAD_16 = load_sf(52, 820)
F_HEAD_IT_16 = load_serif_italic(54, False)
F_PILL_16 = load_mono(21)
F_CMD_16 = load_mono(26)
F_SMALL_16 = load_sf(22, 650)
F_FIN_BIG_16 = load_sf(96, 860)
F_FIN_IT_16 = load_serif_italic(54, False)

F_HERO_9 = load_sf(56, 860)
F_ITAL_9 = load_serif_italic(62, True)
F_HEAD_9 = load_sf(44, 820)
F_PILL_9 = load_mono(20)
F_CMD_9 = load_mono(23)
F_FIN_BIG_9 = load_sf(74, 860)
F_FIN_IT_9 = load_serif_italic(44, False)

HOOK_CUTS = ["blackhole", "macbook", "domino", "lidar", "book3d", "cosmos"]
RAPID_8 = [
    ("spatial",   "02 / 50", "SPATIAL COMMAND-K · CSS3 3D"),
    ("vox",       "21 / 50", "INVESTIGATIVE NEWSPRINT · CANVAS"),
    ("quant",     "27 / 50", "INSTITUTIONAL QUANT DESK · L2"),
    ("sketch",    "40 / 50", "EDITORIAL SKETCHNOTE · VECTOR"),
    ("quantum",   "45 / 50", "QUANTUM FLUID WAVEFIELD · GLSL"),
    ("corkboard", "22 / 50", "EVIDENCE CORKBOARD · POLAROID"),
    ("chalk",     "39 / 50", "UNIVERSITY CHALKBOARD · PHYSICS"),
    ("paper",     "46 / 50", "CUT-PAPER STOP MOTION · LAYERED"),
]
WALL_12 = [
    "macbook", "blackhole", "vox", "cosmos",
    "shadcn_sky", "book3d", "quantum", "domino",
    "spatial", "lidar", "sketch", "paper"
]

# ---------------------------------------------------------------------------
# 3. Render 16:9 Master 22s Sizzle Reel (1920x1080)
# ---------------------------------------------------------------------------
def render_16x9(audio_wav):
    print("  • Compositing 660 frames of 16:9 22s Sizzle Trailer...")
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

        # SECTION 1 (0.00s - 2.8125s): 6-Cut Cold-Open Visual Whiplash!
        if t < 6 * BEAT:
            b_idx = min(5, int(t / BEAT))
            local_u = (t - b_idx * BEAT) / BEAT
            zoom = 1.01 + 0.08 * local_u
            key = HOOK_CUTS[b_idx]
            frame = get_zoomed_frame(CLIPS_16[key], int(local_u * 20) + b_idx * 4, zoom=zoom)

            # Subtle dark center vignette so center capsule pops 100%
            frame = ImageEnhance.Brightness(frame).enhance(0.84)
            if local_u < 0.12:
                frame = ImageEnhance.Brightness(frame).enhance(1.22)

            # Center Frosted Stomp Capsule
            pw, ph = 940, 176
            px0, py0 = (1920 - pw) // 2, (1080 - ph) // 2
            draw_frosted_pill(frame, (px0, py0, px0 + pw, py0 + ph), radius=34, tint=(6, 9, 18, 208), border=(125, 211, 252, 95), blur=22)
            d = ImageDraw.Draw(frame)

            if b_idx < 2:
                txt = "NO AI VIDEO SLOP."
                bb = d.textbbox((0, 0), txt, font=F_HERO_16)
                d.text((960 - (bb[2]-bb[0])//2, py0 + 44), txt, font=F_HERO_16, fill=(248, 250, 252))
            elif b_idx < 4:
                txt = "NO AFTER EFFECTS."
                bb = d.textbbox((0, 0), txt, font=F_HERO_16)
                d.text((960 - (bb[2]-bb[0])//2, py0 + 44), txt, font=F_HERO_16, fill=(248, 250, 252))
            else:
                p1, p2 = "100% ", "Pure Code."
                w1 = d.textlength(p1, font=F_HERO_16)
                w2 = d.textlength(p2, font=F_ITAL_16)
                sx = int(960 - (w1 + w2) / 2)
                d.text((sx, py0 + 44), p1, font=F_HERO_16, fill=(255, 255, 255))
                d.text((int(sx + w1), py0 + 40), p2, font=F_ITAL_16, fill=(250, 204, 21))

            # Top tiny counter chip
            draw_frosted_pill(frame, (730, 44, 1190, 92), radius=24, tint=(8, 12, 24, 195), border=(255, 255, 255, 50), blur=12)
            tag = f"WORLD 0{b_idx+1} / 50  ·  60FPS WEBGL + JS"
            tw_t = d.textlength(tag, font=F_PILL_16)
            d.text((int(960 - tw_t/2), 55), tag, font=F_PILL_16, fill=(186, 230, 253))

        # SECTION 2 (2.8125s - 7.50s): Split-Screen "1 Command -> Instant 3D Repo Film"
        elif t < 16 * BEAT:
            lt = t - 6 * BEAT
            is_second = lt >= 5 * BEAT  # Switch from 3D MacBook -> 3D Commit Skyline @ Beat 11!
            sub_t = lt - (5 * BEAT if is_second else 0.0)
            src_key = "shadcn_sky" if is_second else "shadcn_mac"
            sub_idx = int(sub_t * FPS)

            # Deep studio backdrop derived from blurred live clip
            bg_blur = get_zoomed_frame(CLIPS_16[src_key], sub_idx, zoom=1.18).filter(ImageFilter.GaussianBlur(38))
            frame = ImageEnhance.Brightness(bg_blur).enhance(0.26)
            d = ImageDraw.Draw(frame)

            # Top Editorial Header
            h1, h2 = "One Command. ", "Any GitHub Repo to 3D Film."
            wh1 = d.textlength(h1, font=F_HEAD_16)
            wh2 = d.textlength(h2, font=F_HEAD_IT_16)
            hx = int(960 - (wh1 + wh2) / 2)
            d.text((hx, 52), h1, font=F_HEAD_16, fill=(248, 250, 252))
            d.text((int(hx + wh1), 50), h2, font=F_HEAD_IT_16, fill=(125, 211, 252))

            # Left Frosted Terminal Card (x=72..742, y=220..860)
            draw_frosted_pill(frame, (72, 210, 748, 868), radius=28, tint=(9, 13, 26, 224), border=(56, 189, 248, 92), blur=20)
            d = ImageDraw.Draw(frame)
            # macOS dots
            for ci, col in enumerate([(239, 68, 68), (245, 158, 11), (16, 185, 129)]):
                d.ellipse((106 + ci * 24, 242, 120 + ci * 24, 256), fill=col)
            d.text((192, 237), "zsh — instant-repo-film", font=F_PILL_16, fill=(148, 163, 184))

            cmd_full = "npx explainer-video shadcn-ui/ui"
            typed_n = min(len(cmd_full), max(1, int((lt / 0.85) * len(cmd_full))))
            d.text((108, 322), "$ " + cmd_full[:typed_n], font=F_CMD_16, fill=(56, 189, 248))

            if lt > 0.75:
                d.text((108, 398), "✓ Repo     shadcn-ui/ui", font=F_PILL_16, fill=(226, 232, 240))
                d.text((108, 438), "✓ Stars    86,400 GitHub Stars · MIT", font=F_PILL_16, fill=(250, 204, 21))
            if lt > 1.25:
                d.text((108, 478), "✓ Engine   Three.js PBR + -14 LUFS", font=F_PILL_16, fill=(110, 231, 183))
                d.text((108, 518), "✓ Cost     $0.00 Image/Video API", font=F_PILL_16, fill=(125, 211, 252))

            # Bottom highlight pill inside left card
            draw_frosted_pill(frame, (104, 736, 716, 826), radius=18, tint=(16, 185, 129, 44), border=(16, 185, 129, 130), blur=6)
            d = ImageDraw.Draw(frame)
            mode_lbl = "LIVE OUTPUT · 3D SKYLINE" if is_second else "LIVE OUTPUT · 3D MACBOOK PRO"
            d.text((132, 768), f"● {mode_lbl}", font=F_PILL_16, fill=(167, 243, 208))

            # Right Live 3D Cinema Viewport (1064x598 @ x=784, y=240)
            vid_sub = get_zoomed_frame(CLIPS_16[src_key], sub_idx, zoom=1.0 + 0.04 * (sub_t / 2.4), target_size=(1064, 598))
            if is_second and sub_t < 0.12:
                vid_sub = ImageEnhance.Brightness(vid_sub).enhance(1.28)
            paste_rounded_bezel(frame, vid_sub, 784, 240, radius=28, border_col=(125, 211, 252, 120), shadow=True)

        # SECTION 3 (7.50s - 15.00s): 8-Discipline "Don't Blink" Showcase (8 x 2-beat = 0.9375s cuts!)
        elif t < 32 * BEAT:
            lt = t - 16 * BEAT
            seg_dur = 2 * BEAT
            s_idx = min(7, int(lt / seg_dur))
            su = (lt - s_idx * seg_dur) / seg_dur
            ckey, num_str, label_str = RAPID_8[s_idx]
            frame = get_zoomed_frame(CLIPS_16[ckey], int(su * 28) + 6, zoom=1.0 + 0.055 * su)
            if su < 0.09:
                frame = ImageEnhance.Brightness(frame).enhance(1.20)

            # Sleek frosted bottom-left studio counter badge
            draw_frosted_pill(frame, (58, 956, 740, 1028), radius=22, tint=(6, 10, 20, 212), border=(255, 255, 255, 76), blur=18)
            d = ImageDraw.Draw(frame)
            d.text((88, 979), num_str, font=F_PILL_16, fill=(250, 204, 21))
            d.text((196, 979), f"·  {label_str}", font=F_PILL_16, fill=(248, 250, 252))

        # SECTION 4A (15.00s - 16.875s): Studio Rounded Triple 9:16 Reels Showcase!
        elif t < 36 * BEAT:
            lt = t - 32 * BEAT
            su = lt / (4 * BEAT)
            f_idx = int(lt * FPS)

            bg = get_zoomed_frame(CLIPS_16["quantum"], f_idx, zoom=1.2).filter(ImageFilter.GaussianBlur(42))
            frame = ImageEnhance.Brightness(bg).enhance(0.24)
            d = ImageDraw.Draw(frame)

            h1, h2 = "Native 16:9 & 9:16. ", "Voice + -14 LUFS Foley."
            wh1 = d.textlength(h1, font=F_HEAD_16)
            wh2 = d.textlength(h2, font=F_HEAD_IT_16)
            hx = int(960 - (wh1 + wh2) / 2)
            d.text((hx, 46), h1, font=F_HEAD_16, fill=(255, 255, 255))
            d.text((int(hx + wh1), 44), h2, font=F_HEAD_IT_16, fill=(244, 114, 182))

            pw, ph = 436, 775
            xs = [212, 742, 1272]
            ys = [184 - int(10 * math.sin(su * math.pi)), 156 - int(14 * math.sin(su * math.pi)), 184 - int(10 * math.sin(su * math.pi))]
            for pi, (pkey, rim_c) in enumerate([
                ("p_iphone", (148, 163, 184, 150)),
                ("p_stomp", (56, 189, 248, 160)),
                ("p_wrapped", (244, 114, 182, 160)),
            ]):
                sub_p = get_zoomed_frame(CLIPS_9[pkey], f_idx + pi * 5, zoom=1.02, target_size=(pw, ph))
                paste_rounded_bezel(frame, sub_p, xs[pi], ys[pi], radius=38, border_col=rim_c, shadow=True)

        # SECTION 4B & 5 (16.875s - 22.00s): 4x3 Living 12-World Bento Pull-Back -> Frosted Finale Lockup!
        else:
            lt = t - 36 * BEAT
            in_finale = t >= 40 * BEAT
            f_idx = int(lt * FPS)

            # Build 4x3 Living Motion Canvas (1920x1080)
            wall = Image.new("RGB", (1920, 1080), (6, 8, 15))
            cw, ch = 456, 336
            gap_x, gap_y = 20, 20
            start_x = (1920 - (4 * cw + 3 * gap_x)) // 2
            start_y = (1080 - (3 * ch + 2 * gap_y)) // 2

            for wi, wkey in enumerate(WALL_12):
                r, c = wi // 4, wi % 4
                wx = start_x + c * (cw + gap_x)
                wy = start_y + r * (ch + gap_y)
                tile = get_zoomed_frame(CLIPS_16[wkey], f_idx + wi * 3, zoom=1.0, target_size=(cw, ch))
                paste_rounded_bezel(wall, tile, wx, wy, radius=18, border_col=(255, 255, 255, 48), shadow=False)

            if not in_finale:
                # Smooth camera pull-back zoom from 1.42x -> 1.00x!
                pu = min(1.0, lt / (4 * BEAT))
                ease = 1.0 - (1.0 - pu) ** 3
                z = 1.42 - 0.42 * ease
                cw_z, ch_z = int(1920 / z), int(1080 / z)
                frame = wall.crop(((1920 - cw_z)//2, (1080 - ch_z)//2, (1920 + cw_z)//2, (1080 + ch_z)//2)).resize((1920, 1080), Image.Resampling.BILINEAR)

                # Center Frosted Scale Pill
                draw_frosted_pill(frame, (470, 456, 1450, 624), radius=34, tint=(6, 9, 18, 218), border=(250, 204, 21, 120), blur=22)
                d = ImageDraw.Draw(frame)
                s_txt = "50 Templates  ·  $0 API Cost"
                sw = d.textlength(s_txt, font=F_HEAD_16)
                d.text((int(960 - sw / 2), 508), s_txt, font=F_HEAD_16, fill=(255, 255, 255))
            else:
                # SECTION 5 (18.75s - 22.00s): Blurred Living Motion Backdrop + Razor-Sharp Keynote Lockup!
                fin_t = t - 40 * BEAT
                fin_u = min(1.0, fin_t / 0.45)
                ease = 1.0 - (1.0 - fin_u) ** 3
                blur_r = 4 + 14 * ease
                dim_k = 0.72 - 0.46 * ease
                frame = ImageEnhance.Brightness(wall.filter(ImageFilter.GaussianBlur(blur_r))).enhance(dim_k)

                # Center architectural glass card
                draw_frosted_pill(frame, (310, 218, 1610, 862), radius=38, tint=(7, 10, 20, 216), border=(255, 255, 255, 62), blur=24)
                d = ImageDraw.Draw(frame)

                badge = "●  MIT OPEN SOURCE  ·  CLAUDE CODE  ·  CODEX  ·  ANTIGRAVITY"
                bw = d.textlength(badge, font=F_PILL_16)
                d.text((int(960 - bw / 2), 292), badge, font=F_PILL_16, fill=(110, 231, 183))

                title = "Explainer Video"
                tw = d.textlength(title, font=F_FIN_BIG_16)
                d.text((int(960 - tw / 2), 368), title, font=F_FIN_BIG_16, fill=(255, 255, 255))

                sub = "Fifty code-driven motion worlds."
                subw = d.textlength(sub, font=F_FIN_IT_16)
                d.text((int(960 - subw / 2), 498), sub, font=F_FIN_IT_16, fill=(147, 197, 253))

                # Command pill
                draw_frosted_pill(frame, (500, 624, 1420, 722), radius=22, tint=(12, 19, 38, 240), border=(56, 189, 248, 140), blur=8)
                d = ImageDraw.Draw(frame)
                cmd = "$ npx explainer-video <your-github-repo>"
                cw_t = d.textlength(cmd, font=F_CMD_16)
                d.text((int(960 - cw_t / 2), 656), cmd, font=F_CMD_16, fill=(250, 204, 21))

                url_txt = "github.com/kaomei/explainer-video"
                uw = d.textlength(url_txt, font=F_SMALL_16)
                d.text((int(960 - uw / 2), 772), url_txt, font=F_SMALL_16, fill=(148, 163, 184))

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError("16:9 trailer FFmpeg encode failed")

# ---------------------------------------------------------------------------
# 4. Render Native 9:16 Master 22s Vertical Sizzle Reel (1080x1920)
# ---------------------------------------------------------------------------
def render_9x16(audio_wav):
    print("  • Compositing 660 frames of native 9:16 22s Vertical Sizzle Trailer...")
    proc = subprocess.Popen([
        "ffmpeg", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", str(FPS), "-i", "-",
        "-i", audio_wav,
        "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        OUT_9
    ], stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    p_hooks = ["p_blackhole", "p_iphone", "p_domino", "p_stomp", "p_book", "p_cosmos"]
    p_rapid = [
        ("p_iphone",    "03 / 50 · 3D IPHONE REEL"),
        ("p_stomp",     "08 / 50 · KINETIC STOMP"),
        ("p_wrapped",   "14 / 50 · WRAPPED RECAP"),
        ("p_blackhole", "33 / 50 · BLACK HOLE GLSL"),
        ("p_domino",    "44 / 50 · 24K DOMINO 3D"),
        ("p_book",      "42 / 50 · 3D HARDCOVER"),
        ("p_cosmos",    "36 / 50 · COSMOS VECTOR"),
        ("p_shadcn",    "01 / 50 · 3D MACBOOK PBR"),
    ]
    p_wall6 = ["p_iphone", "p_stomp", "p_wrapped", "p_blackhole", "p_domino", "p_book"]

    for f in range(TOTAL_FRAMES):
        t = f / FPS
        if t < 6 * BEAT:
            b_idx = min(5, int(t / BEAT))
            lu = (t - b_idx * BEAT) / BEAT
            frame = get_zoomed_frame(CLIPS_9_FULL[p_hooks[b_idx]], int(lu * 20) + 4, zoom=1.01 + 0.07 * lu, target_size=(1080, 1920))
            frame = ImageEnhance.Brightness(frame).enhance(0.84)
            if lu < 0.12:
                frame = ImageEnhance.Brightness(frame).enhance(1.22)
            draw_frosted_pill(frame, (84, 860, 996, 1060), radius=34, tint=(6, 9, 18, 214), border=(125, 211, 252, 95), blur=20)
            d = ImageDraw.Draw(frame)
            if b_idx < 2:
                txt = "NO AI VIDEO SLOP."
                tw = d.textlength(txt, font=F_HERO_9)
                d.text((int(540 - tw/2), 928), txt, font=F_HERO_9, fill=(248, 250, 252))
            elif b_idx < 4:
                txt = "NO AFTER EFFECTS."
                tw = d.textlength(txt, font=F_HERO_9)
                d.text((int(540 - tw/2), 928), txt, font=F_HERO_9, fill=(248, 250, 252))
            else:
                p1, p2 = "100% ", "Pure Code."
                w1 = d.textlength(p1, font=F_HERO_9)
                w2 = d.textlength(p2, font=F_ITAL_9)
                sx = int(540 - (w1 + w2) / 2)
                d.text((sx, 928), p1, font=F_HERO_9, fill=(255, 255, 255))
                d.text((int(sx + w1), 924), p2, font=F_ITAL_9, fill=(250, 204, 21))

        elif t < 16 * BEAT:
            lt = t - 6 * BEAT
            f_idx = int(lt * FPS)
            bg = get_zoomed_frame(CLIPS_9_FULL["p_shadcn"], f_idx, zoom=1.18, target_size=(1080, 1920)).filter(ImageFilter.GaussianBlur(36))
            frame = ImageEnhance.Brightness(bg).enhance(0.28)
            d = ImageDraw.Draw(frame)
            title = "1 Command to 3D Repo Film"
            tw = d.textlength(title, font=F_HEAD_9)
            d.text((int(540 - tw/2), 118), title, font=F_HEAD_9, fill=(255, 255, 255))

            draw_frosted_pill(frame, (68, 220, 1012, 520), radius=28, tint=(9, 13, 26, 224), border=(56, 189, 248, 95), blur=18)
            d = ImageDraw.Draw(frame)
            cmd_full = "npx explainer-video shadcn-ui/ui"
            typed_n = min(len(cmd_full), max(1, int((lt / 0.85) * len(cmd_full))))
            d.text((104, 276), "$ " + cmd_full[:typed_n], font=F_CMD_9, fill=(56, 189, 248))
            if lt > 0.7:
                d.text((104, 356), "✓ 86,400 GitHub Stars · TypeScript", font=F_PILL_9, fill=(250, 204, 21))
                d.text((104, 412), "✓ 60fps Three.js PBR + -14 LUFS Audio", font=F_PILL_9, fill=(110, 231, 183))

            vid_sub = get_zoomed_frame(CLIPS_9_FULL["p_shadcn"], f_idx, zoom=1.02, target_size=(944, 1220))
            paste_rounded_bezel(frame, vid_sub, 68, 576, radius=34, border_col=(125, 211, 252, 120), shadow=True)

        elif t < 32 * BEAT:
            lt = t - 16 * BEAT
            seg_dur = 2 * BEAT
            s_idx = min(7, int(lt / seg_dur))
            su = (lt - s_idx * seg_dur) / seg_dur
            ckey, lbl = p_rapid[s_idx]
            frame = get_zoomed_frame(CLIPS_9_FULL[ckey], int(su * 26) + 4, zoom=1.0 + 0.05 * su, target_size=(1080, 1920))
            if su < 0.09:
                frame = ImageEnhance.Brightness(frame).enhance(1.20)
            draw_frosted_pill(frame, (72, 1730, 1008, 1812), radius=24, tint=(6, 10, 20, 214), border=(255, 255, 255, 76), blur=16)
            d = ImageDraw.Draw(frame)
            tw = d.textlength(lbl, font=F_PILL_9)
            d.text((int(540 - tw/2), 1758), lbl, font=F_PILL_9, fill=(250, 204, 21))

        else:
            lt = t - 32 * BEAT
            in_finale = t >= 40 * BEAT
            f_idx = int(lt * FPS)
            wall = Image.new("RGB", (1080, 1920), (6, 8, 15))
            cw, ch = 500, 604
            for wi, wkey in enumerate(p_wall6):
                r, c = wi // 2, wi % 2
                wx = 28 + c * 524
                wy = 36 + r * 624
                tile = get_zoomed_frame(CLIPS_9_FULL[wkey], f_idx + wi * 4, zoom=1.0, target_size=(cw, ch))
                paste_rounded_bezel(wall, tile, wx, wy, radius=24, border_col=(255, 255, 255, 52), shadow=False)

            if not in_finale:
                pu = min(1.0, lt / (8 * BEAT))
                z = 1.32 - 0.32 * (1.0 - (1.0 - pu) ** 3)
                cw_z, ch_z = int(1080 / z), int(1920 / z)
                frame = wall.crop(((1080 - cw_z)//2, (1920 - ch_z)//2, (1080 + cw_z)//2, (1920 + ch_z)//2)).resize((1080, 1920), Image.Resampling.BILINEAR)
                draw_frosted_pill(frame, (84, 868, 996, 1052), radius=34, tint=(6, 9, 18, 220), border=(250, 204, 21, 120), blur=22)
                d = ImageDraw.Draw(frame)
                st = "50 Styles · $0 API Cost"
                sw = d.textlength(st, font=F_HEAD_9)
                d.text((int(540 - sw/2), 932), st, font=F_HEAD_9, fill=(255, 255, 255))
            else:
                fin_t = t - 40 * BEAT
                ease = 1.0 - (1.0 - min(1.0, fin_t / 0.45)) ** 3
                frame = ImageEnhance.Brightness(wall.filter(ImageFilter.GaussianBlur(4 + 14 * ease))).enhance(0.68 - 0.42 * ease)
                draw_frosted_pill(frame, (64, 590, 1016, 1330), radius=38, tint=(7, 10, 20, 222), border=(255, 255, 255, 68), blur=24)
                d = ImageDraw.Draw(frame)

                b_txt = "● MIT OPEN SOURCE · PURE CODE"
                bw = d.textlength(b_txt, font=F_PILL_9)
                d.text((int(540 - bw/2), 680), b_txt, font=F_PILL_9, fill=(110, 231, 183))

                t_txt = "Explainer Video"
                tw = d.textlength(t_txt, font=F_FIN_BIG_9)
                d.text((int(540 - tw/2), 775), t_txt, font=F_FIN_BIG_9, fill=(255, 255, 255))

                s_txt = "50 code-driven motion worlds."
                sw = d.textlength(s_txt, font=F_FIN_IT_9)
                d.text((int(540 - sw/2), 895), s_txt, font=F_FIN_IT_9, fill=(147, 197, 253))

                draw_frosted_pill(frame, (104, 1030, 976, 1138), radius=22, tint=(12, 19, 38, 240), border=(56, 189, 248, 140), blur=8)
                d = ImageDraw.Draw(frame)
                c_txt = "$ npx explainer-video owner/repo"
                cw_t = d.textlength(c_txt, font=F_CMD_9)
                d.text((int(540 - cw_t/2), 1068), c_txt, font=F_CMD_9, fill=(250, 204, 21))

                u_txt = "github.com/kaomei/explainer-video"
                uw = d.textlength(u_txt, font=F_PILL_9)
                d.text((int(540 - uw/2), 1208), u_txt, font=F_PILL_9, fill=(148, 163, 184))

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError("9:16 trailer FFmpeg encode failed")

wav_path = os.path.join(CLIP_DIR, "sizzle_128bpm.wav")
print("  • Synthesizing 128 BPM percussive electronic sizzle track (-14 LUFS)...")
build_128bpm_sizzle_audio(wav_path)
render_16x9(wav_path)
render_9x16(wav_path)
print("  ✓ Both 22s 16:9 & 9:16 High-Impact Sizzle Trailers built successfully!")
`;

  fs.writeFileSync(pyScript, pyCode, "utf-8");
  execFileSync("python3", [pyScript], { stdio: "inherit" });
}

async function main() {
  console.log("◆ Building 22s High-Impact 'Don't Blink' Launch Trailer (16:9 & 9:16)...");
  const clipDir = path.join(os.tmpdir(), "explainer-sizzle-cache-v2");
  await captureCleanClips(clipDir);
  buildCompositedTrailersAndAudio(clipDir);
}

main().catch((err) => {
  console.error("Trailer build failed:", err);
  process.exit(1);
});
