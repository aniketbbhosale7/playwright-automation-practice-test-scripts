const {expect} = require("@playwright/test");

class homePage

{

   constructor (page) 
   {
      this.page=page
      this.logout="//a[normalize-space()='Log out']"
      this.logoutMessage="//h2[normalize-space()='Test login']"
      

   }

   async logoutToApplication()

   {

    await this.page.click(this.logout)

   }

   async verifyLogoutMessage ()

   {

    await expect(this.page.locator(this.logoutMessage)).toBeVisible()
   

   }

}

module.exports=homePage