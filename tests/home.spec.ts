import {test, expect} from '@playwright/test';

test('Verify the url and logo', async ({ page }) => {
  await page.goto('https://cricketworldcup.com');
  await expect(page.url()).toContain('cricket');
});