import { test, expect } from "@playwright/test";
import { InstaPage } from "../Pages/InstaPage";

test("instaFunction", async ({ page }) => {

    const insta = new InstaPage(page);

    await insta.visiturl();
    await insta.enterusername("vishnu.malar2407@gmail.com");
    await insta.enterpassword("vishnu@2000");
    await insta.clickbutton();

});
