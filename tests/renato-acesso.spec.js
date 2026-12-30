const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.join(__dirname, '..', 'LandingPage-Renato-Editorial', 'acesso-rapido.html')).href;
test('acesso rápido exibe canais e pagamento', async ({page}, testInfo) => {
  await page.goto(url);
  await expect(page.getByRole('heading', {name: /Cuidado para sorrir/})).toBeVisible();
  await expect(page.getByRole('link', {name: /Falar pelo WhatsApp/})).toHaveAttribute('href', 'https://api.whatsapp.com/send?phone=5511989831025');
  await expect(page.getByRole('link', {name: /Ligar para o consultório/})).toHaveAttribute('href', 'tel:+5511989831025');
  await expect(page.getByRole('link', {name: /Conheça nosso site completo/})).toHaveAttribute('href', 'index.html');
  await page.getByText('Informações para pagamento via Pix').click();
  await expect(page.getByText('(11) 99830-1310')).toBeVisible();
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {value:{writeText:async text=>{window.copiedPix=text}},configurable:true}));
  await page.getByRole('button', {name:'Copiar chave Pix'}).click();
  expect(await page.evaluate(()=>window.copiedPix)).toBe('11998301310');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:testInfo.outputPath('acesso.png'),fullPage:true});
});
