import{test} from "@playwright/test"

test("rapdioBike",async({page})=>{
    await page.goto("https://www.rapido.bike/Home");
    const bikeLoc = await page.locator("//input[@placeholder='Enter Pickup Location']");
    await bikeLoc.fill("Tambaram");
    const bikelocD= await page.locator("//input[@placeholder='Enter Drop Location']");
    await bikelocD.fill("RKN Appartment Chennai");
    await page.screenshot({path:"screenshot/bike1.png"})
    const bookBtn = await page.locator("//button[text()='Book Ride']");
    await bookBtn.click();
    await bookBtn.hover();

}

)