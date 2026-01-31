const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.swifttranslator.com/');

  // Fill input
  await page.fill('textarea[placeholder="Input Your Singlish Text Here."]', 'karuNaakaralaa mata udhavvak karanna puLuvandha?');
  await page.click('button:has-text("🔁 Translate")', { force: true });
  await page.waitForTimeout(3000); // Wait for translation

  // Check textareas
  const textareas = await page.locator('textarea').all();
  console.log('Textareas:', textareas.length);
  for (let i = 0; i < textareas.length; i++) {
    const value = await textareas[i].inputValue();
    console.log(`Textarea ${i} value: "${value}"`);
  }

  // Check body text
  const bodyText = await page.locator('body').textContent();
  console.log('Body text contains Sinhala:', bodyText.includes('කරුණාකරලා'));

  // Find any element with the expected text
  const outputElement = page.locator('text=/කරුණාකරලා/');
  if (await outputElement.count() > 0) {
    const text = await outputElement.textContent();
    console.log('Found output text:', text);
  } else {
    console.log('Output text not found');
  }

  // Take screenshot
  await page.screenshot({ path: 'after_force_click.png' });
  console.log('Screenshot saved as after_force_click.png');

  await browser.close();
})();