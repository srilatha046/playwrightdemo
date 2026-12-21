const {test, expect} = require('@playwright/test');
const {POManager} = require('../POManager');
const loginData = JSON.parse(JSON.stringify(require('../Login.json')));

for(const data of loginData)
{
test(`loginPage for ${data.productName}`, async({page})=>
{
  const poManager=new POManager(page);
 const loginPage=poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(data.username, data.password);
 const dashboardPage=poManager.getDashboardPage();
 await dashboardPage.searchProduct(data.productName);
 await dashboardPage.cartNavigation();
});
}