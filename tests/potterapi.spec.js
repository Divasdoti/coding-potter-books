import { test, expect } from '@playwright/test';

test('consulta a PotterAPI em português e abre a capa real', async ({ page }, testInfo) => {
  test.skip(!process.env.TESTAR_API_REAL, 'Integração opcional com serviços externos.');
  await page.goto('/');
  const resposta = page.waitForResponse('https://potterapi-fedeperin.vercel.app/pt/books');
  await page.getByRole('button', { name: 'Buscar Livros', exact: true }).click();
  const livros = await (await resposta).json();
  expect(livros.length).toBeGreaterThan(0);
  await expect(page.getByRole('listitem')).toHaveCount(livros.length);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: testInfo.outputPath('listagem.png'), fullPage: true });
  await page.getByRole('listitem').first().getByRole('button').click();
  const ficha = page.getByRole('dialog', { name: livros[0].title });
  await expect(ficha.getByText(livros[0].description)).toBeVisible();
  await expect.poll(() => ficha.getByRole('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({ path: testInfo.outputPath('detalhes.png') });
});
