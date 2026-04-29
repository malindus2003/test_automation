const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const testCases = JSON.parse(fs.readFileSync('test-data/testCases.json', 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const results = [];

  await page.goto('https://www.pixelssuite.com/chat-translator');
  await page.click('text=Transliteration ▾');
  await page.click('text=Chat Sinhala');

  const inputSelector = 'textarea[placeholder="Type your English text here…"]';
  const outputSelector = 'textarea[placeholder="Transliterated Sinhala will appear here…"]';

  for (const tc of testCases) {
    console.log(`Running TC: ${tc.id}`);
    
    // Clear everything
    await page.click('button[aria-label="Clear"]'); 
    await page.waitForFunction(s => document.querySelector(s).value === '', outputSelector);
    
    // Fill input
    await page.fill(inputSelector, tc.input);
    
    // Click Transliterate
    await page.click('button:has-text("Transliterate")');
    
    // Wait for output
    await page.waitForTimeout(1500); 
    
    const actualOutput = await page.inputValue(outputSelector);
    results.push({
      ...tc,
      actual: actualOutput,
      status: (actualOutput === tc.expected) ? 'Pass' : 'Fail'
    });
  }

  fs.writeFileSync('test-results-final.json', JSON.stringify(results, null, 2));
  await browser.close();
  console.log('Done.');
})();
