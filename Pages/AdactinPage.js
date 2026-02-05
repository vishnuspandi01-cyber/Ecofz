 export class AdactinPage{
    constructor(page){
        this.page=page;
        this.username=page.locator("//input[@id='username']")
        this.password=page.locator("//input[@id='password']")
        this.btn=page.locator("//input[@id='login']")


    }
    async visiturl(){
        await this.page.goto("https://adactinhotelapp.com/");

    }
    async enterusername(unmae){
        await this.username.fill(unmae)

    }
    async enterpassword(pwd){
        await this.password.fill(pwd)
    }
    async clickbutton(){
       await this.btn.click()
    }
}