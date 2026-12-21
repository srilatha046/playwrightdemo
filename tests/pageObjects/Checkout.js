class Checkout
{
    constructor(page)
    {
        this.page=page;
        this.cart=page.locator("[routerlink='/dashboard/cart']");
        this.checkOut=page.getByText('Checkout');
    }
    async CountrySelection(country)
    {
        await this.cart.click();
         await this.checkOut.click();
       
    }
 
   async selectCountry(country) {
    await this.page.getByPlaceholder('Select Country')
        .fill(country.substring(0, 3));

    const options = this.page.locator('.ta-results button');

    await options.first().waitFor();

    const count = await options.count();

    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).textContent();

        if (text?.trim() === country) {
            await options.nth(i).click();
            break;
        }
    }
}
module.exports={ Checkout };