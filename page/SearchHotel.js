export class SearchHotel {
    constructor(page) {
        this.location = page.locator('//select[@id="location"]')
    }
}