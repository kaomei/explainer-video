#!/usr/bin/env node
/**
 * explainer-video · scripts/build-launch-trailer.mjs
 * Compiles the Official 40-Second Beat-Synced Flagship Launch Trailer (`16:9` & `9:16`)
 * combining:
 * - Cold Open Hook & `npx explainer-video` CLI Ignition (`trailer/index.html`)
 * - 7 Beat-Locked 1080p Full-Motion Engine Showcases (Three.js, GLSL, LiDAR, 3D Book, 24K Domino, Corkboard)
 * - Simultaneous Triple `9:16` Vertical Reels Trio
 * - 3×3 Living Cinema Wall (9 Simultaneous Motion Engines Running in Sync!)
 * - GitHub 3D Commit Skyline Surge + Architectural Keynote Finale
 * - Custom 120 BPM Electronic Keynote Score + Frame-Accurate Foley Cuts mastered to -14 LUFS!
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderExplainer } from "../core/render/render-video.mjs";
import { launchHeadlessBrowser } from "../core/render/browser.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SHOWCASE_DIR = path.join(REPO_ROOT, "out/showcase");

const TRAILER_EVENTS = [
  { t: 0.12, sfx: "sub_hit" },
  { t: 2.20, sfx: "impact" },
  { t: 4.50, sfx: "shutter" },
  { t: 5.05, sfx: "type_tick" },
  { t: 6.20, sfx: "ping" },
  { t: 8.50, sfx: "sub_hit" },
  { t: 8.55, sfx: "whoosh" },
  { t: 10.50, sfx: "shutter" },
  { t: 12.50, sfx: "impact" },
  { t: 14.50, sfx: "shutter" },
  { t: 16.50, sfx: "impact" },
  { t: 18.50, sfx: "whoosh" },
  { t: 20.50, sfx: "shutter" },
  { t: 22.50, sfx: "sub_hit" },
  { t: 24.50, sfx: "pop" },
  { t: 26.50, sfx: "riser" },
  { t: 27.10, sfx: "impact" },
  { t: 30.50, sfx: "whoosh" },
  { t: 31.20, sfx: "chime" },
  { t: 34.00, sfx: "sub_hit" },
  { t: 35.40, sfx: "chime" },
];

async function ensureClips(tmpDir) {
  fs.mkdirSync(SHOWCASE_DIR, { recursive: true });
  const browser = await launchHeadlessBrowser();
  try {
    const extraSpecs = [
      { id: "domino-chain-3d", start: 11.2, dur: 3.6, out: path.join(tmpDir, "domino.mp4") },
      { id: "github-3d-skyline", start: 10.2, dur: 4.2, out: path.join(tmpDir, "skyline.mp4") },
      { id: "kurzgesagt-cosmos", start: 5.4, dur: 4.2, out: path.join(tmpDir, "cosmos.mp4") },
      { id: "quantum-fluid-shader", start: 10.4, dur: 4.2, out: path.join(tmpDir, "quantum.mp4") },
    ];

    for (const sp of extraSpecs) {
      if (!fs.existsSync(sp.out)) {
        console.log(`  • Capturing high-bitrate action clip: ${sp.id}...`);
        await renderExplainer({
          target: sp.id,
          aspect: "16:9",
          fps: 30,
          startTime: sp.start,
          duration: sp.dur,
          outMp4: sp.out,
          browserInstance: browser,
        });
      }
    }

    // Render bookend segments from trailer/index.html (16:9 & 9:16)
    console.log("  • Rendering Cold Open, CLI Ignition & Keynote Finale bookends...");
    await renderExplainer({
      target: path.join(REPO_ROOT, "trailer/index.html"),
      aspect: "16:9",
      fps: 30,
      startTime: 0,
      duration: 9.2,
      outMp4: path.join(tmpDir, "trailer_open_16x9.mp4"),
      browserInstance: browser,
    });
    await renderExplainer({
      target: path.join(REPO_ROOT, "trailer/index.html"),
      aspect: "16:9",
      fps: 30,
      startTime: 34.0,
      duration: 6.0,
      outMp4: path.join(tmpDir, "trailer_end_16x9.mp4"),
      browserInstance: browser,
    });
    await renderExplainer({
      target: path.join(REPO_ROOT, "trailer/index.html"),
      aspect: "9:16",
      fps: 30,
      startTime: 0,
      duration: 40.0,
      outMp4: path.join(tmpDir, "trailer_full_9x16_silent.mp4"),
      browserInstance: browser,
    });
  } finally {
    await browser.close();
  }
}

function buildBeatSyncedTrailerAudio(tmpDir) {
  const eventsPath = path.join(tmpDir, "trailer_events.json");
  const outWav = path.join(tmpDir, "trailer_master.wav");
  fs.writeFileSync(eventsPath, JSON.stringify(TRAILER_EVENTS, null, 2));

  // Synthesize driving 120 BPM electronic pulse + Foley stems and master to -14 LUFS
  const py = `
import json, subprocess, os, wave
import numpy as np
import sys
sys.path.insert(0, ${JSON.stringify(path.join(REPO_ROOT, "core/audio"))})
from synth_audio import SR, synth_bgm, synth_sfx, write_wav_stereo

dur = 40.0
n = int(dur * SR)
t = np.arange(n, dtype=np.float64) / SR

# Layer cyber_grid + kinetic_drums for a driving 120 BPM keynote sizzle score!
bgm_a = synth_bgm("cyber_grid", dur, seed=301)
bgm_b = synth_bgm("kinetic_drums", dur, seed=707)
mix = bgm_a * 0.62 + bgm_b * 0.52

# Smooth fade-in and resonant tail fade-out
fade_in = np.minimum(1.0, t / 0.35)
fade_out = np.minimum(1.0, np.maximum(0.0, (dur - t) / 1.6))
mix *= (fade_in * fade_out)[:, None]

with open(${JSON.stringify(eventsPath)}, "r") as f:
    events = json.load(f)

for idx, ev in enumerate(events):
    st = int(float(ev["t"]) * SR)
    sfx = synth_sfx(ev["sfx"], seed=100 + idx, pan=0.0)
    end = min(n, st + len(sfx))
    if end > st:
        mix[st:end] += sfx[:end - st] * 0.88

peak = np.max(np.abs(mix))
if peak > 0.96:
    mix = mix * (0.94 / peak)

raw_wav = os.path.join(${JSON.stringify(tmpDir)}, "trailer_raw.wav")
write_wav_stereo(raw_wav, mix)

subprocess.run([
    "ffmpeg", "-y", "-i", raw_wav,
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
    "-ar", "48000", "-ac", "2", ${JSON.stringify(outWav)}
], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
`;
  execFileSync("python3", ["-c", py], { stdio: "inherit" });
  return outWav;
}

function trimSegment(inMp4, startSec, durSec, outMp4, w = 1920, h = 1080) {
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-ss",
      String(startSec),
      "-t",
      String(durSec),
      "-i",
      inMp4,
      "-vf",
      `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=0x05060B,fps=30,format=yuv420p`,
      "-an",
      "-c:v",
      "libx264",
      "-preset",
      "fast",
      "-crf",
      "18",
      outMp4,
    ],
    { stdio: "ignore" }
  );
}

function buildTriplePortraitSegment(tmpDir, outMp4) {
  // 4.0s simultaneous 3x 9:16 vertical phones on 1920x1080 obsidian stage!
  const v1 = path.join(SHOWCASE_DIR, "iphone-spatial-reel-9x16.mp4");
  const v2 = path.join(SHOWCASE_DIR, "kinetic-stomp-drums-9x16.mp4");
  const v3 = path.join(SHOWCASE_DIR, "year-wrapped-recap-9x16.mp4");

  const filter = [
    "color=c=0x070913:s=1920x1080:r=30:d=4.0[bg]",
    "[0:v]trim=5.2:9.2,setpts=PTS-STARTPTS,scale=440:782,fps=30,pad=452:794:6:6:color=0x334155[p0]",
    "[1:v]trim=5.2:9.2,setpts=PTS-STARTPTS,scale=440:782,fps=30,pad=452:794:6:6:color=0x38BDF8[p1]",
    "[2:v]trim=5.2:9.2,setpts=PTS-STARTPTS,scale=440:782,fps=30,pad=452:794:6:6:color=0xEC4899[p2]",
    "[bg][p0]overlay=214:176[t0]",
    "[t0][p1]overlay=734:146[t1]",
    "[t1][p2]overlay=1254:176,format=yuv420p[outv]",
  ].join(";");

  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i", v1,
      "-i", v2,
      "-i", v3,
      "-filter_complex", filter,
      "-map", "[outv]",
      "-t", "4.0",
      "-c:v", "libx264",
      "-preset", "fast",
      "-crf", "18",
      outMp4,
    ],
    { stdio: "ignore" }
  );
}

function build3x3MosaicSegment(tmpDir, outMp4) {
  // 4.0s 3x3 Living Cinema Wall (9 Simultaneous Moving Worlds Running in Sync!)
  const inputs = [
    [path.join(tmpDir, "cosmos.mp4"), 0.0],
    [path.join(tmpDir, "quantum.mp4"), 0.0],
    [path.join(SHOWCASE_DIR, "mit-chalkboard-pro-16x9.mp4"), 5.5],
    [path.join(SHOWCASE_DIR, "papercraft-diorama-16x9.mp4"), 5.5],
    [path.join(SHOWCASE_DIR, "macbook-3d-showcase-16x9.mp4"), 10.4],
    [path.join(SHOWCASE_DIR, "declassified-redacted-16x9.mp4"), 5.5],
    [path.join(SHOWCASE_DIR, "blackhole-glsl-16x9.mp4"), 10.4],
    [path.join(SHOWCASE_DIR, "book-3d-summary-16x9.mp4"), 10.4],
    [path.join(SHOWCASE_DIR, "lidar-point-cloud-16x9.mp4"), 10.4],
  ];

  const args = ["-y"];
  inputs.forEach(([p]) => args.push("-i", p));

  const cw = 624, ch = 344;
  const xCoords = [12, 648, 1284];
  const yCoords = [12, 368, 724];
  const filters = ["color=c=0x05060B:s=1920x1080:r=30:d=4.0[bg0]"];

  inputs.forEach(([, st], idx) => {
    const r = Math.floor(idx / 3), c = idx % 3;
    filters.push(`[${idx}:v]trim=${st}:${(st + 4.0).toFixed(1)},setpts=PTS-STARTPTS,scale=${cw}:${ch},fps=30[c${idx}]`);
    const prev = `bg${idx}`;
    const next = idx === 8 ? "outv" : `bg${idx + 1}`;
    const fmt = idx === 8 ? ",format=yuv420p" : "";
    filters.push(`[${prev}][c${idx}]overlay=${xCoords[c]}:${yCoords[r]}${fmt}[${next}]`);
  });

  args.push(
    "-filter_complex", filters.join(";"),
    "-map", "[outv]",
    "-t", "4.0",
    "-c:v", "libx264",
    "-preset", "fast",
    "-crf", "18",
    outMp4
  );
  execFileSync("ffmpeg", args, { stdio: "ignore" });
}

async function main() {
  console.log("◆ Building Official 40s Beat-Synced Launch Trailer (16:9 & 9:16)...");
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "explainer-trailer-"));
  try {
    await ensureClips(tmpDir);
    const masterWav = buildBeatSyncedTrailerAudio(tmpDir);

    const segs = [];
    const addSeg = (name, fn) => {
      const p = path.join(tmpDir, `seg_${String(segs.length).padStart(2, "0")}_${name}.mp4`);
      fn(p);
      segs.push(p);
    };

    // 0.0s - 8.5s: Cold Open + npx Repo CLI Ignition
    addSeg("open", (o) => trimSegment(path.join(tmpDir, "trailer_open_16x9.mp4"), 0.0, 8.5, o));
    // 8.5s - 22.5s: 7 Beat-Locked 2.0s Full-Motion Showstoppers
    addSeg("macbook", (o) => trimSegment(path.join(SHOWCASE_DIR, "macbook-3d-showcase-16x9.mp4"), 0.6, 2.0, o));
    addSeg("spatial", (o) => trimSegment(path.join(SHOWCASE_DIR, "saas-spatial-tour-16x9.mp4"), 5.2, 2.0, o));
    addSeg("blackhole", (o) => trimSegment(path.join(SHOWCASE_DIR, "blackhole-glsl-16x9.mp4"), 5.4, 2.0, o));
    addSeg("lidar", (o) => trimSegment(path.join(SHOWCASE_DIR, "lidar-point-cloud-16x9.mp4"), 10.4, 2.0, o));
    addSeg("domino", (o) => trimSegment(path.join(tmpDir, "domino.mp4"), 0.2, 2.0, o));
    addSeg("book3d", (o) => trimSegment(path.join(SHOWCASE_DIR, "book-3d-summary-16x9.mp4"), 10.4, 2.0, o));
    addSeg("corkboard", (o) => trimSegment(path.join(SHOWCASE_DIR, "magnates-corkboard-16x9.mp4"), 5.4, 2.0, o));
    // 22.5s - 26.5s: Simultaneous Triple 9:16 Vertical Reels
    addSeg("trio9x16", (o) => buildTriplePortraitSegment(tmpDir, o));
    // 26.5s - 30.5s: 3x3 Living Motion Wall (9 engines at once!)
    addSeg("mosaic3x3", (o) => build3x3MosaicSegment(tmpDir, o));
    // 30.5s - 34.0s: GitHub 3D Skyline Golden v3.0 Monolith Surge
    addSeg("skyline", (o) => trimSegment(path.join(tmpDir, "skyline.mp4"), 0.2, 3.5, o));
    // 34.0s - 40.0s: Architectural Keynote Finale Lockup
    addSeg("finale", (o) => trimSegment(path.join(tmpDir, "trailer_end_16x9.mp4"), 0.0, 6.0, o));

    const concatTxt = path.join(tmpDir, "concat.txt");
    fs.writeFileSync(concatTxt, segs.map((p) => `file '${p}'`).join("\n"));

    const out16x9 = path.join(SHOWCASE_DIR, "launch-trailer-16x9.mp4");
    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-f", "concat",
        "-safe", "0",
        "-i", concatTxt,
        "-i", masterWav,
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        out16x9,
      ],
      { stdio: "ignore" }
    );
    console.log(`  ✓ Master 16:9 Launch Trailer saved -> ${out16x9}`);

    // Mux 9:16 Vertical Launch Trailer as well!
    const out9x16 = path.join(SHOWCASE_DIR, "launch-trailer-9x16.mp4");
    execFileSync(
      "ffmpeg",
      [
        "-y",
        "-i", path.join(tmpDir, "trailer_full_9x16_silent.mp4"),
        "-i", masterWav,
        "-c:v", "copy",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        out9x16,
      ],
      { stdio: "ignore" }
    );
    console.log(`  ✓ Master 9:16 Vertical Trailer saved -> ${out9x16}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error("Trailer build failed:", err);
  process.exit(1);
});
