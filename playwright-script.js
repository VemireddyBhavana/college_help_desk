import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByText('Your Gateway to Smarter').click();
  await page.getByRole('link', { name: 'Explore Programs' }).click();
  await page.getByText('World-Class EducationPrograms OfferedB.Tech Programs (4 Years)Computer Science').click();
});