import {test, expect} from "@playwright/test";


test( "Admin Login", async ({page}) => {

        await page.goto("/");

        const  emailTxt = page.getByRole("textbox" , {  name : "Email" });
        const  passwordTxt = page.getByRole("textbox" , {  name : "Password" });
        const  loginBtn = page.getByRole("button" , {  name : "LOGIN" });


         await emailTxt.fill("admin@test.com");
         await passwordTxt.fill("admin123");
         await loginBtn.click();


         await page.waitForTimeout(5000);


} )


test( "Admin Dashboard", async ({page}) => {
      
      // should be continutaion of first test
      setToken()
      const text = await page.locator("h2").textContent();
      expect(text).toContain("Admin Dashboard");


} )