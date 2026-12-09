import { chromium } from "playwright-core";
import os from "node:os";
import path from "node:path";

const chromePath = path.join(
  process.env.LOCALAPPDATA ?? os.homedir(),
  "Google/Chrome/Application/chrome.exe",
);

const targets = [
  ["aerotrip", "https://aero-trip-jet.vercel.app/"],
  ["skillforge-pro", "https://skillforgepro-web.vercel.app/"],
  ["nova-store", "https://ecomerce-web-ebon.vercel.app/"],
  ["nexora", "https://nexora-3nlw.vercel.app/"],
  ["maintain-iq", "https://smit-hackathon-maintain-iq.vercel.app/"],
];

const browser = await chromium.launch({ executablePath: chromePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  colorScheme: "dark",
});

for (const [slug, url] of targets) {
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `public/images/projects/${slug}.png` });
    console.log(`captured ${slug}`);
  } catch (error) {
    console.error(`failed ${slug}:`, error.message);
  } finally {
    await page.close();
  }
}

await browser.close();
