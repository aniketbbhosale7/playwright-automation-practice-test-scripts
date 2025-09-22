import { test , expect } from '@playwright/test';
 
test ('Dropdown Test' , async ({page}) => {

 await page.goto('https://testautomationpractice.blogspot.com/');

 await page.getByPlaceholder('Enter Name').fill("Aniket");

 await page.getByPlaceholder('Enter EMail').fill("aniketbhosale1804@gmail.com");

 await page.getByPlaceholder('Enter Phone').fill("1234567890");

 await page.locator('#country').click();

/* Using regular playwright metho

//  let country = await page.locator('#country').textContent();

//  await page.locator('#country').selectOption({value:"usa"});

//  await page.locator('#country').selectOption({value:"china"});

//  await expect(country.includes("United States")).toBeTruthy(); */


/* Using for loop
let country = await page.$('#country');

let allCountries = await country.$$("option");

let coutryFlag = false;

for (let i = 0; i < allCountries.length; i++) {

    let element = allCountries[i];

    let elementCountry = await element.textContent();

    console.log(elementCountry);

    if (elementCountry.includes("India")) {

       coutryFlag=true;
       break;
        
    }
    
}
   await expect(coutryFlag).toBeTruthy();
*/

let country = await page.$('#country');

let allCountries = await country.$$("option");

for (let countries of allCountries) {

   let allCountryCount = await countries.textContent();

    console.log(allCountryCount);

}  
})  