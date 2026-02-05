import { test, expect } from "@playwright/test";
import { FacebookPage } from "../Pages/FacebookPage";

test("FacebookFunction", async ({ page }) => {

    const facebook = new FacebookPage(page);

    await facebook.visiturl();
    await facebook.entereamilorphonenumber("7904955746");
    await facebook.enterpassword("vishnu@2000");
    await facebook.clickbutton();

});




