const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.join(__dirname, '..', 'LandingPage-Renato-Editorial', 'index.html')).href;
test('perguntas frequentes e contato funcionam', async ({ page }, testInfo) => {
  await page.goto(url);
  const question = page.getByText('Como faço para agendar uma avaliação?', { exact: true });
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Você pode pedir informações sobre horários e atendimento.', { exact: false })).toBeVisible();
  await expect(page.getByRole('link', {name: /Salvar contato na agenda/})).toHaveAttribute('href', 'assets/contato-renato.vcf');
  await expect(page.locator('.mobile-contact')).toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511989831025');
  if (testInfo.project.name === 'mobile') await expect(page.locator('.mobile-contact')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('#duvidas').screenshot({path:testInfo.outputPath('duvidas.png')});
  await page.screenshot({path:testInfo.outputPath('pagina.png'),fullPage:true});
});
