import{test,expect} from "@playwright/test"

import { FlipkartPage } from "../Pages/FlipkartPage"

test("finalFlipkart",async({page})=>{
    const flipkart= new FlipkartPage (page);

    await flipkart.visiturl();
    await flipkart.searchbox("iphone17");
})