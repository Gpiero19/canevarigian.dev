import { test, expect } from '@playwright/test';

test('projects section renders at least one card', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('section#projects');
  await expect(section).toBeVisible();
  await expect(section.locator('article').first()).toBeVisible();
});

test('projects are listed in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#projects article h3')).toHaveText([
    'El Culto',
    'FLOW',
    'SDD Multi-Agent Scaffold',
    /ShowFreak/,
    /Frello/,
    /DrumPad/,
  ]);
});

test('scaffold case study has its own title and link preview', async ({ page }) => {
  await page.goto('/projects/sdd-multi-agent-scaffold');
  await expect(page).toHaveTitle(/SDD Multi-Agent Scaffold/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /og-sdd-scaffold\.png$/,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/projects\/sdd-multi-agent-scaffold$/,
  );
});
