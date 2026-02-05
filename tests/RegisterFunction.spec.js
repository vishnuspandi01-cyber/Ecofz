import { expect,test } from "@playwright/test";
import { RegisterPage } from "../Pages/RegisterPage";

test("RegisterFunction",async({page})=>{

    const register = new RegisterPage(page)
    await register.visturl()
    await register.enterusername("kedivishnu");
    await register.enterpass("1234567890");
    await register.btnclick();


})