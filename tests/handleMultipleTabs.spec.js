import {test, expect} from '@playwright/test';

test ('Handle Multiple Tabs' , async({browser}) => 

{
    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const [newPage] = await Promise.all 

    (

        [
             context.waitForEvent("page") ,

             page.locator("button[onclick='myFunction()']").click()

        ]
    )

    await newPage.locator("input[title='search'][name='q']").fill("Aniket");

    await newPage.close();

    await page.getByPlaceholder("Enter Name").fill("Aniket Bhosale");

})