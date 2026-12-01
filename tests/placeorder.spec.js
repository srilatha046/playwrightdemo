// @ts-check
import { test, expect } from '@playwright/test';

test('TC-001: Place the order from GreenKart page', async ({ page }) => {
  await test.step('Navigate to GreenKart', async () => {
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/', {
      waitUntil: 'domcontentloaded',
    });
  });

  for (const product of ['Beans', 'Carrot', 'Brocolli']) {
    await test.step(`Add ${product} to cart`, async () => {
      const productCard = page.locator('.product').filter({ hasText: product });
      await productCard.getByRole('button', { name: 'ADD TO CART' }).click();
    });
  }

  await test.step('Open the cart and proceed to checkout', async () => {
    await page.locator('a.cart-icon').click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
  });

  await test.step('Place the order', async () => {
    await page.getByRole('button', { name: 'Place Order' }).click();
    await page.locator('select').selectOption({ label: 'India' });
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Proceed' }).click();
    await expect(
      page.getByText(/thank you, your order has been placed successfully/i),
    ).toBeVisible();
  });
});
