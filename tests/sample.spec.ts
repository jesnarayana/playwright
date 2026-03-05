import { test, expect } from '@playwright/test';

// test --> to declare the test case
// expect --> to make assertion

test('My first test', async ({ page }) => {
    expect(1).toBe(1);
});

test.skip('My second test', async ({ page }) => {
    expect(true).toBeFalsy();
});

test('My third test', async ({ page }) => {
    expect('JamiEswara').toContain('Jamie');
});

test('My fourth test', async ({ page }) => {
    expect('JamiEswara').toContain('Jamie');
});

test('My fifth test', async ({ page }) => {
    expect(('JamiEswara').includes('JamiE')).toBeTruthy();
});