#!/usr/bin/env node
/**
 * Balik Kampung — Headless Chrome Batch Renderer for p5.brush Sketches
 *
 * Renders `public/sketches/NNN.js` via `public/sandbox.html?id=NNN` into:
 *   - `public/artworks/full/NNN.png`  (1200x1200 lossless PNG)
 *   - `public/artworks/thumb/NNN.webp` (480x480 crisp WebP thumbnail)
 *
 * Usage:
 *   node scripts/render-sketches.mjs --ids=1,2,3
 *   node scripts/render-sketches.mjs --range=1-100 --concurrency=4
 *   node scripts/render-sketches.mjs --missing --concurrency=4
 *   node scripts/render-sketches.mjs --ids=1 --force
 */

import http from 'node:http';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');
const SKETCHES_DIR = path.join(PUBLIC_DIR, 'sketches');
const FULL_DIR = path.join(PUBLIC_DIR, 'artworks', 'full');
const THUMB_DIR = path.join(PUBLIC_DIR, 'artworks', 'thumb');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.map': 'application/json',
};

function parseArgs(argv) {
  const opts = {
    ids: null,
    range: null,
    missing: false,
    force: false,
    concurrency: 4,
    timeout: 25000,
    software: false,
    seed: null,
  };

  for (const arg of argv) {
    if (arg.startsWith('--ids=')) {
      opts.ids = arg
        .slice(6)
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => Number.isFinite(n) && n >= 1 && n <= 999);
    } else if (arg.startsWith('--range=')) {
      const [startStr, endStr] = arg.slice(8).split('-');
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (Number.isFinite(start) && Number.isFinite(end) && start <= end) {
        opts.range = [start, end];
      }
    } else if (arg === '--missing') {
      opts.missing = true;
    } else if (arg === '--force') {
      opts.force = true;
    } else if (arg === '--software') {
      opts.software = true;
    } else if (arg.startsWith('--concurrency=')) {
      const n = parseInt(arg.slice(14), 10);
      if (Number.isFinite(n) && n >= 1 && n <= 16) opts.concurrency = n;
    } else if (arg.startsWith('--timeout=')) {
      const n = parseInt(arg.slice(10), 10);
      if (Number.isFinite(n) && n >= 5000) opts.timeout = n;
    } else if (arg.startsWith('--seed=')) {
      const n = parseInt(arg.slice(7), 10);
      if (Number.isFinite(n)) opts.seed = n;
    }
  }
  return opts;
}

function padId(n) {
  return String(n).padStart(3, '0');
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(
    'No Chrome or Edge executable found. Set CHROME_PATH environment variable to your browser binary.'
  );
}

async function startStaticServer(rootDir) {
  const server = http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url || '/', 'http://127.0.0.1');
      const decodedPath = decodeURIComponent(urlObj.pathname);
      const safePath = path.normalize(decodedPath).replace(/^(\.\.(\/|\\|$))+/, '');
      let filePath = path.join(rootDir, safePath === '/' ? 'sandbox.html' : safePath);

      if (!filePath.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      const data = await fs.readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      res.end(data);
    } catch (err) {
      res.writeHead(err.code === 'ENOENT' ? 404 : 500);
      res.end(err.code === 'ENOENT' ? 'Not Found' : String(err.message));
    }
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const addr = server.address();
  return {
    server,
    baseUrl: `http://127.0.0.1:${addr.port}`,
  };
}

async function resolveTargetIds(opts) {
  let candidates = [];

  if (opts.ids && opts.ids.length > 0) {
    candidates = [...new Set(opts.ids)].sort((a, b) => a - b);
  } else if (opts.range) {
    for (let i = opts.range[0]; i <= opts.range[1]; i++) candidates.push(i);
  } else {
    const files = await fs.readdir(SKETCHES_DIR).catch(() => []);
    candidates = files
      .map((f) => /^(\d{3})\.js$/.exec(f))
      .filter(Boolean)
      .map((m) => parseInt(m[1], 10))
      .sort((a, b) => a - b);
  }

  const targets = [];
  for (const id of candidates) {
    const padded = padId(id);
    const sketchPath = path.join(SKETCHES_DIR, `${padded}.js`);
    if (!existsSync(sketchPath)) {
      if (opts.ids || opts.range) {
        console.warn(`[SKIP] #${padded} — missing ${path.relative(PROJECT_ROOT, sketchPath)}`);
      }
      continue;
    }

    const fullPath = path.join(FULL_DIR, `${padded}.png`);
    const thumbPath = path.join(THUMB_DIR, `${padded}.webp`);
    if (opts.missing && !opts.force && existsSync(fullPath) && existsSync(thumbPath)) {
      continue;
    }
    targets.push(id);
  }

  return targets;
}

function decodeDataUrl(dataUrl) {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) throw new Error('Malformed data URL');
  return Buffer.from(dataUrl.slice(commaIdx + 1), 'base64');
}

async function renderOne(browser, baseUrl, id, opts) {
  const padded = padId(id);
  const startTime = Date.now();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1280 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message || String(err));
  });

  try {
    const query = new URLSearchParams({ id: padded, dpr: '1' });
    if (opts.seed !== null) query.set('seed', String(opts.seed));
    const targetUrl = `${baseUrl}/sandbox.html?${query.toString()}`;

    await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: opts.timeout });

    await page.waitForFunction(() => window.__PAINT_DONE__ === true, null, {
      timeout: opts.timeout,
      polling: 100,
    });

    const paintError = await page.evaluate(() => window.__PAINT_ERROR__);
    if (paintError) {
      throw new Error(`Paint error: ${paintError}`);
    }

    const result = await page.evaluate(async () => {
      const canvas = document.querySelector('canvas');
      if (!canvas) throw new Error('No <canvas> element found after paint.');

      const fullDataUrl = window.__LAST_DATA_URL__ || canvas.toDataURL('image/png');
      if (!fullDataUrl || !fullDataUrl.startsWith('data:image/png;base64,')) {
        throw new Error('Failed to capture PNG data URL from WebGL canvas.');
      }

      // Decode captured PNG onto a clean 2D canvas to measure pixel variance & create crisp 480x480 WebP thumb.
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error('Failed to decode captured PNG in browser.'));
        img.src = fullDataUrl;
      });

      const width = img.naturalWidth;
      const height = img.naturalHeight;

      const thumbSize = 480;
      const thumbCanvas = document.createElement('canvas');
      thumbCanvas.width = thumbSize;
      thumbCanvas.height = thumbSize;
      const tCtx = thumbCanvas.getContext('2d');
      tCtx.imageSmoothingEnabled = true;
      tCtx.imageSmoothingQuality = 'high';
      tCtx.drawImage(img, 0, 0, thumbSize, thumbSize);
      const thumbDataUrl = thumbCanvas.toDataURL('image/webp', 0.86);

      // Compute pixel statistics on a 120x120 sample grid to catch blank or solid-color failures.
      const sampleSize = 120;
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = sampleSize;
      sampleCanvas.height = sampleSize;
      const sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
      sCtx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const data = sCtx.getImageData(0, 0, sampleSize, sampleSize).data;

      const totalPx = sampleSize * sampleSize;
      let sumR = 0, sumG = 0, sumB = 0;
      let sumSqR = 0, sumSqG = 0, sumSqB = 0;
      let opaqueCount = 0;
      const bucketSet = new Set();

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        if (a > 10) opaqueCount++;
        sumR += r;
        sumG += g;
        sumB += b;
        sumSqR += r * r;
        sumSqG += g * g;
        sumSqB += b * b;
        bucketSet.add(((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4));
      }

      const varR = Math.max(0, sumSqR / totalPx - (sumR / totalPx) ** 2);
      const varG = Math.max(0, sumSqG / totalPx - (sumG / totalPx) ** 2);
      const varB = Math.max(0, sumSqB / totalPx - (sumB / totalPx) ** 2);
      const stdDev = Math.sqrt((varR + varG + varB) / 3);

      return {
        width,
        height,
        fullDataUrl,
        thumbDataUrl,
        stdDev,
        opaqueRatio: opaqueCount / totalPx,
        uniqueColorBuckets: bucketSet.size,
        elapsedMs: window.__PAINT_ELAPSED_MS__ || 0,
      };
    });

    if (result.opaqueRatio < 0.05) {
      throw new Error(`Rendered image is nearly transparent (opaqueRatio=${result.opaqueRatio.toFixed(3)})`);
    }
    if (result.stdDev < 3.5 || result.uniqueColorBuckets < 4) {
      throw new Error(
        `Rendered image appears blank or solid-color (stdDev=${result.stdDev.toFixed(2)}, colors=${result.uniqueColorBuckets})`
      );
    }

    const fullBuf = decodeDataUrl(result.fullDataUrl);
    const thumbBuf = decodeDataUrl(result.thumbDataUrl);

    const fullPath = path.join(FULL_DIR, `${padded}.png`);
    const thumbPath = path.join(THUMB_DIR, `${padded}.webp`);
    await fs.writeFile(fullPath, fullBuf);
    await fs.writeFile(thumbPath, thumbBuf);

    const totalSec = ((Date.now() - startTime) / 1000).toFixed(2);
    const fullKb = Math.round(fullBuf.length / 1024);
    const thumbKb = Math.round(thumbBuf.length / 1024);
    const warnSuffix =
      consoleErrors.length > 0 ? `  [consoleErrs=${consoleErrors.length}]` : '';

    console.log(
      `[PASS] #${padded}  ${result.width}x${result.height} PNG (${fullKb} KB) + 480x480 WebP (${thumbKb} KB)  stdDev=${result.stdDev.toFixed(1)}  colors=${result.uniqueColorBuckets}  ${totalSec}s${warnSuffix}`
    );

    return {
      id,
      padded,
      ok: true,
      width: result.width,
      height: result.height,
      stdDev: result.stdDev,
      uniqueColorBuckets: result.uniqueColorBuckets,
      fullKb,
      thumbKb,
      consoleErrors,
    };
  } catch (err) {
    const totalSec = ((Date.now() - startTime) / 1000).toFixed(2);
    const details = [err.message, ...pageErrors, ...consoleErrors].filter(Boolean).join(' | ');
    console.error(`[FAIL] #${padded}  (${totalSec}s) — ${details}`);
    return { id, padded, ok: false, error: details };
  } finally {
    await page.close().catch(() => {});
    await context.close().catch(() => {});
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  await fs.mkdir(FULL_DIR, { recursive: true });
  await fs.mkdir(THUMB_DIR, { recursive: true });

  const targets = await resolveTargetIds(opts);
  if (targets.length === 0) {
    console.log('No sketches matched the render criteria.');
    return;
  }

  const executablePath = findChromeExecutable();
  const { server, baseUrl } = await startStaticServer(PUBLIC_DIR);

  const launchArgs = [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
  ];
  if (opts.software) {
    launchArgs.push('--use-angle=swiftshader', '--enable-unsafe-swiftshader');
  } else {
    // Allow ANGLE hardware GPU when present, and permit SwiftShader fallback automatically.
    launchArgs.push('--enable-unsafe-swiftshader');
  }

  console.log(
    `Rendering ${targets.length} sketch(es) via ${path.basename(executablePath)} (concurrency=${opts.concurrency}, server=${baseUrl})`
  );

  let browser;
  const results = [];
  const batchStart = Date.now();

  try {
    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: launchArgs,
    });

    let cursor = 0;
    const workerCount = Math.min(opts.concurrency, targets.length);
    const workers = Array.from({ length: workerCount }, async () => {
      while (cursor < targets.length) {
        const currentId = targets[cursor++];
        const res = await renderOne(browser, baseUrl, currentId, opts);
        results.push(res);
      }
    });

    await Promise.all(workers);
  } finally {
    if (browser) await browser.close().catch(() => {});
    await new Promise((resolve) => server.close(resolve));
  }

  const passed = results.filter((r) => r.ok);
  const failed = results.filter((r) => !r.ok);
  const elapsedSec = ((Date.now() - batchStart) / 1000).toFixed(1);

  console.log('');
  console.log(
    `Render complete in ${elapsedSec}s — ${passed.length}/${results.length} passed, ${failed.length} failed.`
  );
  if (failed.length > 0) {
    console.error('Failed IDs:', failed.map((f) => `#${f.padded}`).join(', '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal renderer error:', err);
  process.exit(1);
});
