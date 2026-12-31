import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Factor Tilt Analyzer | Eleanor Ridge");
  assert.equal(await page.locator("#result").innerText(), "0.705");
  assert.equal(await page.locator("#contributions").innerText(), "Contributions — Value: +0.240 · Quality: +0.385 · Momentum: +0.100 · Size: -0.020");

  await page.locator("#a").fill("-1");
  assert.equal(await page.locator("#result").innerText(), "0.165");
  await page.locator("#d").fill("");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.locator("#d").fill("0");
  await page.locator("#b").fill("not-a-number");
  assert.equal(await page.locator("#result").innerText(), "Check inputs");
  await page.locator("#a").fill("0.8");
  await page.locator("#b").fill("1.1");
  assert.equal(await page.locator("#result").innerText(), "0.725");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#result").isVisible());
  console.log("Factor tilt smoke test passed: weighted baseline, negative score, blank and invalid inputs, recalculation, and mobile visibility.");
} finally {
  await browser.close();
}
