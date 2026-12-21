const{test,expect}=require('@playwright/test');
{
    test('reverseString', async () =>
    { 
        let str="World";
        let reverse=str.split('').reverse().join('');
        console.log(reverse);
        
    })

   test('withoutBuiltinFunction', async()=>
    {
        let string="Playwright";
        let reversedString="";
        for(let i=string.length-1;i>=0;i--)
        {
            reversedString +=string[i];
        }
        console.log(reversedString);
    })















    
}
