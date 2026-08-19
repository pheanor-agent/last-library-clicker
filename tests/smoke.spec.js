import { test, expect } from '@playwright/test';

for (const viewport of [
  { width: 320, height: 640, name: 'compact-mobile' },
  { width: 375, height: 812, name: 'mobile' },
  { width: 767, height: 900, name: 'breakpoint-before' },
  { width: 768, height: 900, name: 'breakpoint-after' },
  { width: 360, height: 800, name: 'fold-cover' },
  { width: 800, height: 360, name: 'fold-cover-landscape' },
  { width: 673, height: 841, name: 'fold-unfolded-portrait' },
  { width: 1366, height: 768, name: 'desktop' }
]) {
  test(`V6 ${viewport.name} has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('http://127.0.0.1:4173/index.html');
    await expect(page.locator('#record')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test('native button and archive are usable', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173/index.html');
  await page.locator('#record').press('Enter');
  await expect(page.locator('#knowledge')).toHaveText('1');
  await expect(page.locator('#archive')).toContainText('첫 소실 기록');
  await expect(page.locator('#story-fragment')).toBeVisible();
  await page.locator('#story-fragment').click();
  await expect(page.locator('#story-archive-count')).toHaveText('1/5');
  await expect(page.locator('#story-archive li')).toHaveCount(1);
  await page.locator('summary').first().press('Space');
  await page.locator('summary').nth(1).click();
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#reset').click();
  await expect(page.locator('#knowledge')).toHaveText('0');
  await expect(page.locator('#story-archive-count')).toHaveText('0/5');
});
