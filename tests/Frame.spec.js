//Frame Handling

import { test } from '@playwright/test'
test('Frame Handling', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Frames.html')

    //Single Frame
    const singleFrame = await page.frameLocator('//iframe[@id="singleframe"]')
    await singleFrame.locator('//input[@type="text"]').fill('Hii Buddy')

    await page.locator('(//a[@class="analystic"])[2]').click()
    //Multiple Frame

    const multiFrame = await page.frameLocator('//iframe[@src="MultipleFrames.html"]')
    const text = await multiFrame.frameLocator('//iframe[@src="SingleFrame.html"]')
    await text.locator('//input[@type="text"]').fill('Hello Bro')

})
