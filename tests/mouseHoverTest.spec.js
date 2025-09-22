import { test , expect } from '@playwright/test';

test ('Mouse Hover Function Test' , async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.getByRole("button", {name: "Point Me"}).hover();

    const mobileButton = await page.locator("//a[normalize-space()='Mobiles']").textContent();

    const laptopButton  = await page.locator("//a[normalize-space()='Laptops']").textContent();

    console.log("Mobile Button name is = "+ mobileButton , "Laptop button name is = " + laptopButton);

    await expect(mobileButton.includes("Mobiles")).toBeTruthy();
    await expect(laptopButton.includes("Laptops")).toBeTruthy();

})

test ('Select multiple options in dropdown' , async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#colors").click();
    await page.locator("#colors").selectOption["Red","Blue","green"];

    let colors = await page.$("#colors");
    let allColors = await colors.$$("option");

    let checkColor = false;

    for (let color of allColors) {
        let allElement = await color.textContent();

        if (allElement.includes("White")) {
            checkColor = true;
            break;        
        }
        
    }
       await expect(checkColor).toBeTruthy();
  
}

)