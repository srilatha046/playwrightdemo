const{test,expect}=require('@playwright/test');
{
    test('@smoketest maxValue', async () =>
    { 
        let Array=[20,30,40,50,60];
        let maxValue=Array[0];
        for(let i=0;i<Array.length;i++)
        {
            if(Array[i]>maxValue)
            {
                maxValue=Array[i];
            }
        }
        console.log(maxValue);

    })
}