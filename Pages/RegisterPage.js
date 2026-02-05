export class RegisterPage{
    constructor (page){
        this.page= page;
        this.username=page.locator("//input[@id='email']")
        this.pass= page.locator("//input[@id='pass']")
        this.button=page.locator("//button[@type='submit']")

    }
async visturl(){
    await this.page.goto("https://www.facebook.com/")
}
async enterusername(uname){
 await this.username.fill(uname)//kedivishnu
}
async enterpass(pass){
    await this.pass.fill(pass)//1234567890
}
async btnclick(){
    await this.button.click();
}
}

