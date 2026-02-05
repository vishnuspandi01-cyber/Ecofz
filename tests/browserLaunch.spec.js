import{test } from "@playwright/test"

test("browse Launch",async ({page})=>{
await page.goto("https://www.facebook.com/");
const emailTexBox = await page.locator("//input[@id='email']")
await emailTexBox.fill("vishnu.malar2407@gmail.com")
const pass= await page.locator("//input[@id='pass']")
await pass.fill("vishnu@2000")
await page.screenshot({path:"screenshot/fb-login1.png"})

}
)