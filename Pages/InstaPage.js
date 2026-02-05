export class InstaPage {

    constructor(page) {
        this.page = page;
        this.username = page.locator("//input[@name='email']");
        this.password = page.locator("//input[@name='pass']");
        this.btn = page.locator("//span[text()='Log in']");
    }

    async visiturl() {
        await this.page.goto("https://www.instagram.com/accounts/login/?hl=en");
    }

    async enterusername(uname) {
        await this.username.fill(uname);
    }

    async enterpassword(pwd) {
        await this.password.fill(pwd);
    }

    async clickbutton() {
        await this.btn.click();
    }
}
