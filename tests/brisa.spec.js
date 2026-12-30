const { test, expect } = require('@playwright/test');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const pageUrl = pathToFileURL(path.join(__dirname, '..', 'LandingPage-Brisa', 'index.html')).href;

test('sabores exibem as imagens corretas e abrem seus detalhes', async ({ page }, testInfo) => {
  await page.goto(pageUrl);
  const section = page.locator('#sabores');
  await section.scrollIntoViewIfNeeded();

  const flavors = [
    { name: 'Limão e hortelã', title: /Limão \+\s*hortelã/, image: 'brisa-pop-limao.png', description: /O toque cítrico do limão/ },
    { name: 'Tangerina', title: /Tangerina/, image: 'brisa-pop-tangerina.png', description: /A tangerina traz um toque cítrico/ },
    { name: 'Frutas vermelhas', title: /Frutas\s*vermelhas/, image: 'brisa-pop-frutas.png', description: /Um sabor inspirado no universo das frutas vermelhas/ },
  ];

  for (const flavor of flavors) {
    const card = section.getByRole('button', { name: `Conheça o sabor ${flavor.name}` });
    await expect(card.locator('img')).toHaveAttribute('src', `assets/${flavor.image}`);
    await expect.poll(() => card.locator('img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    await card.click();
    const dialog = page.getByRole('dialog', { name: flavor.title });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(flavor.description)).toBeVisible();
    await expect(dialog.locator('.modal-image img')).toHaveAttribute('src', `assets/${flavor.image}`);
    if (flavor.name === 'Tangerina') await page.screenshot({ path: testInfo.outputPath('modal-tangerina.png') });
    await dialog.getByRole('button', { name: 'Fechar detalhes' }).click();
    await expect(dialog).toBeHidden();
    await expect(card).toBeFocused();
  }

  await section.scrollIntoViewIfNeeded();
  await section.screenshot({ path: testInfo.outputPath('sabores.png') });
});

test('modal pode ser aberto e fechado pelo teclado', async ({ page }) => {
  await page.goto(pageUrl);
  const trigger = page.getByRole('button', { name: 'Conheça o sabor Tangerina' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: /Tangerina/ });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('navegação funciona e a página não transborda horizontalmente', async ({ page }) => {
  await page.goto(pageUrl);
  await page.getByRole('link', { name: /Descubra BRISA/ }).click();
  await expect(page).toHaveURL(/#sabores$/);
  await expect(page.locator('#sabores')).toBeInViewport();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});
