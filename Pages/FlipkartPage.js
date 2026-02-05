export class FlipkartPage{
    constructor(page){
        this.page=page;
        this.search=page.locator("//input[@type='text']")


    }
    async visiturl(){
        await this.page.goto("https://www.flipkart.com/")

    }
    async searchbox(sbox){
        await this.search.fill(sbox)
        await this.page.keyboard.press("Enter")

    }
}