import {test, expect} from '@playwright/test'

test('drag and drop with iframe', async ({page}) => {
    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')

    const frame = page.frameLocator('[rel-title="Photo Manager"] iframe')                //working inside of the iframe
    await frame.locator('li', {hasText: "High Tatras 2"}).dragTo(frame.locator('#trash'))

    //more precise control
    await frame.locator('li', {hasText: "High Tatras 4"}).hover()      //hover over the mouse above the element we want to drag and drop
    await page.mouse.down()           //down method to click the mouse above the element
    await frame.locator('#trash').hover()                    //move mouse into the director where we want to drop the element
    await page.mouse.up()                        //release mouse

    await expect(frame.locator('#trash li h5')).toHaveText(["High Tatras 2", "High Tatras 4"])         //array to validate the two values that have been dragged and dropped
})