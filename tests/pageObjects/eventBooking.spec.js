const {test,expect} = require('@playwright/test');

 test('eventBooking', async({page})=>
    {
        const context=await page.context();
        const register= await page.locator("text=Register");

    })
