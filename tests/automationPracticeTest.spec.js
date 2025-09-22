import { test, expect } from "@playwright/test";

test("Practice Test 1", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveTitle("Automation Testing Practice");

  await page.getByPlaceholder("Enter Name").type("Aniket");
  await page
    .getByPlaceholder("Enter EMAil")
    .type("aniketbhbosale1000@gmail.com");
  await page.getByPlaceholder("Enter Phone").type("7510567890");
  await page.locator("#textarea").fill("Test Address");

  const radioButton = await page.locator("#male");
  radioButton.check();

  await page.waitForTimeout(2000);
  const day = await page.locator("#monday");
  day.check();
  await page.waitForTimeout(2000);

  await expect(radioButton).toBeChecked;
  await expect(day).toBeChecked();

  const country = await page
    .locator("#country")
    .selectOption({ value: "india" });
  console.log(country);

  let VerifyCountry = "";

  if (country.includes("india")) {
    VerifyCountry = true;
  }
  await expect(VerifyCountry).toBeTruthy();

  const color = await page
    .locator("#colors")
    .selectOption(["green", "red", "white"]);

  let verifyColor = "";
  if (color.includes("red" && "green" && "white")) {
    verifyColor = true;
  }
  await expect(verifyColor).toBeTruthy();

  const animal = await page
    .locator("#animals")
    .selectOption(["cat", "dog", "zebra"]);

  let verifyAnimal = "";
  if (animal.includes("cat" && "dog" && "zebra")) {
    verifyAnimal = true;
  }
  await expect(verifyAnimal).toBeTruthy();
});
