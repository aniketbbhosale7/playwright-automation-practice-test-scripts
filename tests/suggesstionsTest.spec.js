import { test , expect } from '@playwright/test';

test ('Automatic Suggesstions Test 1',  async ({page}) => {

    await page.goto("https://www.google.com/");

    await page.locator("//textarea[@id='APjFqb']").type("Virat Kohli");

    await page.keyboard.press("ArrowDown");

    await page.keyboard.press("ArrowDown");

    await page.keyboard.press("Enter");

})

// test ('Automatic Suggesstions Test 2',  async ({page}) => {

//     await page.goto("https://www.google.com/");

//     await page.locator("//textarea[@id='APjFqb']").type("Virat Kohli");

//     const element = await page.locator("//div[@id='Alh6id']");

//     const elementText = element.textContent();


// })