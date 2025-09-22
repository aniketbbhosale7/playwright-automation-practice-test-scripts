import { test , expect } from '@playwright/test';
const testData = JSON.parse(JSON.stringify(require("../testData.json")));

test.describe("DD Practice Test", function () 
{

   for (const data of testData) 
   {
      test.describe(`Json Data Test ${data.Id}`, function() 
      {
          test ("JD Test", async({page}) => 

         {
            await page.goto("https://testautomationpractice.blogspot.com/");
     
            await page.getByPlaceholder("Enter Name").fill(data.Name);

            await page.getByPlaceholder("Enter EMail").fill(data.Email);

            await page.getByPlaceholder("Enter Phone").type(data.Phone);

            await page.locator("//textarea[@id='textarea']").fill(data.Address.StreetName);

         }) 

      })

   }

})


