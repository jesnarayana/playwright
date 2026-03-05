const {test, expect} = require('@playwright/test');
import { Page } from '@playwright/test';

test('Facebook login test', async ({page}: {page: Page}) => {
    await page.goto('https://www.facebook.com/');
    const title = await page.title();
    console.log('Current Title:', title);
    expect(page).toHaveTitle('Facebook');
    await page.getByRole('textbox', {name: 'email'}).fill('jamieswara');
    await page.getByRole('textbox', {name: 'Password'}).fill('jamieswara');
    await page.getByRole('button', {name: 'Log In'}).click();
    await expect(page.getByText("The password you've entered is incorrect.")).toBeVisible();
});