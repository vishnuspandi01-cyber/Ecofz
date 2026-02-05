export class LoginPage{
    constructor(page){
        this.page=page;
        this.username=page.locator("//input[@id='username']")
        this.password=page.locator("//input[@id='password']")
        this.btn=page.locator("//button[@id='submit']")

    }
    async vistUrl(){
        await this.page.goto("w");
    }
    async enterUsername(uname){
        await this.username.fill(uname);//"student"
    }
    async enterPassword(upass){
        await this.password.fill(upass);//"Password123"
    }
    async buttonClick(){
        await this.btn.click();
    }
}