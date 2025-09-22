const { test , expect } = require("@playwright/test");

test ('Login Yahoo Mail' , async({page}) => {

    await page.goto("https://mail.turbify.com/login");

    await page.getByPlaceholder('Email').type("aniket@alohatechnologydev.com",{delay:50});
    await page.getByPlaceholder('Password').type("NaMasteYahoo@123",{delay:50});
    console.log("Logged in successfully")
    await page.locator('#btnLogin').click();
    await expect(page).toHaveURL('https://mail.turbify.com/login');
    await page.waitForLoadState('load');
    await page.getByRole('link', { name: 'Sign out' }).click();
    console.log("Logged out successfully");
})