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

Given('User navigates to the Saucedemo login page', async () => {

    await page.goto("https://www.saucedemo.com/");

});

When('User fills in the correct credentials and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("standard_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

});

When('User fills in the locked out user credentials and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("locked_out_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

})

When('User fills in the problem user credentials and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("problem_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

})

When('User fills in the credentials of a user with performance issues and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("performance_glitch_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

})

When('User fills in the error user credentials and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("error_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

})

When('User fills in the visual user credentials and submits them', async function () {

    await page.locator('input[data-test="username"]').fill("visual_user");

    await page.locator('input[data-test="password"]').fill("secret_sauce");

    await page.locator('input[type="submit"]').click()

})

Then('The user is successfully authenticated', async function () {

    expect(page.url()).toContain("inventory.html")

});

Then('The user is not authenticated and sees an error', async function () {

    await expect(page.locator('h3[data-test="error"]')).toHaveText(/locked out/)

    expect(page.url()).toContain("https://www.saucedemo.com/")

});

After(async function () {

    await browser.close();

})