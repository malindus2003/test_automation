const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testCasesPath = path.join(__dirname, '../test-data/testCases.json');
const testCases = JSON.parse(fs.readFileSync(testCasesPath, 'utf8'));

test.describe('Singlish Transliteration Accuracy Testing - Negative Scenarios', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.pixelssuite.com/chat-translator');
        // Ensure Chat Sinhala mode is selected
        await page.click('text=Transliteration ▾');
        await page.click('text=Chat Sinhala');
    });

    for (const tc of testCases) {
        test(`TC ${tc.id}: ${tc.type}`, async ({ page }) => {
            const inputSelector = 'textarea[placeholder="Type your English text here…"]';
            const outputSelector = 'textarea[placeholder="Transliterated Sinhala will appear here…"]';

            // Clear previous input
            await page.click('button[aria-label="Clear"]');
            
            // Fill Singlish input
            await page.fill(inputSelector, tc.input);
            
            // Click Transliterate button
            await page.click('button:has-text("Transliterate")');
            
            // Delay to allow processing
            await page.waitForTimeout(1500); 
            
            const actualOutput = await page.inputValue(outputSelector);
            
            // Assertion: We expect the system to produce correct Sinhala.
            // If it doesn't, the test fails, identifying a transliteration bug.
            expect(actualOutput).toBe(tc.expected);
        });
    }
});
