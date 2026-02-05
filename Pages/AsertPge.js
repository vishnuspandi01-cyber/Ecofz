import { expect } from "@playwright/test"
export class Asertpge{
    constructor(page){
        this.page=page
         this.text=page.locator('//p[@class="has-text-align-center"]')
    }
    async check(valueText){
            await expect(this.text).toContainText(valueText)
        

    }
}