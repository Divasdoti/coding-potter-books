import { test, expect } from '@playwright/test';

const endpoint = 'https://potterapi-fedeperin.vercel.app/pt/books';
const livro = {
  index: 0, title: 'Livro de teste', releaseDate: 'Jun 26, 1997',
  description: 'Sinopse de teste.', pages: 223, cover: 'https://example.test/capa.png'
};
const outro = { ...livro, index: 1, title: 'Outro título', releaseDate: 'Jul 2, 1998', pages: null };
const livros = [livro, outro];
const capa = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a5WQAAAAASUVORK5CYII=', 'base64');
const busca = page => page.getByRole('button', { name: 'Buscar Livros', exact: true });
const linha = page => page.getByRole('button', { name: 'Livro de teste 1997', exact: true });

test.beforeEach(async ({ page }) => {
  await page.route(livro.cover, route => route.fulfill({ contentType: 'image/png', body: capa }));
  await page.route(endpoint, route => route.fulfill({ json: livros }));
  await page.goto('/');
});

test('T01 abre o catálogo sem consultar a API', async ({ page }) => {
  let consultas = 0;
  page.on('request', req => { if (req.url() === endpoint) consultas++; });
  await page.reload();
  await expect(busca(page)).toBeVisible();
  await expect(page.getByRole('list')).toHaveCount(0);
  expect(consultas).toBe(0);
});

test('T02 busca por GET e apresenta os livros', async ({ page }) => {
  const req = page.waitForRequest(endpoint);
  await busca(page).click();
  expect((await req).method()).toBe('GET');
  await expect(page.getByRole('listitem')).toHaveCount(2);
});

test('T03 lista somente os títulos e anos recebidos', async ({ page }) => {
  await busca(page).click();
  const lista = page.getByRole('list');
  await expect(lista.getByRole('button')).toHaveText(['Livro de teste1997', 'Outro título1998']);
  await expect(lista.getByRole('img')).toHaveCount(0);
});

test('T04 seleciona o segundo livro', async ({ page }) => {
  await busca(page).click();
  await page.getByRole('button', { name: 'Outro título 1998' }).click();
  const ficha = page.getByRole('dialog', { name: outro.title });
  await expect(ficha).toBeVisible();
  await expect(ficha.getByText('Páginas', { exact: true })).toHaveCount(0);
});

test('T05 exibe título, publicação, capa, páginas e sinopse', async ({ page }) => {
  await busca(page).click();
  await linha(page).click();
  const ficha = page.getByRole('dialog', { name: livro.title });
  await expect(ficha.getByRole('heading', { name: livro.title })).toBeVisible();
  for (const valor of ['1997', '223', livro.description]) await expect(ficha.getByText(valor, { exact: true })).toBeVisible();
  await expect(ficha.getByRole('img')).toHaveAttribute('src', livro.cover);
});

test('T06 fecha a ficha e devolve o foco à lista', async ({ page }) => {
  await busca(page).click();
  await linha(page).click();
  await page.getByRole('button', { name: 'Fechar' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(linha(page)).toBeFocused();
  await linha(page).press('Enter');
  await page.keyboard.press('Escape');
  await expect(linha(page)).toBeFocused();
});

test('T07 indica carregamento até a resposta', async ({ page }) => {
  let liberar;
  const pausa = new Promise(resolve => { liberar = resolve; });
  await page.route(endpoint, async route => { await pausa; await route.fulfill({ json: livros }); });
  await busca(page).click();
  try {
    await expect(page.getByRole('status')).toHaveText('Buscando livros...');
    await expect(busca(page)).toBeDisabled();
  } finally { liberar(); }
  await expect(linha(page)).toBeVisible();
});

test('T08 permite nova tentativa após falha HTTP', async ({ page }) => {
  await page.route(endpoint, route => route.fulfill({ status: 503, body: '' }), { times: 1 });
  await busca(page).click();
  await expect(page.getByRole('status')).toContainText('Não foi possível buscar');
  await busca(page).click();
  await expect(linha(page)).toBeVisible();
});

test('T09 substitui a listagem em uma nova consulta', async ({ page }) => {
  await busca(page).click();
  await expect(linha(page)).toBeVisible();
  await page.route(endpoint, route => route.fulfill({ json: [outro] }));
  await busca(page).click();
  await expect(page.getByRole('listitem')).toHaveCount(1);
  await expect(linha(page)).toHaveCount(0);
});

test('T10 usa lista e ficha em uma tela de 360 px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await busca(page).click();
  await expect(linha(page)).toBeInViewport();
  await linha(page).click();
  await expect(page.getByRole('dialog')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  const ficha = page.getByRole('dialog');
  expect(await ficha.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.getByRole('button', { name: 'Fechar' }).click();
  await expect(linha(page)).toBeInViewport();
});
