import { test, expect } from '@playwright/test';
test('boots, moves, resets and captures evidence', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.locator('#status')).toHaveText('X: 320');
  await page.screenshot({ path: info.outputPath('initial.png') });
  await page.keyboard.down('ArrowRight');
  await expect.poll(async () => Number((await page.locator('#status').innerText()).split(': ')[1])).toBeGreaterThan(340);
  await page.keyboard.up('ArrowRight');
  await page.screenshot({ path: info.outputPath('movement.png') });
  await page.getByRole('button', { name: 'Reiniciar' }).click();
  await expect(page.locator('#status')).toHaveText('X: 320');
  expect(errors).toEqual([]);
});
