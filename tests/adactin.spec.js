import { test } from '@playwright/test'
import { LoginPage } from '../page/LoginPage'
// import { SearchHotel } from '../page/SearchHotel'
test('Pom', async ({ page }) => {
    const login = new LoginPage(page)
    await login.visitUrl()
    await login.enterUserName('Hari1502')
    await login.enterPassword('Hari@123')
    await login.clickButton()

})
