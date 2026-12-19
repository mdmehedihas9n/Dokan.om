/**
 * Centralized test data and environment-backed credentials for Dokan Oman tests.
 */
module.exports = {
  urls: {
    base: 'https://dokan.om',
    login: '/users/login',
    registration: '/users/registration',
    cart: '/cart',
  },
  search: {
    validKeyword: 'Jute',
  },
  demoLogin: {
    email: process.env.DOKAN_EMAIL || 'sqa@gmail.com',
    password: process.env.DOKAN_PASSWORD || 'Test@12345!',
  },
  credentials: {
    // Set your real account via env vars (DOKAN_EMAIL / DOKAN_PASSWORD) or replace '' below for local testing.
    email: process.env.DOKAN_EMAIL || '',
    password: process.env.DOKAN_PASSWORD || '',
  },
};
