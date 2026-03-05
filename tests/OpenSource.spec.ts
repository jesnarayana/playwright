import {test, expect} from '@playwright/test';
import { Page } from '@playwright/test';
import config from '../test-data/config.json';

test.skip('Open Source test', async ({page}: {page: Page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const title = await page.title();
    console.log('Current Title:', title);
    expect(page).toHaveTitle('OrangeHRM');


    await page.getByRole('textbox', {name: 'Username'}).fill('Admin');
    await page.getByRole('textbox', {name: 'Password'}).fill('admin123');
    await page.getByRole('button', {name: 'Login'}).click();

    await expect(page.locator('h6').getByText('Dashboard')).toBeVisible();
    //await expect(page.getByText('Dashboard')).toBeVisible();
});

test('Open Source test with config', async ({page}) => {
    await page.goto(config.baseUrl);
    const title = await page.title();
    console.log('Current Title:', title);
    expect(page).toHaveTitle('OrangeHRM');  

    await page.getByRole('textbox', {name: 'Username'}).fill(config.username);
    await page.getByRole('textbox', {name: 'Password'}).fill(config.password);
    await page.getByRole('button', {name: 'Login'}).click();    
    await expect(page.locator('h6').getByText('Dashboard')).toBeVisible();
});