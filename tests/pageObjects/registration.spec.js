const { test, expect } = require('@playwright/test');
const { Registration } = require('../Cucumberfeature/step_definitions/registration');
const { UserRegistration } = require('./userRegistration');

test('should open the registration page', async ({ page }) => {
    const reg = new Registration(page);
    await reg.goTo();
    await reg.Registration();
    await expect(page).toHaveURL(/\/register(?:[/?#]|$)/);
    await page.screenshot({ path: 'screen.png' });
});
   
test('should fill the registration form and create an account', async ({ page }) => {
  const reg = new Registration(page);
    await reg.goTo();
    await reg.Registration();
 const userReg = new UserRegistration(page);
 await userReg.createAccountButton.screenshot({ path: 'createAccountButton.png' });
    await userReg.createAccount('srilatha.test@gmail.com', 'Testing@123', 'Testing@123');
});
    
