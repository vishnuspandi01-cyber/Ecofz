import{expect, test}from "@playwright/test"
import { waitForDebugger } from "node:inspector";

test("finaldymaic",async({browser})=>{
    const context = await browser.newContext();
    const page =  await context.newPage();

    await page.goto("https://www.amazon.in/");
    await page.locator("/input[@id='twotabsearchtextbox']").fill("iphone 17");
    await page.locator("//input[@type='submit']").click();
    const[newPage]= await Promise.all([
        context.waitForEvent("page"),
        page.click("//h2[text()='Results']//ancestor::div[@data-cel-widget='search_result_1']//following-sibling::div[@role='listitem']//descendant::h2[contains(@aria-label,'Sponsored Ad - iPhone 17 Pro')and contains(@aria-label,'Cosmic Orange')]")
    ])
    await newPage.waitForLoadState()
})