export class FacebookPage{
    constructor(page){
        this.page=page;
        this.username=page.locator("//input[@aria-label='Email address or phone number']")
        this.password=page.locator("//input[@aria-label='Password']")
        this.btn=page.locator("//button[@type='submit']")


    }

    async visiturl(){
        await this.page.goto("https://www.facebook.com/")
    
    }
    async entereamilorphonenumber(emailorphone){
        await this.username.fill(emailorphone)
    }
    async enterpassword(pwd){
        await this.password.fill(pwd)
    }
    async clickbutton(){
        await this.btn.click()
    }
}