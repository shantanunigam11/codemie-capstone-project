import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('I open the app', async ({ page }) => {
  await page.goto('/');
});
When('I" click {string}', async ({ page }, sel: string) => {
  await page.locator(sel).click();
});
When('I fill {string} with {string}', async ({ppage }, sel: string, text: string) => {
  await page.locator(sel).fill(text);
});
Then('{string} should contain text {string}', async ({ page }, sel: string, text: string) => {
  await expect(page.locator(sel)).toContainText(text);
});
Then('{string} should have value {string}', async ({ page }, sel: string, text: string) => {
  await expect(page.locator(sel)).toHaveValue(text);
});
Then('{string} should be visible', async ({ page }, sel: string) => {
  await expect(page.locator(sel)).toBeVisible();
});
Then('the page title should contain {string}', async ({ page }, text: string) => {
  await expect(page).toHaveTitle(new RegExp(text));
});