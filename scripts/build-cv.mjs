// Génère public/cv.pdf à partir de la page /cv, avec Chrome ou Edge en mode headless.
// Prérequis : le serveur de développement tourne (npm run dev).
// Usage : npm run cv   (ou : node scripts/build-cv.mjs http://localhost:3000/cv)
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const url = process.argv[2] ?? "http://localhost:3000/cv";
const out = resolve("public/cv.pdf");
const browsers = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const browser = browsers.find((b) => existsSync(b));
if (!browser) {
  console.error("Chrome ou Edge introuvable : définis CHROME_PATH.");
  process.exit(1);
}

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=4000",
  `--print-to-pdf=${out}`,
  url,
], { stdio: "inherit" });

console.log(`CV généré : ${out} (${Math.round(statSync(out).size / 1024)} Ko)`);
