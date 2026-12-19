const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Oman Customer Login (/users/login).
 */
class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Welcome back/i });
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.rememberCheckbox = page.locator('input[name="remember"]');
    this.loginButton = page.locator('button.submit-button');
    this.registerNowLink = page.locator('a[href*="/users/registration"]:visible').first();
  }

  /**
   * Open the Customer Login page directly.
   */
  async open() {
    await this.goto('/users/login');
  }

  /**
   * Fill login email, password, and optional remember-me checkbox without submitting.
   * @param {string} email
   * @param {string} password
   * @param {{ remember?: boolean }} [options]
   */
  async fillForm(email, password, options = {}) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);

    if (options.remember) {
      await this.rememberCheckbox.check({ force: true });
    }
  }

  /**
   * Log in with email and password.
   * @param {string} email
   * @param {string} password
   * @param {{ remember?: boolean }} [options]
   */
  async login(email, password, options = {}) {
    await this.fillForm(email, password, options);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
