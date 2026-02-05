import {test} from "@playwright/test"

test("fullDrop",async({page})=>{

   await page.goto("https://letcode.in/dropdowns")
    const hero = await page.locator("//select[@id='superheros']");
    await hero.selectOption([{label:"Ant-Man"},{value:"ta"},{index:5}])
    const hero1 = await hero.locator("option:checked");
    const hero2 = await hero1.allTextContents();
    console.log("the answer is "+hero2);
    


   
    


    }



)