import { expect,test } from "@playwright/test"

test("newTaskRight",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("//input[@id='name']").fill("Vishnukumar");
    await page.locator("//input[@id='email']").fill("vishnu.malar2407@gmail.com");
    await page.locator("//input[@id='phone']").fill("7904955746");
    await page.locator("//textarea[@id='textarea']").fill("M-261 Vaigai street Ellis Nagar Madurai- 625010");
    await page.locator("//input[@id='male']").click();
    await page.locator("//input[@id='monday']").click();
    const country = await page.locator("//select[@id='country']");
    await  country.selectOption({value:"canada"});
    const selectcountry = await country.locator("option:checked").textContent();
    console.log("The country "+selectcountry);
    const colours = await page.locator("//select[@id='colors']");
    await colours.selectOption({value:"blue"});
    const confrimcolour = await colours.locator("option:checked").textContent();
    console.log("The colour is "+confrimcolour);
    const animals = await page.locator("//select[@id='animals']");
    await animals.selectOption({value:"cheetah"});
    const confrimanimal = await animals.locator("option:checked").textContent();
    console.log("The animals is"+confrimanimal);
    await page.locator("//input[@id='datepicker']").fill("01/01/2026");
    await page.locator("//input[@id='txtDate']").click();
    await page.locator("//input[@id='start-date']").click("21/01/2026");
    await page.locator("//input[@id='end-date']").click("30/01/2026");
    await page.locator("//button[@class='submit-btn']").click();


     const tablecontent = await page.locator("//table[@name='BookTable']/tbody/tr/td").allTextContents()
     console.log(tablecontent);
     

expect(tablecontent).toContain("Learn JS");
    
    
    

})