const{test,expect}=require('@playwright/test');
{
    test('sorting', async () =>
        { 
            let array=[20,30,40,20,50,60];
            let sortedArray=[...new Set(array)];
            console.log(sortedArray);
    })
}