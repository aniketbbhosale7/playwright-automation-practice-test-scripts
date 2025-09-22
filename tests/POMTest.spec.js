const { test, expect } = require('@playwright/test');
const LoginPage = require('../page/loginPage.js');
const HomePage = require('../page/homePage.js');

test ("Login with POM test", async({page}) =>

{
    await page.goto("https://practicetestautomation.com/practice-test-login/");

    const loginPage = new LoginPage(page);

    await loginPage.loginToApplication("student","Password123");

    await loginPage.verifyLoginMessage();

    const homePage = new HomePage(page);

    await homePage.logoutToApplication();

    await homePage.verifyLogoutMessage();

}

)