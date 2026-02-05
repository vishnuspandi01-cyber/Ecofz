import{test,expect}from "@playwright/test"

test("finalDynamics",async({browser})=>{

 const context = await browser.newContext();
 const page = await context.newPage();


 await page.goto("https://www.flipkart.com/");
 await page.locator("//input[@type='text']").fill("iphone17");
 await page.keyboard.press("Enter");
//  await page.waitForTimeout(7000);
// await page.pause()


 const [newPage]= await Promise.all([
    context.waitForEvent("page"),
    page.click("//a[text()='Home']//ancestor::div[contains(@style,'background-color')]//following-sibling::div[@class='lvJbLV col-12-12']//descendant::div[@data-id='MOBHFN6YN2HXB5HE']//descendant::div[text()='Apple iPhone 17 (Black, 256 GB)']")
 ])
 await newPage.waitForLoadState()
})