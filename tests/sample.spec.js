import { test } from '@playwright/test'

test('validate amazon application', async ({ page }) => {
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('//input[@id="username"]').fill('Manianbu5700')
    await page.locator('//input[@id="password"]').fill('Hypertext@123')
    await page.locator('//button[text()="Submit"]').click()
    // await page.waitForTimeout(3000)
})
test('validate flipkart application', async (page) => {
    await page.locator('http://flpkart.com')
})
//xpath

//id ---------->//input[@id="username"]
//name--------->//input[@name="username"]
//class-------->//button[@class="btn"]
//Attribute and value------->//input[@type="text"]
//text()------->//button[text()="Submit"]

