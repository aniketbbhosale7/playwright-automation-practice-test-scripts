import { test, expect } from '@playwright/test'

test ('Locator', async ({page}) => {

    // Load the login page

    await page.goto('https://mail.turbify.com/login');

    // Provide email id for login

    await page.fill('#login', 'aniket@alohatechnologydev.com');
    
    // Provide password

    await page.fill('#password', 'NaMasteYahoo@123');

    // Click on Sign in Button

    await page.click('#btnLogin');

    await page.click("//a[normalize-space()='Compose']");

    await page.fill("//input[@id='message-to-field']", 'aniketbhosale1000@gmail.com');

    await page.fill("//input[@id='compose-subject-input']", 'Test Message');

    // await page.waitForSelector("//body/div[@id='mail-app-container']/div[@class='pointer-mode H_6D6F']/div[@class='D_F ek_BB H_6D6F aw_2941hk ba_10I1Qt az_oOItw ay_Z1nkUQx I_kt4zd']/div[@id='app']/div[@class='I_ZS20V7 D_F em_N o_h W_6D6F H_6D6F']/div[@class='D_F em_N o_h s_1HCsWR']/div[@id='mail-app-component-container']/div[@id='mail-app-component']/div[@class='F_N gl_C o_h D_F p_R U_0 I_2woj1H']/div[@class='p_R W_6D6F H_6D6F R_0 T_0 L_0 B_0 D_F']/div[@aria-label='Compose view']/div[@class='em_N D_F ek_BB p_R o_h']/div[@class='em_N D_F ek_BB iz_A d_6VdP']/div[@class='p_R em_N D_F ek_BB en_0 d_eik']/div[@class='D_F ek_BB em_N']/div[@id='editor-container']/div[@aria-label='Message body']/div[@class='ydp6c9f0de0yahoo-style-wrap']/div/div[1]");

    // await page.fill("//body/div[@id='mail-app-container']/div[@class='pointer-mode H_6D6F']/div[@class='D_F ek_BB H_6D6F aw_2941hk ba_10I1Qt az_oOItw ay_Z1nkUQx I_kt4zd']/div[@id='app']/div[@class='I_ZS20V7 D_F em_N o_h W_6D6F H_6D6F']/div[@class='D_F em_N o_h s_1HCsWR']/div[@id='mail-app-component-container']/div[@id='mail-app-component']/div[@class='F_N gl_C o_h D_F p_R U_0 I_2woj1H']/div[@class='p_R W_6D6F H_6D6F R_0 T_0 L_0 B_0 D_F']/div[@aria-label='Compose view']/div[@class='em_N D_F ek_BB p_R o_h']/div[@class='em_N D_F ek_BB iz_A d_6VdP']/div[@class='p_R em_N D_F ek_BB en_0 d_eik']/div[@class='D_F ek_BB em_N']/div[@id='editor-container']/div[@aria-label='Message body']/div[@class='ydp6c9f0de0yahoo-style-wrap']/div/div[1]", 'I am on leave today');

    await page.click("//span[normalize-space()='Send']");

    page.close();
})