// @ts-check
import { test, expect } from '@playwright/test';

test.setTimeout(60_000);

test('searches one-way flights from Bengaluru to Kochi for May 19, 2019', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('https://rahulshettyacademy.com/dropdownsPractise/');

  await page.getByRole('radio', { name: 'One Way' }).check();

  const origin = page.locator('#ctl00_mainContent_ddl_originStation1_CTXT');
  const destination = page.locator('#ctl00_mainContent_ddl_destinationStation1_CTXT');

  await origin.click();
  await page
    .locator('#dropdownGroup1')
    .getByText('Bengaluru (BLR)', { exact: true })
    .click();
  await expect(origin).toHaveValue(/Bengaluru/i);

  await page
    .locator('#glsctl00_mainContent_ddl_destinationStation1_CTNR')
    .getByText('Kochi (COK)', { exact: true })
    .click();
  await expect(destination).toHaveValue(/Kochi/i);

  const datepicker = page.locator('#ui-datepicker-div');
  if (!(await datepicker.isVisible())) {
    await page
      .locator('#ctl00_mainContent_txt_Fromdate')
      .locator('xpath=following-sibling::button[1]')
      .click();
  }
  await page
    .locator('.ui-datepicker-group-first')
    .locator('a')
    .filter({ hasText: /^19$/ })
    .click();

  await expect(page.locator('#view_fulldate_id_1')).toHaveText('Sun, May 19 2019');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page).toHaveURL(/#search\.aspx\?mode=search/);
});
