// Turns the filmed clips into the site's files: a clip of 17 seconds becomes a 14 second loop whose
// last 3 seconds melt into its first frame, plus the still pictures that show before it plays.
//   FFMPEG=<ffmpeg.exe> node encode.mjs <repo root> <folder with dawn.mkv, dawn-sm.mkv, dawn.png, dawn-sm.png and the same for dusk> [stills | one clip name]
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
const run = promisify(execFile);
const [, , rootArg, dir, only] = process.argv;
const root = path.resolve(rootArg);
const out = (f) => `${root}/public/clouds/${f}`;
const size = (f) => `${path.basename(f)} ${Math.round(fs.statSync(f).size / 1024)} KB`;
// The melt is done in linear light, as real light mixes; plain averaging turns bright edges grey.
const power = (p) => ["r", "g", "b"].map((c) => `${c}='pow(val/maxval,${p})*maxval'`).join(":");
const loop = `[0:v]format=gbrp16le,lutrgb=${power(2.2)},split[a][b];[a]trim=start=3,setpts=PTS-STARTPTS[x];[b]trim=end=3,setpts=PTS-STARTPTS[y];[x][y]xfade=duration=3:offset=11,lutrgb=${power(1 / 2.2)}`;
const film = async (name) => {
  const wide = !name.endsWith("-sm");
  const cut = async (args, pix, file) => {
    await run(process.env.FFMPEG, ["-y", "-loglevel", "error", "-i", `${dir}/${name}.mkv`, "-filter_complex", `${loop},format=${pix}[v]`, "-map", "[v]", "-an", ...args, "-movflags", "+faststart", file]);
    console.log(size(file));
  };
  await Promise.all([
    cut(["-c:v", "libx264", "-preset", "slow", "-crf", wide ? "23" : "24", "-aq-mode", "3", "-tag:v", "avc1"], "yuv420p", out(`${name}.h264.mp4`)),
    cut(["-c:v", "libaom-av1", "-cpu-used", "6", "-row-mt", "1", "-tiles", "2x2", "-crf", wide ? "27" : "29", "-b:v", "0"], "yuv420p10le", out(`${name}.av1.mp4`)),
  ]);
};
const still = async (name, widths) => {
  const sharp = createRequire(`${root}/package.json`)("sharp");
  for (const [w, suffix, webp] of widths) {
    const s = sharp(`${dir}/${name}.png`).resize({ width: w });
    await s.clone().avif({ quality: 76, effort: 5, chromaSubsampling: "4:4:4" }).toFile(out(`${name}${suffix}.avif`));
    if (webp) await s.clone().webp({ quality: 86, effort: 5 }).toFile(out(`${name}${suffix}.webp`));
    console.log(size(out(`${name}${suffix}.avif`)));
  }
};
const scenes = ["dawn", "dusk"];
if (!only || only === "stills") await Promise.all(scenes.flatMap((s) => [still(s, [[2400, "", false], [1400, "-md", true]]), still(`${s}-sm`, [[900, "", false]])]));
if (only !== "stills") for (const name of only ? [only] : scenes.flatMap((s) => [s, `${s}-sm`])) await film(name);
