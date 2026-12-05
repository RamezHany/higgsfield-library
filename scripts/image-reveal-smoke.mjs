#!/usr/bin/env node
/**
 * Playwright smoke: after a full scroll, no ImageReveal / Reveal nodes above
 * the fold may remain data-state=hidden. Run against a static site root
 * (default: ./_site) that already includes the Pages artifact layout.
 *
 * Usage:
 *   SITE_ROOT=_site node scripts/image-reveal-smoke.mjs
 *   SITE_ROOT=_site SMOKE_PATHS=/showcase/pen/,/showcase/watch/ node scripts/image-reveal-smoke.mjs
 */
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const siteRoot = process.env.SITE_ROOT || "_site";
const paths = (process.env.SMOKE_PATHS ||
  "/showcase/pen/,/showcase/watch/,/showcase/car/,/showcase/eyewear/,/showcase/hotsauce/,/docs")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
};

function resolveFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(
    /^(\.\.[/\\])+/,
    "",
  );
  const candidates = [
    join(siteRoot, clean),
    join(siteRoot, clean, "index.html"),
    join(siteRoot, `${clean}.html`),
  ];
  for (const file of candidates) {
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

async function loadPlaywright() {
  const version = process.env.PLAYWRIGHT_VERSION || "1.65.2";
  try {
    return await import("playwright");
  } catch {
    const { execSync } = await import("node:child_process");
    execSync(`npm install -D playwright@${version}`, {
      stdio: "inherit",
      cwd: new URL("..", import.meta.url).pathname,
    });
    return import("playwright");
  }
}

async function scrollPage(page, { stepRatio, pauseMs, settleMs }) {
  await page.evaluate(
    async ({ stepRatio, pauseMs, settleMs }) => {
      const step = Math.max(160, Math.floor(window.innerHeight * stepRatio));
      const max = Math.max(
        0,
        Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
        ) - window.innerHeight,
      );
      for (let y = 0; y <= max; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, pauseMs));
      }
      window.scrollTo(0, max);
      await new Promise((r) => setTimeout(r, settleMs));
    },
    { stepRatio, pauseMs, settleMs },
  );
}

async function waitForNoHiddenAboveFold(page, label) {
  try {
    await page.waitForFunction(
      () => {
        const vh = window.innerHeight;
        const hidden = [
          ...document.querySelectorAll(
            '.hf-image[data-state="hidden"], .hf-reveal[data-state="hidden"]',
          ),
        ].filter((el) => {
          const rect = el.getBoundingClientRect();
          return (
            rect.bottom > 0 &&
            rect.top < vh &&
            rect.width > 0 &&
            rect.height > 0
          );
        });
        return hidden.length === 0;
      },
      { timeout: 8000 },
    );
  } catch {
    const hidden = await page.evaluate(() => {
      const vh = window.innerHeight;
      const pick = (sel) =>
        [...document.querySelectorAll(sel)].filter((el) => {
          const rect = el.getBoundingClientRect();
          return (
            rect.bottom > 0 &&
            rect.top < vh &&
            rect.width > 0 &&
            rect.height > 0
          );
        });
      return {
        images: pick('.hf-image[data-state="hidden"]').length,
        reveals: pick('.hf-reveal[data-state="hidden"]').length,
        imageTotal: document.querySelectorAll(".hf-image").length,
        revealTotal: document.querySelectorAll(".hf-reveal").length,
        imageHiddenAll: document.querySelectorAll(
          '.hf-image[data-state="hidden"]',
        ).length,
        revealHiddenAll: document.querySelectorAll(
          '.hf-reveal[data-state="hidden"]',
        ).length,
      };
    });
    return `${label}: still hidden above fold — images=${hidden.images}/${hidden.imageTotal} (all-hidden=${hidden.imageHiddenAll}) reveals=${hidden.reveals}/${hidden.revealTotal} (all-hidden=${hidden.revealHiddenAll})`;
  }

  const counts = await page.evaluate(() => ({
    imageTotal: document.querySelectorAll(".hf-image").length,
    revealTotal: document.querySelectorAll(".hf-reveal").length,
    imageHiddenAll: document.querySelectorAll('.hf-image[data-state="hidden"]')
      .length,
    revealHiddenAll: document.querySelectorAll(
      '.hf-reveal[data-state="hidden"]',
    ).length,
  }));
  console.log(
    `${label} images ${counts.imageTotal - counts.imageHiddenAll}/${counts.imageTotal} visible, reveals ${counts.revealTotal - counts.revealHiddenAll}/${counts.revealTotal} visible`,
  );
  return null;
}

async function main() {
  if (!existsSync(siteRoot)) {
    console.error(`SITE_ROOT missing: ${siteRoot}`);
    process.exit(1);
  }

  const server = createServer((req, res) => {
    const file = resolveFile(req.url || "/");
    if (!file) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": mime[extname(file)] || "application/octet-stream",
    });
    createReadStream(file).pipe(res);
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const origin = `http://127.0.0.1:${port}`;

  const { chromium } = await loadPlaywright();
  const browser = await chromium.launch({ headless: true });
  const failures = [];

  try {
    for (const path of paths) {
      const url = `${origin}${path.startsWith("/") ? path : `/${path}`}`;
      const page = await browser.newPage({
        viewport: { width: 1440, height: 900 },
      });
      const response = await page.goto(url, {
        waitUntil: "networkidle",
        timeout: 60000,
      });
      if (!response || response.status() >= 400) {
        failures.push(`${path}: HTTP ${response?.status() ?? "no response"}`);
        await page.close();
        continue;
      }

      // Let client islands hydrate and arm safety timers before scrubbing.
      await page.evaluate(() => new Promise((r) => setTimeout(r, 500)));
      await scrollPage(page, {
        stepRatio: 0.7,
        pauseMs: 100,
        settleMs: 2000,
      });

      const desktopFail = await waitForNoHiddenAboveFold(page, path);
      if (desktopFail) failures.push(desktopFail);

      await page.setViewportSize({ width: 390, height: 844 });
      await scrollPage(page, {
        stepRatio: 0.7,
        pauseMs: 80,
        settleMs: 2000,
      });
      const mobileFail = await waitForNoHiddenAboveFold(page, `${path} @390`);
      if (mobileFail) failures.push(mobileFail);

      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length) {
    console.error(
      "ImageReveal smoke FAILED:\n" + failures.map((f) => ` - ${f}`).join("\n"),
    );
    process.exit(1);
  }
  console.log("ImageReveal smoke passed for", paths.join(", "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
