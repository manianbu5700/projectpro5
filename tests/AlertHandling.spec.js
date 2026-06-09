//Alerts
//page.on ------------->Used Handle Multiple alert (Only for Skipping purpose)
//page.once ----------->Used to Handle single alert at a time(Handled based on need)

import { test } from '@playwright/test'
test('Alert Hadling', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Alerts.html')

    //Simple Alert
    await page.on('dialog', async (dialog) => {
        console.log("SimpleAlert :", dialog.message())
        await dialog.accept()
    })
    await page.locator('//button[@class="btn btn-danger"]').click()

    //Confirmation Alert
    await page.locator('(//a[@class="analystic"])[2]').click()
    // await page.once('dialog', async (dialog) => {
    //     await dialog.dismiss()
    //     console.log("ConfirmationAlert :", dialog.message())
    // })
    await page.locator('//button[@class="btn btn-primary"]').click()

    //PromptAlert
    await page.locator('(//a[@class="analystic"])[3]').click()

    // await page.once('dialog', async (dialog) => {
    //     await dialog.accept('Hii Bro')
    //     console.log("PromptAlert :", dialog.message())
    // })

    await page.locator('//button[@class="btn btn-info"]').click()

})
