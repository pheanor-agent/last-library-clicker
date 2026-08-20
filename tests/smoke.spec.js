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
  test(`V7 ${viewport.name} has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('http://127.0.0.1:4173/index.html');
    await expect(page.locator('#record')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test('touched knowledge and combination story are usable', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173/index.html');
  await page.locator('#record').press('Enter');
  await expect(page.locator('#knowledge')).toHaveText('1');
  await expect(page.locator('#archive')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('문서 보관함');
  await expect(page.locator('#story-fragment')).toBeVisible();
  await page.locator('#story-fragment').click();
  await expect(page.locator('#story-archive-count')).toHaveText('1/5');
  await expect(page.locator('#story-archive li')).toHaveCount(1);

  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('last-library.save.v1')));
  save.storyArchiveIds = ['ruins.fragment.1', 'survivors.fragment.6'];
  await page.context().addInitScript((next) => localStorage.setItem('last-library.save.v1', JSON.stringify(next)), save);
  await page.reload();
  await expect(page.locator('#story-combinations')).toContainText('불이 시작된 곳');
  await expect(page.locator('#story-combinations')).toContainText('재는 도서관에서 시작된 것이 아니었다');
});

test('chapter transition announces and highlights the new chapter', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173/index.html');
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('last-library.save.v1')));
  save.totalKnowledge = 850;
  save.knowledge = 850;
  save.storyChapter = 'ruins';
  save.storyFragmentId = 'ruins.fragment.1';
  save.storyNextUpdateAtMs = Date.now() + 60_000;
  await page.context().addInitScript((next) => localStorage.setItem('last-library.save.v1', JSON.stringify(next)), save);
  await page.reload();
  await expect(page.locator('#chapter-transition')).toBeHidden();
  await expect(page.locator('#advance-chapter')).toBeVisible();
  await page.locator('#advance-chapter').click();
  await expect(page.locator('#chapter-transition')).toBeVisible();
  await expect(page.locator('#chapter-transition')).toContainText('생존자의 시대');
  await expect(page.locator('#chapter-transition')).toHaveAttribute('aria-live', 'assertive');
});

test('reset clears touched knowledge and combinations', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173/index.html');
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('last-library.save.v1')));
  save.storyArchiveIds = ['ruins.fragment.1', 'survivors.fragment.6'];
  await page.context().addInitScript((next) => localStorage.setItem('last-library.save.v1', JSON.stringify(next)), save);
  await page.reload();
  await page.locator('summary').nth(1).click();
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#reset').click();
  await expect(page.locator('#knowledge')).toHaveText('0');
  await expect(page.locator('#story-archive-count')).toHaveText('0/5');
  await expect(page.locator('#story-combinations')).toContainText('두 개 이상의 조각');
});
