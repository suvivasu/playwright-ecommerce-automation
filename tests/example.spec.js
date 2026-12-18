

import { test } from '../fixtures/test.js';
import { LoginPage } from '../pages/loginPage.js';
import { ProductsPage } from '../pages/productsPage.js';
import { CartPage } from '../pages/cartPage.js';
import { CheckoutPage } from '../pages/checkoutPage.js';

test('Verify SauceDemo login page', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.verifyLoginPage();

});

test('Verify successful login', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);
  await loginPage.verifySuccessfulLogin();

  const productsPage = new ProductsPage(page);
  await productsPage.verifyProductsPage();

});

test('Verify complete checkout flow', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.verifyCartProduct();
  await cartPage.proceedToCheckout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCheckoutDetails(testData.checkoutUser.firstName, testData.checkoutUser.lastName, testData.checkoutUser.postalCode
  );
  await checkoutPage.continueCheckout();
  await checkoutPage.finishCheckout();
  await checkoutPage.verifyOrderComplete();

});

test('Verify products page', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.verifyProductsPage();
  await productsPage.verifyProductVisible();

});

test('Verify login with invalid password', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.invalidUser.username, testData.invalidUser.password);
  await loginPage.verifyLoginError('Epic sadface: Username and password do not match any user in this service');

});

test('Verify login with Empty username and password', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.emptyUsernameAndPassword.username, testData.emptyUsernameAndPassword.password);
  await loginPage.verifyLoginErrorMessage('Epic sadface: Username is required');

});

test('Verify login with Empty password', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.emptyPassword.username, testData.emptyPassword.password);
  await loginPage.verifyLoginErrorMessage('Epic sadface: Password is required');

});

test('Verify login with Empty username', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.emptyUsername.username, testData.emptyUsername.password);
  await loginPage.verifyLoginErrorMessage('Epic sadface: Username is required');

});

test('Verify login with locked out user', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.lockedOutUser.username, testData.lockedOutUser.password);
  await loginPage.verifyLoginError('Epic sadface: Sorry, this user has been locked out.');

});

test('Verify all products are displayed', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.verifyAllProductsCount(6);

});

test('Verify product name and price', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const expectedProducts = [
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)'
  ];

  const productsPage = new ProductsPage(page);
  await productsPage.verifyProductsPage();
  await productsPage.verifyProductNames(expectedProducts);

});

test('Verify products sorting from A to Z', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.sortProducts('az');
  await productsPage.verifyFirstProductName('Sauce Labs Backpack');

});

test('Verify products sorting from Z to A', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.sortProducts('za');
  await productsPage.verifyFirstProductName('Test.allTheThings() T-Shirt (Red)');

});

test('Verify products sorting by price low to high', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.sortProducts('lohi');
  await productsPage.verifyFirstProductPrice('$7.99');

});

test('Verify products sorting by price high to low', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.sortProducts('hilo');
  await productsPage.verifyFirstProductPrice('$49.99');

});

test('Verify remove product from cart', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.removeProductFromCart();
  await cartPage.verifyCartEmpty();

});

test('Verify checkout with empty first name', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.proceedToCheckout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCheckoutDetails(
    testData.checkoutUserWithemptyName.firstName,
    testData.checkoutUserWithemptyName.lastName,
    testData.checkoutUserWithemptyName.postalCode
);
  await checkoutPage.continueCheckout();
  await checkoutPage.verifyCheckoutError('Error: First Name is required');

});

test('Verify checkout with empty postal code', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.proceedToCheckout();

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.fillCheckoutDetails(testData.checkoutUserWithemptyPostal.firstName,
    testData.checkoutUserWithemptyPostal.lastName,
    testData.checkoutUserWithemptyPostal.postalCode
  );
  await checkoutPage.continueCheckout();
  await checkoutPage.verifyCheckoutError('Error: Postal Code is required');


});

test('Verify add first product to cart', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.verifyCartBadge(1);

});

test('Verify remove first product from cart', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.verifyCartBadge(1);

  await productsPage.removeFirstProductFromCart();
  await productsPage.verifyCartBadgeRemoved();

});

test('Verify product in cart', async ({ page, testData }) => {

  const loginPage = new LoginPage(page);
  await loginPage.login(testData.validUser.username, testData.validUser.password);

  const productsPage = new ProductsPage(page);
  await productsPage.addFirstProductToCart();
  await productsPage.goToCart();

  const cartPage = new CartPage(page);
  await cartPage.verifyCartProduct();

});