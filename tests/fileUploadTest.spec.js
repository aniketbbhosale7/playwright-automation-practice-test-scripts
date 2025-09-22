const { test , expect } = require("@playwright/test");

test ('Upload file', async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    // Upload single file.
    await page.locator("#singleFileInput").setInputFiles("./test-data/Automation 1.png");
 
    await page.locator("form[id='singleFileForm'] button[type='submit']").click();
   
    expect(page.locator("//p[@id='singleFileStatus']")).toContainText("Single file selected");

   // Upload multiple files

   await page.locator("#multipleFilesInput").setInputFiles(["./test-data/Automation 3.png" , "./test-data/Automation syllabus.png"])

   await page.locator("form[id='multipleFilesForm'] button[type='submit']").click();

   await page.waitForTimeout(5000);

   await expect(page.locator("#multipleFilesStatus")).toContainText("Multiple files selected: ");

})