class Registration
{
    constructor(page)
    {
        this.page=page;
        this.registrationlink=page.locator('a:has-text("Register")');
        this.url='https://eventhub.rahulshettyacademy.com/login';
    }
    async goTo()
    {
        await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    }
    async Registration()
    {
        await this.registrationlink.click();
        await this.page.waitForURL(/\/register(?:[/?#]|$)/, { timeout: 15000 });
    }
}
module.exports={Registration};