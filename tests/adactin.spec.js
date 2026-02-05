import{test,expect} from "@playwright/test"
import { AdactinPage } from "../Pages/AdactinPage"



test("adactin.spec.js",async({page})=>{
const login = new AdactinPage (page);
await login.visiturl();
await login.enterusername("vishnukumar");
await login.enterpassword("vishnu@2000");
    await login.btn.click();


})