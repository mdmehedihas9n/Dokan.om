import { test, expect } from '../../fixtures/pomFixtures';
import dokanData from '../../test-data/dokanData';

test.describe('Dokan Asia - Authentication Pages', () => {
  test('should navigate to login page and display login form', async ({ homePage, loginPage, page }) => {
    await homePage.open();
    await homePage.goToLogin();

    await expect(page).toHaveURL(/\/users\/login/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should fill login form fields', async ({ loginPage }) => {
    const email = dokanData.demoLogin.email;
    const password = dokanData.demoLogin.password;

    await loginPage.open();
    await loginPage.fillForm(email, password, { remember: true });

    await expect(loginPage.emailInput).toHaveValue(email);
    await expect(loginPage.passwordInput).toHaveValue(password);
    await expect(loginPage.rememberCheckbox).toBeChecked();

    if (process.env.DOKAN_LOGIN_SUBMIT === 'true') {
      await loginPage.loginButton.click();
    }
  });

  test('should navigate to registration page and display registration form', async ({ homePage, registrationPage, page }) => {
    await homePage.open();
    await homePage.goToRegistration();

    await expect(page).toHaveURL(/\/users\/registration/);
    await expect(registrationPage.heading).toBeVisible();
    await expect(registrationPage.fullNameInput).toBeVisible();
    await expect(registrationPage.emailInput).toBeVisible();
    await expect(registrationPage.passwordInput).toBeVisible();
    await expect(registrationPage.confirmPasswordInput).toBeVisible();
    await expect(registrationPage.termsCheckbox).toBeVisible();
    await expect(registrationPage.createAccountButton).toBeVisible();
  });

  test('should fill registration form fields', async ({ registrationPage }) => {
    const email = process.env.DOKAN_REG_EMAIL || 'mehedi.test@example.com';
    const password = process.env.DOKAN_REG_PASSWORD || 'Test@12345!';

    await registrationPage.open();
    await registrationPage.fillForm({
      fullName: 'Mehedi Hasan',
      email,
      password,
      confirmPassword: password,
      acceptTerms: true,
    });

    await expect(registrationPage.fullNameInput).toHaveValue('Mehedi Hasan');
    await expect(registrationPage.emailInput).toHaveValue(email);
    await expect(registrationPage.passwordInput).toHaveValue(password);
    await expect(registrationPage.confirmPasswordInput).toHaveValue(password);
    await expect(registrationPage.termsCheckbox).toBeChecked();

    if (process.env.DOKAN_REG_SUBMIT === 'true') {
      await registrationPage.createAccountButton.click();
    }
  });

  test('should login with valid credentials when env vars are provided', async ({ loginPage, page }) => {
    const email = dokanData?.credentials?.email || process.env.DOKAN_EMAIL || '';
    const password = dokanData?.credentials?.password || process.env.DOKAN_PASSWORD || '';

    test.skip(
      !email || !password,
      'Set DOKAN_EMAIL and DOKAN_PASSWORD environment variables to run live login.'
    );

    await loginPage.open();
    await loginPage.login(email, password);
    await expect(page).not.toHaveURL(/\/users\/login/);
  });
});
