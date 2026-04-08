import { test, expect } from '@playwright/test';

test('GET /breeds/list/all retorna todas as raças', async ({ request }) => {
  const response = await request.get('https://dog.ceo/api/breeds/list/all');
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.status).toBe('success');
  expect(typeof body.message).toBe('object');
  expect(Object.keys(body.message).length).toBeGreaterThan(0);
});