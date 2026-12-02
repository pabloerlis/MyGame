import { test, expect } from '@playwright/test';

test('keyboard aliases, opposite directions, reset and focus loss', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  const status = page.locator('#status');
  const x = async () => Number((await status.innerText()).split(': ')[1]);
  await page.keyboard.down('d');
  await expect.poll(x).toBeGreaterThan(340);
  await page.keyboard.down('a');
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await page.keyboard.up('a');
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'walk');
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await page.keyboard.up('d');
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await page.keyboard.press('r');
  await expect(status).toHaveText('X: 320');
});

test('standard gamepad adapter moves, releases, resets and disconnects', async ({ page }) => {
  // Simulate the browser API, not physical hardware.
  await page.addInitScript(() => {
    let value = { connected: true, axis: 0, reset: false };
    window.addEventListener('qa-pad', e => { value = (e as CustomEvent<typeof value>).detail; });
    Object.defineProperty(navigator, 'getGamepads', {
      configurable: true,
      value: () => value.connected ? [{
        connected: true, mapping: 'standard', axes: [value.axis],
        buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: i === 9 && value.reset }))
      }] : [null]
    });
  });
  await page.goto('/');
  await expect(page.locator('body')).toHaveAttribute('data-ready', 'true');
  const set = (axis: number, reset = false, connected = true) =>
    page.evaluate(detail => window.dispatchEvent(new CustomEvent('qa-pad', { detail })), { axis, reset, connected });
  const status = page.locator('#status');
  const x = async () => Number((await status.innerText()).split(': ')[1]);
  await set(1);
  await expect.poll(x).toBeGreaterThan(340);
  await set(0);
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await set(1, true);
  await expect(status).toHaveText('X: 320');
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
  await set(0);
  // Allow the neutral frame to be consumed before engaging again.
  await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await set(-1);
  await expect.poll(x).toBeLessThan(300);
  await set(-1, false, false);
  await expect(page.locator('body')).toHaveAttribute('data-animation', 'idle');
});
