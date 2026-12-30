const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.join(__dirname, '..', 'LandingPage-Renato-Editorial', 'index.html')).href;
test('galeria, avaliação e Pix reproduzem os canais do cartão', async ({ page }, testInfo) => {
  await page.goto(url);
  await expect(page.getByRole('link', { name: /Escrever uma avaliação/ })).toHaveAttribute('href', 'https://g.page/r/CZ0_48xvn-RmEBE/review');
  await expect(page.getByRole('img', { name: '5 de 5 estrelas' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Ver avaliações no Google/ })).toHaveAttribute('href', /maps\.app\.goo\.gl/);
  const photos = page.locator('.gallery-grid img');
  await expect(photos).toHaveCount(4);
  for (const photo of await photos.all()) { await photo.scrollIntoViewIfNeeded(); await expect.poll(() => photo.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true); }
  await page.locator('.payment summary').click();
  await expect(page.getByText('(11) 99830-1310')).toBeVisible();
  await expect(page.getByRole('link', { name: /página de pagamento com QR Code/ })).toHaveAttribute('href', 'https://meuairgo.com.br/pixPayment/value/a55844b1');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {value: {writeText: async text => {window.copiedPix = text}}, configurable: true}));
  await page.getByRole('button', { name: 'Copiar chave Pix' }).click();
  await expect(page.locator('#pix-status')).toContainText('Chave copiada');
  expect(await page.evaluate(() => window.copiedPix)).toBe('11998301310');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('#avaliacoes').screenshot({path: testInfo.outputPath('avaliacoes.png')});
  await page.locator('#galeria').screenshot({path: testInfo.outputPath('galeria.png')});
  await page.locator('.more').screenshot({path: testInfo.outputPath('canais-pix.png')});
  await page.screenshot({path: testInfo.outputPath('pagina.png'),fullPage:true});
});


