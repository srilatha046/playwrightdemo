const {test, expect} = require('@playwright/test');
const { LoginPage } = require('./pageObjects/LoginPage');

test('example2', async({browser})=>
{
  const context = await browser.newContext();
 const page = await context.newPage();
  const username="srilatha.akurathi2@gmail.com";
  const password="PotatosFry@9";

  const productName="iphone 13 pro";
  const products = await page.locator(".card-body");
  const blinkingText=page.locator("[target='_blank']");
  const loginPage = new LoginPage(page);
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
  await page.waitForLoadState('networkidle');
  const cardTittles=await page.locator(".card-body b").allTextContents();
  console.log(cardTittles);
  await expect(blinkingText).toHaveAttribute("class","blinkingText");
  const [newPage]=await Promise.all(
    [
      context.waitForEvent('page'),
   blinkingText.click(),
  ])
 await expect(newPage).toHaveTitle(/QA Summit Hyderabad/);
 await newPage.close();
 const productvis=await page.locator("text=iphone 13 pro").isVisible();
 expect (productvis).toBeTruthy();
 const count = await products.count();
 for(let i = 0; i < count; ++i)
 {
  if (await products.nth(i).locator("b").textContent() === productName)
  {
    await products.nth(i).locator("text= Add To Cart").click();
     break;
  }
 }
 await page.locator("[routerlink='/dashboard/cart']").click();
await page.getByText('Checkout').click();
//await page.locator("[style='margin-top: -20px;']").nth(0).click();
//await page.locator("[xpath='1']").fill("127");
//await page.locator("[type='text']").nth(2).fill("srilatha");
 await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
const dropdown=page.locator(".ta-results");
await dropdown.waitFor();
const optionscount=await dropdown.locator("button").count();
for(let i=0;i<optionscount;i++)
{
const text=await dropdown.locator("button").nth(i).textContent();
if(text.trim()==="India")
{
await dropdown.locator("button").nth(i).click();
break;
 }
}
await page.locator("a.btnn").click();
});