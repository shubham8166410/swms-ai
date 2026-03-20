import { type Page, type Locator, expect } from '@playwright/test';

/**
 * Page Object Model for the SWMS AI generate page (/generate).
 * Wraps the ChatFlow conversational UI.
 */
export class GeneratePage {
  readonly page: Page;

  // Header
  readonly backLink: Locator;
  readonly headerLogo: Locator;

  // Chat messages area
  readonly chatContainer: Locator;

  // Trade grid (step 1)
  readonly tradeGrid: Locator;

  // Description textarea (step 2)
  readonly descriptionTextarea: Locator;
  readonly sendButton: Locator;

  // Address input (step 4)
  readonly addressInput: Locator;
  readonly generateButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.backLink = page.getByRole('link', { name: 'Back' });
    this.headerLogo = page.locator('header').getByText('SWMS AI');

    this.chatContainer = page.locator('.chat-scroll');

    this.tradeGrid = page.locator('.grid').filter({
      has: page.locator('button').filter({ hasText: 'Electrician' }),
    });

    this.descriptionTextarea = page.locator('textarea');
    this.sendButton = page.getByRole('button', { name: 'Send' });

    this.addressInput = page.locator('input[type="text"]');
    this.generateButton = page.getByRole('button', { name: /Generate/ });
  }

  async goto() {
    await this.page.goto('/generate');
  }

  async assertPageLoaded() {
    await expect(this.page).toHaveURL('/generate');
    await expect(this.headerLogo).toBeVisible();
  }

  /**
   * Wait for a bot message containing the given text to appear in the chat.
   */
  async waitForBotMessage(text: string | RegExp) {
    // Bot messages appear inside a div next to the "AI" avatar
    const botBubble = this.page.locator('div').filter({
      has: this.page.locator('div', { hasText: 'AI' }),
    }).filter({ hasText: text }).first();

    await expect(botBubble).toBeVisible({ timeout: 10000 });
  }

  /**
   * Wait for the initial greeting bot message to appear.
   */
  async waitForGreeting() {
    await expect(
      this.page.getByText(/G'day|What trade are you in/i)
    ).toBeVisible({ timeout: 10000 });
  }

  /**
   * Click a trade card button by the trade label text.
   */
  async selectTrade(label: string) {
    await this.page.getByRole('button', { name: label }).click();
  }

  /**
   * Wait for a user message bubble to appear with the given text.
   */
  async waitForUserMessage(text: string | RegExp) {
    // User messages appear inside an orange bubble followed by "You" avatar
    const userBubble = this.page.locator('div').filter({
      has: this.page.locator('div', { hasText: 'You' }),
    }).filter({ hasText: text }).first();

    await expect(userBubble).toBeVisible({ timeout: 10000 });
  }

  /**
   * Type a job description and submit it.
   */
  async fillAndSubmitDescription(text: string) {
    await this.descriptionTextarea.fill(text);
    await this.sendButton.click();
  }

  /**
   * Click an Australian state button.
   */
  async selectState(stateCode: string) {
    await this.page.getByRole('button', { name: new RegExp(stateCode) }).first().click();
  }

  /**
   * Fill the address field and click Generate.
   */
  async fillAndSubmitAddress(address: string) {
    await this.addressInput.fill(address);
    await this.generateButton.click();
  }

  /**
   * Wait for the loading/generating state to appear.
   */
  async waitForGeneratingState() {
    await expect(
      this.page.getByText(/Generating your SWMS|analysing the job/i)
    ).toBeVisible({ timeout: 10000 });
  }
}
