import {test ,expect} from '@playwright/test';
import { execFileSync } from 'child_process';

test ('Handle Alert Message', async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on ('dialog', async dialog => {

        expect(dialog.type()).toContain("alert");
        expect(dialog.message()).toContain("I am an alert box!")
        await dialog.accept();
    } ) 

    await page.locator("#alertBtn").click();

    
})

test ('Handle Confirm Message', async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on ('dialog', async dialog => {

        expect(dialog.type()).toContain("confirm");
        expect(dialog.message()).toContain("Press a button")
        await dialog.accept();
    } ) 

    await page.locator("#confirmBtn").click();
})

test ('Handle Prompt Message', async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on ('dialog', async dialog => {

        expect(dialog.type()).toContain("prompt");
        expect(dialog.message()).toContain("Please enter your name")
        await dialog.accept("Aniket Bhosale");
    } ) 

    await page.locator("#promptBtn").click();

})

test ('Handle Simultaneously All Messages' , async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog => {

        if (dialog.type() === "alert") {

            await dialog.accept();
            
        } else if (dialog.type() === "confirm") {

            await dialog.accept();
        
        } else if (dialog.type() === "prompt") {
            await dialog.accept("Aniket Bhosale");
        }
        
    })

    await page.locator("#alertBtn").click();
    await page.locator("#confirmBtn").click();
    await page.locator("#promptBtn").click();

}
)
