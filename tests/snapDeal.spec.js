import{test} from "@playwright/test"


test("snapDeal",async({page})=>{
    await page.goto("https://www.snapdeal.com/");
    const sanpOne = await page.locator("//span[contains(text(),'Login']");
    sanpOne.click();
    const snaptwo = await page.locator("//button[text()='LOGIN']");
    snaptwo.click();
    const snapthree = await page.locator("//input[@placeholder='Mobile Number/ Email']");
    await snapthree.fill("Vishnu.malar2407@gmail.com")
    await page.screenshot({path:"screenshot/snap4.png"})
  const snapfour = page.locator("//button[contains(text(),'CONTINUE')]");
await snapfour.click();

})