import { test , expect } from '@playwright/test';

test('Keyboard Actions test 1' , async({page}) => {

await page.goto("https://www.google.com/");

await page.locator("//textarea[@id='APjFqb']").fill("Aniket Bhosale");

await page.keyboard.press("Enter");

})


test ('Keyboard Action test 2' , async({page}) => {

    await page.goto("https://www.google.com/");

    await page.locator("//textarea[@id='APjFqb']").focus();

    await page.keyboard.type("ViratKohli");

    await page.keyboard.press("ArrowRight");

    await page.keyboard.down("Shift");

    for (let i=0; i<5; i++) {

    await page.keyboard.press("Backspace");
         
     }

     await page.keyboard.up("Shift");
     await page.keyboard.press("Enter");

})


test ('Keyboard Action test 3' , async({page}) => {

    await page.goto("https://www.google.com/"); 

    await page.locator("//textarea[@id='APjFqb']").focus();

    await page.keyboard.type("Aniket Bhosale - QA Engineer");

    await page.keyboard.press("Control+A");

    await page.keyboard.press("Control+C");
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Control+V");
    await page.keyboard.press("Enter");

})