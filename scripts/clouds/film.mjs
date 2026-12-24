// Films the clouds in a GPU Chrome and hands each frame straight to ffmpeg (or saves one .png).
//   FFMPEG=<ffmpeg.exe> node film.mjs <out.mkv | out.png> <port> <fps> 'film(W, H, {settings}, firstFrame, lastFrame, fps)'
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
const [, , out, port, fps, js] = process.argv;
const page = path.join(path.dirname(process.argv[1]), "sky.html");
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const still = out.endsWith(".png");
const ff = still ? null : spawn(process.env.FFMPEG, ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", fps, "-c:v", "png", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "9", "-pix_fmt", "yuv444p", out], { stdio: ["pipe", "inherit", "inherit"] });
const server = http.createServer((q, r) => {
  if (q.method !== "POST") return r.setHeader("content-type", "text/html"), r.end(fs.readFileSync(page));
  const parts = [];
  q.on("data", (d) => parts.push(d));
  q.on("end", () => {
    const png = Buffer.concat(parts);
    if (still) fs.writeFileSync(out, png), r.end("ok");
    else ff.stdin.write(png, () => r.end("ok"));
  });
}).listen(+port, "127.0.0.1");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "film-"));
const browser = spawn(chrome, ["--headless=new", "--use-angle=d3d11", "--disable-gpu-watchdog", "--force_high_performance_gpu", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--remote-debugging-port=0", `--user-data-dir=${profile}`, `http://127.0.0.1:${port}/`], { stdio: ["ignore", "ignore", "pipe"] });
const debug = await new Promise((r) => {
  let text = "";
  browser.stderr.on("data", (d) => { text += d; const m = text.match(/ws:\/\/\S+/); if (m) r(new URL(m[0]).port); });
});
await new Promise((r) => setTimeout(r, 500));
const tab = (await (await fetch(`http://127.0.0.1:${debug}/json`)).json()).find((t) => t.type === "page");
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
ws.onmessage = async (m) => {
  const d = JSON.parse(m.data);
  if (d.id !== 1) return;
  console.log(out, d.result?.result?.value ?? JSON.stringify(d).slice(0, 500));
  if (ff) ff.stdin.end(), await new Promise((r) => ff.on("close", r));
  browser.kill();
  server.close();
  setTimeout(() => (fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }), process.exit(0)), 1500);
};
ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: `(async () => { while (!window.film) await new Promise((r) => setTimeout(r, 100)); return ${js}; })()`, awaitPromise: true, returnByValue: true } }));
