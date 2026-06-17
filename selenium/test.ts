import { Builder, By, until } from "selenium-webdriver";

(async function amazonTest() {
  let driver = await new Builder().forBrowser("chrome").build();
  try {
    await driver.get("https://www.amazon.com");

    let searchBox = await driver.wait(
      until.elementLocated(By.id("twotabsearchtextbox")),
      10000
    );
    await searchBox.sendKeys("laptop");
    await searchBox.submit();

    await driver.wait(until.titleContains("laptop"), 10000);

    console.log("Selenium Test Passed");
  } finally {
    await driver.quit();
  }
})();
