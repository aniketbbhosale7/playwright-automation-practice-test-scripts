import { test , expect } from '@playwright/test'

test ('checkProduct', async ({page}) => {

   await page.goto('https://www.demoblaze.com/index.html');

   const links= await page.$$('a');

   for(const link of links)
   {
       const productText= await link.textContent();
       
       console.log(productText);
   }


})