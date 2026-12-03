import { test, expect } from '@playwright/test';
import path from 'path';

test('page has correct title', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Disco');
});

test('home shows the marketing hero', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Every subject is a game.' })
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Browse the games' }).first()
  ).toBeVisible();
});

test('games hub lists all course cards', async ({ page }) => {
  await page.goto('/games/');

  await expect(page.getByRole('heading', { name: 'Disco' })).toBeVisible();
  for (const slug of [
    'languages',
    'music',
    'chemistry',
    'economics',
    'geography',
    'maths',
    'psychology',
    'ophthalmology',
  ]) {
    await expect(page.getByTestId(`tool-card-${slug}`)).toBeVisible();
  }
  await expect(page.getByTestId('tool-card-history')).toBeVisible();
  for (const group of ['Humanities', 'Health', 'STEM', 'Arts']) {
    await expect(page.getByRole('heading', { name: group })).toBeVisible();
  }
});

test('language hub flow completes from the games hub', async ({ page }) => {
  await page.goto('/games/');

  await page.getByTestId('tool-card-languages').click();
  await expect(
    page.getByRole('heading', { name: 'Choose a language' })
  ).toBeVisible();

  await page.getByTestId('language-korean').click();
  await expect(page.getByTestId('flashcard')).toBeVisible();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByText(/2 \//)).toBeVisible();

  const initial = await page.locator('html').getAttribute('data-theme');
  await page.getByTestId('theme-toggle').click();
  const theme = await page.locator('html').getAttribute('data-theme');
  expect(theme).not.toBe(initial);
  expect(['disco-dark', 'disco-light']).toContain(theme);
});

test('dictionary looks up a word', async ({ page }) => {
  await page.route('**/words/*.json', (route) =>
    route.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({
        word: 'hello',
        results: [
          {
            definition: 'Used as a greeting.',
            partOfSpeech: 'interjection',
            synonyms: ['hi', 'hey'],
            anonyms: [],
            usageOf: [],
            typeOf: [],
          },
        ],
      }),
    })
  );
  await page.goto('/games/languages/english/');

  await page.getByPlaceholder('Type a word...').fill('hello');
  await expect(page.getByRole('heading', { name: 'hello' })).toBeVisible({
    timeout: 15000,
  });
});

test('404 page for unknown routes', async ({ page }) => {
  await page.goto('/nonexistent');

  await expect(page.getByText('404')).toBeVisible();
});

test('captures marketing screenshot (1280x720)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.locator('h1').first()).toBeVisible();
  await page.screenshot({
    path: path.join(__dirname, 'screenshots', 'home.png'),
  });
});
