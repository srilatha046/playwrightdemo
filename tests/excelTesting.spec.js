import { test } from '@playwright/test';

test('excelTesting', async ({ page }) => 
    { 
        textSearch='Papaya';
        updateValue='150';
        await page.goto('https://rahulshettyacademy.com/upload-download-test/');
        const downloadpromise = page.waitForEvent('download');
        await page.locator('#downloadButton').click();
        await downloadpromise;
        writeExcelTesting("Papaya",170,{rownumber:3, Columnnumber:4});
        await page.locator('#fileInput').setInputFiles('C:\\Users\\ashok\\Videos\\Playwright_Videos\\download(1).xlsx');

    });

