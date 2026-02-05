import {test} from "@playwright/test"

test("fullRight",async({page})=>{

    await page.goto("https://ascox.in/asn-industries/")
    const ascox = await page.locator("//button[text()='Login/Register']");
    await ascox.click();
     const ascox1 = await page.locator("//input[@id='loginEmail']");
      await ascox1.fill("vishnu.malar2407@gmail.com")
      const ascox2 = await page.locator("//input[@id='loginPassword']");
      await ascox2.fill("vishnu@2000")
      const ascox3 = await page.locator("//button[@name='login']")
      await ascox3.click();
       
       const ascoxDrop = await page.locator("//h6[text()='Categories'] ")
       await ascoxDrop.click();
       const ascoxDrop1 = await page.locator("//a[text()='Colors '] ")
       const ascoxdrop2= await ascoxDrop1.selectOption({lable : "Multi Colors"})
        const selectascox = await ascoxdrop2.locator("option:checked")
        console.log("The colour is"+selectascox);
        await page.screenshot({path:"screenshot/ascox.3png",fullpage :true})
        


}) 
// await page.goto("https://letcode.in/dropdowns")
//     const fruits = await  page.locator("//select[@id='fruits']");
//     await fruits.selectOption({label:"Apple"})
//     const selectfruits = await fruits.locator("option:checked")
//     const text =  await selectfruits.textContent();
//     console.log("the fruit is "+ text);