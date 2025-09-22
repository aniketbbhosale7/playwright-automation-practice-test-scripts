const { expect } = require("allure-playwright")
const loginData = JSON.parse(JSON.stringify(require("../loginTestData.json")));

class loginPage

{

     constructor (page) 
     {

        this.page=page
        this.username="//input[@type='text']"
        this.password="//input[@type='password']"
        this.submit="//button[@id='submit']"
        this.loginMessage="//h1[normalize-space()='Logged In Successfully']"

     }


     async loginToApplication ()

     {
        await this.page.fill(this.username,loginData.username)
        await this.page.fill(this.password,loginData.password)
        await this.page.click(this.submit)

     }

     async verifyLoginMessage ()
     {

       await expect(this.page.locator(this.loginMessage)).toBeVisible()

     }


}

module.exports=loginPage