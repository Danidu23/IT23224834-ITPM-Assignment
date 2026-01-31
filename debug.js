import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.swifttranslator.com/');

  // Fill input
  const inputSelector = 'textarea[placeholder="Input Your Singlish Text Here."]';
  await page.fill(inputSelector, 'mama oyaata kivvaa');
  
  console.log('=== After filling input ===');
  
  // Wait a bit
  await page.waitForTimeout(2000);

  // Look for all divs and their content
  const divs = await page.locator('div').all();
  console.log(`Total divs on page: ${divs.length}`);

  // Find divs with text content (especially Sinhala)
  for (let i = 0; i < divs.length; i++) {
    const text = await divs[i].textContent();
    if (text && text.trim().length > 0 && /[\u0D80-\u0DFF]/.test(text)) {
      // Contains Sinhala script
      console.log(`\n[Div ${i}] Contains Sinhala:`);
      console.log(`Text: "${text.substring(0, 100)}..."`);
      const classes = await divs[i].getAttribute('class');
      const id = await divs[i].getAttribute('id');
      console.log(`Class: ${classes}, ID: ${id}`);
    }
  }

  // Try clicking the Translate button
  console.log('\n=== Attempting to click Translate button ===');
  const translateBtn = page.locator('button[aria-label="Translate"]');
  if (await translateBtn.count() > 0) {
    console.log('Translate button found');
    await translateBtn.click();
    await page.waitForTimeout(3000);
    console.log('Clicked Translate button');
  }

  // Check again for output
  const bodyText = await page.locator('body').innerText();
  console.log('\n=== Page body text (first 500 chars) ===');
  console.log(bodyText.substring(0, 500));

  // Take screenshot
  await page.screenshot({ path: 'debug_screenshot.png' });
  console.log('\nScreenshot saved as debug_screenshot.png');

  await browser.close();
})();
