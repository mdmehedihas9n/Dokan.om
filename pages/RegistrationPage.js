const { BasePage } = require('./BasePage');

/**
 * Page Object for Dokan Oman Customer Registration (/users/registration).
 */
class RegistrationPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Create your account/i });
    // Scope inputs to the registration form to avoid colliding with newsletter/modal inputs.
    this.form = page.locator('form:has(input[name="password_confirmation"])');
    this.fullNameInput = this.form.locator('input[name="name"]');
    this.emailInput = this.form.locator('input[name="email"]');
    this.passwordInput = this.form.locator('input[name="password"]');
    this.confirmPasswordInput = this.form.locator('input[name="password_confirmation"]');
    this.termsCheckbox = this.form.locator('input[name="checkbox_example_1"]');
    this.createAccountButton = this.form.getByRole('button', { name: 'Create Account' });
  }

  /**
   * Open the Customer Registration page directly.
   */
  async open() {
    await this.goto('/users/registration');
  }

  /**
   * Fill the registration form fields without submitting.
   * @param {{ fullName: string, email: string, password: string, confirmPassword?: string, acceptTerms?: boolean }} userData
   */
  async fillForm({ fullName, email, password, confirmPassword = password, acceptTerms = true }) {
    await this.fullNameInput.fill(fullName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);

    if (acceptTerms) {
      await this.termsCheckbox.check({ force: true });
    }
  }

  /**
   * Fill and submit the registration form.
   * @param {{ fullName: string, email: string, password: string, confirmPassword?: string, acceptTerms?: boolean }} userData
   */
  async register(userData) {
    await this.fillForm(userData);
    await this.createAccountButton.click();
  }
}

module.exports = { RegistrationPage };
