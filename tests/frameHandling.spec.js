//single frame 

import{test} from "@playwright/test"


test("frameHandling",async({page})=>{

    await page.goto("https://demo.automationtesting.in/Frames.html");
    const firstframe = await page.frameLocator("//iframe[@id='singleframe']");
    const firstframetext = await firstframe.locator("//input[@type='text']");
    await firstframetext.fill("vishnu");

     const frame = await page.locator("//a[text()='Iframe with in an Iframe']");
     await frame.click();
     const outerframe = await page.frameLocator ("//iframe[@src='MultipleFrames.html']");
     const innerframe = await outerframe.frameLocator("//iframe[@src='SingleFrame.html']");
       const innertest = await innerframe.locator("//input[@type='text']");
       await innertest.fill("vishnu the tester");
       await page.waitForTimeout(4000);

}
)

// const entertheusername = await newpage.locator("//input[@name='email']"),
// await entertheusername.fill("vishnu.malar2407@gmail.com"),

    