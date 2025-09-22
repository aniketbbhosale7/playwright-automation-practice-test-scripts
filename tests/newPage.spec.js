import { test , expect } from '@playwright/test';

test ('Realme Home Page', async({page})=>{

   await page.goto('https://www.realme.com/in/');
   
   const pageTitle= await page.title();
   console.log('Page Title is:', pageTitle);

   await expect(page).toHaveTitle('realme Official Website (India) - Make it real')

   const pageURL= await page.url();
   console.log('Page URL is:', pageURL);

   await expect(page).toHaveURL('https://www.realme.com/in/');
   
   page.close();
})