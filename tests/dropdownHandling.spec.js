import{test} from '@playwright/test'

test ("dropdownHandling",async({page})=>{
    await page.goto("https://letcode.in/dropdowns");
    const drop = await page.locator("//select[@id='fruits']")
    await drop.selectOption({label : "Apple"})
     const selectdrop = await drop.locator("option:checked");
     const droptxt = await selectdrop.textContent();
     console.log("the drop is "+ droptxt);
     await page.screenshot({path:"screenshot/drop2.png"})
     

})
import{test} from '@playwright/test'

test ("dropdownHandling",async({page})=>{
   await page.goto("https://letcode.in/dropdowns")
const multiple = page.locator("//select[@id='superheros']")
await multiple.selectOption([{lable:"Ant-Man"},{value:"ta"},{index:3}])
     const multi =await multiple.locator("option:checked")
     const multiples = await multi.allTextContents();
     console.log(multiples);
          await page.screenshot({path:"screenshot/drop3.png"})

     


})

