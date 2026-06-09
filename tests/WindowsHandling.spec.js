//WindowsHandling
//New tab called as newContext

import { test } from '@playwright/test'
test('WindowHandling', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://www.amazon.in/')
    await page.locator('//input[@id="twotabsearchtextbox"]').fill('iphone 17 pro')
    await page.keyboard.press('Enter')
    //h2[contains(@aria-label,"Sponsored Ad - iPhone 17 Pro 256 GB: 15.93 cm (6.3″)")]
    const [newPage] = await Promise.all([context.waitForEvent('page'),
    page.click('//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_1"]//following-sibling::div[@data-asin="B0FQFV2XKS"]//descendant::h2[contains(@aria-label,"iPhone 17 Pro Max 256 GB: 17.42 cm (6.9″)")]')
    ])
    //const arr=[10,20,30,40]
    //const [a]=arr
    await newPage.waitForLoadState()
    const title = await newPage.title()
    await page.bringToFront()
    await page.waitForTimeout(3000)
    console.log(title)
})

//Dynamic Xpath

//ancestor
//parent
//preceding-sibling
//child
//following-sibling
//descendant

//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_1"]
//following-sibling::div[@data-asin="B0FQFV2XKS"]
//descendant::h2[contains(@aria-label,"iPhone 17 Pro Max 256 GB: 17.42 cm (6.9″)")]