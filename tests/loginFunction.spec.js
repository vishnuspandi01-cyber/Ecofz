import { expect, test } from "@playwright/test"
import { LoginPage } from "../Pages/LoginPage"
import { Asertpge } from "../Pages/AsertPge"

test("newtask",async({page})=>{
const login=new LoginPage(page)
await login.vistUrl()
await login.enterUsername("student")
await login.enterPassword("Password123")
await login.buttonClick()


const asert = new Asertpge(page)
await asert.check('Congratulations student. You successfully logged in!')
    
    
    
    
    



       


})