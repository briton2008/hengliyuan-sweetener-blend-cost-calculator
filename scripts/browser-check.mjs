import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { resolve, extname, sep, join } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { chromium } from "playwright";
import assert from "node:assert/strict";

const dist = resolve("dist");
const prefix = "/pages-demo/";
const meta = JSON.parse(await readFile("project.json", "utf8"));
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain",
};

const server = createServer(async (req, res) => {
  try {
    const u = new URL(req.url, "http://localhost");
    if (!u.pathname.startsWith(prefix)) {
      res.writeHead(404).end();
      return;
    }
    const path = resolve(dist, decodeURIComponent(u.pathname.slice(prefix.length)) || "index.html");
    if (!path.startsWith(dist + sep)) {
      res.writeHead(403).end();
      return;
    }
    const b = await readFile(path);
    res.setHeader("Content-Type", mime[extname(path)] || "application/octet-stream");
    res.end(b);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}${prefix.slice(0, -1)}`;
let browser;
try {
  await new Promise((done, fail) => {
    const c = spawn(process.execPath, ["tests/tool.browser.mjs"], {
      stdio: "inherit",
      env: { ...process.env, QA_BASE_URL: base },
    });
    c.on("error", fail);
    c.on("close", (code) => (code === 0 ? done() : fail(new Error("Tool regression exit " + code))));
  });
  browser = await chromium.launch({ headless: true });
  const results = [];
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 } });
    const page = await context.newPage();
    const errors = [];
    const external = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      const allowedFx =
        meta.component === "sweetener-blend-cost" && r.url().startsWith("https://api.frankfurter.dev/v2/");
      if (!r.url().startsWith(base + "/") && !allowedFx) external.push(r.url());
    });
    await page.goto(base + "/");
    await page.locator("main h1").waitFor();
    await page.waitForFunction(() => {
      const firstInput = document.querySelector("main input");
      return !firstInput || firstInput.disabled === false;
    });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://heng-li-yuan.com/tools/${meta.slug}/`);
    assert.equal((await page.request.get(base + "/assets/team-cover-en.png")).status(), 200);
    for (const p of [".env", "config.local.json", "customer-data/"]) {
      assert.equal((await page.request.get(base + "/" + p)).status(), 404);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    results.push({ width, passed: true });
    await context.close();
  }
  const proof = {
    tool: meta.repo,
    base,
    tool_regression: "passed",
    pages_subdirectory: results,
    private_paths_404: true,
    no_unexpected_external_requests: true,
  };
  await writeFile(join(tmpdir(), meta.repo + "-pages-proof.json"), JSON.stringify(proof, null, 2) + "\n");
  console.log(JSON.stringify(proof));
} finally {
  await browser?.close();
  await new Promise((r) => server.close(r));
}
