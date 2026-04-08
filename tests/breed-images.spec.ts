import { test, expect } from '@playwright/test';

test('GET /breed/{breed}/images retorna imagens da raça', async ({ request }) => {
  const breed = 'hound';
  const response = await request.get(`https://dog.ceo/api/breed/${breed}/images`);
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.status).toBe('success');
  expect(Array.isArray(body.message)).toBeTruthy();
  expect(body.message.length).toBeGreaterThan(0);
});