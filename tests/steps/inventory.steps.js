const { Given, When, Then, Before, After, setDefaultTimeout } = require("@cucumber/cucumber");

const { chromium, expect, test } = require("@playwright/test");

const { Page } = require("playwright");

setDefaultTimeout(60 * 1000);

let page, browser;

Before(async function () {

    browser = await chromium.launch({ headless: false });

    const context = await browser.newContext();

    page = await context.newPage();

});

Given('User navigates to the Saucedemo login page and successfully authenticates', async () => {

    await page.goto("https://www.saucedemo.com/");

    await page.locator('input[data-test="username"]').fill("standard_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

});

When('User clicks on Add to Cart button for Bike Light', async function () {

    await page.locator('button[data-test="add-to-cart-sauce-labs-bike-light"]').click()

});

When('User clicks on Remove from Cart button for Bike Light', async function () {

    await page.locator('button[data-test="remove-sauce-labs-bike-light"]').click()

});

When('User clicks on a cart button', async function (){

    await page.locator('a[data-test="shopping-cart-link"]').click()

})

When('User clicks on menu button', async function (){

    await page.locator('button#react-burger-menu-btn').click()

})

When('User clicks on All Items button', async function (){

    await page.locator('a[data-test="inventory-sidebar-link"]').click()

})

Then('Product is added to the cart', async function () {

    await expect(page.locator('span[data-test="shopping-cart-badge"]')).toBeVisible()

    await expect(page.locator('span[data-test="shopping-cart-badge"]')).toHaveText("1")

})

Then('Product is removed from the cart', async function () {

    await expect(page.locator('span[data-test="shopping-cart-badge"]')).not.toBeVisible()

})

Then('User is redirected to the cart page', async function () {

    expect(page.url()).toContain('cart.html')

})

Then('User is redirected to the listing page', async function () {

    expect(page.url()).toContain('inventory.html')

})

After(async function () {

    await browser.close();

})