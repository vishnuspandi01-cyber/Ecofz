import{test,expect} from"@playwright/test"

test("dymanicFlipkart",async({browser})=>{

    const context =  await browser.newContext();
    const page = await context.newPage();
    

            await page.goto("https://www.snapdeal.com/")
            await page.locator("//input[@type='text']").fill("iphone 17");
            await page.keyboard.press("Enter");
    
        

             await page.locator("//div[@class='search-result-txt-section  marT12']//ancestor::div[@id='searchMessageContainer']//ancestor::div[@class='search-result-header']//following-sibling::div[@class='sort comp-sort clearfix']//descendant::input[@placeholder='Enter your pincode']").fill("625001")
            await page.locator("//button[@class='pincode-check']").click()
            
          const[newPage]= await Promise.all([
          context.waitForEvent("page"),

    page.click("//p[@title='ANDVYA Plain Cases Compatible For Silicon iPhone 17 Pro ( Pack of 1 )']")
 ])
     await newPage.waitForLoadState()

})


