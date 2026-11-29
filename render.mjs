// render.mjs — screenshot poster.html to entry.png (1024x1024) with headless
// Chromium via puppeteer-core. Build tool only; not part of the graded entry.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync } from "node:fs";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

// Resolve puppeteer-core: prefer the shared render-tools install, then any
// node_modules visible from this directory. (ESM needs the explicit entry
// file — directory imports are not supported.)
const candidates = [
  "/home/hatch/workspace/makefun/render-tools/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js",
  "/home/hatch/workspace/makefun/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js",
  "puppeteer-core",
];
let puppeteer = null;
let lastErr = null;
for (const c of candidates) {
  try {
    puppeteer = await import(c);
    break;
  } catch (e) {
    lastErr = e;
  }
}
if (!puppeteer) {
  console.error("could not load puppeteer-core:", lastErr);
  process.exit(1);
}
const launch = puppeteer.default.launch ?? puppeteer.launch;

const CHROME =
  "/home/hatch/.cache/puppeteer/chrome-headless-shell/linux-157.0.8103.50/chrome-headless-shell-linux64/chrome-headless-shell";

const htmlPath = join(here, "poster.html");
const outPath = join(here, "entry.png");
if (!existsSync(htmlPath)) {
  console.error("poster.html not found at", htmlPath);
  process.exit(1);
}

const browser = await launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 1024, deviceScaleFactor: 1 });
  await page.goto("file://" + htmlPath, { waitUntil: "load" });
  // Report layout overflow so the build can be fixed before shipping.
  const metrics = await page.evaluate(() => {
    const poster = document.querySelector(".poster");
    return {
      posterScrollHeight: poster ? poster.scrollHeight : null,
      posterScrollWidth: poster ? poster.scrollWidth : null,
      bodyScrollHeight: document.body.scrollHeight,
    };
  });
  console.log("layout metrics:", JSON.stringify(metrics));
  await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  console.log("wrote", outPath);
} finally {
  await browser.close();
}
