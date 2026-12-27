# SauceDemo Core End-User Test Plan

## Application Overview

Exploration-based test plan for the core end-user journeys on https://www.saucedemo.com using the standard_user demo account. Each scenario assumes a fresh browser/session state unless stated otherwise.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Log in with valid credentials

**File:** `tests/auth-valid-login.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com and leave the form blank.
    - expect: The Swag Labs login page is displayed.
    - expect: Username and Password fields and the Login button are visible.
    - expect: The demo account instructions include standard_user and secret_sauce.
  2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    - expect: The application navigates to /inventory.html.
    - expect: The Products heading is displayed.
    - expect: The six products are visible and the cart is initially empty.

#### 1.2. Reject invalid login and preserve the form

**File:** `tests/auth-invalid-login.spec.ts`

**Steps:**
  1. Open the login page in a fresh browser session.
    - expect: The login form is visible and all fields are blank.
  2. Leave both fields blank and click Login.
    - expect: The user remains on the login page.
    - expect: An error is shown stating that Username is required.
    - expect: No inventory page or cart is exposed.
  3. Enter invalid credentials and click Login.
    - expect: The user remains on /.
    - expect: An error is shown indicating that the username and password do not match.
    - expect: The supplied values remain distinguishable and the password is not exposed in readable text.

### 2. Catalog Browsing and Product Selection

**Seed:** `tests/seed.spec.ts`

#### 2.1. Sort and inspect the product catalog

**File:** `tests/catalog-browse.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce, then open the catalog.
    - expect: Products are displayed in the default Name (A to Z) order.
    - expect: A Sort products combobox is available.
  2. Change sorting to Price (low to high).
    - expect: The first product is Sauce Labs Onesie at $7.99.
    - expect: The products are ordered by ascending price.
  3. Change sorting to Name (Z to A), then open Sauce Labs Backpack details.
    - expect: The catalog order reverses from Z to A.
    - expect: The backpack detail page shows the product name, image, description, price, and Add to cart action.
    - expect: The page provides a Back to products control.
  4. Click Back to products.
    - expect: The catalog is returned.
    - expect: The selected sorting choice remains in effect.

### 3. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add a product and review the cart

**File:** `tests/cart-add.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Backpack to the cart, and open the cart.
    - expect: The cart badge changes from empty to 1.
    - expect: Your Cart is displayed.
    - expect: The backpack appears once with quantity 1 and price $29.99.
    - expect: Checkout and Continue Shopping actions are visible.
  2. Use Continue Shopping, add Sauce Labs Bike Light, and reopen the cart.
    - expect: The cart badge shows 2 items.
    - expect: Both backpack and bike light appear in the cart.
    - expect: Each item has quantity 1 and the Remove action.

#### 3.2. Remove a product and handle an empty cart

**File:** `tests/cart-remove.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Bike Light, open the cart, and click Remove.
    - expect: The item disappears from the cart.
    - expect: The cart badge is empty.
    - expect: The Checkout action may be visible, but no item details remain.
  2. Return to the catalog and add one item again.
    - expect: The product Add/Remove state is consistent with the cart.
    - expect: The cart badge shows 1 item.

### 4. Checkout

**Seed:** `tests/seed.spec.ts`

#### 4.1. Complete checkout with valid customer details

**File:** `tests/checkout-complete.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Backpack, open the cart, and click Checkout.
    - expect: Checkout: Your Information is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields and Continue/Cancel actions are visible.
  2. With all fields blank, click Continue.
    - expect: The checkout form remains displayed.
    - expect: An alert states that First Name is required.
    - expect: The first name field is identified as the missing required field.
  3. Enter Alex, Tester, and 12345, then click Continue.
    - expect: Checkout: Overview is displayed.
    - expect: The backpack, quantity 1, item total $29.99, tax $2.40, and total $32.39 are shown.
    - expect: Payment and delivery summaries are displayed.
  4. Review the overview and click Finish.
    - expect: Checkout: Complete! is displayed.
    - expect: Thank you for your order! and the dispatch message are visible.
    - expect: The cart badge is empty.
    - expect: Back Home and Generate PDF order actions are available.
  5. Click Back Home.
    - expect: The inventory page is displayed.
    - expect: The cart is empty and the product catalog is ready for a new shopping session.

#### 4.2. Cancel checkout without completing the purchase

**File:** `tests/checkout-cancel.spec.ts`

**Steps:**
  1. Add a product, open the cart, and click Checkout.
    - expect: The Checkout: Your Information page is displayed.
  2. Enter values for all three fields, then click Cancel.
    - expect: The user returns to the cart.
    - expect: The previously added item remains in the cart.
    - expect: No order confirmation is created.
  3. From the cart, click Continue Shopping.
    - expect: The inventory page is displayed.
    - expect: The cart count remains unchanged.
    - expect: The user can continue shopping or amend the cart.

### 5. Session and Navigation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Log out and verify protected inventory access

**File:** `tests/logout.spec.ts`

**Steps:**
  1. Log in with standard_user and secret_sauce.
    - expect: The inventory page is displayed.
  2. Open the menu and click Logout.
    - expect: The user returns to the login page.
    - expect: Username and Password fields are blank.
    - expect: The session does not expose inventory controls.
  3. Attempt to return directly to /inventory.html.
    - expect: The application redirects back to the login page.
    - expect: The protected catalog is not shown to the unauthenticated user.

#### 5.2. Close menu and use reset app state

**File:** `tests/session-menu.spec.ts`

**Steps:**
  1. Log in and add a product to the cart.
    - expect: The cart badge shows 1 item.
  2. Open the menu, click Reset App State, then reopen the menu.
    - expect: The cart is reset to empty.
    - expect: The product controls return to their Add to cart state.
    - expect: The menu remains usable and can be closed.
  3. Close the menu and verify All Items navigation.
    - expect: The menu closes.
    - expect: All Items returns the user to the inventory page.
