import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mapPath = path.join(ROOT, 'prototype-map.json');
const map = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
const errors = [];

const fail = (condition, message) => {
  if (!condition) errors.push(message);
};

const estimateTextWidth = (value, size, spacing = 0) => {
  let units = 0;
  for (const character of value) {
    if (/\s/.test(character)) units += 0.32;
    else if (/[MWШЩЖЮ]/.test(character)) units += 0.82;
    else if (/[A-ZА-ЯЁ0-9]/.test(character)) units += 0.66;
    else if (/[.,:;!|()\-–—+×/]/.test(character)) units += 0.38;
    else units += 0.56;
  }
  return units * size + Math.max(0, value.length - 1) * spacing;
};

const auditSvgLayout = (relative) => {
  const absolute = path.join(ROOT, relative);
  if (!fs.existsSync(absolute)) return;
  const svgSource = fs.readFileSync(absolute, 'utf8');
  const document = new JSDOM(svgSource, { contentType: 'image/svg+xml' }).window.document;
  const root = document.documentElement;
  const viewBox = (root.getAttribute('viewBox') || '').split(/\s+/).map(Number);
  const width = viewBox[2] || Number(root.getAttribute('width'));
  const height = viewBox[3] || Number(root.getAttribute('height'));

  fail(/font-family:\s*Inter/.test(svgSource), `${relative} must use the Inter-first font stack.`);

  for (const node of document.querySelectorAll('text')) {
    const size = Number(node.getAttribute('font-size') || 16);
    const spacing = Number(node.getAttribute('letter-spacing') || 0);
    const anchor = node.getAttribute('text-anchor') || 'start';
    const baseX = Number(node.getAttribute('x') || 0);
    let currentY = Number(node.getAttribute('y') || 0);
    const spans = [...node.querySelectorAll('tspan')];
    const lines = spans.length ? spans : [node];

    lines.forEach((lineNode, index) => {
      const x = Number(lineNode.getAttribute('x') ?? baseX);
      if (index > 0) currentY += Number(lineNode.getAttribute('dy') || 0);
      const y = index === 0 ? Number(lineNode.getAttribute('y') ?? currentY) : currentY;
      const value = (lineNode.textContent || '').trim();
      const textWidth = estimateTextWidth(value, size, spacing);
      const left = anchor === 'middle' ? x - textWidth / 2 : anchor === 'end' ? x - textWidth : x;
      const right = anchor === 'middle' ? x + textWidth / 2 : anchor === 'end' ? x : x + textWidth;
      fail(
        left >= -10 && right <= width + 10 && y - size * 1.2 >= -10 && y <= height + 10,
        `${relative} contains text outside its canvas: ${value.slice(0, 48)}.`,
      );
    });
  }
};

fail(map.role === 'Product Manager', 'Role must be Product Manager.');
fail(map.version === 6, `Expected prototype map V6, found V${map.version}.`);
fail(map.screens.length === 166, `Expected 166 screens, found ${map.screens.length}.`);
fail(map.interactions.length === 3453, `Expected 3453 interactions, found ${map.interactions.length}.`);
fail(map.flow.start === 'home', 'Prototype must start at home.');
fail(map.coverage?.auditVersion === 2, 'Click-coverage audit metadata is missing.');
fail(Array.isArray(map.coverage?.families) && map.coverage.families.includes('filter-accordions'), 'Filter accordion coverage is missing.');
fail(Array.isArray(map.coverage?.families) && map.coverage.families.includes('quantity-1-2-3'), 'Quantity 1–3 coverage is missing.');
fail(Array.isArray(map.coverage?.families) && map.coverage.families.includes('full-line-taxonomy'), 'Full line taxonomy coverage is missing.');
fail(Array.isArray(map.coverage?.families) && map.coverage.families.includes('product-review'), 'Product review coverage is missing.');
fail(Array.isArray(map.coverage?.families) && map.coverage.families.includes('newsletter'), 'Newsletter coverage is missing.');

const ids = new Set(map.screens.map((screen) => screen.id));
fail(ids.size === map.screens.length, 'Screen ids must be unique.');

for (const screen of map.screens) {
  const absolute = path.join(ROOT, screen.file);
  fail(fs.existsSync(absolute), `Missing screen file: ${screen.file}`);
  if (!fs.existsSync(absolute)) continue;
  const svg = fs.readFileSync(absolute, 'utf8');
  fail(/<svg\b/.test(svg), `${screen.file} is not an SVG.`);
  fail(/width="1440"/.test(svg) && /height="1000"/.test(svg), `${screen.file} must be 1440 × 1000.`);
  fail(!/(?:href|xlink:href)="https?:\/\//.test(svg), `${screen.file} contains an external image request.`);
}

for (const interaction of map.interactions) {
  fail(ids.has(interaction.from), `Unknown interaction source: ${interaction.from}.`);
  fail(ids.has(interaction.to), `Unknown interaction destination: ${interaction.to}.`);
  fail(interaction.from !== interaction.to, `Figma rejects self-navigation: ${interaction.from} / ${interaction.name}.`);
  fail(interaction.width > 0 && interaction.height > 0, `Invalid hotspot size: ${interaction.name}.`);
  fail(interaction.x >= 0 && interaction.y >= 0, `Hotspot starts outside canvas: ${interaction.name}.`);
  fail(interaction.x + interaction.width <= map.canvas.width, `Hotspot exceeds canvas width: ${interaction.name}.`);
  fail(interaction.y + interaction.height <= map.canvas.height, `Hotspot exceeds canvas height: ${interaction.name}.`);
}

const geometryTargets = new Map();
for (const interaction of map.interactions) {
  const geometryKey = [interaction.from, interaction.x, interaction.y, interaction.width, interaction.height].join('|');
  const target = geometryTargets.get(geometryKey);
  fail(!target || target === interaction.to, `Conflicting reactions share one hitbox: ${geometryKey} → ${target} / ${interaction.to}.`);
  geometryTargets.set(geometryKey, interaction.to);
}
fail(geometryTargets.size === map.interactions.length, 'Exact duplicate click zones were generated.');

const reachable = new Set([map.flow.start]);
let changed = true;
while (changed) {
  changed = false;
  for (const interaction of map.interactions) {
    if (reachable.has(interaction.from) && !reachable.has(interaction.to)) {
      reachable.add(interaction.to);
      changed = true;
    }
  }
}
for (const id of ids) {
  fail(reachable.has(id), `Screen is not reachable from ${map.flow.start}: ${id}.`);
  fail(map.interactions.some((interaction) => interaction.from === id), `Screen has no outgoing transitions: ${id}.`);
}

for (const id of map.flow.happyPath) {
  fail(ids.has(id), `Happy-path screen does not exist: ${id}.`);
}

for (const id of map.coverage?.keyStateIds || []) {
  fail(ids.has(id), `Coverage state does not exist: ${id}.`);
}

for (const [from, name, to] of [
  ['catalog', 'Фильтр → Линия', 'filter-line-open'],
  ['catalog', 'Фильтр → Задача кожи', 'filter-skin-open'],
  ['product', 'Количество → Плюс', 'product-quantity-2'],
  ['product-quantity-2', 'Количество 2 → Плюс', 'product-quantity-3'],
  ['product-second', 'Тоник → Плюс', 'product-second-quantity-2'],
  ['product-second-quantity-2', 'Тоник, 2 шт. → Плюс', 'product-second-quantity-3'],
  ['product-second', 'Тоник → Добавить 1 товар', 'product-second-added'],
  ['product-consultation-filled', 'Отправить консультацию — демо', 'product-consultation-success'],
  ['cart', 'товар 1 → Плюс', 'cart-single-2'],
  ['cart-toner-1', 'тоник 1 → Плюс', 'cart-toner-2'],
  ['cart-multi-2-2', 'Первый товар 2 → Плюс', 'cart-multi-3-2'],
  ['menu-products', 'Продукция → Тоник', 'toners'],
  ['menu-lines', 'Линии → Hypo-Sensible', 'hypo-sensible'],
  ['menu-lines', 'Линии → Vintage', 'vintage'],
  ['lines', 'Линии → Ещё 8 линий', 'lines-more'],
  ['derm-acte', 'Derm Acte → Задача 1', 'derm-dehydrated'],
  ['visage', 'Academie Visage → Задача 6', 'visage-all'],
  ['product-reviews', 'Отзывы → Оставить отзыв', 'product-review-form'],
  ['product-review-filled', 'Отправить отзыв', 'product-review-success'],
  ['newsletter-filled', 'Оформить подписку', 'newsletter-success'],
  ['checkout', 'Выбрать Почту России', 'checkout-post'],
  ['checkout-payment', 'Снять согласие', 'checkout-consent-off'],
  ['faq', 'FAQ → Открыть ответ 1', 'faq-answer-1'],
  ['account-address-add', 'Заполнить новый адрес', 'account-address-add-filled'],
  ['account-settings', 'Сохранить настройки', 'account-settings-saved'],
]) {
  fail(map.interactions.some((item) => item.from === from && item.name === name && item.to === to), `Core click state is missing: ${from} — ${name} → ${to}.`);
}

for (const menuId of ['menu-lines', 'menu-products']) {
  const menuItems = map.interactions.filter((item) => item.from === menuId && /^(?:Линии|Продукция) →/.test(item.name));
  fail(menuItems.length === 12, `${menuId} must expose all 12 visible menu items, found ${menuItems.length}.`);
}

for (const [screenFile, expectedQuantity] of [
  ['svg/screens/53-product-toner.svg', '1'],
  ['svg/screens/91-product-second-quantity-2.svg', '2'],
  ['svg/screens/97-product-second-quantity-3.svg', '3'],
]) {
  const svg = fs.readFileSync(path.join(ROOT, screenFile), 'utf8');
  fail(svg.includes('x="778" y="652"') && svg.includes('>−</text>'), `${screenFile} is missing a separate minus button.`);
  fail(svg.includes('x="819" y="652"') && svg.includes(`>${expectedQuantity}</text>`), `${screenFile} is missing quantity ${expectedQuantity}.`);
  fail(svg.includes('x="860" y="652"') && svg.includes('>+</text>'), `${screenFile} is missing a separate plus button.`);
  fail(!svg.includes('−     '), `${screenFile} still uses the collapsed quantity text bug.`);
}

for (const overlayId of ['quick-view', 'product-consultation', 'product-consultation-filled', 'product-consultation-success', 'payment-failed', 'account-address-delete']) {
  fail(!map.interactions.some((item) => item.from === overlayId && item.name.startsWith('Навигация →')), `Modal background navigation must be blocked: ${overlayId}.`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'figma-plugin', 'manifest.json'), 'utf8'));
fail(manifest.documentAccess === 'dynamic-page', 'Figma manifest must use dynamic-page access.');
fail(manifest.networkAccess?.allowedDomains?.length === 1 && manifest.networkAccess.allowedDomains[0] === 'none', 'Figma plugin must be offline.');

const pluginUi = fs.readFileSync(path.join(ROOT, 'figma-plugin', 'ui.html'), 'utf8');
fail(pluginUi.includes(`Готово: ${map.screens.length}`) || pluginUi.includes(`${map.screens.length}</b>экранов`), 'Plugin UI payload looks incomplete.');

const pluginCode = fs.readFileSync(path.join(ROOT, 'figma-plugin', 'code.js'), 'utf8');
fail(pluginCode.includes('createScreenFrame'), 'Plugin must wrap SVG artwork in dedicated screen frames.');
fail(pluginCode.includes('installedReactions !== payload.map.interactions.length'), 'Plugin must verify installed reactions.');
fail(pluginCode.includes('validatePayload(payload)'), 'Plugin must preflight the prototype payload.');
fail(pluginCode.includes('frame.id === destination.id'), 'Plugin must guard against Figma self-navigation.');
fail(pluginCode.includes('prototypePage.flowStartingPoints ='), 'Plugin must create a real Present-mode flow starting point.');
fail(!pluginCode.includes('setFlowStartingPointsAsync'), 'Plugin uses an unsupported flow-start API.');

const boardExpectations = [
  ['svg/boards/00-foundations.svg', 'width="1920"', 'height="1420"'],
  ['svg/boards/01-ui-kit.svg', 'width="1920"', 'height="3280"'],
  ['svg/boards/03-product-story.svg', 'width="1920"', 'height="3220"'],
  ['svg/boards/04-user-journey-roadmap.svg', 'width="1920"', 'height="3500"'],
];

for (const board of boardExpectations) {
  const [relative, expectedWidth, expectedHeight] = board;
  const absolute = path.join(ROOT, relative);
  fail(fs.existsSync(absolute), `Missing board: ${relative}.`);
  if (!fs.existsSync(absolute)) continue;
  const svg = fs.readFileSync(absolute, 'utf8');
  fail(svg.includes(expectedWidth) && svg.includes(expectedHeight), `Invalid board size: ${relative}.`);
}

for (const relative of [...map.screens.map((screen) => screen.file), ...boardExpectations.map(([relative]) => relative)]) {
  auditSvgLayout(relative);
}

const workingSite = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const workingSiteCss = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const workingSiteJs = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
fail(/<html lang="ru">/.test(workingSite), 'Working site must declare Russian as the page language.');
fail(workingSite.includes('styles.css') && workingSite.includes('app.js'), 'Working site assets are not connected.');
fail(workingSiteJs.includes('window.ACADEMY_SHOP_APP'), 'Working site diagnostics are missing.');
fail(workingSiteJs.includes('version: 6'), 'Working site must expose V6 diagnostics.');
fail(workingSiteJs.includes('data-action="toggle-filter"'), 'Working filter accordions are missing.');
fail(workingSiteJs.includes('data-action="product-quantity"'), 'Working product stepper is missing.');
fail(workingSiteJs.includes('data-action="cart-quantity"'), 'Working cart stepper is missing.');
fail(workingSiteJs.includes('data-form="checkout-payment"'), 'Working checkout is missing.');
fail(workingSiteJs.includes('renderLines()') && workingSiteJs.includes('renderLine(route)'), 'Working line taxonomy is missing.');
fail(workingSiteJs.includes('data-form="review"'), 'Working product review flow is missing.');
fail(workingSiteJs.includes('data-form="newsletter"'), 'Working newsletter flow is missing.');
fail(workingSiteJs.includes('renderJourney()') && workingSiteJs.includes('renderRoadmap()'), 'Web User Journey or Product Roadmap is missing.');
fail(workingSiteCss.includes('.button') && workingSiteCss.includes('.filter-toggle'), 'Working component styles are incomplete.');
fail(workingSiteCss.includes('.quantity button:last-child') && workingSiteCss.includes('border-left: 1px solid var(--line)'), 'Visible plus/minus button separation is missing.');
fail(workingSiteJs.includes('brokenQuantities'), 'Working-site quantity audit is missing.');

const usedWebActions = new Set([...workingSiteJs.matchAll(/data-action="([a-z0-9-]+)"/g)].map((match) => match[1]));
const handledWebActions = new Set([...workingSiteJs.matchAll(/action === "([a-z0-9-]+)"/g)].map((match) => match[1]));
for (const action of usedWebActions) {
  fail(handledWebActions.has(action), `Working-site action has no handler: ${action}.`);
}

const webDemo = fs.readFileSync(path.join(ROOT, 'prototype.html'), 'utf8');
const webScreensMatch = webDemo.match(/const SCREENS=(\[.*?\]);\s*const INTERACTIONS=/s);
const webInteractionsMatch = webDemo.match(/const INTERACTIONS=(\[.*?\]);\s*const byId=/s);
fail(Boolean(webScreensMatch), 'Could not read screens embedded in prototype.html.');
fail(Boolean(webInteractionsMatch), 'Could not read interactions embedded in prototype.html.');

if (webScreensMatch && webInteractionsMatch) {
  const webScreens = JSON.parse(webScreensMatch[1]);
  const webInteractions = JSON.parse(webInteractionsMatch[1]);
  fail(webScreens.length === map.screens.length, 'Web demo screen count differs from prototype map.');
  fail(webInteractions.length === map.interactions.length, 'Web demo interaction count differs from prototype map.');

  const clickSequence = [
    ['home', 'Главный CTA → Каталог', 'catalog'],
    ['catalog', 'Фильтр → Тип продукта', 'filter-open'],
    ['filter-open', 'Тип продукта → Крем', 'filtered'],
    ['filtered', 'Открыть результат', 'product'],
    ['product', 'Миниатюра → Второе фото', 'gallery'],
    ['gallery', 'Добавить 1 товар в корзину', 'product-added'],
    ['product-added', 'Уведомление → Корзина, 1 шт.', 'cart'],
    ['cart', 'товар 1 → Оформить', 'checkout'],
    ['checkout', 'Продолжить оформление', 'checkout-delivery'],
    ['checkout-delivery', 'Продолжить к оплате', 'checkout-payment'],
    ['checkout-payment', 'Оплатить заказ', 'success'],
  ];
  for (const [from, name, to] of clickSequence) {
    fail(
      webInteractions.some((item) => item.from === from && item.name === name && item.to === to),
      `Web happy path is missing: ${from} — ${name} → ${to}.`,
    );
  }
}

if (errors.length) {
  console.error(`Validation failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validation passed: ${map.screens.length} screens, ${map.interactions.length} interactions, offline Figma plugin.`);
