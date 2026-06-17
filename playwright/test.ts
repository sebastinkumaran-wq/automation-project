import { chromium } from "playwright";

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://www.amazon.com");
  await page.fill("#twotabsearchtextbox", "laptop");
  await page.press("#twotabsearchtextbox", "Enter");

  await page.waitForSelector("span.a-color-state");

  console.log("Playwright Test Passed");

  await browser.close();
})();
