const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.join(__dirname, '..', 'LandingPage-Renato', 'index.html')).href;
test('página apresenta dados e canais corretos, sem transbordamento', async ({ page }, testInfo) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { name: /Um sorriso bem cuidado/ })).toBeVisible();
  await expect(page.getByText('Cirurgião-dentista · CRO-SP 106740')).toBeVisible();
  await expect(page.getByRole('link', { name: /Conversar pelo WhatsApp/ })).toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511989831025');
  await expect(page.getByRole('link', { name: /Como chegar/ })).toHaveAttribute('href', /maps\.app\.goo\.gl/);
  await page.getByRole('link', { name: /Conheça nosso cuidado/ }).click();
  await expect(page).toHaveURL(/#cuidado$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('pagina.png'), fullPage: true });
  await page.locator('.hero').screenshot({ path: testInfo.outputPath('hero.png') });
});
