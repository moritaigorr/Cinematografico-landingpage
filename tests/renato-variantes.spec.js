const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
for (const name of ['LandingPage-Renato-Azul', 'LandingPage-Renato-Editorial']) {
  test(`${name}: navegação, contato e responsividade`, async ({ page }, testInfo) => {
    await page.goto(pathToFileURL(path.join(__dirname, '..', name, 'index.html')).href);
    await expect(page.getByRole('heading', { name: /Cuidar do sorriso/ })).toBeVisible();
    await expect(page.getByRole('link', { name: name.includes('Editorial') ? /Falar pelo WhatsApp/ : /Falar com a equipe/ })).toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511989831025');
    await expect(page.getByRole('link', { name: name.includes('Editorial') ? /Como chegar pelo mapa/ : /Ver localização/ })).toHaveAttribute('href', /maps\.app\.goo\.gl/);
    if (name.includes('Editorial')) await expect(page.locator('.phone-button')).toHaveAttribute('href', 'tel:+5511989831025');
    await page.getByRole('link', { name: /Conheça nossos cuidados/ }).click();
    await expect(page).toHaveURL(/#servicos$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath('pagina.png'), fullPage: true });
    await page.locator('.hero').screenshot({ path: testInfo.outputPath('hero.png') });
  });
}


