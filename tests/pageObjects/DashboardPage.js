class DashboardPage
{
    constructor(page)
    {
        this.page=page;
        this.products=page.locator(".card-body b");
        this.productTitles=page.locator(".card-body");
        this.cartProducts=page.locator("[routerlink='/dashboard/cart']");
    }
    async searchProduct(productName)
    {
        await this.page.waitForLoadState('networkidle');
        const titles=await this.productTitles.allTextContents();
        console.log(titles);
         const count = await this.products.count();
         for(let i = 0; i < count; ++i)
         {
             const productText = await this.products.nth(i).textContent();
          if (await productText.trim() === productName)
          {
            await this.productTitles.nth(i).locator("text= Add To Cart").click();
             break;
          }
        }
    }   
    async cartNavigation()
    {
    await this.cartProducts.click();
    }
   
}
module.exports={ DashboardPage};