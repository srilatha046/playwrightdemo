const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const { Registration, UserRegistration } = require('./userRegistration');

setDefaultTimeout(30000);

Before(async function () {
    this.browser = await chromium.launch({ headless: false });
    this.page = await this.browser.newPage();
});

After(async function () {
    if (this.browser) {
        await this.browser.close();
    }
});

Given('Open the Registration page by clicking on "Register" link', async function () {
    const reg = new Registration(this.page);
    await reg.goTo();
    await reg.Registration();
    await expect(this.page).toHaveURL(/\/register(?:[/?#]|$)/);
    await this.page.screenshot({ path: 'screen.png' });
});

When('fill the registration form with valid details', async function () {
    const userReg = new UserRegistration(this.page);
    await userReg.createAccountButton.screenshot({ path: 'createAccountButton.png' });
    await userReg.createAccount('srilatha.test98@gmail.com', 'Testing@123', 'Testing@123');
});

Then('my account is created successfully', async function () {
    await expect(this.page).toHaveURL(/\/register(?:[/?#]|$)/);
});
