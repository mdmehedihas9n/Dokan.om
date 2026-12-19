# Dokan Oman (`https://dokan.om`) — QA Test Case Documentation

**Project:** Playwright Page Object Model (`c:\Playwright\Page Object Model`)  
**Target URL:** `https://dokan.om`  
**Browser:** Chromium (`--start-maximized`, `1 worker`, single shared window)

---

## 1. Primary E2E Test Case: Bangladesh Corridor — Cement Purchase (Qty 2)

| Field | Details |
| :--- | :--- |
| **Test Case ID** | `TC-BDC-01` |
| **Module** | Bangladesh Corridor / E2E Purchase |
| **Title** | Login first -> Bangladesh Corridor -> Search Cement -> Qty 2 -> BD Checkout -> Complete Order |
| **Automation Script** | `tests/dokan/bd-corridor-cement-purchase.spec.js` |
| **Page Objects Used** | `HomePage`, `LoginPage`, `ShopPage`, `ProductPage`, `CartPage`, `CheckoutPage` |
| **Priority** | P0 (Critical) |
| **Preconditions** | 1. Valid customer account exists on `https://dokan.om` (`customer@gmail.com` with Dokan Points balance).<br>2. Customer has a saved Bangladesh shipping address (e.g. `Dhaka`, `1216`) or fills guest BD shipping details.<br>3. Product `Cement` (`/product/bd-construction-cement`) is available in stock. |
| **Last Observed Status** | **Passed** (`npx playwright test tests/dokan/bd-corridor-cement-purchase.spec.js --headed --reporter=list` — `1 passed (41.8s)`) |

### Step-by-Step Execution

| Step # | Action | Test Data | Expected Result |
| :---: | :--- | :--- | :--- |
| **1** | Open `https://dokan.om/`, click `Login / My Account`, enter credentials, and click `Sign in`. | Email: `customer@gmail.com`<br>Password: `12345678` | User logs in and redirects away from `/users/login` (e.g. `/dashboard`). |
| **2** | Return to homepage (`https://dokan.om/`) and click `Bangladesh Corridor Store`. | Store URL: `/shop/seller-test-shop-239` | Bangladesh Corridor Store page loads cleanly. |
| **3** | Search `Cement` in the header `#search` bar and press `Enter`. | Keyword: `Cement` | Navigates to `/search?keyword=Cement` and displays `Cement`. |
| **4** | Click `Cement` from search results. | URL: `/product/bd-construction-cement` | Product detail page opens with title `Cement`. |
| **5** | Click the `+` (`data-type="plus"`) quantity button once. | Target Qty: `2` | Quantity input updates from `1.000` to `2`. |
| **6** | Click `Buy Now`, then click `Proceed to Checkout` in the `#addToCart` modal. | Modal: `#addToCart` | Confirmation modal opens and navigates to `/cart`. |
| **7** | On `/cart`, click `Proceed to Checkout`. | URL: `/checkout` | Navigates to `/checkout` showing Shipping Info, Delivery Info, Payment method, and Order Summary. |
| **8** | Select saved Bangladesh address (`Dhaka` / `Bangladesh`), or fill BD address fields. | Country: `Bangladesh`<br>State/City: `Dhaka`<br>Postal: `1216` | Bangladesh shipping address is selected/populated. |
| **9** | Select Delivery Type (`Carrier`) and carrier option (`Standard Delivery`), then verify Order Total. | Delivery: `carrier`<br>Carrier ID: `1` | Delivery method is selected and Order Summary Total shows `OMR` amount. |
| **10** | Tick `I agree to the terms and conditions, return policy & privacy policy` (`#agree_checkbox`). | Checkbox: Checked | `I agree to the` is checked and `Complete Order` (`#submitOrderBtn`) becomes enabled. |
| **11** | Click `Complete Order` (`#submitOrderBtn`). | Payment: Dokan Points / Wallet | Order submits and redirects away from `/checkout` to order confirmation. |

---

## 2. Full Suite Test Case Matrix (`tests/dokan/`)

| ID | Module | Scenario | Test Data / Env | Expected Result | Spec File | Last Observed Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TC-AUTH-01` | Authentication | Navigate to Login page and verify login form | `/users/login` | Heading `Welcome back`, Email, Password, and Sign in button are visible | `tests/dokan/auth.spec.js` | Passed (`4.2s`) |
| `TC-AUTH-02` | Authentication | Fill Login form fields (`#email`, `#password`, `Remember Me`) | `sqa@gmail.com` / `Test@12345!` | Inputs reflect entered values and Remember Me is checked | `tests/dokan/auth.spec.js` | Passed (`479ms`) |
| `TC-AUTH-03` | Authentication | Navigate from Login -> Create Account and verify Registration form | `/users/registration` | Heading `Create your account` and all registration fields are visible | `tests/dokan/auth.spec.js` | Passed (`3.7s`) |
| `TC-AUTH-04` | Authentication | Fill Registration form fields and accept terms | `Mehedi Hasan`, `mehedi.test@example.com` | All inputs populated and terms checkbox checked | `tests/dokan/auth.spec.js` | Passed (`597ms`) |
| `TC-AUTH-05` | Authentication | Live Login with env credentials | `DOKAN_EMAIL`, `DOKAN_PASSWORD` | Redirects away from `/users/login` | `tests/dokan/auth.spec.js` | Skipped (when env unset) |
| `TC-HOME-01` | Home | Verify homepage title, search bar, login link, shop nav, and cart badge | `/` | Title matches `/Dokan/i` and header elements are visible | `tests/dokan/home.spec.js` | Passed (`2.4s`) |
| `TC-HOME-02` | Home | Open homepage (search assertions currently commented in spec) | `/` | Homepage opens cleanly | `tests/dokan/home.spec.js` | Passed (`2.6s`) |
| `TC-SHP-01` | Cart | Verify empty cart message when cart has no items | `/cart` | Heading `Your Cart is empty` is visible | `tests/dokan/shop.spec.js` | Passed (`1.7s`) |
| `TC-SHP-02` | Shop | Open first product from `/search` listing and verify controls | `/search` | Product title, `Add to cart`, and `Buy Now` buttons are visible | `tests/dokan/shop.spec.js` | Passed (`4.2s`) |
| `TC-SHP-03` | Checkout | Open `bd-corridor-jute-tote` -> checkout flow | Slug: `bd-corridor-jute-tote` | Reaches `/checkout`, fills Oman address, opens login modal | `tests/dokan/shop.spec.js` | Failed (product 404 on live site on 2026-12-17) |
| `TC-VC-01` | Search & Buy | Login first -> Search `Visitor Chair (ZY 2039)` -> Buy Now -> Checkout | Product: `Visitor Chair (ZY 2039)` | Logs in, searches product, fills checkout, agrees to terms | `tests/dokan/visitor-chair-purchase.spec.js` | Requires valid `DOKAN_EMAIL`/`DOKAN_PASSWORD` (`m@gmail.com` failed login) |
| `TC-CH-01` | Cook Habibi | Open `/cook-habibi` and verify hero, nav links, and dish cards | `/cook-habibi` | Dish count > 0 and Cooks/Orders/Vouchers links visible | `tests/dokan/cook-habibi.spec.js` | Passed (`3.5s`) |
| `TC-CH-02` | Cook Habibi | Scenario 1: Select dish -> Qty +1 -> Click Order -> Redirects to Login | `/cook-habibi/dish/*` | Guest redirected to `/users/login` (completes order if env creds set) | `tests/dokan/cook-habibi.spec.js` | Passed (`7.2s`) |
| `TC-CH-03` | Cook Habibi | Scenario 2: Login first -> Select Cook Habibi dish -> Complete Order | `DOKAN_EMAIL`, `DOKAN_PASSWORD` | Submits order and navigates to `/cook-habibi/orders` | `tests/dokan/cook-habibi.spec.js` | Skipped (when env unset) |
| `TC-BDC-01` | BD Corridor | Login -> Bangladesh Corridor -> Search Cement -> Qty 2 -> BD Checkout -> Complete Order | `customer@gmail.com` / `12345678`, Qty `2`, `Bangladesh` | Submits order and leaves `/checkout` | `tests/dokan/bd-corridor-cement-purchase.spec.js` | **Passed** (`41.8s`) |
