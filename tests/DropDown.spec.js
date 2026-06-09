import { test } from '@playwright/test'
test('Validate the dropdown List box', async ({ page }) => {
    await page.goto('https://letcode.in/dropdowns')

    //Single DropDown
    const single = await page.locator('//select[@id="fruits"]')
    await single.selectOption({ index: 2 })
    const text = await single.locator('option:checked').textContent()
    console.log(text)

    //Multiple DropDown
    const multi = await page.locator('//select[@id="superheros"]')
    await multi.selectOption([{ index: 1 }, { value: "ca" }, { label: "Thor" }])
    const text1 = await multi.locator('option:checked').allTextContents()
    console.log(text1)
})

//DropDown

//index-------->{index:3}
//value-------->{value:"4"}
//label--------->{label:"Banana"}