import { test, expect } from "@playwright/test";

test("window", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.amazon.in/");

    const searchbox = await page.locator("//input[@id='twotabsearchtextbox']");
    await searchbox.fill("iphone17");

    const searchbox1 = await page.locator("//input[@id='nav-search-submit-button']");
    await searchbox1.click();
    await page.pause()
    

    const [newpage] = await Promise.all([
        context.waitForEvent("page"),
page.click('//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_2"]//following-sibling::div[@role="listitem"]//descendant::h2[contains(@aria-label,"Sponsored Ad - iPhone 17 Pro") and contains(@aria-label,"Cosmic Orange")]')
    ]);
    await newpage.waitForLoadState();
    

    const title = await newpage.title();
    console.log(title);

});
//ancestor
//parent
//child
//following-sibling
//preceding-sibling
//desendant
