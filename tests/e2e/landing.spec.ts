import { test, expect } from '@playwright/test';
import { LandingPage } from './pages/LandingPage';

test.describe('Landing Page', () => {
  let landing: LandingPage;

  test.beforeEach(async ({ page }) => {
    landing = new LandingPage(page);
    await landing.goto();
  });

  test('renders the dark navy landing page at /', async ({ page }) => {
    await landing.assertPageLoaded();
    // The page title or heading should be visible
    await expect(page).toHaveURL('/');
  });

  test('hero headline contains "SWMS"', async () => {
    await expect(landing.heroHeading).toContainText('SWMS');
  });

  test('nav "Create SWMS" button links to /generate', async () => {
    await expect(landing.navCreateSwmsButton).toBeVisible();
    await expect(landing.navCreateSwmsButton).toHaveAttribute('href', '/generate');
  });

  test('hero CTA "Create my SWMS →" is visible and links to /generate', async ({ page }) => {
    // Target specifically the hero CTA (has the arrow →) to avoid matching pricing button
    const heroCta = page.getByRole('link', { name: 'Create my SWMS →', exact: true });
    await expect(heroCta).toBeVisible();
    await expect(heroCta).toHaveAttribute('href', '/generate');
  });

  test('"How it works" section is visible', async () => {
    await expect(landing.howItWorksSection).toBeVisible();
  });

  test('pricing section shows "$7"', async () => {
    await expect(landing.pricingSection).toBeVisible();
    await expect(landing.pricingAmount).toBeVisible();
  });

  test('clicking nav "Create SWMS" navigates to /generate', async ({ page }) => {
    await landing.clickCreateSwmsNav();
    await expect(page).toHaveURL('/generate');
  });

  test('clicking hero CTA navigates to /generate', async ({ page }) => {
    // Use exact match to avoid strict mode violation with pricing section's "Create my SWMS"
    const heroCta = page.getByRole('link', { name: 'Create my SWMS →', exact: true });
    await heroCta.click();
    await expect(page).toHaveURL('/generate');
  });

  test('SWMS AI logo is visible in navigation', async () => {
    await expect(landing.navLogo).toBeVisible();
  });

  test('stats strip shows key stats (18, 5, $7, 60s)', async ({ page }) => {
    // Stats strip is a flex row inside a bg-navy-800 div
    const statsStrip = page.locator('div.bg-navy-800').filter({ hasText: 'HRCW categories checked' }).first();
    await expect(statsStrip.getByText('18', { exact: true })).toBeVisible();
    await expect(statsStrip.getByText('5', { exact: true })).toBeVisible();
    await expect(statsStrip.getByText('$7', { exact: true })).toBeVisible();
    await expect(statsStrip.getByText('60s', { exact: true })).toBeVisible();
  });

  test('footer has a "Create SWMS" link', async ({ page }) => {
    const footerCreateLink = page.locator('footer').getByRole('link', { name: 'Create SWMS' });
    await expect(footerCreateLink).toBeVisible();
  });

  test('every trade listed links back to /generate', async ({ page }) => {
    // The trades grid in the "Every trade covered" section
    const tradeLinks = page.locator('section').filter({ hasText: 'Every trade covered' })
      .getByRole('link');
    await expect(tradeLinks.first()).toBeVisible();
    // All trade links should point to /generate
    const count = await tradeLinks.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(tradeLinks.nth(i)).toHaveAttribute('href', '/generate');
    }
  });
});
