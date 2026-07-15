import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlSource = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const styleSource = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const appSource = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const html = htmlSource
  .replace('<link rel="stylesheet" href="styles.css">', `<style>${styleSource}</style>`)
  .replace('<script src="app.js"></script>', `<script>${appSource.replaceAll('</script>', '<\\/script>')}</script>`);

const jsdomErrors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on('jsdomError', (error) => jsdomErrors.push(error));

const dom = new JSDOM(html, {
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  url: 'https://academy-prototype.local/#home',
  virtualConsole,
  beforeParse(window) {
    window.scrollTo = () => {};
    window.HTMLElement.prototype.scrollIntoView = () => {};
  },
});

const { window } = dom;
const { document } = window;

const tick = () => new Promise((resolve) => window.setTimeout(resolve, 0));

function one(selector, root = document) {
  const elements = root.querySelectorAll(selector);
  assert.equal(elements.length, 1, `Expected one element for ${selector}, found ${elements.length}.`);
  return elements[0];
}

async function click(selector, root = document) {
  one(selector, root).click();
  await tick();
}

async function navigate(hash) {
  window.location.hash = hash;
  await tick();
  await tick();
}

function submit(selector, root = document) {
  const form = one(selector, root);
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
}

function change(element) {
  element.dispatchEvent(new window.Event('change', { bubbles: true }));
}

assert.ok(window.ACADEMY_SHOP_APP, 'Working-site API was not exposed.');
assert.equal(window.ACADEMY_SHOP_APP.version, 6, 'Working site must be V6.');
assert.equal(document.documentElement.lang, 'ru', 'The working site must be Russian.');
assert.equal(window.__ACADEMY_AUDIT__.passed, true, 'Home-page interaction audit failed.');

// Каталог: три реальных аккордеона, отдельные плюсики, options и chips.
await navigate('#catalog');
assert.equal(document.querySelectorAll('[data-action="toggle-filter"]').length, 3, 'Expected three filter accordions.');
await click('[data-action="toggle-filter"][data-group="type"]');
const cream = one('[data-filter-option="type"][value="cream"]');
cream.checked = true;
change(cream);
await tick();
assert.ok(window.ACADEMY_SHOP_APP.state.filters.type.includes('cream'), 'Cream filter was not applied.');
assert.ok(document.querySelector('.filter-chip'), 'Selected filter chip is missing.');
await click('[data-action="toggle-filter"][data-group="line"]');
await click('[data-action="toggle-filter"][data-group="skin"]');
assert.ok(window.ACADEMY_SHOP_APP.state.openFilters.includes('line'), 'Line accordion did not open.');
assert.ok(window.ACADEMY_SHOP_APP.state.openFilters.includes('skin'), 'Skin accordion did not open.');

// Полная архитектура линий: 16 самостоятельных входов и отдельные landing pages.
await navigate('#lines');
assert.equal(document.querySelectorAll('.line-card').length, 16, 'Expected all 16 line landing pages.');
await navigate('#line/vintage');
assert.match(document.body.textContent, /Vintage[\s\S]*Лимитированные формулы/i, 'Vintage landing page is missing.');
await navigate('#line/bronzecran');
assert.match(document.body.textContent, /Bronzecran[\s\S]*защита кожи от солнца/i, 'Bronzecran landing page is missing.');

// Карточка товара: галерея, вкладки, количество и добавление.
await navigate('#product/anti-age');
const productQuantity = one('.product-info .quantity');
const productStepButtons = productQuantity.querySelectorAll('button');
assert.equal(productStepButtons.length, 2, 'Product quantity must have separate minus and plus buttons.');
assert.equal(productStepButtons[0].textContent.trim(), '−', 'Visible minus button is missing.');
assert.match(productStepButtons[1].textContent.trim(), /[+＋]/, 'Visible plus button is missing.');
assert.equal(productStepButtons[0].disabled, true, 'Minus must look disabled at quantity 1.');
await click('[data-action="gallery"][data-index="1"]');
assert.equal(window.ACADEMY_SHOP_APP.state.galleryIndex, 1, 'Gallery image did not change.');
await click('[data-action="product-tab"][data-tab="usage"]');
assert.equal(window.ACADEMY_SHOP_APP.state.productTab, 'usage', 'Product tab did not change.');
await click('[data-action="product-quantity"][data-delta="1"]');
assert.equal(window.ACADEMY_SHOP_APP.state.productQuantity, 2, 'Product plus button did not work.');
assert.equal(one('[data-action="product-quantity"][data-delta="-1"]').disabled, false, 'Minus must become active at quantity 2.');
await click('[data-action="add-product"][data-product="anti-age"]');
assert.equal(window.ACADEMY_SHOP_APP.state.cart['anti-age'], 2, 'Product quantity was not added to cart.');

// Отзыв: вкладка → отдельная форма → success-state.
await click('[data-action="product-tab"][data-tab="reviews"]');
assert.ok(document.querySelector('a[href="#review/anti-age"]'), 'Review CTA is missing from the review tab.');
await navigate('#review/anti-age');
one('form[data-form="review"] input[name="name"]').value = 'Александр';
one('form[data-form="review"] input[name="email"]').value = 'example@mail.ru';
submit('form[data-form="review"]');
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.reviewSuccess, true, 'Review success state was not reached.');
assert.match(document.body.textContent, /Отзыв принят/i, 'Review success feedback is missing.');

// Корзина: плюс/минус, промокод и пересчёт.
await navigate('#cart');
await click('[data-action="cart-quantity"][data-product="anti-age"][data-delta="1"]');
assert.equal(window.ACADEMY_SHOP_APP.state.cart['anti-age'], 3, 'Cart plus button did not work.');
one('form[data-form="promo"] input[name="promo"]').value = 'ACADEMIE';
submit('form[data-form="promo"]');
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.promo, 'ACADEMIE', 'Promo code was not applied.');
assert.match(document.body.textContent, /скидка 7%/i, 'Promo success feedback is missing.');

// Checkout: контакты → доставка → оплата → подтверждение.
await navigate('#checkout');
one('#checkout-name').value = 'Александр Кирилов';
one('#checkout-phone').value = '+7 900 000-00-00';
one('#checkout-email').value = 'example@mail.ru';
one('#checkout-city').value = 'Москва';
one('#checkout-address').value = 'ул. Тверская, 12';
submit('form[data-form="checkout-contacts"]');
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.checkoutStep, 2, 'Checkout did not reach delivery step.');
const post = one('[data-delivery][value="post"]');
post.checked = true;
change(post);
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.delivery, 'post', 'Russian Post option did not select.');
await click('[data-action="checkout-to-payment"]');
assert.equal(window.ACADEMY_SHOP_APP.state.checkoutStep, 3, 'Checkout did not reach payment step.');
submit('form[data-form="checkout-payment"]');
await tick();
await tick();
assert.equal(window.location.hash, '#success', 'Checkout did not reach success page.');
assert.ok(window.ACADEMY_SHOP_APP.state.lastOrder, 'Order was not created.');
assert.match(document.body.textContent, /Заказ принят/i, 'Success state is missing.');

// FAQ: каждый плюс и раскрытие всех ответов.
await navigate('#faq');
await click('[data-action="faq-toggle"][data-index="0"]');
assert.ok(window.ACADEMY_SHOP_APP.state.faqOpen.includes(0), 'FAQ plus did not open the answer.');
await click('[data-action="faq-all"]');
assert.equal(window.ACADEMY_SHOP_APP.state.faqOpen.length, 5, 'FAQ did not open all answers.');

// Кабинет и адреса: вход, добавление и удаление.
await navigate('#login');
one('form[data-form="login"] input[name="email"]').value = 'example@mail.ru';
one('form[data-form="login"] input[name="password"]').value = '1234';
submit('form[data-form="login"]');
await tick();
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.auth, true, 'Login flow did not set the account state.');
await navigate('#addresses');
await click('.section-head [data-action="open-address"]');
one('form[data-form="address"] input[name="title"]', document.getElementById('modal-root')).value = 'Рабочий адрес';
one('form[data-form="address"] input[name="city"]', document.getElementById('modal-root')).value = 'Москва';
one('form[data-form="address"] input[name="street"]', document.getElementById('modal-root')).value = 'ул. Лесная, 5';
submit('form[data-form="address"]', document.getElementById('modal-root'));
await tick();
const added = window.ACADEMY_SHOP_APP.state.addresses.find((address) => address.title === 'Рабочий адрес');
assert.ok(added, 'Address was not added.');
await click(`[data-action="delete-address"][data-address="${added.id}"]`);
await click(`[data-action="confirm-delete-address"][data-address="${added.id}"]`, document.getElementById('modal-root'));
assert.ok(!window.ACADEMY_SHOP_APP.state.addresses.some((address) => address.id === added.id), 'Address was not deleted.');

// Product Manager artifacts are present as working Russian web pages.
await navigate('#journey');
assert.equal(document.querySelectorAll('.journey-card').length, 6, 'User Journey must have six stages.');
assert.match(document.body.textContent, /Цель[\s\S]*Действие[\s\S]*Риск[\s\S]*Product Decision[\s\S]*Signal/, 'Journey fields are incomplete.');
await navigate('#roadmap');
assert.equal(document.querySelectorAll('.roadmap-phase').length, 6, 'Product Roadmap must have six phases.');
assert.match(document.body.textContent, /Исследование[\s\S]*Приоритизация[\s\S]*MVP[\s\S]*Тестирование[\s\S]*Запуск[\s\S]*Итерации/, 'Roadmap phases are incomplete.');

// Рассылка и архив блога — самостоятельные кликабельные сценарии.
await navigate('#newsletter');
one('form[data-form="newsletter"] input[name="name"]').value = 'Александр';
one('form[data-form="newsletter"] input[name="email"]').value = 'example@mail.ru';
one('form[data-form="newsletter"] input[name="consent"]').checked = true;
submit('form[data-form="newsletter"]');
await tick();
assert.equal(window.ACADEMY_SHOP_APP.state.newsletterSuccess, true, 'Newsletter success state was not reached.');
await navigate('#blog-archive');
assert.equal(document.querySelectorAll('.article-card').length, 6, 'Blog archive must expose six article cards.');

// Every major route must have no dead buttons or links according to the runtime audit.
const routes = [
  '#home', '#catalog', '#popular', '#complexes', '#new', '#discounts', '#lines',
  '#line/vintage', '#line/bronzecran', '#line/bronzexpress', '#search',
  '#product/hypo-toner', '#review/hypo-toner', '#cart', '#delivery', '#contacts', '#about', '#blog',
  '#blog-archive', '#article/1', '#newsletter', '#faq', '#account', '#addresses', '#orders', '#journey', '#roadmap', '#ui-kit',
];
for (const route of routes) {
  await navigate(route);
  const audit = window.ACADEMY_SHOP_APP.audit();
  assert.equal(audit.passed, true, `Dead interactive element on ${route}: ${JSON.stringify(audit)}`);
}

const forbiddenControlWords = /\b(?:Checkout|Cart|Login|Register|Hotspots|Project Manager)\b/i;
const controlText = [...document.querySelectorAll('button, a, label')].map((element) => element.textContent.trim()).join(' ');
assert.doesNotMatch(controlText, forbiddenControlWords, 'English shopper-facing control text was found.');
assert.equal(jsdomErrors.length, 0, `JSDOM reported errors: ${jsdomErrors.map((error) => error.message).join('; ')}`);

console.log(`Working-site runtime passed: ${routes.length} routes, full line taxonomy, product review, newsletter, filters, cart, checkout, FAQ, account, User Journey and Product Roadmap.`);
