import {test, expect} from "@playwright/test";
import utils from "./Utils.js"

test( "Admin Login", async ({page}) => {

        await page.goto("/");

        const  emailTxt = page.getByRole("textbox" , {  name : "Email" });
        const  passwordTxt = page.getByRole("textbox" , {  name : "Password" });
        const  loginBtn = page.getByRole("button" , {  name : "LOGIN" });


         await emailTxt.fill("admin@test.com");
         await passwordTxt.fill("admin123");
         await loginBtn.click();


         await page.waitForTimeout(5000);


         await utils.getToken(page);


} )


test( "Admin Dashboard", async ({page}) => {
    
      await  utils.setAuth(page);
      page.goto("https://dailyfinance.roadtocareer.net/admin");

      // should be continutaion of first test
      const text = await page.locator("h2").textContent();
      expect(text).toContain("Admin Dashboard");


} )