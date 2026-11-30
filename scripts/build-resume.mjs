/**
 * Prints resume/resume.html to public/ResumeYared.pdf with headless Chrome or Edge.
 * Usage: npm run resume   (set CHROME_PATH to use a specific browser binary)
 */
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

const src = pathToFileURL(resolve("resume/resume.html")).href;
const out = resolve("public/ResumeYared.pdf");

const res = spawnSync(
  browser,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=10000", // let the web font load before printing
    `--print-to-pdf=${out}`,
    src,
  ],
  { stdio: "inherit" },
);
process.exit(res.status ?? 1);
