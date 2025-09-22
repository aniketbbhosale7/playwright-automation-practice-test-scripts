import { test , expect } from '@playwright/test';

test ('Count Test', async({page}) => 

{
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.waitForLoadState("networkidle");

    let count  = await page.locator("//input[@type='checkbox']").count();

    expect(count).toBe(12);

})