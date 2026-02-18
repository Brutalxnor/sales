import puppeteer from "puppeteer";

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto("http://localhost:3000");
  await page.waitForSelector("input[type='email']");
  await page.type("input[type='email']", "youremail@gmail.com");

  await page.click("input[name='projectType'][value='web']");

  console.log("تم ملء الإيميل!");
})();
