import { test, expect } from '@playwright/test';

test('GET /breeds/image/random retorna uma imagem aleatória', async ({ request }) => {
  const response = await request.get('https://dog.ceo/api/breeds/image/random');
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.status).toBe('success');
  expect(typeof body.message).toBe('string');
  expect(body.message).toMatch(/^https:\/\/images\.dog\.ceo\//);
});