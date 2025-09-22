import { test , expect } from "@playwright/test";

test ( "Student Login Success" , async({page}) => {

     await page.goto("https://practicetestautomation.com/practice-test-login/");
     await page.locator("input[type='text']").type("student", {delay:50});
     await page.locator("input[type='password']").type("Password123",{delay:50});
     await page.click('#submit');
     await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
     const pageTitle = await page.title();
     console.log("Page Title is : " , pageTitle);
     await expect(pageTitle.includes("Practice Test Automation")).toBeTruthy();

     await expect(pageTitle==="Logged In Successfully | Practice Test Automation").toBeTruthy();
     await page.locator(".wp-block-button.aligncenter.is-style-fill");
})


test ( "Student login using invalid username" , async function ({page})  {

     await page.goto("https://practicetestautomation.com/practice-test-login/");
     await page.locator("#username").type("student123456");
     await page.locator("#password").type("Password123");
     await page.click('#submit');

    const errorMessage = await page.locator(".show").textContent();
    await expect(errorMessage.includes("invalid!")).toBeTruthy();
    await expect(errorMessage === "Your username is invalid!").toBeTruthy();
}) 

test ("Student login using invalid password" , async ({page}) => {

     await page.goto("https://practicetestautomation.com/practice-test-login/");
     await page.locator("#username").fill("student");
     await page.locator("#password").fill("werewt");
     await page.click("#submit");

     const invalidErrorMessage = await page.locator("//div[@id='error']").textContent();
     console.log("Error message is :", invalidErrorMessage);
     await expect(invalidErrorMessage.includes("password")).toBeTruthy();
     await expect(invalidErrorMessage ==! "Your password is invalid!").toBeFalsy();
     
})