import { test, expect } from '@playwright/test';
test('boots, moves, resets and captures evidence', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  await expect(page.locator('canvas')).toBeVisible();
  await expect(page.locator('body')).toHaveAttribute('data-fixture', 'loaded');
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await expect(page.locator('#status')).toHaveText('X: 320');
  await page.screenshot({ path: info.outputPath('initial.png') });
  await page.keyboard.down('ArrowRight');
  await expect.poll(async () => Number((await page.locator('#status').innerText()).split(': ')[1])).toBeGreaterThan(340);
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'walk');
  await expect.poll(async () => Number(await page.locator('body').getAttribute('data-frame'))).toBeGreaterThan(0);
  await page.screenshot({ path: info.outputPath('movement.png') });
  await page.keyboard.up('ArrowRight');
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await page.getByRole('button', { name: 'Reiniciar' }).click();
  await expect(page.locator('#status')).toHaveText('X: 320');
  expect(errors).toEqual([]);
});

test('pointer controls move and release', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  const button = page.getByRole('button', { name: 'Esquerda' });
  const box = await button.boundingBox();
  if (!box) throw new Error('missing left control');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await expect.poll(async () => Number((await page.locator('#status').innerText()).split(': ')[1])).toBeLessThan(300);
  await page.mouse.up();
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
});

test('touch controls support a held press on mobile', async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== 'chromium' || !isMobile, 'mobile Chromium touch coverage');
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  const box = await page.getByRole('button', { name: 'Direita' }).boundingBox();
  if (!box) throw new Error('missing right touch control');
  const cdp = await page.context().newCDPSession(page);
  try {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }] });
    await expect.poll(async () => Number((await page.locator('#status').innerText()).split(': ')[1])).toBeGreaterThan(340);
  } finally {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await cdp.detach();
  }
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
});
