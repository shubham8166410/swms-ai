import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the SWMS AI landing page (/).
 */
export class LandingPage {
  readonly page: Page;

  // Nav
  readonly navLogo: Locator;
  readonly navCreateSwmsButton: Locator;

  // Hero
  readonly heroHeading: Locator;
  readonly heroCtaButton: Locator;

  // Sections
  readonly howItWorksSection: Locator;
  readonly pricingSection: Locator;
  readonly pricingAmount: Locator;

  constructor(page: Page) {
    this.page = page;

    this.navLogo = page.locator('nav').getByText('SWMS AI');
    this.navCreateSwmsButton = page.locator('nav').getByRole('link', { name: 'Create SWMS' });

    this.heroHeading = page.getByRole('heading', { level: 1 });
    // Use exact match for hero CTA (has arrow →) to distinguish from pricing section button
    this.heroCtaButton = page.getByRole('link', { name: 'Create my SWMS →', exact: true });

    this.howItWorksSection = page.getByRole('heading', { name: 'How it works' });
    this.pricingSection = page.getByText('Simple pricing');
    // The $7 appears multiple places; target the large pricing display in the card
    this.pricingAmount = page.locator('section').filter({ hasText: 'Simple pricing' }).getByText('$7');
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickCreateSwmsNav() {
    await this.navCreateSwmsButton.click();
  }

  async clickHeroCta() {
    await this.heroCtaButton.click();
  }

  async assertPageLoaded() {
    await expect(this.page).toHaveURL('/');
    await expect(this.heroHeading).toBeVisible();
  }
}
