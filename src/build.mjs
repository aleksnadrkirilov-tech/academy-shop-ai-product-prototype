import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SCREEN_DIR = path.join(ROOT, 'svg', 'screens');
const BOARD_DIR = path.join(ROOT, 'svg', 'boards');
const PLUGIN_DIR = path.join(ROOT, 'figma-plugin');

const W = 1440;
const H = 1000;

const C = {
  paper: '#FBFAF7',
  white: '#FFFFFF',
  ink: '#171717',
  muted: '#6D6B67',
  red: '#8B0000',
  redBright: '#B12017',
  line: '#E2DED5',
  soft: '#F1EEE8',
  soft2: '#E8E2D8',
  green: '#5D735D',
  gold: '#B89B5E',
  success: '#315B43',
};

const assetFiles = {
  antiAge: 'anti-age-cream.png',
  toner: 'hypo-toner.png',
  jungle: 'jungle-mask.png',
  lift: 'lift-cream.png',
  multi: 'multicorrection-cream.png',
  radiance: 'radiance-care.png',
  serum: 'restructuring-serum.png',
  vitamin: 'vitamin-c-mask.png',
};

const images = Object.fromEntries(
  Object.entries(assetFiles).map(([key, file]) => {
    const bytes = fs.readFileSync(path.join(HERE, 'assets', file));
    return [key, `data:image/png;base64,${bytes.toString('base64')}`];
  }),
);

const products = [
  {
    key: 'antiAge',
    title: ['Увлажняющий и регенерирующий', 'уход Soin Hydratant Anti-Age'],
    short: 'Soin Hydratant Anti-Age, 50 мл',
    price: '13 215 ₽',
    old: '14 364 ₽',
    badge: 'БЕСТСЕЛЛЕР',
  },
  {
    key: 'toner',
    title: ['Гипоаллергенный тоник', 'для чувствительной кожи, 200 мл'],
    short: 'Гипоаллергенный тоник, 200 мл',
    price: '4 264 ₽',
    old: '4 635 ₽',
    badge: 'HYPO-SENSIBLE',
  },
  {
    key: 'vitamin',
    title: ['Восстанавливающая маска', 'с витамином C, 30 мл'],
    short: 'Маска с витамином C, 30 мл',
    price: '1 527 ₽',
    old: '1 660 ₽',
    badge: 'НОВИНКА',
  },
  {
    key: 'multi',
    title: ['Derm Acte Multi-correction', 'Age-recovery Cream, 50 мл'],
    short: 'Крем-мультикорректор, 50 мл',
    price: '17 388 ₽',
    old: '18 900 ₽',
    badge: 'DERM ACTE',
  },
  {
    key: 'serum',
    title: ['Реструктурирующая сыворотка', 'Time+ Active, 30 мл'],
    short: 'Реструктурирующая сыворотка, 30 мл',
    price: '27 473 ₽',
    old: '29 862 ₽',
    badge: 'TIME+',
  },
  {
    key: 'jungle',
    title: ['Освежающая маска', 'Jungle Tropicale, 20 мл'],
    short: 'Jungle Tropicale, 20 мл',
    price: '1 527 ₽',
    old: '1 660 ₽',
    badge: 'МАСКА',
  },
];

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

function attrs(values = {}) {
  return Object.entries(values)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${key}="${esc(value)}"`)
    .join(' ');
}

function rect(x, y, width, height, fill = C.white, extra = {}) {
  return `<rect ${attrs({ x, y, width, height, fill, ...extra })}/>`;
}

function line(x1, y1, x2, y2, stroke = C.line, width = 1, extra = {}) {
  return `<line ${attrs({ x1, y1, x2, y2, stroke, 'stroke-width': width, ...extra })}/>`;
}

function circle(cx, cy, r, fill = 'none', extra = {}) {
  return `<circle ${attrs({ cx, cy, r, fill, ...extra })}/>`;
}

function text(x, y, value, size = 16, extra = {}) {
  return `<text ${attrs({ x, y, 'font-size': size, fill: extra.fill ?? C.ink, ...extra })}>${esc(value)}</text>`;
}

function multiline(x, y, lines, size = 16, lineHeight = Math.round(size * 1.35), extra = {}) {
  return `<text ${attrs({ x, y, 'font-size': size, fill: extra.fill ?? C.ink, ...extra })}>${lines.map((value, index) => `<tspan x="${x}" dy="${index === 0 ? 0 : lineHeight}">${esc(value)}</tspan>`).join('')}</text>`;
}

function image(x, y, width, height, src, extra = {}) {
  return `<image ${attrs({ x, y, width, height, 'xlink:href': src, preserveAspectRatio: 'xMidYMid meet', ...extra })}/>`;
}

function wrapWords(value, maxCharacters = 34) {
  const words = String(value).split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxCharacters && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function button(x, y, width, label, variant = 'primary', height = 46) {
  const fill = variant === 'primary' ? C.red : variant === 'dark' ? C.ink : C.white;
  const color = variant === 'secondary' ? C.ink : C.white;
  const stroke = variant === 'secondary' ? C.ink : fill;
  return [
    rect(x, y, width, height, fill, { stroke, 'stroke-width': 1 }),
    text(x + width / 2, y + height / 2 + 5, label, 12, {
      fill: color,
      'font-weight': 700,
      'letter-spacing': 1.2,
      'text-anchor': 'middle',
    }),
  ].join('');
}

function iconSearch(x, y) {
  return `${circle(x, y, 7, 'none', { stroke: C.ink, 'stroke-width': 1.5 })}${line(x + 5, y + 5, x + 11, y + 11, C.ink, 1.5)}`;
}

function iconUser(x, y) {
  return `${circle(x, y - 5, 5, 'none', { stroke: C.ink, 'stroke-width': 1.5 })}<path d="M ${x - 9} ${y + 10} C ${x - 8} ${y + 1}, ${x + 8} ${y + 1}, ${x + 9} ${y + 10}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>`;
}

function iconCart(x, y, count = 0) {
  const badge = count > 0
    ? `${circle(x + 18, y - 12, 10, C.red)}${text(x + 18, y - 8, count, 10, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' })}`
    : '';
  return `<path d="M ${x - 12} ${y - 9} H ${x - 7} L ${x - 3} ${y + 7} H ${x + 14} L ${x + 18} ${y - 3} H ${x - 5}" fill="none" stroke="${C.ink}" stroke-width="1.5"/>${circle(x + 1, y + 12, 2, C.ink)}${circle(x + 13, y + 12, 2, C.ink)}${badge}`;
}

function logo(x = 64, y = 56) {
  return [
    text(x, y, 'académie', 29, { fill: C.ink, 'font-weight': 700, 'letter-spacing': -1.2 }),
    text(x + 2, y + 16, 'SCIENTIFIQUE DE BEAUTÉ', 8, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1.45 }),
  ].join('');
}

const navItems = [
  ['КАТАЛОГ', 64],
  ['ПОПУЛЯРНОЕ', 174],
  ['КОМПЛЕКСЫ', 318],
  ['ЛИНИИ', 448],
  ['ПРОДУКЦИЯ', 535],
  ['ДОСТАВКА И ОПЛАТА', 672],
  ['КОНТАКТЫ', 878],
  ['СКИДКИ', 988],
  ['НОВИНКИ', 1073],
];

function header({ active = '', cartCount = 0, query = '' } = {}) {
  const nav = navItems.map(([label, x]) => {
    const isActive = active === label;
    return `${text(x, 130, label, 11, { fill: isActive ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 0.65 })}${isActive ? rect(x, 147, Math.max(54, label.length * 7), 2, C.red) : ''}`;
  }).join('');
  return [
    rect(0, 0, W, 30, C.ink),
    text(64, 20, 'ОФИЦИАЛЬНЫЙ ИНТЕРНЕТ-МАГАЗИН', 9, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.4 }),
    text(960, 20, 'БЕСПЛАТНАЯ ДОСТАВКА ОТ 8 000 ₽', 9, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(1320, 20, 'WHATSAPP', 9, { fill: C.white, 'font-weight': 700, 'text-anchor': 'end', 'letter-spacing': 1.2 }),
    rect(0, 30, W, 74, C.white),
    logo(64, 64),
    rect(828, 49, 286, 38, C.soft, { stroke: C.line }),
    iconSearch(850, 68),
    text(870, 73, query || 'Поиск по каталогу', 12, { fill: query ? C.ink : C.muted }),
    iconUser(1172, 68),
    text(1189, 72, 'ВОЙТИ', 10, { 'font-weight': 700, 'letter-spacing': 0.8 }),
    iconCart(1290, 68, cartCount),
    text(1316, 72, 'КОРЗИНА', 10, { 'font-weight': 700, 'letter-spacing': 0.8 }),
    line(0, 103, W, 103),
    rect(0, 104, W, 47, C.white),
    nav,
    line(0, 150, W, 150),
  ].join('');
}

function crumb(items) {
  return items.map((item, index) => text(64 + index * 150, 184, `${index ? '—  ' : ''}${item}`, 10, {
    fill: index === items.length - 1 ? C.ink : C.muted,
    'font-weight': index === items.length - 1 ? 700 : 400,
    'letter-spacing': 0.7,
  })).join('');
}

function productCard(product, x, y, width = 240, compact = false) {
  const imageHeight = compact ? 176 : 210;
  return [
    rect(x, y, width, imageHeight, C.soft),
    rect(x + 12, y + 12, product.badge.length * 7 + 18, 23, C.ink),
    text(x + 21, y + 28, product.badge, 9, { fill: C.white, 'font-weight': 700, 'letter-spacing': 0.8 }),
    image(x + 18, y + 18, width - 36, imageHeight - 30, images[product.key]),
    multiline(x, y + imageHeight + 28, product.title, compact ? 13 : 14, compact ? 18 : 20, { 'font-weight': 600 }),
    text(x, y + imageHeight + (compact ? 78 : 82), product.price, 16, { fill: C.red, 'font-weight': 700 }),
    text(x + 92, y + imageHeight + (compact ? 78 : 82), product.old, 11, { fill: C.muted, 'text-decoration': 'line-through' }),
    compact ? '' : button(x, y + imageHeight + 100, width, 'СМОТРЕТЬ', 'secondary', 40),
  ].join('');
}

function footer() {
  return [
    line(64, 923, 1376, 923),
    logo(64, 958),
    text(400, 951, 'КАТАЛОГ', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(520, 951, 'ДОСТАВКА', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(660, 951, 'О МАГАЗИНЕ', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(790, 951, 'БЛОГ', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(872, 951, 'РАССЫЛКИ', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(986, 951, 'FAQ', 10, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(1376, 951, '© 2014–2026 ACADEMY SHOP', 10, { fill: C.muted, 'text-anchor': 'end' }),
  ].join('');
}

function svgDocument(title, body, width = W, height = H, fontFamily = 'Inter, Arial, Helvetica, sans-serif') {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <defs>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="18" flood-color="#000000" flood-opacity="0.10"/></filter>
    <linearGradient id="heroWash" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ECE6DA"/><stop offset="1" stop-color="#F8F6F1"/></linearGradient>
    <style>
      text { font-family: ${fontFamily}; }
    </style>
  </defs>
  ${rect(0, 0, width, height, C.paper)}
  ${body}
</svg>`;
}

function homeScreen() {
  const body = [
    header({ active: '' }),
    rect(0, 151, W, 503, 'url(#heroWash)'),
    text(64, 225, 'ПРОФЕССИОНАЛЬНАЯ КОСМЕТИКА', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 2 }),
    multiline(64, 305, ['НАУКА О КОЖЕ.', 'УХОД, КОТОРОМУ', 'ДОВЕРЯЮТ.'], 54, 61, { 'font-weight': 700, 'letter-spacing': -1.6 }),
    multiline(66, 520, ['Официальный интернет-магазин Académie Scientifique de Beauté.', 'Подберите профессиональный уход по линии, типу продукта и задаче кожи.'], 16, 25, { fill: C.muted }),
    button(64, 586, 226, 'ПЕРЕЙТИ В КАТАЛОГ'),
    button(307, 586, 244, 'ДОСТАВКА И ОПЛАТА', 'secondary'),
    rect(760, 188, 580, 424, C.white, { filter: 'url(#softShadow)' }),
    image(805, 212, 470, 360, images.antiAge),
    rect(1166, 526, 132, 48, C.ink),
    text(1232, 548, '−8%', 20, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(1232, 566, '13 215 ₽', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(64, 706, 'ПОПУЛЯРНЫЕ КАТЕГОРИИ', 12, { 'font-weight': 700, 'letter-spacing': 1.7 }),
    ...[
      ['DERM ACTE', 'Интенсивная коррекция', C.red],
      ['VISAGE', 'Ежедневный уход', C.ink],
      ['HYPO-SENSIBLE', 'Чувствительная кожа', C.green],
      ['ACADEMIE MEN', 'Мужской уход', C.gold],
    ].map(([title, subtitle, color], index) => {
      const x = 64 + index * 328;
      return `${rect(x, 737, 304, 144, C.white, { stroke: C.line })}${rect(x, 737, 8, 144, color)}${text(x + 28, 784, title, 17, { 'font-weight': 700 })}${text(x + 28, 814, subtitle, 13, { fill: C.muted })}${text(x + 28, 850, 'СМОТРЕТЬ  →', 10, { fill: color, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Главная', body);
}

const filterGroups = [
  { id: 'type', label: 'ТИП ПРОДУКТА', options: ['Крем', 'Сыворотка', 'Маска', 'Тоник'] },
  { id: 'line', label: 'ЛИНИЯ', options: ['Derm Acte', 'Académie Visage', 'Hypo-Sensible', '100% Hydraderm'] },
  { id: 'skin', label: 'ЗАДАЧА КОЖИ', options: ['Увлажнение', 'Чувствительность', 'Anti-age', 'Восстановление'] },
];

function filters({ open = false, selected = false, openGroup = '', selections = [] } = {}) {
  const activeGroup = openGroup || (open ? 'type' : '');
  const activeSelections = selections.length ? selections : selected ? ['Крем'] : [];
  const selectedSet = new Set(activeSelections);
  const output = [
    text(64, 304, 'ФИЛЬТРЫ', 12, { 'font-weight': 700, 'letter-spacing': 1.5 }),
    line(64, 322, 292, 322),
  ];
  let rowY = 355;

  for (const group of filterGroups) {
    const expanded = activeGroup === group.id;
    output.push(
      text(64, rowY, group.label, 11, { 'font-weight': 700, 'letter-spacing': 0.8 }),
      text(276, rowY, expanded ? '−' : '+', 19, { fill: C.red, 'font-weight': 700 }),
    );
    if (expanded) {
      output.push(group.options.map((label, index) => {
        const y = rowY + 37 + index * 38;
        const checked = selectedSet.has(label);
        return `${rect(64, y - 15, 16, 16, checked ? C.red : C.white, { stroke: checked ? C.red : C.muted })}${checked ? text(72, y - 2, '✓', 12, { fill: C.white, 'text-anchor': 'middle', 'font-weight': 700 }) : ''}${text(92, y, label, 13, { fill: checked ? C.ink : C.muted, 'font-weight': checked ? 700 : 400 })}`;
      }).join(''));
    }
    const separatorY = rowY + (expanded ? 205 : 31);
    output.push(line(64, separatorY, 292, separatorY));
    rowY = separatorY + 36;
  }

  if (activeSelections.length) {
    const chipY = Math.min(rowY + 8, 928);
    output.push(...activeSelections.slice(0, 3).map((value, index) => {
      const chipWidth = Math.min(220, Math.max(104, value.length * 7 + 40));
      const y = chipY + index * 40;
      return `${rect(64, y, chipWidth, 32, C.soft)}${text(76, y + 21, `${value.toUpperCase()}   ×`, 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.55 })}`;
    }));
    output.push(text(64, Math.min(chipY + activeSelections.slice(0, 3).length * 40 + 20, 982), 'СБРОСИТЬ ВСЕ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.7 }));
  }
  return output.join('');
}

function catalogScreen(mode = 'catalog') {
  const states = {
    catalog: { openGroup: '', selections: [], title: 'КАТАЛОГ ACADEMIE', subtitle: 'Профессиональный уход для лица и тела', count: '86 ТОВАРОВ', display: [products[0], products[1], products[2], products[3]] },
    'filter-open': { openGroup: 'type', selections: [], title: 'КАТАЛОГ ACADEMIE', subtitle: 'Выберите тип продукта', count: '86 ТОВАРОВ', display: [products[0], products[1], products[2], products[3]] },
    filtered: { openGroup: 'type', selections: ['Крем'], title: 'КРЕМЫ ДЛЯ ЛИЦА', subtitle: 'Фильтр: тип продукта — крем', count: '12 ТОВАРОВ', display: [products[0], products[3], products[4], products[1]] },
    'filter-line-open': { openGroup: 'line', selections: [], title: 'КАТАЛОГ ACADEMIE', subtitle: 'Выберите профессиональную линию', count: '86 ТОВАРОВ', display: [products[0], products[1], products[2], products[3]] },
    'filter-skin-open': { openGroup: 'skin', selections: [], title: 'КАТАЛОГ ACADEMIE', subtitle: 'Выберите задачу кожи', count: '86 ТОВАРОВ', display: [products[0], products[1], products[2], products[3]] },
    'filter-line-selected': { openGroup: 'line', selections: ['Derm Acte'], title: 'DERM ACTE', subtitle: 'Фильтр: линия — Derm Acte', count: '18 ТОВАРОВ', display: [products[3], products[4], products[0], products[2]] },
    'filter-skin-selected': { openGroup: 'skin', selections: ['Увлажнение'], title: 'УВЛАЖНЕНИЕ', subtitle: 'Фильтр: задача кожи — увлажнение', count: '24 ТОВАРА', display: [products[0], products[1], products[4], products[2]] },
    'filters-combined': { openGroup: '', selections: ['Крем', 'Derm Acte', 'Anti-age'], title: 'ПОДОБРАННЫЙ УХОД', subtitle: 'Крем • Derm Acte • Anti-age', count: '6 ТОВАРОВ', display: [products[3], products[0], products[4], products[2]] },
  };
  const state = states[mode] || states.catalog;
  const body = [
    header({ active: 'КАТАЛОГ' }),
    crumb(['ГЛАВНАЯ', 'КАТАЛОГ']),
    text(64, 250, state.title, 38, { 'font-weight': 700, 'letter-spacing': -0.8 }),
    text(64, 278, state.subtitle, 13, { fill: C.muted }),
    filters({ openGroup: state.openGroup, selections: state.selections }),
    text(348, 303, state.count, 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(1158, 280, 218, 42, C.white, { stroke: C.line }),
    text(1176, 306, 'ПО ПОПУЛЯРНОСТИ', 10, { 'font-weight': 700, 'letter-spacing': 0.7 }),
    text(1352, 306, '⌄', 15, { 'text-anchor': 'middle' }),
    ...state.display.map((product, index) => productCard(product, 348 + index * 258, 350, 228, true)),
    ...state.display.map((product, index) => productCard(products[(index + 2) % products.length], 348 + index * 258, 684, 228, true)),
    text(866, 975, '1     2     3     →', 12, { 'font-weight': 700, 'letter-spacing': 2, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument(`Academy Shop — ${state.title}`, body);
}

function searchScreen() {
  const body = [
    header({ active: '', query: 'крем' }),
    crumb(['ГЛАВНАЯ', 'ПОИСК']),
    text(64, 248, 'РЕЗУЛЬТАТЫ ПОИСКА: КРЕМ', 36, { 'font-weight': 700 }),
    text(64, 278, 'Найдено 12 товаров. Уточните результат с помощью фильтров.', 13, { fill: C.muted }),
    text(1376, 278, 'ДЕМО: НЕТ РЕЗУЛЬТАТОВ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.7, 'text-anchor': 'end' }),
    filters({ open: true, selected: true }),
    text(348, 304, '12 ТОВАРОВ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    ...[products[0], products[3], products[4], products[1]].map((product, index) => productCard(product, 348 + index * 258, 350, 228, true)),
    ...[products[5], products[2], products[0], products[3]].map((product, index) => productCard(product, 348 + index * 258, 684, 228, true)),
  ].join('');
  return svgDocument('Academy Shop — Результаты поиска', body);
}

function listingScreen({ title, subtitle, active, badge = '', selection = products } = {}) {
  const visible = [...selection, ...products].slice(0, 8);
  const body = [
    header({ active }),
    crumb(['ГЛАВНАЯ', title]),
    text(64, 248, title, 36, { 'font-weight': 700, 'letter-spacing': -0.6 }),
    text(64, 280, subtitle, 13, { fill: C.muted }),
    badge ? `${rect(64, 306, Math.max(148, badge.length * 8 + 28), 30, C.red)}${text(78, 327, badge, 10, { fill: C.white, 'font-weight': 700, 'letter-spacing': 0.9 })}` : '',
    text(64, 365, `${visible.length * 4} ТОВАРОВ`, 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(1158, 342, 218, 42, C.white, { stroke: C.line }),
    text(1176, 368, 'ПО ПОПУЛЯРНОСТИ', 10, { 'font-weight': 700, 'letter-spacing': 0.7 }),
    ...visible.slice(0, 4).map((product, index) => productCard(product, 64 + index * 328, 402, 304, true)),
    ...visible.slice(4, 8).map((product, index) => productCard(product, 64 + index * 328, 708, 304, true)),
  ].join('');
  return svgDocument(`Academy Shop — ${title}`, body);
}

function megaMenuScreen(kind = 'lines') {
  const linesMode = kind === 'lines';
  const columns = linesMode
    ? [
      ['ПРОФЕССИОНАЛЬНЫЕ ЛИНИИ', ['Derm Acte', 'Academie Visage', 'Youth Active Lift', 'Hypo-Sensible']],
      ['СПЕЦИАЛЬНЫЙ УХОД', ['100% Hydraderm', 'Academie Men', 'Academie Body', 'Bronz’express']],
      ['ФОРМАТЫ', ['Ампулы', 'Наборы', 'Make-Up', 'Vintage']],
    ]
    : [
      ['ЛИЦО', ['Крем', 'Сыворотка', 'Маска', 'Тоник']],
      ['ОЧИЩЕНИЕ', ['Молочко', 'Мусс', 'Гель', 'Пилинги и скрабы']],
      ['ТЕЛО И МАКИЯЖ', ['Масло', 'Эмульсия', 'Тональный крем', 'Наборы']],
    ];
  const body = [
    header({ active: linesMode ? 'ЛИНИИ' : 'ПРОДУКЦИЯ' }),
    rect(0, 151, W, 849, 'url(#heroWash)'),
    text(64, 244, linesMode ? 'ЛИНИИ УХОДА' : 'ПРОДУКЦИЯ', 42, { 'font-weight': 700 }),
    text(64, 280, linesMode ? 'Подбор по линии и задаче кожи' : 'Подбор по типу продукта', 14, { fill: C.muted }),
    rect(0, 151, W, 438, C.white, { filter: 'url(#softShadow)' }),
    text(64, 202, linesMode ? 'ВСЕ ЛИНИИ' : 'ВСЯ ПРОДУКЦИЯ', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    ...columns.map(([heading, items], columnIndex) => {
      const x = 64 + columnIndex * 350;
      return `${text(x, 252, heading, 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 })}${items.map((item, index) => text(x, 298 + index * 48, item, 18, { 'font-weight': index === 0 ? 700 : 500 })).join('')}`;
    }),
    rect(1120, 190, 256, 344, C.soft),
    image(1140, 210, 216, 226, linesMode ? images.multi : images.toner),
    text(1144, 468, linesMode ? 'DERM ACTE' : 'ПОПУЛЯРНЫЕ ФОРМАТЫ', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    text(1144, 500, 'СМОТРЕТЬ ПОДБОРКУ  →', 10, { 'font-weight': 700, 'letter-spacing': 0.8 }),
    text(64, 655, 'Меню открыто: выберите раздел или вернитесь к просмотру главной страницы.', 15, { fill: C.muted }),
  ].join('');
  return svgDocument(`Academy Shop — Меню ${linesMode ? 'линий' : 'продукции'}`, body);
}

function linesScreen(page = 1) {
  const primary = [
    ['DERM ACTE', 'Интенсивная коррекция', C.red, images.multi],
    ['ACADEMIE VISAGE', 'Ежедневный уход', C.ink, images.antiAge],
    ['HYPO-SENSIBLE', 'Чувствительная кожа', C.green, images.toner],
    ['100% HYDRADERM', 'Глубокое увлажнение', '#56798A', images.radiance],
    ['ACADEMIE MEN', 'Мужской уход', C.gold, images.lift],
    ['ACADEMIE BODY', 'Уход за телом', '#8A6F61', images.serum],
    ['SCIENTIFIC SYSTEM', 'Активные профессиональные формулы', '#425A73', images.serum],
    ['AROMATHERAPIE', 'Растительные экстракты и комфорт', '#6C7651', images.radiance],
  ];
  const additional = [
    ['VINTAGE', 'Лимитированные формулы', C.gold, images.antiAge],
    ['BRONZECRAN', 'Защита кожи от солнца', '#A46A35', images.lift],
    ["BRONZ’EXPRESS", 'Средства для автозагара', '#9A623C', images.radiance],
    ["ACAD’EPIL", 'Уход после депиляции', '#7B5265', images.toner],
    ['MAKE-UP', 'Тон и ухаживающий макияж', C.ink, images.antiAge],
    ['AMPOULES', 'Концентрированные курсы', C.red, images.serum],
    ['ACADEMIE SET', 'Готовые наборы ухода', C.green, images.vitamin],
    ['YOUTH ACTIVE LIFT', 'Возрастная поддержка кожи', '#6E536C', images.lift],
  ];
  const data = page === 2 ? additional : primary;
  const body = [
    header({ active: 'ЛИНИИ' }),
    crumb(['ГЛАВНАЯ', 'ЛИНИИ']),
    text(64, 248, 'ЛИНИИ КОСМЕТИКИ ACADEMIE', 36, { 'font-weight': 700 }),
    text(64, 280, 'Профессиональный уход по состоянию кожи и назначению.', 13, { fill: C.muted }),
    text(1376, 280, page === 2 ? '← ОСНОВНЫЕ ЛИНИИ' : 'ЕЩЁ 8 ЛИНИЙ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'end' }),
    ...data.map(([title, subtitle, color, src], index) => {
      const x = 64 + (index % 4) * 328;
      const y = 330 + Math.floor(index / 4) * 290;
      return `${rect(x, y, 304, 254, C.white, { stroke: C.line })}${rect(x, y, 8, 254, color)}${image(x + 96, y + 16, 190, 150, src)}${text(x + 24, y + 194, title, 15, { 'font-weight': 700 })}${text(x + 24, y + 219, subtitle, 12, { fill: C.muted })}${text(x + 24, y + 242, 'ОТКРЫТЬ  →', 9, { fill: color, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
  ].join('');
  return svgDocument(`Academy Shop — Линии косметики${page === 2 ? ', продолжение' : ''}`, body);
}

function lineDetailScreen(kind = 'derm') {
  const derm = kind === 'derm';
  const title = derm ? 'DERM ACTE' : 'ACADEMIE VISAGE';
  const description = derm
    ? ['Профессиональная космецевтика для интенсивной коррекции.', 'Формулы для обезвоженной кожи, признаков увядания и гиперпигментации.']
    : ['Ежедневный профессиональный уход для разных типов кожи.', 'Очищение, увлажнение и поддержка защитного барьера.'];
  const tasks = derm
    ? ['ОБЕЗВОЖЕННАЯ КОЖА', 'ПРИЗНАКИ УВЯДАНИЯ', 'ГИПЕРПИГМЕНТАЦИЯ', 'АКНЕ', 'РАЗДРАЖЕНИЕ']
    : ['НОРМАЛЬНАЯ И КОМБИНИРОВАННАЯ', 'ЖИРНАЯ КОЖА', 'СУХАЯ КОЖА', 'ПОКРАСНЕНИЯ', 'ПРИЗНАКИ УВЯДАНИЯ', 'ВСЕ ТИПЫ КОЖИ'];
  const body = [
    header({ active: 'ЛИНИИ' }),
    crumb(['ГЛАВНАЯ', 'ЛИНИИ', title]),
    rect(0, 205, W, 300, derm ? '#EDE5E1' : '#ECEBE5'),
    text(64, 268, 'ЛИНИЯ ACADEMIE', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.5 }),
    text(64, 336, title, 48, { 'font-weight': 700 }),
    multiline(64, 382, description, 15, 25, { fill: C.muted }),
    button(64, 454, 232, 'СМОТРЕТЬ ТОВАРЫ'),
    image(840, 224, 430, 256, derm ? images.multi : images.antiAge),
    text(64, 568, 'КЛЮЧЕВЫЕ ЗАДАЧИ', 13, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    ...tasks.map((item, index) => `${rect(64 + index * 218, 602, 200, 72, C.white, { stroke: C.line })}${text(164 + index * 218, 646, item, item.length > 24 ? 8 : 9, { 'font-weight': 700, 'letter-spacing': 0.55, 'text-anchor': 'middle' })}`).join(''),
    text(64, 704, 'ТОВАРЫ ЛИНИИ', 18, { 'font-weight': 700 }),
    ...[products[3], products[0], products[4], products[1]].map((product, index) => productCard(product, 64 + index * 328, 728, 304, true)),
  ].join('');
  return svgDocument(`Academy Shop — ${title}`, body);
}

function productsIndexScreen() {
  const types = ['КРЕМ', 'ЛОСЬОН', 'МАСКА', 'МАСЛО', 'МОЛОЧКО', 'МУСС', 'ПИЛИНГИ И СКРАБЫ', 'СЫВОРОТКА', 'ТОНАЛЬНЫЙ КРЕМ', 'ТОНИК', 'ЭМУЛЬСИЯ', 'ГЕЛЬ'];
  const body = [
    header({ active: 'ПРОДУКЦИЯ' }),
    crumb(['ГЛАВНАЯ', 'ПРОДУКЦИЯ']),
    text(64, 248, 'ПРОДУКЦИЯ ACADEMIE', 36, { 'font-weight': 700 }),
    text(64, 280, 'Выберите привычный формат продукта.', 13, { fill: C.muted }),
    ...types.map((type, index) => {
      const x = 64 + (index % 4) * 328;
      const y = 330 + Math.floor(index / 4) * 190;
      const src = images[products[index % products.length].key];
      return `${rect(x, y, 304, 160, index % 3 === 0 ? C.soft : C.white, { stroke: C.line })}${image(x + 188, y + 14, 100, 108, src)}${text(x + 22, y + 62, type, 14, { 'font-weight': 700 })}${text(x + 22, y + 92, 'СМОТРЕТЬ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
  ].join('');
  return svgDocument('Academy Shop — Продукция', body);
}

function complexesScreen() {
  const bundles = [
    ['ИНТЕНСИВНОЕ УВЛАЖНЕНИЕ', 'Тоник + сыворотка + крем', '21 400 ₽', images.toner],
    ['ANTI-AGE ПРОТОКОЛ', 'Сыворотка + крем + маска', '34 900 ₽', images.multi],
    ['ВОССТАНОВЛЕНИЕ СИЯНИЯ', 'Ампулы + маска + уход', '18 600 ₽', images.vitamin],
  ];
  const body = [
    header({ active: 'КОМПЛЕКСЫ' }),
    crumb(['ГЛАВНАЯ', 'КОМПЛЕКСЫ']),
    text(64, 248, 'КОМПЛЕКСЫ УХОДА', 36, { 'font-weight': 700 }),
    text(64, 280, 'Готовые сочетания средств для последовательного домашнего ухода.', 13, { fill: C.muted }),
    ...bundles.map(([title, description, price, src], index) => {
      const x = 64 + index * 438;
      return `${rect(x, 334, 408, 492, C.white, { stroke: C.line })}${rect(x, 334, 408, 216, C.soft)}${image(x + 74, 350, 260, 182, src)}${text(x + 28, 602, `КОМПЛЕКС 0${index + 1}`, 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 28, 646, title, 18, { 'font-weight': 700 })}${text(x + 28, 684, description, 13, { fill: C.muted })}${text(x + 28, 736, price, 22, { fill: C.red, 'font-weight': 700 })}${button(x + 28, 766, 352, 'ОТКРЫТЬ КОМПЛЕКС', 'secondary', 42)}`;
    }),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Комплексы ухода', body);
}

function discountsScreen() {
  const body = [
    header({ active: 'СКИДКИ' }),
    rect(0, 151, W, 330, '#ECE7DF'),
    text(64, 214, 'ГЛАВНОЕ ПРЕДЛОЖЕНИЕ', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    multiline(64, 278, ['ВЕСЕННЕЕ ОБНОВЛЕНИЕ', 'С DERM ACTE'], 42, 50, { 'font-weight': 700 }),
    text(64, 396, 'Профессиональный набор миниатюр при покупке двух средств линии.', 14, { fill: C.muted }),
    button(64, 426, 222, 'ВЫБРАТЬ УХОД'),
    image(900, 174, 380, 282, images.multi),
    text(64, 548, 'ДЕЙСТВУЮЩИЕ АКЦИИ', 18, { 'font-weight': 700 }),
    ...[
      ['ПОДАРОК К ПОКУПКЕ', 'Сияние и восстановление', images.vitamin],
      ['−20% НА ЛИНИЮ', 'Youth Active Lift', images.antiAge],
      ['КОМПЛЕКС ЛЕТА', 'Глубокое увлажнение', images.radiance],
    ].map(([badge, title, src], index) => {
      const x = 64 + index * 438;
      return `${rect(x, 586, 408, 296, C.white, { stroke: C.line })}${rect(x + 18, 604, 148, 24, index === 1 ? C.red : C.ink)}${text(x + 28, 621, badge, 9, { fill: C.white, 'font-weight': 700 })}${image(x + 116, 614, 250, 158, src)}${text(x + 22, 818, title, 17, { 'font-weight': 700 })}${text(x + 22, 852, 'ПОДРОБНЕЕ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
  ].join('');
  return svgDocument('Academy Shop — Скидки и акции', body);
}

function searchEmptyScreen() {
  const body = [
    header({ query: 'неизвестный продукт' }),
    crumb(['ГЛАВНАЯ', 'ПОИСК']),
    text(64, 248, 'НИЧЕГО НЕ НАЙДЕНО', 36, { 'font-weight': 700 }),
    text(64, 282, 'По запросу «неизвестный продукт» нет результатов.', 14, { fill: C.muted }),
    rect(64, 340, 1312, 360, C.white, { stroke: C.line }),
    circle(720, 450, 48, C.soft),
    iconSearch(720, 450),
    text(720, 535, 'ПОПРОБУЙТЕ ИЗМЕНИТЬ ЗАПРОС', 22, { 'font-weight': 700, 'text-anchor': 'middle' }),
    text(720, 570, 'Или перейдите в каталог и используйте фильтр по типу продукта.', 13, { fill: C.muted, 'text-anchor': 'middle' }),
    button(570, 618, 300, 'ПЕРЕЙТИ В КАТАЛОГ'),
    text(64, 772, 'ПОПУЛЯРНЫЕ НАПРАВЛЕНИЯ', 13, { 'font-weight': 700, 'letter-spacing': 1 }),
    ...['КРЕМЫ', 'СЫВОРОТКИ', 'МАСКИ', 'DERM ACTE'].map((item, index) => `${rect(64 + index * 328, 806, 304, 72, C.soft)}${text(216 + index * 328, 850, item, 12, { 'font-weight': 700, 'text-anchor': 'middle' })}`).join(''),
  ].join('');
  return svgDocument('Academy Shop — Поиск без результатов', body);
}

function productScreen(mode = 'product') {
  const gallery = mode === 'gallery';
  const quantity = mode.includes('quantity-3') || mode.includes('added-3')
    ? 3
    : mode.includes('quantity-2') || mode.includes('added-2')
      ? 2
      : 1;
  const added = mode.startsWith('product-added');
  const usage = mode === 'usage';
  const reviews = mode === 'reviews';
  const composition = mode === 'composition';
  const mainImage = gallery ? images.lift : images.antiAge;
  const body = [
    header({ active: '', cartCount: added ? quantity : 0 }),
    crumb(['КАТАЛОГ', 'YOUTH REPAIR', 'SOIN HYDRATANT']),
    rect(64, 220, 92, 92, C.soft, { stroke: gallery ? C.line : C.red, 'stroke-width': gallery ? 1 : 2 }),
    image(72, 228, 76, 76, images.antiAge),
    rect(64, 328, 92, 92, C.soft, { stroke: gallery ? C.red : C.line, 'stroke-width': gallery ? 2 : 1 }),
    image(72, 336, 76, 76, images.lift),
    rect(178, 220, 520, 520, C.soft),
    image(218, 250, 440, 440, mainImage),
    text(758, 234, 'ACADEMIE • YOUTH REPAIR', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.3 }),
    multiline(758, 292, ['УВЛАЖНЯЮЩИЙ И', 'РЕГЕНЕРИРУЮЩИЙ УХОД', 'SOIN HYDRATANT ANTI-AGE'], 31, 38, { 'font-weight': 700, 'letter-spacing': -0.5 }),
    text(758, 421, '50 мл  •  Артикул 9100002', 12, { fill: C.muted }),
    text(758, 475, '13 215 ₽', 30, { fill: C.red, 'font-weight': 700 }),
    text(918, 475, '14 364 ₽', 15, { fill: C.muted, 'text-decoration': 'line-through' }),
    multiline(758, 528, ['Интенсивно и надолго увлажняет эпидермис,', 'поддерживает защитный барьер и возвращает коже', 'ощущение плотности, гладкости и комфорта.'], 15, 24, { fill: C.muted }),
    rect(758, 623, 122, 46, C.white, { stroke: C.ink }),
    line(798, 623, 798, 669, C.line),
    line(840, 623, 840, 669, C.line),
    text(778, 652, '−', 18, { fill: quantity === 1 ? C.line : C.ink, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(819, 652, quantity, 14, { 'font-weight': 700, 'text-anchor': 'middle' }),
    text(860, 652, '+', 18, { fill: quantity === 3 ? C.line : C.red, 'font-weight': 700, 'text-anchor': 'middle' }),
    button(896, 623, 328, added ? 'ПЕРЕЙТИ В КОРЗИНУ' : 'ДОБАВИТЬ В КОРЗИНУ'),
    rect(758, 698, 466, 80, C.white, { stroke: C.line }),
    text(782, 727, 'ДОСТАВКА', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    text(782, 751, 'СДЭК 650 ₽ • бесплатно от 8 000 ₽', 13, { 'font-weight': 600 }),
    text(758, 834, 'ОПИСАНИЕ', 11, { fill: !usage && !reviews && !composition ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(892, 834, 'ПРИМЕНЕНИЕ', 11, { fill: usage ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(1038, 834, 'ОТЗЫВЫ', 11, { fill: reviews ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(1140, 834, 'СОСТАВ', 11, { fill: composition ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1.2 }),
    line(758, 850, 1224, 850),
    usage
      ? multiline(758, 880, ['Наносите утром и вечером на очищенную кожу лица и шеи.', 'Для комплексного ухода используйте после сыворотки.'], 13, 21, { fill: C.muted })
      : reviews
        ? multiline(758, 880, ['★ ★ ★ ★ ★   4,8 — 12 отзывов', '«Комфортная текстура и заметное увлажнение без липкости».'], 13, 21, { fill: C.muted })
        : composition
          ? multiline(758, 880, ['Hyaluronic acid • Shea butter • Vitamin E', 'Полный INCI доступен на упаковке продукта.'], 13, 21, { fill: C.muted })
        : multiline(758, 880, ['Подходит сухой коже с признаками увядания. Формула помогает', 'удерживать влагу и поддерживать естественный защитный барьер.'], 13, 21, { fill: C.muted }),
    reviews ? button(758, 926, 238, 'ОСТАВИТЬ ОТЗЫВ', 'secondary', 40) : '',
    added ? [
      rect(1010, 164, 366, 112, C.white, { filter: 'url(#softShadow)', stroke: C.line }),
      rect(1010, 164, 6, 112, C.success),
      text(1040, 198, 'ТОВАР ДОБАВЛЕН В КОРЗИНУ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 1 }),
      text(1040, 225, `Soin Hydratant Anti-Age • ${quantity} шт. • ${(13215 * quantity).toLocaleString('ru-RU')} ₽`, 13, { 'font-weight': 600 }),
      text(1040, 252, 'ПЕРЕЙТИ В КОРЗИНУ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    ].join('') : '',
  ].join('');
  const stateLabel = gallery
    ? ', галерея'
    : added
      ? `, добавлено: ${quantity} шт.`
      : quantity > 1
        ? `, количество ${quantity}`
        : usage
          ? ', применение'
          : reviews
            ? ', отзывы'
            : composition
              ? ', состав'
              : '';
  return svgDocument(`Academy Shop — Карточка товара${stateLabel}`, body);
}

function cartScreen(empty = false, quantity = 1, product = products[0]) {
  const cartCount = empty ? 0 : quantity;
  const unitPrice = Number(product.price.replace(/[^0-9]/g, ''));
  const subtotal = unitPrice * quantity;
  const total = `${subtotal.toLocaleString('ru-RU')} ₽`;
  const freeDeliveryLeft = Math.max(0, 8000 - subtotal);
  const progressWidth = Math.min(688, Math.max(36, Math.round((subtotal / 8000) * 688)));
  const body = [
    header({ active: '', cartCount }),
    crumb(['ГЛАВНАЯ', 'КОРЗИНА']),
    text(64, 252, 'КОРЗИНА', 38, { 'font-weight': 700 }),
    empty ? [
      rect(64, 310, 1312, 430, C.white, { stroke: C.line }),
      circle(720, 445, 52, C.soft),
      iconCart(720, 445, 0),
      text(720, 535, 'В КОРЗИНЕ НЕТ ТОВАРОВ', 24, { 'font-weight': 700, 'text-anchor': 'middle' }),
      text(720, 570, 'Вернитесь в каталог и добавьте подходящий уход.', 14, { fill: C.muted, 'text-anchor': 'middle' }),
      button(585, 618, 270, 'ВЕРНУТЬСЯ В КАТАЛОГ'),
      footer(),
    ].join('') : [
      text(64, 303, 'ТОВАР', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
      text(930, 303, 'КОЛИЧЕСТВО', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
      text(1180, 303, 'СУММА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
      line(64, 320, 1376, 320),
      rect(64, 348, 180, 180, C.soft),
      image(78, 362, 152, 152, images[product.key]),
      text(278, 384, `ACADEMIE • ${product.badge}`, 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
      multiline(278, 424, product.title, 18, 26, { 'font-weight': 700 }),
      text(278, 497, 'Удалить', 11, { fill: C.muted, 'text-decoration': 'underline' }),
      rect(914, 401, 148, 44, C.white, { stroke: C.ink }),
      text(940, 429, '−', 17, { 'font-weight': 700 }),
      text(988, 429, quantity, 14, { 'font-weight': 700, 'text-anchor': 'middle' }),
      text(1036, 429, '+', 17, { fill: quantity >= 3 ? C.line : C.ink, 'font-weight': 700 }),
      text(1180, 429, total, 21, { fill: C.red, 'font-weight': 700 }),
      line(64, 554, 1376, 554),
      rect(64, 594, 744, 158, C.soft),
      text(92, 629, freeDeliveryLeft ? `ДО БЕСПЛАТНОЙ ДОСТАВКИ: ${freeDeliveryLeft.toLocaleString('ru-RU')} ₽` : 'ДОСТУПНА БЕСПЛАТНАЯ ДОСТАВКА', 12, { fill: freeDeliveryLeft ? C.red : C.success, 'font-weight': 700, 'letter-spacing': 0.8 }),
      rect(92, 650, 688, 8, C.soft2),
      rect(92, 650, progressWidth, 8, freeDeliveryLeft ? C.red : C.success),
      text(92, 693, freeDeliveryLeft ? 'Добавьте товары, чтобы получить бесплатную доставку СДЭК.' : 'Заказ превышает 8 000 ₽ — доставка СДЭК будет бесплатной.', 13, { fill: C.muted }),
      text(92, 726, 'Условия Почты России: бесплатно от 12 000 ₽, 100% предоплата.', 12, { fill: C.muted }),
      rect(868, 594, 508, 238, C.white, { stroke: C.line }),
      text(900, 635, 'ИТОГО', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
      text(1344, 635, total, 22, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
      text(900, 681, 'Товары', 13, { fill: C.muted }),
      text(1344, 681, total, 13, { 'text-anchor': 'end' }),
      text(900, 712, 'Доставка', 13, { fill: C.muted }),
      text(1344, 712, 'рассчитаем далее', 13, { 'text-anchor': 'end' }),
      button(900, 754, 444, 'ПЕРЕЙТИ К ОФОРМЛЕНИЮ'),
      text(64, 815, 'ПРОДОЛЖИТЬ ПОКУПКИ  ←', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
      text(330, 815, product.key === 'antiAge' ? 'ДОБАВИТЬ МАСКУ В ЗАКАЗ  +' : 'СМОТРЕТЬ РЕКОМЕНДАЦИИ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    ].join(''),
  ].join('');
  return svgDocument(`Academy Shop — ${empty ? 'Пустая корзина' : `Корзина: ${product.short}, ${quantity} шт.`}`, body);
}

function input(x, y, width, label, placeholder, filled = false) {
  return `${text(x, y, label, 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 })}${rect(x, y + 12, width, 48, filled ? C.white : C.soft, { stroke: filled ? C.ink : C.line })}${text(x + 16, y + 43, placeholder, 13, { fill: filled ? C.ink : C.muted })}`;
}

function radio(x, y, checked, label, subtitle) {
  return `${rect(x, y, 294, 74, checked ? C.white : C.soft, { stroke: checked ? C.red : C.line, 'stroke-width': checked ? 2 : 1 })}${circle(x + 24, y + 26, 8, C.white, { stroke: checked ? C.red : C.muted, 'stroke-width': 1.5 })}${checked ? circle(x + 24, y + 26, 4, C.red) : ''}${text(x + 45, y + 27, label, 12, { 'font-weight': 700 })}${text(x + 45, y + 50, subtitle, 10, { fill: C.muted })}`;
}

function checkoutScreen(deliverySelected = false) {
  const body = [
    header({ cartCount: 1 }),
    crumb(['КОРЗИНА', 'ОФОРМЛЕНИЕ']),
    text(64, 248, 'ОФОРМЛЕНИЕ ЗАКАЗА', 34, { 'font-weight': 700 }),
    text(64, 282, deliverySelected ? 'Шаг 2 из 3 — доставка и оплата' : 'Шаг 1 из 3 — контактные данные', 12, { fill: C.muted }),
    rect(64, 306, 800, 5, C.soft2),
    rect(64, 306, deliverySelected ? 533 : 267, 5, C.red),
    text(64, 354, '01  КОНТАКТНЫЕ ДАННЫЕ', 12, { fill: deliverySelected ? C.muted : C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    input(64, 381, 370, 'ИМЯ', deliverySelected ? 'Александр' : 'Ваше имя', deliverySelected),
    input(456, 381, 408, 'ТЕЛЕФОН', deliverySelected ? '+7 900 000-00-00' : '+7 ___ ___-__-__', deliverySelected),
    input(64, 475, 800, 'EMAIL', deliverySelected ? 'example@mail.ru' : 'mail@example.ru', deliverySelected),
    text(64, 588, '02  СПОСОБ ДОСТАВКИ', 12, { fill: deliverySelected ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    radio(64, 614, deliverySelected, 'СДЭК', deliverySelected ? 'Бесплатно • до отделения' : '650 ₽ • бесплатно от 8 000 ₽'),
    radio(374, 614, false, 'ПОЧТА РОССИИ', '850 ₽ • бесплатно от 12 000 ₽'),
    radio(684, 614, false, 'EMS', '850 ₽ • курьером по России'),
    deliverySelected ? [
      input(64, 714, 800, 'ГОРОД / ПУНКТ ВЫДАЧИ', 'Москва, пункт СДЭК', true),
      text(64, 830, '03  СПОСОБ ОПЛАТЫ', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
      radio(64, 854, true, 'БАНКОВСКАЯ КАРТА', 'VISA • MasterCard • МИР'),
      radio(374, 854, false, 'ПРИ ПОЛУЧЕНИИ', 'Для доступных способов доставки'),
    ].join('') : [
      text(64, 730, 'Условия и сроки зависят от выбранной службы доставки.', 12, { fill: C.muted }),
      button(64, 784, 304, 'ПРОДОЛЖИТЬ'),
    ].join(''),
    rect(916, 344, 460, deliverySelected ? 552 : 430, C.white, { stroke: C.line }),
    text(948, 383, 'ВАШ ЗАКАЗ', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    rect(948, 414, 92, 92, C.soft),
    image(954, 420, 80, 80, images.antiAge),
    multiline(1058, 444, ['Soin Hydratant Anti-Age', '50 мл • 1 шт.'], 13, 20, { 'font-weight': 600 }),
    text(1344, 466, '13 215 ₽', 13, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    line(948, 536, 1344, 536),
    text(948, 573, 'Товары', 13, { fill: C.muted }),
    text(1344, 573, '13 215 ₽', 13, { 'text-anchor': 'end' }),
    text(948, 608, 'Доставка', 13, { fill: C.muted }),
    text(1344, 608, deliverySelected ? '0 ₽' : '—', 13, { 'text-anchor': 'end' }),
    line(948, 636, 1344, 636),
    text(948, 678, 'ИТОГО', 13, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(1344, 678, '13 215 ₽', 22, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    deliverySelected ? [
      rect(948, 718, 18, 18, C.red),
      text(957, 732, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
      multiline(978, 728, ['Я принимаю условия обработки данных', 'и правила оплаты заказа'], 11, 17, { fill: C.muted }),
      button(948, 790, 396, 'ОПЛАТИТЬ ЗАКАЗ'),
    ].join('') : '',
  ].join('');
  return svgDocument(`Academy Shop — Оформление заказа${deliverySelected ? ', доставка' : ''}`, body);
}

function checkoutPaymentScreen(consent = true, payment = 'card') {
  const cash = payment === 'cash';
  const body = [
    header({ cartCount: 1 }),
    crumb(['КОРЗИНА', 'ОФОРМЛЕНИЕ', 'ОПЛАТА']),
    text(64, 248, 'ОФОРМЛЕНИЕ ЗАКАЗА', 34, { 'font-weight': 700 }),
    text(64, 282, 'Шаг 3 из 3 — подтверждение и оплата', 12, { fill: C.muted }),
    rect(64, 306, 800, 5, C.red),
    text(64, 356, 'КОНТАКТЫ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    rect(64, 378, 800, 76, C.white, { stroke: C.line }),
    text(88, 410, 'Александр • +7 900 000-00-00 • example@mail.ru', 14, { 'font-weight': 600 }),
    text(88, 435, 'ИЗМЕНИТЬ', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    text(64, 500, 'ДОСТАВКА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    rect(64, 522, 800, 92, C.white, { stroke: C.line }),
    text(88, 555, 'СДЭК • пункт выдачи в Москве', 14, { 'font-weight': 700 }),
    text(88, 582, 'Бесплатно • срок зависит от службы доставки', 12, { fill: C.muted }),
    text(64, 664, 'СПОСОБ ОПЛАТЫ', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    radio(64, 690, !cash, 'БАНКОВСКАЯ КАРТА', 'VISA • MasterCard • МИР'),
    radio(374, 690, cash, 'ПРИ ПОЛУЧЕНИИ', 'Если доступно для выбранной доставки'),
    rect(64, 800, 18, 18, consent ? C.red : C.white, { stroke: consent ? C.red : C.muted }),
    consent ? text(73, 814, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
    text(94, 814, 'Принимаю правила оплаты и обработки персональных данных', 11, { fill: C.muted }),
    rect(916, 344, 460, 528, C.white, { stroke: C.line }),
    text(948, 383, 'ВАШ ЗАКАЗ', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    rect(948, 414, 92, 92, C.soft),
    image(954, 420, 80, 80, images.antiAge),
    multiline(1058, 444, ['Soin Hydratant Anti-Age', '50 мл • 1 шт.'], 13, 20, { 'font-weight': 600 }),
    text(1344, 466, '13 215 ₽', 13, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    line(948, 536, 1344, 536),
    text(948, 576, 'Товары', 13, { fill: C.muted }),
    text(1344, 576, '13 215 ₽', 13, { 'text-anchor': 'end' }),
    text(948, 612, 'Доставка', 13, { fill: C.muted }),
    text(1344, 612, '0 ₽', 13, { 'text-anchor': 'end' }),
    line(948, 644, 1344, 644),
    text(948, 686, 'ИТОГО', 13, { 'font-weight': 700, 'letter-spacing': 1 }),
    text(1344, 686, '13 215 ₽', 22, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    consent ? button(948, 752, 396, cash ? 'ПОДТВЕРДИТЬ ЗАКАЗ' : 'ОПЛАТИТЬ ЗАКАЗ') : `<g opacity="0.35">${button(948, 752, 396, 'ПРИМИТЕ УСЛОВИЯ')}</g>`,
    text(1146, 830, 'Демо: платёж не создаётся', 10, { fill: C.muted, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument(`Academy Shop — Оформление заказа, ${cash ? 'оплата при получении' : 'оплата картой'}${consent ? '' : ', согласие выключено'}`, body);
}

function checkoutPostScreen() {
  const body = [
    header({ cartCount: 1 }),
    crumb(['КОРЗИНА', 'ОФОРМЛЕНИЕ', 'ПОЧТА РОССИИ']),
    text(64, 248, 'ДОСТАВКА • ПОЧТА РОССИИ', 34, { 'font-weight': 700 }),
    text(64, 282, '100% предоплата • 850 ₽ • бесплатно от 12 000 ₽', 12, { fill: C.muted }),
    radio(64, 330, false, 'СДЭК', 'До пункта выдачи'),
    radio(374, 330, true, 'ПОЧТА РОССИИ', 'В отделение Почты России'),
    radio(684, 330, false, 'EMS', 'Курьером до двери'),
    input(64, 450, 390, 'ИНДЕКС', '101000', true),
    input(474, 450, 390, 'ГОРОД', 'Москва', true),
    input(64, 548, 800, 'АДРЕС', 'ул. Тверская, 12, кв. 24', true),
    rect(64, 660, 800, 98, '#F8ECE9', { stroke: C.red }),
    text(88, 698, 'ВАЖНО', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(88, 728, ['Для Почты России требуется 100% предоплата.', 'Бесплатная доставка действует от суммы заказа 12 000 ₽.'], 12, 20, { fill: C.muted }),
    button(64, 802, 304, 'ПРОДОЛЖИТЬ'),
    rect(916, 344, 460, 430, C.white, { stroke: C.line }),
    text(948, 384, 'ВАШ ЗАКАЗ', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(948, 440, 'Товары', 13, { fill: C.muted }),
    text(1344, 440, '13 215 ₽', 13, { 'text-anchor': 'end' }),
    text(948, 480, 'Доставка', 13, { fill: C.muted }),
    text(1344, 480, '0 ₽', 13, { 'text-anchor': 'end' }),
    text(948, 514, 'Порог 12 000 ₽ достигнут', 11, { fill: C.success, 'font-weight': 700 }),
    line(948, 548, 1344, 548),
    text(948, 596, 'ИТОГО', 13, { 'font-weight': 700 }),
    text(1344, 596, '13 215 ₽', 22, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    text(948, 656, 'ОПЛАТА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(948, 692, 'Банковская карта • предоплата', 13, { 'font-weight': 700 }),
  ].join('');
  return svgDocument('Academy Shop — Checkout, Почта России', body);
}

function successScreen() {
  const body = [
    header({ cartCount: 0 }),
    rect(0, 151, W, 849, C.paper),
    circle(720, 314, 56, C.success),
    text(720, 334, '✓', 52, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(720, 429, 'ЗАКАЗ ПРИНЯТ', 42, { 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': -0.8 }),
    text(720, 470, 'Спасибо! Информация о заказе отправлена на указанный email.', 15, { fill: C.muted, 'text-anchor': 'middle' }),
    rect(448, 522, 544, 148, C.white, { stroke: C.line }),
    text(480, 560, 'ДЕМО-ЗАКАЗ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(960, 560, 'AS-1048', 15, { 'font-weight': 700, 'text-anchor': 'end' }),
    text(480, 600, 'ДОСТАВКА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(960, 600, 'СДЭК • пункт выдачи', 13, { 'font-weight': 600, 'text-anchor': 'end' }),
    text(480, 640, 'СУММА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(960, 640, '13 215 ₽', 18, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    button(524, 724, 246, 'ВЕРНУТЬСЯ В КАТАЛОГ'),
    button(786, 724, 176, 'НА ГЛАВНУЮ', 'secondary'),
    text(720, 820, 'Экран демонстрационный: заказ и оплата не создаются.', 11, { fill: C.muted, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument('Academy Shop — Заказ принят', body);
}

function deliveryScreen() {
  const body = [
    header({ active: 'ДОСТАВКА И ОПЛАТА' }),
    crumb(['ГЛАВНАЯ', 'ДОСТАВКА И ОПЛАТА']),
    text(64, 246, 'ДОСТАВКА И ОПЛАТА', 38, { 'font-weight': 700 }),
    text(64, 278, 'Условия сохранены по текущей публичной странице Academy Shop.', 13, { fill: C.muted }),
    text(64, 338, 'ДОСТАВКА', 20, { 'font-weight': 700, 'letter-spacing': 0.5 }),
    ...[
      ['СДЭК', '650 ₽', 'Бесплатно от 8 000 ₽', ['До удобного отделения', 'Срок зависит от службы']],
      ['ПОЧТА РОССИИ', '850 ₽', 'Бесплатно от 12 000 ₽', ['100% предоплата', 'По всей территории РФ']],
      ['EMS ПО РОССИИ', '850 ₽', 'Без бесплатного порога', ['Курьерская доставка', '100% предоплата']],
    ].map(([title, price, free, notes], index) => {
      const x = 64 + index * 430;
      return `${rect(x, 372, 402, 198, C.white, { stroke: C.line })}${rect(x, 372, 402, 6, index === 0 ? C.red : C.ink)}${text(x + 24, 416, title, 13, { 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 24, 461, price, 26, { fill: C.red, 'font-weight': 700 })}${text(x + 24, 491, free, 12, { fill: C.success, 'font-weight': 700 })}${text(x + 24, 526, `• ${notes[0]}`, 12, { fill: C.muted })}${text(x + 24, 549, `• ${notes[1]}`, 12, { fill: C.muted })}`;
    }),
    text(64, 632, 'ОПЛАТА', 20, { 'font-weight': 700, 'letter-spacing': 0.5 }),
    rect(64, 666, 620, 184, C.white, { stroke: C.line }),
    text(92, 708, 'ОНЛАЙН БАНКОВСКОЙ КАРТОЙ', 13, { 'font-weight': 700, 'letter-spacing': 0.8 }),
    text(92, 748, 'VISA', 22, { 'font-weight': 700 }),
    text(184, 748, 'MasterCard', 20, { 'font-weight': 700 }),
    text(344, 748, 'МИР', 22, { fill: C.success, 'font-weight': 700 }),
    text(92, 790, 'Также на странице указана система Яндекс.Деньги.', 12, { fill: C.muted }),
    text(92, 821, 'Возврат средств при отсутствии товара — в течение 3 рабочих дней.', 12, { fill: C.muted }),
    rect(716, 666, 660, 184, C.soft),
    text(748, 708, 'ВАЖНО ПЕРЕД ОПЛАТОЙ', 13, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    multiline(748, 751, ['Стоимость и минимальная сумма заказа могут быть уточнены', 'менеджером. Сроки зависят от выбранной службы доставки.'], 14, 24, { fill: C.muted }),
    button(748, 794, 246, 'ПЕРЕЙТИ В КАТАЛОГ'),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Доставка и оплата', body);
}

function contactsScreen(filled = false) {
  const body = [
    header({ active: 'КОНТАКТЫ' }),
    crumb(['ГЛАВНАЯ', 'КОНТАКТЫ']),
    text(64, 248, 'КОНТАКТЫ', 38, { 'font-weight': 700 }),
    text(64, 280, 'Поможем с выбором ухода, заказом и доставкой.', 13, { fill: C.muted }),
    ...[
      ['WHATSAPP', '+7 903 509-55-35', 'Контакт с публичной страницы магазина'],
      ['ОБРАТНАЯ СВЯЗЬ', 'Форма на сайте', 'Вопрос о подборе, заказе или доставке'],
      ['ДОСТАВКА', 'По всей территории РФ', 'СДЭК • Почта России • EMS'],
    ].map(([label, value, note], index) => {
      const x = 64 + index * 438;
      return `${rect(x, 332, 408, 142, C.white, { stroke: C.line })}${text(x + 24, 370, label, 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 24, 410, value, 17, { 'font-weight': 700 })}${text(x + 24, 444, note, 12, { fill: C.muted })}`;
    }),
    rect(64, 520, 640, 328, C.soft),
    text(96, 566, 'ОНЛАЙН-МАГАЗИН', 11, { 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(96, 612, ['Academy Shop', 'Профессиональная косметика Académie', 'с доставкой по России.'], 18, 30, { 'font-weight': 600 }),
    rect(340, 598, 320, 206, C.soft2),
    line(370, 628, 630, 772, C.white, 8),
    line(610, 620, 390, 790, C.white, 8),
    circle(506, 694, 18, C.red),
    rect(752, 520, 624, 328, C.white, { stroke: C.line }),
    text(784, 566, 'НАПИШИТЕ НАМ', 20, { 'font-weight': 700 }),
    input(784, 598, 270, 'ИМЯ', filled ? 'Александр' : 'Ваше имя', filled),
    input(1074, 598, 270, 'EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
    input(784, 692, 560, 'СООБЩЕНИЕ', filled ? 'Помогите подобрать уход для чувствительной кожи' : 'Опишите вопрос', filled),
    button(784, 792, 220, 'ОТПРАВИТЬ'),
    footer(),
  ].join('');
  return svgDocument(`Academy Shop — Контакты${filled ? ', форма заполнена' : ''}`, body);
}

function aboutScreen() {
  const body = [
    header({}),
    rect(0, 151, W, 318, '#ECEAE4'),
    text(64, 218, 'EST. 1926 • PARIS', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    multiline(64, 282, ['НАУКА НА СЛУЖБЕ', 'ВАШЕЙ КРАСОТЫ'], 44, 52, { 'font-weight': 700 }),
    multiline(64, 406, ['Почти столетие французской экспертизы.', 'Научный подход и профессиональные формулы для вашей кожи.'], 14, 23, { fill: C.muted }),
    image(900, 178, 360, 270, images.serum),
    text(64, 540, 'НАСЛЕДИЕ И МАСТЕРСТВО', 22, { 'font-weight': 700 }),
    multiline(64, 582, ['История Académie начинается в Париже в 1926 году.', 'Сегодня бренд объединяет лабораторные исследования,', 'профессиональную практику и культуру домашнего ухода.'], 14, 24, { fill: C.muted }),
    rect(700, 526, 676, 174, C.ink),
    text(744, 574, 'ЛАБОРАТОРИЯ ИННОВАЦИЙ', 13, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1 }),
    text(744, 632, '98+', 42, { fill: C.white, 'font-weight': 700 }),
    text(842, 632, 'ЛЕТ ЭКСПЕРТИЗЫ', 11, { fill: '#C9C6C0', 'font-weight': 700, 'letter-spacing': 1 }),
    text(1050, 632, '100%', 42, { fill: C.white, 'font-weight': 700 }),
    text(1180, 632, 'КОНТРОЛЬ КАЧЕСТВА', 11, { fill: '#C9C6C0', 'font-weight': 700, 'letter-spacing': 1 }),
    text(64, 760, 'НАШИ ЦЕННОСТИ', 18, { 'font-weight': 700 }),
    ...[
      ['ЧИСТАЯ НАУКА', 'Исследования и доказательный подход'],
      ['ПРЕЕМСТВЕННОСТЬ', 'Опыт профессионального сообщества'],
      ['БЕЗОПАСНОСТЬ', 'Контроль формул и компонентов'],
      ['ВИДИМЫЙ ЭФФЕКТ', 'Результат и комфорт применения'],
    ].map(([title, copy], index) => `${rect(64 + index * 328, 798, 304, 92, C.white, { stroke: C.line })}${text(84 + index * 328, 832, title, 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(84 + index * 328, 860, copy, 11, { fill: C.muted })}`).join(''),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — О магазине', body);
}

function blogScreen() {
  const articles = [
    ['КАК СОБРАТЬ БАЗОВЫЙ УХОД', 'Очищение, сыворотка и крем без лишних шагов.', images.toner],
    ['КИСЛОТЫ И ВОССТАНОВЛЕНИЕ', 'Как сочетать активы и поддерживать защитный барьер.', images.multi],
    ['УХОД ЗА КОЖЕЙ ЛЕТОМ', 'Увлажнение, SPF и мягкие текстуры.', images.radiance],
  ];
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'БЛОГ']),
    text(64, 248, 'ЖУРНАЛ', 38, { 'font-weight': 700 }),
    text(64, 280, 'Практические материалы о профессиональном домашнем уходе.', 13, { fill: C.muted }),
    text(1376, 280, 'АРХИВ МАТЕРИАЛОВ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'end' }),
    rect(64, 330, 1312, 220, C.ink),
    text(96, 374, 'ВЫБОР РЕДАКЦИИ', 10, { fill: '#D8D4CC', 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(96, 430, ['СЕКРЕТЫ ПРОФЕССИОНАЛЬНОГО УХОДА:', 'НАУКА В КАЖДОМ ФЛАКОНЕ'], 28, 36, { fill: C.white, 'font-weight': 700 }),
    text(96, 514, 'ЧИТАТЬ МАТЕРИАЛ  →', 10, { fill: '#F0CFC9', 'font-weight': 700, 'letter-spacing': 0.8 }),
    image(1030, 344, 300, 190, images.serum),
    ...articles.map(([title, copy, src], index) => {
      const x = 64 + index * 438;
      return `${rect(x, 600, 408, 286, C.white, { stroke: C.line })}${rect(x, 600, 408, 148, C.soft)}${image(x + 116, 608, 176, 134, src)}${text(x + 22, 786, title, 15, { 'font-weight': 700 })}${multiline(x + 22, 816, wrapWords(copy, 46), 12, 18, { fill: C.muted })}${text(x + 22, 868, 'ЧИТАТЬ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Блог', body);
}

function articleScreen() {
  const body = [
    header({}),
    crumb(['БЛОГ', 'ПРОФЕССИОНАЛЬНЫЙ УХОД']),
    text(64, 238, 'УХОД • 8 МИНУТ', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.2 }),
    multiline(64, 294, ['СЕКРЕТЫ ПРОФЕССИОНАЛЬНОГО УХОДА:', 'НАУКА В КАЖДОМ ФЛАКОНЕ'], 38, 46, { 'font-weight': 700 }),
    text(64, 406, 'Как выстроить понятную систему ухода и выбирать активы под задачу кожи.', 15, { fill: C.muted }),
    rect(64, 454, 620, 332, C.soft),
    image(150, 476, 448, 288, images.serum),
    text(748, 474, '01  НАЧНИТЕ С ЗАДАЧИ', 13, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(748, 516, ['Сначала определите состояние кожи и желаемый результат.', 'Тип продукта — второй шаг: он помогает выбрать комфортный', 'формат, но не заменяет понимание потребности.'], 15, 25, { fill: C.muted }),
    text(748, 632, '02  СОБЕРИТЕ БАЗУ', 13, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(748, 674, ['Мягкое очищение, целевая сыворотка и крем закрывают', 'большинство ежедневных сценариев. Новые активы вводите', 'последовательно и оценивайте реакцию кожи.'], 15, 25, { fill: C.muted }),
    text(748, 798, 'СМОТРЕТЬ ПОДХОДЯЩИЕ СРЕДСТВА  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    text(64, 858, 'Следующий материал: как читать карточку продукта', 12, { fill: C.muted }),
    text(1120, 858, 'ДЕМО ССЫЛКИ 404  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Статья', body);
}

function blogArchiveScreen() {
  const articles = [
    ['26.07.2021', 'ПОДАРОК К ЗАКАЗУ', 'Как собрать уход и получить дополнительный продукт.'],
    ['22.04.2021', 'БЕСПЛАТНАЯ ДОСТАВКА', 'Условия СДЭК и пороги бесплатного получения.'],
    ['10.04.2021', 'УХОД ЗА ВОЗРАСТНОЙ КОЖЕЙ', 'Последовательность домашнего anti-age протокола.'],
    ['13.03.2021', 'КОМПЛЕКСНЫЙ УХОД', 'Как сочетать очищение, сыворотку и крем.'],
    ['06.02.2021', 'КАК ЧИТАТЬ СОСТАВ', 'На что смотреть в карточке профессионального продукта.'],
    ['21.08.2020', 'ACADEMIE MEN', 'Базовый уход за кожей лица для мужчин.'],
  ];
  const body = [
    header({}),
    crumb(['БЛОГ', 'АРХИВ']),
    text(64, 248, 'АРХИВ МАТЕРИАЛОВ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Статьи о подборе ухода, продукте и сервисе магазина.', 13, { fill: C.muted }),
    text(1376, 280, '← ВЕРНУТЬСЯ В БЛОГ', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'end' }),
    ...articles.map(([date, title, copy], index) => {
      const x = 64 + (index % 3) * 438;
      const y = 330 + Math.floor(index / 3) * 270;
      return [
        rect(x, y, 408, 238, C.white, { stroke: C.line }),
        rect(x, y, 8, 238, index % 2 ? C.ink : C.red),
        text(x + 28, y + 38, date, 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
        text(x + 28, y + 82, title, 16, { 'font-weight': 700 }),
        multiline(x + 28, y + 120, wrapWords(copy, 46), 12, 19, { fill: C.muted }),
        text(x + 28, y + 205, 'ЧИТАТЬ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
      ].join('');
    }),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Архив блога', body);
}

function newsletterScreen(mode = 'default') {
  const filled = mode === 'filled';
  const success = mode === 'success';
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'РАССЫЛКИ']),
    rect(64, 224, 1312, 584, C.white, { stroke: C.line }),
    rect(64, 224, 520, 584, C.ink),
    text(104, 282, 'ACADEMIE LETTER', 11, { fill: '#D9D4CC', 'font-weight': 700, 'letter-spacing': 1.4 }),
    multiline(104, 352, ['НОВЫЕ ФОРМУЛЫ,', 'УХОД И СЕРВИС —', 'В ОДНОМ ПИСЬМЕ.'], 34, 44, { fill: C.white, 'font-weight': 700 }),
    multiline(104, 520, ['Редакционная подборка без лишних сообщений.', 'Подписку можно отменить в любой момент.'], 14, 24, { fill: '#C9C4BC' }),
    image(176, 606, 300, 166, images.radiance),
    success ? [
      circle(980, 388, 44, C.success),
      text(980, 400, '✓', 30, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
      text(980, 482, 'ВЫ ПОДПИСАНЫ', 30, { 'font-weight': 700, 'text-anchor': 'middle' }),
      multiline(980, 530, ['Подтверждение отправлено на alexander@example.ru.', 'Это демонстрационный сценарий: данные никуда не уходят.'], 13, 22, { fill: C.muted, 'text-anchor': 'middle' }),
      button(820, 628, 320, 'ВЕРНУТЬСЯ НА ГЛАВНУЮ'),
    ].join('') : [
      text(660, 316, 'ПОДПИСАТЬСЯ НА РАССЫЛКУ', 28, { 'font-weight': 700 }),
      multiline(660, 358, ['Получайте материалы об уходе, новых линиях', 'и условиях покупки в Academy Shop.'], 14, 23, { fill: C.muted }),
      input(660, 448, 628, 'ИМЯ', filled ? 'Александр' : 'Ваше имя', filled),
      input(660, 548, 628, 'EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
      rect(660, 658, 18, 18, filled ? C.red : C.white, { stroke: filled ? C.red : C.muted }),
      filled ? text(669, 672, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
      text(692, 672, 'Согласен получать письма и принимаю политику конфиденциальности', 12, { fill: C.muted }),
      button(660, 714, 320, 'ПОДПИСАТЬСЯ'),
    ].join(''),
    footer(),
  ].join('');
  return svgDocument(`Academy Shop — Рассылки${filled ? ', данные заполнены' : ''}${success ? ', подписка оформлена' : ''}`, body);
}

function productReviewScreen(mode = 'default') {
  const filled = mode === 'filled';
  const success = mode === 'success';
  const body = [
    header({}),
    crumb(['КАТАЛОГ', 'SOIN HYDRATANT', 'ОТЗЫВ']),
    text(64, 248, success ? 'ОТЗЫВ ПРИНЯТ' : 'ОСТАВИТЬ ОТЗЫВ', 36, { 'font-weight': 700 }),
    text(64, 280, success ? 'Спасибо — отзыв появится после демонстрационной модерации.' : 'Поделитесь впечатлением о продукте и результате использования.', 13, { fill: C.muted }),
    rect(64, 330, 410, 430, C.soft),
    image(118, 362, 302, 264, images.antiAge),
    text(96, 674, 'ACADEMIE • YOUTH REPAIR', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(96, 710, ['SOIN HYDRATANT', 'ANTI-AGE, 50 МЛ'], 18, 25, { 'font-weight': 700 }),
    success ? [
      rect(530, 330, 846, 430, C.white, { stroke: C.line }),
      circle(953, 454, 48, C.success),
      text(953, 467, '✓', 34, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
      text(953, 558, 'СПАСИБО ЗА ОБРАТНУЮ СВЯЗЬ', 24, { 'font-weight': 700, 'text-anchor': 'middle' }),
      multiline(953, 604, ['Оценка: 5 из 5. Отзыв сохранён только внутри прототипа.', 'Вернитесь к карточке товара, чтобы продолжить сценарий.'], 13, 22, { fill: C.muted, 'text-anchor': 'middle' }),
      button(793, 676, 320, 'К ОТЗЫВАМ О ТОВАРЕ'),
    ].join('') : [
      text(530, 352, 'ВАША ОЦЕНКА', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
      text(530, 398, filled ? '★ ★ ★ ★ ★' : '☆ ☆ ☆ ☆ ☆', 28, { fill: filled ? C.red : C.muted, 'letter-spacing': 4 }),
      input(530, 438, 402, 'ИМЯ', filled ? 'Александр' : 'Ваше имя', filled),
      input(954, 438, 402, 'EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
      text(530, 548, 'ОТЗЫВ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
      rect(530, 566, 826, 116, filled ? C.white : C.soft, { stroke: filled ? C.red : C.line }),
      multiline(550, 596, filled ? ['Комфортная текстура и заметное увлажнение.', 'Средство хорошо подошло для ежедневного ухода.'] : ['Расскажите о текстуре, применении и результате.'], 13, 22, { fill: filled ? C.ink : C.muted }),
      button(530, 714, 300, 'ОТПРАВИТЬ ОТЗЫВ'),
      button(846, 714, 210, 'ОТМЕНИТЬ', 'secondary'),
    ].join(''),
  ].join('');
  return svgDocument(`Academy Shop — Отзыв о товаре${filled ? ', данные заполнены' : ''}${success ? ', отправлен' : ''}`, body);
}

function faqScreen(openIndex = -1) {
  const questions = [
    ['Как подобрать продукт по типу кожи?', 'Начните с задачи кожи, затем уточните линию и формат продукта.'],
    ['Как узнать стоимость доставки?', 'СДЭК — 650 ₽ и бесплатно от 8 000 ₽; другие условия указаны на странице доставки.'],
    ['Можно ли изменить заказ после оформления?', 'Свяжитесь с менеджером до передачи заказа в службу доставки.'],
    ['Как вернуть средства при отсутствии товара?', 'На публичной странице указан срок возврата до 3 рабочих дней.'],
    ['Где посмотреть историю заказов?', 'После входа откройте личный кабинет и раздел «Мои заказы».'],
  ];
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'FAQ']),
    text(64, 248, 'ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Продукция, оформление, доставка и личный кабинет.', 13, { fill: C.muted }),
    text(1376, 280, 'РАСКРЫТЬ ВСЕ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'end' }),
    ...questions.map(([question, answer], index) => {
      const y = 334 + index * 108;
      const open = index === openIndex;
      return `${rect(64, y, 1312, open ? 96 : 74, open ? C.soft : C.white, { stroke: C.line })}${text(88, y + 31, question, 15, { 'font-weight': 700 })}${text(1344, y + 33, open ? '−' : '+', 20, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' })}${open ? text(88, y + 66, answer, 12, { fill: C.muted }) : ''}`;
    }),
    rect(64, 886, 1312, 58, C.ink),
    text(88, 922, 'НЕ НАШЛИ ОТВЕТ? ПЕРЕЙДИТЕ В КОНТАКТЫ', 11, { fill: C.white, 'font-weight': 700, 'letter-spacing': 0.8 }),
  ].join('');
  return svgDocument(`Academy Shop — FAQ${openIndex >= 0 ? `, ответ ${openIndex + 1}` : ''}`, body);
}

function registrationScreen(mode = 'default') {
  const consent = mode === true || mode === 'consent' || mode === 'filled-consent';
  const filled = mode === 'filled' || mode === 'filled-consent';
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'РЕГИСТРАЦИЯ']),
    text(64, 248, 'СОЗДАТЬ АККАУНТ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Сохраните данные для более быстрого оформления заказов.', 13, { fill: C.muted }),
    input(64, 346, 420, 'ИМЯ', filled ? 'Александр' : 'Ваше имя', filled),
    input(508, 346, 420, 'EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
    input(64, 442, 420, 'ТЕЛЕФОН', filled ? '+7 900 000-00-00' : '+7 ___ ___-__-__', filled),
    input(508, 442, 420, 'ПАРОЛЬ', filled ? '••••••••' : 'Не менее 8 символов', filled),
    rect(64, 548, 18, 18, consent ? C.red : C.white, { stroke: consent ? C.red : C.muted }),
    consent ? text(73, 562, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
    text(96, 562, 'Согласен с политикой конфиденциальности и обработкой данных', 12, { fill: C.muted }),
    button(64, 608, 310, 'ЗАРЕГИСТРИРОВАТЬСЯ'),
    text(64, 688, 'Уже есть аккаунт?', 13, { fill: C.muted }),
    text(220, 688, 'ВОЙТИ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(1010, 322, 366, 430, C.soft),
    image(1060, 360, 266, 260, images.radiance),
    text(1046, 682, 'ПЕРСОНАЛЬНАЯ ИСТОРИЯ ЗАКАЗОВ', 11, { 'font-weight': 700, 'letter-spacing': 0.7 }),
    text(1046, 714, 'И рекомендации на основе покупок', 12, { fill: C.muted }),
    footer(),
  ].join('');
  return svgDocument(`Academy Shop — Регистрация${filled ? ', данные заполнены' : ''}${consent ? ', согласие включено' : ''}`, body);
}

function forgotPasswordScreen(filled = false) {
  const body = [
    header({}),
    rect(0, 151, W, 849, C.soft),
    rect(420, 274, 600, 430, C.white, { stroke: C.line, filter: 'url(#softShadow)' }),
    text(720, 348, 'ВОССТАНОВЛЕНИЕ ПАРОЛЯ', 28, { 'font-weight': 700, 'text-anchor': 'middle' }),
    multiline(720, 394, ['Укажите email, который использовали при регистрации.', 'Мы отправим ссылку для создания нового пароля.'], 13, 21, { fill: C.muted, 'text-anchor': 'middle' }),
    input(480, 476, 480, 'EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
    button(480, 580, 480, 'ОТПРАВИТЬ ССЫЛКУ'),
    text(720, 662, 'ВЕРНУТЬСЯ К АВТОРИЗАЦИИ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument(`Academy Shop — Восстановление пароля${filled ? ', email заполнен' : ''}`, body);
}

function accountScreen() {
  const body = [
    header({}),
    text(64, 226, 'ДОБРО ПОЖАЛОВАТЬ, АЛЕКСАНДР', 34, { 'font-weight': 700 }),
    text(64, 260, 'Личный кабинет и управление покупками.', 13, { fill: C.muted }),
    rect(64, 310, 220, 530, C.white, { stroke: C.line }),
    ...['ОБЗОР', 'МОИ ЗАКАЗЫ', 'ПЕРСОНАЛЬНЫЕ ДАННЫЕ', 'АДРЕСА ДОСТАВКИ', 'НАСТРОЙКИ'].map((item, index) => text(88, 356 + index * 52, item, 10, { fill: index === 0 ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 0.8 })).join(''),
    line(88, 640, 260, 640),
    text(88, 686, 'ВЫЙТИ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(320, 310, 488, 140, C.ink),
    text(352, 350, 'СТАТУС УЧАСТНИКА', 10, { fill: '#CFCBC4', 'font-weight': 700, 'letter-spacing': 1 }),
    text(352, 402, 'PRIVILÈGE PLATINUM', 24, { fill: C.white, 'font-weight': 700 }),
    rect(836, 310, 540, 140, C.white, { stroke: C.line }),
    text(868, 350, 'НАКОПЛЕННЫЕ БАЛЛЫ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(868, 406, '4 850 Б', 32, { fill: C.red, 'font-weight': 700 }),
    text(320, 512, 'НЕДАВНИЕ ПОКУПКИ', 18, { 'font-weight': 700 }),
    ...[
      ['#AC-89021', '14 октября 2025', 'ДОСТАВЛЕНО', '12 400 ₽'],
      ['#AC-88745', '22 сентября 2025', 'ДОСТАВЛЕНО', '8 150 ₽'],
      ['#AC-88312', '05 сентября 2025', 'ОТМЕНЕНО', '4 200 ₽'],
    ].map((row, index) => {
      const y = 558 + index * 64;
      return `${line(320, y - 20, 1376, y - 20)}${text(320, y + 14, row[0], 13, { 'font-weight': 700 })}${text(560, y + 14, row[1], 12, { fill: C.muted })}${rect(850, y - 8, 116, 26, row[2] === 'ОТМЕНЕНО' ? C.soft2 : C.ink)}${text(908, y + 10, row[2], 9, { fill: row[2] === 'ОТМЕНЕНО' ? C.ink : C.white, 'font-weight': 700, 'text-anchor': 'middle' })}${text(1376, y + 14, row[3], 13, { 'font-weight': 700, 'text-anchor': 'end' })}`;
    }),
    text(320, 754, 'РЕКОМЕНДОВАНО ДЛЯ ВАС', 18, { 'font-weight': 700 }),
    ...[products[3], products[4], products[1]].map((product, index) => {
      const x = 320 + index * 350;
      const y = 780;
      return [
        rect(x, y, 320, 180, C.white, { stroke: C.line }),
        rect(x + 16, y + 16, 122, 122, C.soft),
        image(x + 24, y + 22, 106, 110, images[product.key]),
        multiline(x + 158, y + 42, product.title, 13, 19, { 'font-weight': 600 }),
        text(x + 158, y + 100, product.price, 16, { fill: C.red, 'font-weight': 700 }),
        text(x + 158, y + 142, 'СМОТРЕТЬ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.7 }),
      ].join('');
    }),
  ].join('');
  return svgDocument('Academy Shop — Личный кабинет', body);
}

function ordersScreen() {
  const rows = [
    ['#AC-89021', '14.10.2025', 'ДОСТАВЛЕНО', 'СДЭК', '12 400 ₽'],
    ['#AC-88745', '22.09.2025', 'ДОСТАВЛЕНО', 'ПОЧТА РОССИИ', '8 150 ₽'],
    ['#AC-88312', '05.09.2025', 'ОТМЕНЕНО', 'СДЭК', '4 200 ₽'],
    ['#AC-87804', '11.08.2025', 'ДОСТАВЛЕНО', 'EMS', '17 388 ₽'],
  ];
  const body = [
    header({}),
    crumb(['ЛИЧНЫЙ КАБИНЕТ', 'МОИ ЗАКАЗЫ']),
    text(64, 248, 'МОИ ЗАКАЗЫ', 36, { 'font-weight': 700 }),
    text(64, 280, 'История покупок и статусы доставки.', 13, { fill: C.muted }),
    rect(64, 330, 1312, 54, C.ink),
    ...[['ЗАКАЗ', 88], ['ДАТА', 280], ['СТАТУС', 480], ['ДОСТАВКА', 730], ['СУММА', 1328]].map(([label, x]) => text(x, 363, label, 10, { fill: C.white, 'font-weight': 700, 'letter-spacing': 0.8 })).join(''),
    ...rows.map((row, index) => {
      const y = 384 + index * 94;
      return `${rect(64, y, 1312, 94, index % 2 ? C.soft : C.white, { stroke: C.line })}${text(88, y + 42, row[0], 14, { fill: C.red, 'font-weight': 700 })}${text(280, y + 42, row[1], 13)}${text(480, y + 42, row[2], 11, { 'font-weight': 700 })}${text(730, y + 42, row[3], 12, { fill: C.muted })}${text(1328, y + 42, row[4], 14, { 'font-weight': 700, 'text-anchor': 'end' })}${text(88, y + 70, 'ОТКРЫТЬ ЗАКАЗ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
    button(64, 812, 240, 'ВЕРНУТЬСЯ В КАБИНЕТ', 'secondary'),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Мои заказы', body);
}

function orderDetailScreen() {
  const body = [
    header({}),
    crumb(['МОИ ЗАКАЗЫ', '#AC-89021']),
    text(64, 248, 'ЗАКАЗ #AC-89021', 36, { 'font-weight': 700 }),
    rect(1110, 218, 266, 52, C.success),
    text(1243, 251, 'ДОСТАВЛЕНО', 11, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1, 'text-anchor': 'middle' }),
    rect(64, 320, 820, 250, C.white, { stroke: C.line }),
    rect(88, 348, 156, 156, C.soft),
    image(98, 358, 136, 136, images.antiAge),
    text(276, 382, 'ACADEMIE • YOUTH REPAIR', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(276, 424, ['Soin Hydratant Anti-Age', '50 мл • 1 шт.'], 18, 27, { 'font-weight': 700 }),
    text(276, 498, '13 215 ₽', 18, { fill: C.red, 'font-weight': 700 }),
    rect(920, 320, 456, 250, C.soft),
    text(952, 360, 'ДОСТАВКА', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(952, 397, 'СДЭК • пункт выдачи', 15, { 'font-weight': 700 }),
    text(952, 432, 'Получен 18 октября 2025', 12, { fill: C.muted }),
    text(952, 486, 'ИТОГО', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(1344, 514, '13 215 ₽', 24, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    text(64, 646, 'СТАТУС ЗАКАЗА', 16, { 'font-weight': 700 }),
    line(88, 706, 1280, 706, C.soft2, 6),
    line(88, 706, 1280, 706, C.success, 6),
    ...['ПРИНЯТ', 'ОПЛАЧЕН', 'ПЕРЕДАН СДЭК', 'ДОСТАВЛЕН'].map((item, index) => `${circle(88 + index * 397, 706, 13, C.success)}${text(88 + index * 397, 750, item, 10, { 'font-weight': 700, 'letter-spacing': 0.7, 'text-anchor': 'middle' })}`).join(''),
    button(64, 824, 242, 'ПОВТОРИТЬ ЗАКАЗ'),
    button(324, 824, 220, 'НАЗАД К ЗАКАЗАМ', 'secondary'),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Детали заказа', body);
}

function notFoundScreen() {
  const body = [
    header({}),
    rect(0, 151, W, 849, C.paper),
    text(720, 390, '404', 170, { fill: C.soft2, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(720, 492, 'СТРАНИЦА НЕ НАЙДЕНА', 34, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' }),
    multiline(720, 542, ['Возможно, адрес изменился или страница была удалена.', 'Вернитесь на главную или продолжите покупки в каталоге.'], 14, 23, { fill: C.muted, 'text-anchor': 'middle' }),
    button(492, 626, 216, 'НА ГЛАВНУЮ'),
    button(730, 626, 216, 'В КАТАЛОГ', 'secondary'),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — 404', body);
}

function loginScreen(filled = false) {
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'АВТОРИЗАЦИЯ']),
    rect(0, 151, 720, 849, C.soft),
    text(64, 282, 'АВТОРИЗАЦИЯ', 38, { 'font-weight': 700 }),
    multiline(64, 337, ['Войдите, чтобы видеть историю заказов', 'и быстрее оформлять повторные покупки.'], 15, 24, { fill: C.muted }),
    input(64, 420, 528, 'ЛОГИН ИЛИ EMAIL', filled ? 'alexander@example.ru' : 'mail@example.ru', filled),
    input(64, 520, 528, 'ПАРОЛЬ', '••••••••', filled),
    button(64, 626, 252, 'ВОЙТИ'),
    text(344, 654, 'ЗАБЫЛИ ПАРОЛЬ?', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
    line(64, 716, 592, 716),
    text(64, 757, 'Нет аккаунта?', 13, { fill: C.muted }),
    button(64, 782, 252, 'ЗАРЕГИСТРИРОВАТЬСЯ', 'secondary'),
    rect(720, 151, 720, 849, C.white),
    text(790, 290, 'ПРОФЕССИОНАЛЬНЫЙ УХОД', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.5 }),
    multiline(790, 354, ['ВАШИ ИЗБРАННЫЕ', 'ФОРМУЛЫ — БЛИЖЕ.'], 38, 47, { 'font-weight': 700 }),
    image(856, 510, 430, 330, images.serum),
  ].join('');
  return svgDocument(`Academy Shop — Авторизация${filled ? ', данные заполнены' : ''}`, body);
}

function searchSuggestionsScreen() {
  const body = [
    header({ query: 'кре' }),
    crumb(['ГЛАВНАЯ', 'ПОИСК']),
    text(64, 248, 'ПОДБЕРИТЕ ПРОФЕССИОНАЛЬНЫЙ УХОД', 36, { 'font-weight': 700 }),
    text(64, 282, 'Начните вводить название продукта, линии или задачи кожи.', 14, { fill: C.muted }),
    ...[products[0], products[3], products[4]].map((product, index) => productCard(product, 64 + index * 328, 348, 304, false)),
    rect(808, 88, 568, 472, C.white, { stroke: C.line, filter: 'url(#softShadow)' }),
    text(840, 128, 'ПОИСКОВЫЕ ПОДСКАЗКИ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    ...['Крем для лица', 'Крем anti-age', 'Крем Derm Acte'].map((item, index) => `${rect(824, 150 + index * 52, 536, 48, index === 0 ? C.soft : C.white)}${iconSearch(850, 174 + index * 52)}${text(878, 179 + index * 52, item, 13, { 'font-weight': index === 0 ? 700 : 400 })}`).join(''),
    line(824, 318, 1360, 318),
    text(840, 350, 'ТОВАРЫ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    rect(840, 370, 84, 84, C.soft),
    image(846, 376, 72, 72, images.antiAge),
    multiline(944, 398, ['Soin Hydratant Anti-Age', '13 215 ₽'], 12, 20, { 'font-weight': 700 }),
    rect(840, 466, 84, 84, C.soft),
    image(846, 472, 72, 72, images.multi),
    multiline(944, 494, ['Derm Acte Age-recovery Cream', '17 388 ₽'], 12, 20, { 'font-weight': 700 }),
    text(1328, 538, 'ПОКАЗАТЬ ВСЕ  →', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'end' }),
  ].join('');
  return svgDocument('Academy Shop — Поисковые подсказки', body);
}

function catalogSortScreen() {
  const body = [
    header({ active: 'КАТАЛОГ' }),
    crumb(['ГЛАВНАЯ', 'КАТАЛОГ']),
    text(64, 250, 'КАТАЛОГ ACADEMIE', 38, { 'font-weight': 700 }),
    filters({ open: false, selected: false }),
    text(348, 303, '86 ТОВАРОВ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    ...[products[0], products[1], products[2], products[3]].map((product, index) => productCard(product, 348 + index * 258, 350, 228, true)),
    rect(1138, 280, 238, 42, C.white, { stroke: C.red, 'stroke-width': 2 }),
    text(1156, 306, 'ПО ПОПУЛЯРНОСТИ', 10, { 'font-weight': 700, 'letter-spacing': 0.7 }),
    text(1352, 306, '⌃', 15, { 'text-anchor': 'middle' }),
    rect(1138, 322, 238, 172, C.white, { stroke: C.line, filter: 'url(#softShadow)' }),
    ...['ПО ПОПУЛЯРНОСТИ', 'СНАЧАЛА НОВЫЕ', 'ЦЕНА: ПО ВОЗРАСТАНИЮ', 'ЦЕНА: ПО УБЫВАНИЮ'].map((item, index) => `${rect(1146, 330 + index * 39, 222, 36, index === 0 ? C.soft : C.white)}${text(1158, 353 + index * 39, item, 9, { fill: index === 0 ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 0.45 })}`).join(''),
  ].join('');
  return svgDocument('Academy Shop — Сортировка каталога', body);
}

function catalogPageTwoScreen() {
  const display = [products[4], products[5], products[1], products[2]];
  const body = [
    header({ active: 'КАТАЛОГ' }),
    crumb(['ГЛАВНАЯ', 'КАТАЛОГ', 'СТРАНИЦА 2']),
    text(64, 250, 'КАТАЛОГ ACADEMIE', 38, { 'font-weight': 700 }),
    filters({ open: false, selected: false }),
    text(348, 303, '86 ТОВАРОВ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(1158, 280, 218, 42, C.white, { stroke: C.line }),
    text(1176, 306, 'ПО ПОПУЛЯРНОСТИ', 10, { 'font-weight': 700, 'letter-spacing': 0.7 }),
    ...display.map((product, index) => productCard(product, 348 + index * 258, 350, 228, true)),
    ...display.map((product, index) => productCard(products[(index + 3) % products.length], 348 + index * 258, 684, 228, true)),
    text(866, 975, '←     1     2     3     →', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 2, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument('Academy Shop — Каталог, страница 2', body);
}

function catalogSortedScreen(order = 'price-asc') {
  const ascending = order === 'price-asc';
  const display = ascending
    ? [products[2], products[5], products[1], products[0]]
    : [products[4], products[3], products[0], products[1]];
  const sortLabel = ascending ? 'ЦЕНА: ПО ВОЗРАСТАНИЮ' : 'ЦЕНА: ПО УБЫВАНИЮ';
  const body = [
    header({ active: 'КАТАЛОГ' }),
    crumb(['ГЛАВНАЯ', 'КАТАЛОГ', sortLabel]),
    text(64, 250, 'КАТАЛОГ ACADEMIE', 38, { 'font-weight': 700 }),
    text(64, 278, 'Профессиональный уход для лица и тела', 13, { fill: C.muted }),
    filters({}),
    text(348, 303, '86 ТОВАРОВ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    rect(1118, 280, 258, 42, C.white, { stroke: C.red, 'stroke-width': 2 }),
    text(1134, 306, sortLabel, 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.45 }),
    text(1352, 306, '⌄', 15, { 'text-anchor': 'middle' }),
    ...display.map((product, index) => productCard(product, 348 + index * 258, 350, 228, true)),
    ...display.map((product, index) => productCard(products[(index + (ascending ? 1 : 3)) % products.length], 348 + index * 258, 684, 228, true)),
    text(866, 975, '1     2     3     →', 12, { 'font-weight': 700, 'letter-spacing': 2, 'text-anchor': 'middle' }),
  ].join('');
  return svgDocument(`Academy Shop — ${sortLabel}`, body);
}

function quickViewScreen() {
  const body = [
    header({ active: 'КАТАЛОГ' }),
    crumb(['ГЛАВНАЯ', 'КАТАЛОГ']),
    text(64, 250, 'КАТАЛОГ ACADEMIE', 38, { 'font-weight': 700 }),
    ...[products[0], products[1], products[2], products[3]].map((product, index) => productCard(product, 64 + index * 328, 340, 304, false)),
    rect(0, 151, W, 849, C.ink, { opacity: 0.62 }),
    rect(280, 220, 880, 600, C.white, { filter: 'url(#softShadow)' }),
    text(1122, 258, '×', 26, { fill: C.muted, 'text-anchor': 'middle' }),
    rect(320, 278, 360, 440, C.soft),
    image(350, 310, 300, 360, images.toner),
    text(730, 290, 'HYPO-SENSIBLE', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.2 }),
    multiline(730, 348, ['ГИПОАЛЛЕРГЕННЫЙ ТОНИК', 'ДЛЯ ЧУВСТВИТЕЛЬНОЙ КОЖИ'], 27, 35, { 'font-weight': 700 }),
    text(730, 454, '200 мл • Артикул 220015', 12, { fill: C.muted }),
    text(730, 510, '4 264 ₽', 28, { fill: C.red, 'font-weight': 700 }),
    multiline(730, 560, ['Мягко завершает очищение и помогает', 'снизить ощущение дискомфорта.'], 14, 22, { fill: C.muted }),
    button(730, 646, 360, 'ДОБАВИТЬ В КОРЗИНУ'),
    text(730, 732, 'ОТКРЫТЬ ПОЛНУЮ КАРТОЧКУ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.7 }),
  ].join('');
  return svgDocument('Academy Shop — Быстрый просмотр товара', body);
}

function quickViewAddedScreen() {
  const body = [
    quickViewScreen().replace(/^.*?<svg[^>]*>|<\/svg>\s*$/gs, ''),
    rect(1000, 164, 376, 112, C.white, { filter: 'url(#softShadow)', stroke: C.line }),
    rect(1000, 164, 6, 112, C.success),
    text(1030, 198, 'ТОВАР ДОБАВЛЕН В КОРЗИНУ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 1 }),
    text(1030, 226, 'Гипоаллергенный тоник • 4 264 ₽', 13, { 'font-weight': 600 }),
    text(1030, 252, 'ПЕРЕЙТИ В КОРЗИНУ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
  ].join('');
  return svgDocument('Academy Shop — Быстрый просмотр, товар добавлен', body);
}

function extendedLineScreen({ title, subtitle, copy, color, src }) {
  const body = [
    header({ active: 'ЛИНИИ' }),
    crumb(['ГЛАВНАЯ', 'ЛИНИИ', title]),
    rect(0, 205, W, 300, C.soft),
    rect(0, 205, 12, 300, color),
    text(64, 268, 'ЛИНИЯ ACADEMIE', 11, { fill: color, 'font-weight': 700, 'letter-spacing': 1.5 }),
    text(64, 336, title, 46, { 'font-weight': 700 }),
    multiline(64, 382, [subtitle, copy], 15, 25, { fill: C.muted }),
    button(64, 454, 232, 'СМОТРЕТЬ ТОВАРЫ'),
    image(840, 224, 430, 256, src),
    text(64, 568, 'ПРОТОКОЛ УХОДА', 13, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    ...['ОЧИЩЕНИЕ', 'АКТИВНЫЙ УХОД', 'КРЕМ', 'ДОПОЛНИТЕЛЬНЫЙ ШАГ'].map((item, index) => `${rect(64 + index * 328, 602, 304, 72, C.white, { stroke: C.line })}${circle(92 + index * 328, 638, 15, color)}${text(92 + index * 328, 643, index + 1, 10, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' })}${text(120 + index * 328, 643, item, 11, { 'font-weight': 700, 'letter-spacing': 0.7 })}`).join(''),
    text(64, 704, 'ТОВАРЫ ЛИНИИ', 18, { 'font-weight': 700 }),
    ...[products[4], products[2], products[1], products[5]].map((product, index) => productCard(product, 64 + index * 328, 728, 304, true)),
  ].join('');
  return svgDocument(`Academy Shop — ${title}`, body);
}

function productSecondScreen(mode = 'product') {
  const quantity = mode.includes('quantity-3') || mode.includes('added-3')
    ? 3
    : mode.includes('quantity-2') || mode.includes('added-2')
      ? 2
      : 1;
  const added = mode.startsWith('added-');
  const usage = mode === 'usage';
  const reviews = mode === 'reviews';
  const composition = mode === 'composition';
  const body = [
    header({ cartCount: added ? quantity : 0 }),
    crumb(['КАТАЛОГ', 'HYPO-SENSIBLE', 'ТОНИК']),
    rect(64, 220, 92, 92, C.soft, { stroke: C.red, 'stroke-width': 2 }),
    image(72, 228, 76, 76, images.toner),
    rect(178, 220, 520, 520, C.soft),
    image(218, 250, 440, 440, images.toner),
    text(758, 234, 'ACADEMIE • HYPO-SENSIBLE', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.3 }),
    multiline(758, 292, ['ГИПОАЛЛЕРГЕННЫЙ ТОНИК', 'ДЛЯ ЧУВСТВИТЕЛЬНОЙ КОЖИ'], 31, 38, { 'font-weight': 700 }),
    text(758, 392, '200 мл • Артикул 220015', 12, { fill: C.muted }),
    text(758, 448, '4 264 ₽', 30, { fill: C.red, 'font-weight': 700 }),
    multiline(758, 510, ['Завершает очищение, смягчает кожу и помогает', 'снизить чувство стянутости. Без спирта.'], 15, 24, { fill: C.muted }),
    rect(758, 623, 122, 46, C.white, { stroke: C.ink }),
    line(798, 623, 798, 669, C.line),
    line(840, 623, 840, 669, C.line),
    text(778, 652, '−', 18, { fill: quantity === 1 ? C.line : C.ink, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(819, 652, quantity, 14, { 'font-weight': 700, 'text-anchor': 'middle' }),
    text(860, 652, '+', 18, { fill: quantity === 3 ? C.line : C.red, 'font-weight': 700, 'text-anchor': 'middle' }),
    button(896, 623, 328, added ? 'ПЕРЕЙТИ В КОРЗИНУ' : 'ДОБАВИТЬ В КОРЗИНУ'),
    rect(758, 698, 466, 80, C.white, { stroke: C.line }),
    text(782, 727, 'КОНСУЛЬТАЦИЯ', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    text(782, 751, 'Поможем встроить продукт в ваш уход', 13, { 'font-weight': 600 }),
    text(758, 834, 'ОПИСАНИЕ', 11, { fill: !usage && !reviews && !composition ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(892, 834, 'ПРИМЕНЕНИЕ', 11, { fill: usage ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(1038, 834, 'СОСТАВ', 11, { fill: composition ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(1140, 834, 'ОТЗЫВЫ', 11, { fill: reviews ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    line(758, 850, 1224, 850),
    usage
      ? multiline(758, 880, ['Наносите утром и вечером после очищения кожи.', 'Распределите средство ватным диском, избегая области вокруг глаз.'], 13, 21, { fill: C.muted })
      : reviews
        ? multiline(758, 880, ['★ ★ ★ ★ ★   4,9 — 18 отзывов', '«Не сушит кожу и хорошо подготавливает её к сыворотке».'], 13, 21, { fill: C.muted })
        : composition
          ? multiline(758, 880, ['Aqua • Glycerin • успокаивающий комплекс', 'Полный состав указан на упаковке продукта.'], 13, 21, { fill: C.muted })
          : multiline(758, 880, ['Подходит чувствительной коже. Используйте утром и вечером', 'после мягкого очищения, избегая области вокруг глаз.'], 13, 21, { fill: C.muted }),
    reviews ? button(758, 926, 238, 'ОСТАВИТЬ ОТЗЫВ', 'secondary', 40) : '',
    added ? `${rect(1000, 164, 376, 112, C.white, { filter: 'url(#softShadow)', stroke: C.line })}${rect(1000, 164, 6, 112, C.success)}${text(1030, 198, 'ТОВАР ДОБАВЛЕН В КОРЗИНУ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 1 })}${text(1030, 226, `Гипоаллергенный тоник • ${quantity} шт. • ${(4264 * quantity).toLocaleString('ru-RU')} ₽`, 13, { 'font-weight': 600 })}${text(1030, 252, 'ПЕРЕЙТИ В КОРЗИНУ  →', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}` : '',
  ].join('');
  const stateLabel = added
    ? `, добавлено: ${quantity} шт.`
    : quantity > 1
      ? `, количество ${quantity}`
      : usage
        ? ', применение'
        : reviews
          ? ', отзывы'
          : composition
            ? ', состав'
            : '';
  return svgDocument(`Academy Shop — Карточка товара, тоник${stateLabel}`, body);
}

function productConsultationScreen(mode = 'empty') {
  const filled = mode === 'filled';
  const success = mode === 'success';
  const body = [
    productSecondScreen().replace(/^.*?<svg[^>]*>|<\/svg>\s*$/gs, ''),
    rect(0, 151, W, 849, C.ink, { opacity: 0.6 }),
    rect(430, 250, 580, success ? 390 : 500, C.white, { filter: 'url(#softShadow)' }),
    text(970, 292, '×', 26, { fill: C.muted, 'text-anchor': 'middle' }),
    success
      ? [
        circle(720, 354, 42, C.success),
        text(720, 370, '✓', 38, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
        text(720, 444, 'ЗАПРОС ПРИНЯТ', 27, { 'font-weight': 700, 'text-anchor': 'middle' }),
        multiline(720, 482, ['Демонстрационная заявка сохранена локально.', 'Специалисту данные не отправлялись.'], 13, 21, { fill: C.muted, 'text-anchor': 'middle' }),
        button(540, 548, 360, 'ВЕРНУТЬСЯ К ТОВАРУ'),
      ].join('')
      : [
        text(720, 330, 'КОНСУЛЬТАЦИЯ ПО УХОДУ', 27, { 'font-weight': 700, 'text-anchor': 'middle' }),
        multiline(720, 372, ['Оставьте контакты — специалист поможет проверить', 'совместимость продуктов и собрать последовательность ухода.'], 13, 21, { fill: C.muted, 'text-anchor': 'middle' }),
        input(486, 452, 468, 'ИМЯ', filled ? 'Александр' : 'Ваше имя', filled),
        input(486, 548, 468, 'ТЕЛЕФОН ИЛИ EMAIL', filled ? '+7 900 000-00-00' : '+7 ___ ___-__-__', filled),
        button(486, 652, 468, 'ПОЛУЧИТЬ КОНСУЛЬТАЦИЮ'),
        text(720, 724, 'Демонстрационная форма — данные не отправляются', 10, { fill: C.muted, 'text-anchor': 'middle' }),
      ].join(''),
  ].join('');
  return svgDocument(`Academy Shop — Консультация по товару${success ? ', запрос принят' : filled ? ', данные заполнены' : ''}`, body);
}

function cartStateScreen(mode = 'quantity') {
  const promo = mode === 'promo';
  const promoError = mode === 'promo-error';
  const countMatch = mode.match(/^multi-([1-3])-([1-3])$/);
  const firstCount = countMatch ? Number(countMatch[1]) : mode === 'quantity-3' ? 3 : 2;
  const secondCount = countMatch ? Number(countMatch[2]) : 1;
  const subtotal = 13215 * firstCount + 1527 * secondCount;
  const discount = promo ? Math.round(subtotal * 0.07) : 0;
  const total = subtotal - discount;
  const body = [
    header({ cartCount: firstCount + secondCount }),
    crumb(['ГЛАВНАЯ', 'КОРЗИНА']),
    text(64, 252, 'КОРЗИНА', 38, { 'font-weight': 700 }),
    text(64, 303, 'ТОВАРЫ В ЗАКАЗЕ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    ...[[products[0], images.antiAge, firstCount, 13215], [products[2], images.vitamin, secondCount, 1527]].map(([product, src, count, unitPrice], index) => {
      const y = 342 + index * 180;
      return `${rect(64, y, 150, 150, C.soft)}${image(76, y + 12, 126, 126, src)}${text(246, y + 42, product.short, 16, { 'font-weight': 700 })}${text(246, y + 75, product.price, 14, { fill: C.red, 'font-weight': 700 })}${rect(900, y + 42, 148, 44, C.white, { stroke: C.ink })}${line(949, y + 42, 949, y + 86, C.line)}${line(999, y + 42, 999, y + 86, C.line)}${text(925, y + 70, '−', 17, { fill: count === 1 ? C.red : C.ink, 'font-weight': 700, 'text-anchor': 'middle' })}${text(974, y + 70, count, 14, { 'font-weight': 700, 'text-anchor': 'middle' })}${text(1024, y + 70, '+', 17, { fill: count === 3 ? C.line : C.red, 'font-weight': 700, 'text-anchor': 'middle' })}${text(1344, y + 70, `${(unitPrice * count).toLocaleString('ru-RU')} ₽`, 19, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' })}${text(246, y + 112, 'Удалить', 11, { fill: C.red, 'font-weight': 700, 'text-decoration': 'underline' })}`;
    }),
    rect(64, 720, 744, 112, C.soft),
    text(92, 758, promo ? 'ПРОМОКОД ПРИМЕНЁН' : promoError ? 'ПРОМОКОД НЕ НАЙДЕН' : 'ПРОМОКОД', 11, { fill: promo ? C.success : promoError ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 1 }),
    rect(92, 774, 460, 42, C.white, { stroke: promo ? C.success : promoError ? C.red : C.line, 'stroke-width': promoError ? 2 : 1 }),
    text(108, 801, promo ? 'ACADEMIE' : promoError ? 'ACADEMY' : 'Введите промокод', 12, { fill: promo || promoError ? C.ink : C.muted, 'font-weight': promo || promoError ? 700 : 400 }),
    button(568, 774, 212, promo ? 'УБРАТЬ' : promoError ? 'ПОВТОРИТЬ' : 'ПРИМЕНИТЬ', promo ? 'dark' : 'secondary', 42),
    rect(868, 692, 508, 180, C.white, { stroke: C.line }),
    text(900, 734, 'ИТОГО', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(1344, 734, `${total.toLocaleString('ru-RU')} ₽`, 22, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    promo ? `${text(900, 770, 'Скидка по промокоду • 7%', 12, { fill: C.success })}${text(1344, 770, `−${discount.toLocaleString('ru-RU')} ₽`, 12, { fill: C.success, 'text-anchor': 'end' })}` : '',
    button(900, 806, 444, 'ПЕРЕЙТИ К ОФОРМЛЕНИЮ'),
  ].join('');
  return svgDocument(`Academy Shop — Корзина, ${promo ? 'промокод применён' : promoError ? 'ошибка промокода' : `товары ${firstCount} + ${secondCount}`}`, body);
}

function checkoutValidationScreen() {
  const body = [
    header({ cartCount: 1 }),
    crumb(['КОРЗИНА', 'ОФОРМЛЕНИЕ']),
    text(64, 248, 'ОФОРМЛЕНИЕ ЗАКАЗА', 34, { 'font-weight': 700 }),
    text(64, 282, 'Шаг 1 из 3 — проверьте обязательные поля', 12, { fill: C.red }),
    rect(64, 306, 800, 5, C.red),
    text(64, 354, '01  КОНТАКТНЫЕ ДАННЫЕ', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    text(64, 392, 'ИМЯ', 10, { fill: C.red, 'font-weight': 700 }),
    rect(64, 406, 370, 48, C.white, { stroke: C.red, 'stroke-width': 2 }),
    text(80, 437, 'Укажите имя', 13, { fill: C.muted }),
    text(64, 474, 'Обязательное поле', 10, { fill: C.red }),
    text(456, 392, 'ТЕЛЕФОН', 10, { fill: C.red, 'font-weight': 700 }),
    rect(456, 406, 408, 48, C.white, { stroke: C.red, 'stroke-width': 2 }),
    text(472, 437, '+7 900', 13),
    text(456, 474, 'Введите телефон полностью', 10, { fill: C.red }),
    input(64, 520, 800, 'EMAIL', 'mail@example.ru', true),
    button(64, 652, 304, 'ПРОДОЛЖИТЬ'),
    rect(916, 344, 460, 286, C.white, { stroke: C.line }),
    text(948, 383, 'ВАШ ЗАКАЗ', 12, { 'font-weight': 700, 'letter-spacing': 1.2 }),
    rect(948, 414, 92, 92, C.soft),
    image(954, 420, 80, 80, images.antiAge),
    multiline(1058, 444, ['Soin Hydratant Anti-Age', '13 215 ₽'], 13, 20, { 'font-weight': 600 }),
    line(948, 536, 1344, 536),
    text(948, 582, 'ИТОГО', 13, { 'font-weight': 700 }),
    text(1344, 582, '13 215 ₽', 20, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
  ].join('');
  return svgDocument('Academy Shop — Checkout, ошибки валидации', body);
}

function checkoutDeliveryVariantScreen(mode = 'pickup') {
  const pickup = mode === 'pickup';
  const body = [
    header({ cartCount: 1 }),
    crumb(['КОРЗИНА', 'ОФОРМЛЕНИЕ', pickup ? 'ПУНКТ ВЫДАЧИ' : 'КУРЬЕР']),
    text(64, 248, 'ВЫБЕРИТЕ ДОСТАВКУ', 34, { 'font-weight': 700 }),
    text(64, 282, pickup ? 'Пункт СДЭК на карте и срок доставки.' : 'Введите адрес для курьерской доставки EMS.', 12, { fill: C.muted }),
    radio(64, 330, pickup, 'СДЭК', 'До пункта выдачи'),
    radio(374, 330, !pickup, 'EMS', 'Курьером до двери'),
    pickup ? [
      rect(64, 438, 800, 392, C.soft2),
      ...[[160, 510], [310, 620], [520, 520], [680, 700], [760, 570]].map(([x, y], index) => `${circle(x, y, index === 2 ? 14 : 9, index === 2 ? C.red : C.ink)}${index === 2 ? circle(x, y, 4, C.white) : ''}`),
      rect(900, 438, 476, 260, C.white, { stroke: C.red, 'stroke-width': 2 }),
      text(928, 478, 'СДЭК • ТВЕРСКАЯ, 12', 15, { 'font-weight': 700 }),
      multiline(928, 518, ['Пн–Пт 10:00–20:00', 'Срок: 2–4 рабочих дня', 'Стоимость: бесплатно'], 12, 24, { fill: C.muted }),
      button(928, 624, 420, 'ВЫБРАТЬ ПУНКТ'),
    ].join('') : [
      input(64, 450, 800, 'ГОРОД', 'Москва', true),
      input(64, 546, 520, 'УЛИЦА', 'Тверская', true),
      input(608, 546, 120, 'ДОМ', '12', true),
      input(744, 546, 120, 'КВАРТИРА', '24', true),
      input(64, 642, 800, 'КОММЕНТАРИЙ КУРЬЕРУ', 'Позвонить за 30 минут'),
      button(64, 754, 304, 'ПРОДОЛЖИТЬ'),
      rect(916, 438, 460, 286, C.white, { stroke: C.line }),
      text(948, 482, 'EMS • КУРЬЕРОМ', 15, { 'font-weight': 700 }),
      text(948, 520, 'Срок: 3–7 рабочих дней', 12, { fill: C.muted }),
      text(948, 556, 'Стоимость', 12, { fill: C.muted }),
      text(1344, 556, '850 ₽', 18, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    ].join(''),
  ].join('');
  return svgDocument(`Academy Shop — Checkout, ${pickup ? 'пункт выдачи' : 'курьерская доставка'}`, body);
}

function paymentFailedScreen() {
  const body = [
    header({ cartCount: 1 }),
    circle(720, 310, 56, C.red),
    text(720, 329, '×', 54, { fill: C.white, 'font-weight': 400, 'text-anchor': 'middle' }),
    text(720, 424, 'ПЛАТЁЖ НЕ ПРОШЁЛ', 40, { 'font-weight': 700, 'text-anchor': 'middle' }),
    multiline(720, 472, ['Банк отклонил операцию. Деньги не списаны.', 'Попробуйте ещё раз или выберите другой способ оплаты.'], 14, 23, { fill: C.muted, 'text-anchor': 'middle' }),
    rect(448, 548, 544, 126, C.white, { stroke: C.line }),
    text(480, 588, 'ЗАКАЗ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(960, 588, 'AS-1048', 15, { 'font-weight': 700, 'text-anchor': 'end' }),
    text(480, 632, 'К ОПЛАТЕ', 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    text(960, 632, '13 215 ₽', 18, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' }),
    button(498, 718, 260, 'ПОВТОРИТЬ ОПЛАТУ'),
    button(780, 718, 180, 'В КОРЗИНУ', 'secondary'),
  ].join('');
  return svgDocument('Academy Shop — Ошибка оплаты', body);
}

function faqExpandedScreen() {
  const questions = [
    ['Как подобрать продукт по типу кожи?', 'Начните с задачи кожи, затем уточните линию и формат продукта.'],
    ['Как узнать стоимость доставки?', 'СДЭК — 650 ₽ и бесплатно от 8 000 ₽; условия зависят от выбранной службы.'],
    ['Можно ли изменить заказ?', 'Свяжитесь с менеджером до передачи заказа в службу доставки.'],
    ['Где посмотреть историю заказов?', 'После входа откройте личный кабинет и раздел «Мои заказы».'],
  ];
  const body = [
    header({}),
    crumb(['ГЛАВНАЯ', 'FAQ', 'ДОСТАВКА']),
    text(64, 248, 'FAQ • ДОСТАВКА И ЗАКАЗЫ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Развёрнутые ответы для ключевых пользовательских вопросов.', 13, { fill: C.muted }),
    ...questions.map(([question, answer], index) => {
      const y = 330 + index * 132;
      return `${rect(64, y, 1312, 112, index === 1 ? C.soft : C.white, { stroke: index === 1 ? C.red : C.line, 'stroke-width': index === 1 ? 2 : 1 })}${text(88, y + 36, question, 15, { 'font-weight': 700 })}${text(1344, y + 38, '−', 20, { fill: C.red, 'font-weight': 700, 'text-anchor': 'end' })}${text(88, y + 76, answer, 12, { fill: C.muted })}`;
    }),
    button(64, 882, 300, 'ЗАДАТЬ ВОПРОС'),
  ].join('');
  return svgDocument('Academy Shop — FAQ, развёрнутые ответы', body);
}

function contactSuccessScreen() {
  const body = [
    header({ active: 'КОНТАКТЫ' }),
    crumb(['ГЛАВНАЯ', 'КОНТАКТЫ']),
    text(64, 248, 'КОНТАКТЫ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Официальный интернет-магазин профессиональной косметики.', 13, { fill: C.muted }),
    rect(64, 340, 620, 424, C.soft),
    text(96, 392, 'МЫ НА СВЯЗИ', 20, { 'font-weight': 700 }),
    multiline(96, 444, ['WhatsApp: +7 903 509-55-35', 'Форма обратной связи на сайте', 'Доставка по территории России'], 16, 34, { 'font-weight': 600 }),
    rect(752, 340, 624, 424, C.white, { stroke: C.line }),
    circle(1064, 468, 42, C.success),
    text(1064, 484, '✓', 38, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(1064, 556, 'СООБЩЕНИЕ ОТПРАВЛЕНО', 22, { 'font-weight': 700, 'text-anchor': 'middle' }),
    multiline(1064, 596, ['Спасибо! Менеджер ответит на указанный email', 'в рабочее время магазина.'], 13, 21, { fill: C.muted, 'text-anchor': 'middle' }),
    button(922, 668, 284, 'ВЕРНУТЬСЯ К КОНТАКТАМ'),
    footer(),
  ].join('');
  return svgDocument('Academy Shop — Контакты, форма отправлена', body);
}

function accountProfileScreen(mode = 'default') {
  const saved = mode === true || mode === 'saved';
  const orderUpdates = mode !== 'order-off';
  const body = [
    header({}),
    crumb(['ЛИЧНЫЙ КАБИНЕТ', 'ПЕРСОНАЛЬНЫЕ ДАННЫЕ']),
    text(64, 248, 'ПЕРСОНАЛЬНЫЕ ДАННЫЕ', 36, { 'font-weight': 700 }),
    rect(64, 310, 250, 548, C.white, { stroke: C.line }),
    ...['ОБЗОР', 'МОИ ЗАКАЗЫ', 'ПЕРСОНАЛЬНЫЕ ДАННЫЕ', 'АДРЕСА ДОСТАВКИ', 'НАСТРОЙКИ'].map((item, index) => text(88, 358 + index * 54, item, 10, { fill: index === 2 ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 0.8 })).join(''),
    text(362, 342, 'ОСНОВНАЯ ИНФОРМАЦИЯ', 15, { 'font-weight': 700 }),
    input(362, 382, 440, 'ИМЯ', 'Александр', true),
    input(830, 382, 440, 'ФАМИЛИЯ', 'Кирилов', true),
    input(362, 480, 440, 'EMAIL', 'mail@example.ru', true),
    input(830, 480, 440, 'ТЕЛЕФОН', '+7 900 000-00-00', true),
    text(362, 610, 'КОММУНИКАЦИИ', 15, { 'font-weight': 700 }),
    rect(362, 646, 18, 18, orderUpdates ? C.red : C.white, { stroke: orderUpdates ? C.red : C.muted }),
    orderUpdates ? text(371, 660, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
    text(394, 660, 'Получать информацию о статусе заказа', 13),
    rect(362, 692, 18, 18, saved ? C.red : C.white, { stroke: saved ? C.red : C.muted }),
    saved ? text(371, 706, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
    text(394, 706, 'Получать новости и персональные предложения', 13),
    button(362, 770, 250, saved ? 'ВЕРНУТЬСЯ В КАБИНЕТ' : 'СОХРАНИТЬ ИЗМЕНЕНИЯ'),
    button(628, 770, 190, 'ОТМЕНИТЬ', 'secondary'),
    saved ? `${rect(1006, 742, 338, 94, C.white, { stroke: C.line, filter: 'url(#softShadow)' })}${rect(1006, 742, 6, 94, C.success)}${text(1034, 780, 'ИЗМЕНЕНИЯ СОХРАНЕНЫ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(1034, 809, 'Профиль обновлён', 12, { fill: C.muted })}` : '',
  ].join('');
  return svgDocument(`Academy Shop — Персональные данные${saved ? ', изменения сохранены' : orderUpdates ? '' : ', уведомления о заказах выключены'}`, body);
}

function accountSettingsScreen(saved = false) {
  const body = [
    header({}),
    crumb(['ЛИЧНЫЙ КАБИНЕТ', 'НАСТРОЙКИ']),
    text(64, 248, 'НАСТРОЙКИ', 36, { 'font-weight': 700 }),
    rect(64, 310, 250, 548, C.white, { stroke: C.line }),
    ...['ОБЗОР', 'МОИ ЗАКАЗЫ', 'ПЕРСОНАЛЬНЫЕ ДАННЫЕ', 'АДРЕСА ДОСТАВКИ', 'НАСТРОЙКИ'].map((item, index) => text(88, 358 + index * 54, item, 10, { fill: index === 4 ? C.red : C.ink, 'font-weight': 700, 'letter-spacing': 0.8 })).join(''),
    text(362, 342, 'ЯЗЫК И РЕГИОН', 15, { 'font-weight': 700 }),
    rect(362, 382, 440, 64, C.white, { stroke: C.line }),
    text(386, 407, 'ЯЗЫК ИНТЕРФЕЙСА', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
    text(386, 432, 'Русский', 14, { 'font-weight': 700 }),
    text(774, 421, '⌄', 18, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' }),
    text(362, 510, 'ПРЕДПОЧТИТЕЛЬНЫЙ КАНАЛ СВЯЗИ', 15, { 'font-weight': 700 }),
    radio(362, 546, !saved, 'EMAIL', 'Статусы заказа и сервисные сообщения'),
    radio(674, 546, saved, 'WHATSAPP', 'Быстрые уведомления о заказе'),
    button(362, 670, 280, saved ? 'НАСТРОЙКИ СОХРАНЕНЫ' : 'СОХРАНИТЬ НАСТРОЙКИ'),
    button(660, 670, 270, 'ВЫЙТИ НА ВСЕХ УСТРОЙСТВАХ', 'secondary'),
    saved ? `${rect(1006, 650, 338, 94, C.white, { stroke: C.line, filter: 'url(#softShadow)' })}${rect(1006, 650, 6, 94, C.success)}${text(1034, 688, 'НАСТРОЙКИ СОХРАНЕНЫ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(1034, 717, 'Канал связи обновлён', 12, { fill: C.muted })}` : '',
  ].join('');
  return svgDocument(`Academy Shop — Настройки${saved ? ', сохранено' : ''}`, body);
}

function accountAddressesScreen() {
  const body = [
    header({}),
    crumb(['ЛИЧНЫЙ КАБИНЕТ', 'АДРЕСА ДОСТАВКИ']),
    text(64, 248, 'АДРЕСА ДОСТАВКИ', 36, { 'font-weight': 700 }),
    text(64, 280, 'Сохранённые адреса и пункты выдачи.', 13, { fill: C.muted }),
    ...[
      ['ОСНОВНОЙ АДРЕС', 'Москва, ул. Тверская, 12, кв. 24', 'КУРЬЕР'],
      ['ПУНКТ СДЭК', 'Москва, ул. Лесная, 5', 'ПУНКТ ВЫДАЧИ'],
    ].map(([title, address, type], index) => {
      const x = 64 + index * 550;
      return `${rect(x, 344, 520, 228, C.white, { stroke: index === 0 ? C.red : C.line, 'stroke-width': index === 0 ? 2 : 1 })}${text(x + 28, 384, title, 11, { fill: index === 0 ? C.red : C.muted, 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 28, 432, address, 15, { 'font-weight': 700 })}${text(x + 28, 470, type, 10, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(x + 28, 536, 'ИЗМЕНИТЬ', 9, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(x + 142, 536, 'УДАЛИТЬ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 })}`;
    }),
    rect(1164, 344, 212, 228, C.soft, { stroke: C.line, 'stroke-dasharray': '8 6' }),
    text(1270, 430, '+', 38, { fill: C.red, 'font-weight': 300, 'text-anchor': 'middle' }),
    text(1270, 474, 'ДОБАВИТЬ АДРЕС', 10, { 'font-weight': 700, 'letter-spacing': 0.8, 'text-anchor': 'middle' }),
    rect(64, 646, 1312, 170, C.soft),
    text(92, 690, 'КАК ИСПОЛЬЗУЮТСЯ АДРЕСА', 13, { 'font-weight': 700 }),
    multiline(92, 730, ['При оформлении заказа основной адрес будет выбран автоматически.', 'Вы сможете изменить способ и адрес доставки на шаге оформления.'], 13, 22, { fill: C.muted }),
    button(64, 864, 260, 'ВЕРНУТЬСЯ В КАБИНЕТ', 'secondary'),
  ].join('');
  return svgDocument('Academy Shop — Адреса доставки', body);
}

function accountAddressFormScreen(mode = 'add') {
  const edit = mode === 'edit';
  const filled = edit || mode === 'add-filled';
  const body = [
    header({}),
    crumb(['ЛИЧНЫЙ КАБИНЕТ', 'АДРЕСА ДОСТАВКИ', edit ? 'ИЗМЕНИТЬ' : 'ДОБАВИТЬ']),
    text(64, 248, edit ? 'ИЗМЕНИТЬ АДРЕС' : 'ДОБАВИТЬ АДРЕС', 36, { 'font-weight': 700 }),
    text(64, 280, 'Адрес можно выбрать при оформлении заказа.', 13, { fill: C.muted }),
    rect(64, 330, 880, 518, C.white, { stroke: C.line }),
    input(96, 374, 380, 'НАЗВАНИЕ', edit ? 'Основной адрес' : filled ? 'Дом' : 'Например: Дом', filled),
    input(500, 374, 380, 'ГОРОД', filled ? 'Москва' : 'Город', filled),
    input(96, 474, 520, 'УЛИЦА', edit ? 'Тверская' : filled ? 'Лесная' : 'Улица', filled),
    input(640, 474, 112, 'ДОМ', edit ? '12' : filled ? '5' : '—', filled),
    input(768, 474, 112, 'КВ.', edit ? '24' : filled ? '18' : '—', filled),
    input(96, 574, 784, 'КОММЕНТАРИЙ', edit ? 'Позвонить за 30 минут' : filled ? 'Домофон 18' : 'Домофон, подъезд, этаж', filled),
    rect(96, 688, 18, 18, filled ? C.red : C.white, { stroke: filled ? C.red : C.muted }),
    filled ? text(105, 702, '✓', 12, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }) : '',
    text(128, 702, 'Использовать как основной адрес', 13),
    button(96, 756, 280, edit ? 'СОХРАНИТЬ' : 'ДОБАВИТЬ АДРЕС'),
    button(394, 756, 180, 'ОТМЕНИТЬ', 'secondary'),
    rect(986, 330, 390, 268, C.soft),
    text(1018, 374, 'ПОДСКАЗКА', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(1018, 418, ['Сохранённый адрес ускоряет оформление заказа.', 'Способ доставки и стоимость всё равно', 'подтверждаются на этапе оформления.'], 13, 23, { fill: C.muted }),
  ].join('');
  return svgDocument(`Academy Shop — ${edit ? 'Изменение' : filled ? 'Добавление адреса, данные заполнены' : 'Добавление'} адреса`, body);
}

function accountAddressDeleteScreen() {
  const body = [
    accountAddressesScreen().replace(/^.*?<svg[^>]*>|<\/svg>\s*$/gs, ''),
    rect(0, 151, W, 849, C.ink, { opacity: 0.6 }),
    rect(430, 318, 580, 326, C.white, { filter: 'url(#softShadow)' }),
    text(970, 358, '×', 26, { fill: C.muted, 'text-anchor': 'middle' }),
    text(720, 402, 'УДАЛИТЬ АДРЕС?', 28, { 'font-weight': 700, 'text-anchor': 'middle' }),
    multiline(720, 454, ['Москва, ул. Тверская, 12, кв. 24', 'Адрес исчезнет из сохранённых вариантов доставки.'], 13, 22, { fill: C.muted, 'text-anchor': 'middle' }),
    button(486, 548, 220, 'УДАЛИТЬ'),
    button(724, 548, 220, 'ОТМЕНИТЬ', 'secondary'),
  ].join('');
  return svgDocument('Academy Shop — Подтверждение удаления адреса', body);
}

const screenDefinitions = [
  { id: 'home', title: '01 / Главная', file: '01-home.svg', svg: homeScreen() },
  { id: 'menu-lines', title: '02 / Mega menu — линии', file: '02-menu-lines.svg', svg: megaMenuScreen('lines') },
  { id: 'menu-products', title: '03 / Mega menu — продукция', file: '03-menu-products.svg', svg: megaMenuScreen('products') },
  { id: 'catalog', title: '04 / Каталог', file: '04-catalog.svg', svg: catalogScreen('catalog') },
  { id: 'filter-open', title: '05 / Фильтр открыт', file: '05-filter-open.svg', svg: catalogScreen('filter-open') },
  { id: 'filtered', title: '06 / Каталог — фильтр применён', file: '06-catalog-filtered.svg', svg: catalogScreen('filtered') },
  { id: 'lines', title: '07 / Все линии', file: '07-lines.svg', svg: linesScreen() },
  { id: 'derm-acte', title: '08 / Линия Derm Acte', file: '08-derm-acte.svg', svg: lineDetailScreen('derm') },
  { id: 'visage', title: '09 / Линия Académie Visage', file: '09-visage.svg', svg: lineDetailScreen('visage') },
  { id: 'products', title: '10 / Продукция', file: '10-products.svg', svg: productsIndexScreen() },
  { id: 'creams', title: '11 / Категория — кремы', file: '11-creams.svg', svg: listingScreen({ title: 'КРЕМЫ ДЛЯ ЛИЦА', subtitle: 'Увлажнение, восстановление и anti-age уход.', active: 'ПРОДУКЦИЯ', badge: '12 ТОВАРОВ', selection: [products[0], products[3], products[4], products[1]] }) },
  { id: 'serums', title: '12 / Категория — сыворотки', file: '12-serums.svg', svg: listingScreen({ title: 'СЫВОРОТКИ', subtitle: 'Концентрированные формулы для целевых задач кожи.', active: 'ПРОДУКЦИЯ', badge: '9 ТОВАРОВ', selection: [products[4], products[2], products[3], products[0]] }) },
  { id: 'popular', title: '13 / Популярные товары', file: '13-popular.svg', svg: listingScreen({ title: 'ПОПУЛЯРНЫЕ ТОВАРЫ', subtitle: 'Бестселлеры, которые чаще всего выбирают покупатели.', active: 'ПОПУЛЯРНОЕ', badge: 'ХИТЫ' }) },
  { id: 'complexes', title: '14 / Комплексы ухода', file: '14-complexes.svg', svg: complexesScreen() },
  { id: 'new', title: '15 / Новинки', file: '15-new.svg', svg: listingScreen({ title: 'НОВИНКИ ACADEMIE', subtitle: 'Новые формулы и свежие поступления.', active: 'НОВИНКИ', badge: 'НОВИНКИ', selection: [products[2], products[5], products[4], products[3]] }) },
  { id: 'discounts', title: '16 / Скидки и акции', file: '16-discounts.svg', svg: discountsScreen() },
  { id: 'search', title: '17 / Результаты поиска', file: '17-search-results.svg', svg: searchScreen() },
  { id: 'search-empty', title: '18 / Поиск без результатов', file: '18-search-empty.svg', svg: searchEmptyScreen() },
  { id: 'product', title: '19 / Карточка товара', file: '19-product.svg', svg: productScreen('product') },
  { id: 'gallery', title: '20 / Галерея товара', file: '20-product-gallery.svg', svg: productScreen('gallery') },
  { id: 'product-usage', title: '21 / Карточка — применение', file: '21-product-usage.svg', svg: productScreen('usage') },
  { id: 'product-reviews', title: '22 / Карточка — отзывы', file: '22-product-reviews.svg', svg: productScreen('reviews') },
  { id: 'product-added', title: '23 / Товар добавлен', file: '23-product-added.svg', svg: productScreen('product-added') },
  { id: 'cart', title: '24 / Корзина', file: '24-cart.svg', svg: cartScreen(false) },
  { id: 'empty-cart', title: '25 / Пустая корзина', file: '25-empty-cart.svg', svg: cartScreen(true) },
  { id: 'checkout', title: '26 / Checkout — контакты', file: '26-checkout.svg', svg: checkoutScreen(false) },
  { id: 'checkout-delivery', title: '27 / Checkout — доставка', file: '27-checkout-delivery.svg', svg: checkoutScreen(true) },
  { id: 'checkout-payment', title: '28 / Checkout — оплата', file: '28-checkout-payment.svg', svg: checkoutPaymentScreen() },
  { id: 'success', title: '29 / Заказ принят', file: '29-order-success.svg', svg: successScreen() },
  { id: 'delivery', title: '30 / Доставка и оплата', file: '30-delivery-payment.svg', svg: deliveryScreen() },
  { id: 'contacts', title: '31 / Контакты', file: '31-contacts.svg', svg: contactsScreen() },
  { id: 'about', title: '32 / О магазине', file: '32-about.svg', svg: aboutScreen() },
  { id: 'blog', title: '33 / Блог', file: '33-blog.svg', svg: blogScreen() },
  { id: 'article', title: '34 / Статья', file: '34-article.svg', svg: articleScreen() },
  { id: 'faq', title: '35 / FAQ', file: '35-faq.svg', svg: faqScreen() },
  { id: 'login', title: '36 / Авторизация', file: '36-login.svg', svg: loginScreen() },
  { id: 'registration', title: '37 / Регистрация', file: '37-registration.svg', svg: registrationScreen() },
  { id: 'forgot-password', title: '38 / Восстановление пароля', file: '38-forgot-password.svg', svg: forgotPasswordScreen() },
  { id: 'account', title: '39 / Личный кабинет', file: '39-account.svg', svg: accountScreen() },
  { id: 'orders', title: '40 / Мои заказы', file: '40-orders.svg', svg: ordersScreen() },
  { id: 'order-detail', title: '41 / Детали заказа', file: '41-order-detail.svg', svg: orderDetailScreen() },
  { id: 'not-found', title: '42 / 404', file: '42-not-found.svg', svg: notFoundScreen() },
  { id: 'search-suggestions', title: '43 / Поисковые подсказки', file: '43-search-suggestions.svg', svg: searchSuggestionsScreen() },
  { id: 'sort-open', title: '44 / Сортировка открыта', file: '44-sort-open.svg', svg: catalogSortScreen() },
  { id: 'catalog-page-2', title: '45 / Каталог — страница 2', file: '45-catalog-page-2.svg', svg: catalogPageTwoScreen() },
  { id: 'quick-view', title: '46 / Быстрый просмотр', file: '46-quick-view.svg', svg: quickViewScreen() },
  { id: 'cleansers', title: '47 / Категория — очищение', file: '47-cleansers.svg', svg: listingScreen({ title: 'ОЧИЩЕНИЕ', subtitle: 'Мягкие средства для первого шага ухода.', active: 'ПРОДУКЦИЯ', badge: '14 ТОВАРОВ', selection: [products[1], products[5], products[2], products[0]] }) },
  { id: 'masks', title: '48 / Категория — маски', file: '48-masks.svg', svg: listingScreen({ title: 'МАСКИ ДЛЯ ЛИЦА', subtitle: 'Дополнительный интенсивный уход для разных задач кожи.', active: 'ПРОДУКЦИЯ', badge: '11 ТОВАРОВ', selection: [products[2], products[5], products[3], products[1]] }) },
  { id: 'toners', title: '49 / Категория — тоники', file: '49-toners.svg', svg: listingScreen({ title: 'ТОНИКИ', subtitle: 'Завершение очищения и подготовка кожи к активному уходу.', active: 'ПРОДУКЦИЯ', badge: '8 ТОВАРОВ', selection: [products[1], products[0], products[4], products[2]] }) },
  { id: 'eye-care', title: '50 / Категория — уход вокруг глаз', file: '50-eye-care.svg', svg: listingScreen({ title: 'УХОД ВОКРУГ ГЛАЗ', subtitle: 'Точечные формулы для увлажнения и коррекции признаков усталости.', active: 'ПРОДУКЦИЯ', badge: '7 ТОВАРОВ', selection: [products[4], products[3], products[0], products[2]] }) },
  { id: 'scientific-system', title: '51 / Линия Scientific System', file: '51-scientific-system.svg', svg: extendedLineScreen({ title: 'SCIENTIFIC SYSTEM', subtitle: 'Профессиональные активные формулы.', copy: 'Целевые решения для последовательного протокола ухода.', color: '#425A73', src: images.serum }) },
  { id: 'aromatherapie', title: '52 / Линия Aromatherapie', file: '52-aromatherapie.svg', svg: extendedLineScreen({ title: 'AROMATHERAPIE', subtitle: 'Уход с растительными экстрактами.', copy: 'Комфортные текстуры для восстановления и ритуала заботы о коже.', color: '#6C7651', src: images.radiance }) },
  { id: 'product-second', title: '53 / Карточка товара — тоник', file: '53-product-toner.svg', svg: productSecondScreen() },
  { id: 'product-consultation', title: '54 / Консультация по товару', file: '54-product-consultation.svg', svg: productConsultationScreen() },
  { id: 'cart-quantity', title: '55 / Корзина — количество', file: '55-cart-quantity.svg', svg: cartStateScreen('quantity') },
  { id: 'cart-promo', title: '56 / Корзина — промокод', file: '56-cart-promo.svg', svg: cartStateScreen('promo') },
  { id: 'checkout-validation', title: '57 / Checkout — ошибки формы', file: '57-checkout-validation.svg', svg: checkoutValidationScreen() },
  { id: 'checkout-pickup', title: '58 / Checkout — пункт выдачи', file: '58-checkout-pickup.svg', svg: checkoutDeliveryVariantScreen('pickup') },
  { id: 'checkout-courier', title: '59 / Checkout — курьер', file: '59-checkout-courier.svg', svg: checkoutDeliveryVariantScreen('courier') },
  { id: 'payment-failed', title: '60 / Ошибка оплаты', file: '60-payment-failed.svg', svg: paymentFailedScreen() },
  { id: 'faq-expanded', title: '61 / FAQ — ответы раскрыты', file: '61-faq-expanded.svg', svg: faqExpandedScreen() },
  { id: 'contact-success', title: '62 / Контакты — сообщение отправлено', file: '62-contact-success.svg', svg: contactSuccessScreen() },
  { id: 'account-profile', title: '63 / Личный кабинет — профиль', file: '63-account-profile.svg', svg: accountProfileScreen() },
  { id: 'account-addresses', title: '64 / Личный кабинет — адреса', file: '64-account-addresses.svg', svg: accountAddressesScreen() },
  { id: 'filter-line-open', title: '65 / Фильтр — линия открыта', file: '65-filter-line-open.svg', svg: catalogScreen('filter-line-open') },
  { id: 'filter-skin-open', title: '66 / Фильтр — задача кожи открыта', file: '66-filter-skin-open.svg', svg: catalogScreen('filter-skin-open') },
  { id: 'filter-line-selected', title: '67 / Фильтр — линия выбрана', file: '67-filter-line-selected.svg', svg: catalogScreen('filter-line-selected') },
  { id: 'filter-skin-selected', title: '68 / Фильтр — задача кожи выбрана', file: '68-filter-skin-selected.svg', svg: catalogScreen('filter-skin-selected') },
  { id: 'filters-combined', title: '69 / Каталог — комбинированные фильтры', file: '69-filters-combined.svg', svg: catalogScreen('filters-combined') },
  { id: 'sort-price-asc', title: '70 / Сортировка — цена по возрастанию', file: '70-sort-price-asc.svg', svg: catalogSortedScreen('price-asc') },
  { id: 'sort-price-desc', title: '71 / Сортировка — цена по убыванию', file: '71-sort-price-desc.svg', svg: catalogSortedScreen('price-desc') },
  { id: 'product-quantity-2', title: '72 / Карточка — количество 2', file: '72-product-quantity-2.svg', svg: productScreen('quantity-2') },
  { id: 'product-added-2', title: '73 / Два товара добавлены', file: '73-product-added-2.svg', svg: productScreen('product-added-2') },
  { id: 'product-composition', title: '74 / Карточка — состав', file: '74-product-composition.svg', svg: productScreen('composition') },
  { id: 'quick-view-added', title: '75 / Быстрый просмотр — товар добавлен', file: '75-quick-view-added.svg', svg: quickViewAddedScreen() },
  { id: 'cart-quantity-3', title: '76 / Корзина — количество увеличено', file: '76-cart-quantity-3.svg', svg: cartStateScreen('quantity-3') },
  { id: 'cart-promo-error', title: '77 / Корзина — ошибка промокода', file: '77-cart-promo-error.svg', svg: cartStateScreen('promo-error') },
  { id: 'checkout-post', title: '78 / Checkout — Почта России', file: '78-checkout-post.svg', svg: checkoutPostScreen() },
  { id: 'checkout-consent-off', title: '79 / Checkout — согласие выключено', file: '79-checkout-consent-off.svg', svg: checkoutPaymentScreen(false) },
  { id: 'faq-answer-1', title: '80 / FAQ — подбор продукта', file: '80-faq-answer-1.svg', svg: faqScreen(0) },
  { id: 'faq-answer-2', title: '81 / FAQ — стоимость доставки', file: '81-faq-answer-2.svg', svg: faqScreen(1) },
  { id: 'faq-answer-3', title: '82 / FAQ — изменение заказа', file: '82-faq-answer-3.svg', svg: faqScreen(2) },
  { id: 'faq-answer-4', title: '83 / FAQ — возврат средств', file: '83-faq-answer-4.svg', svg: faqScreen(3) },
  { id: 'faq-answer-5', title: '84 / FAQ — история заказов', file: '84-faq-answer-5.svg', svg: faqScreen(4) },
  { id: 'login-filled', title: '85 / Авторизация — данные заполнены', file: '85-login-filled.svg', svg: loginScreen(true) },
  { id: 'registration-consent', title: '86 / Регистрация — согласие', file: '86-registration-consent.svg', svg: registrationScreen(true) },
  { id: 'account-profile-saved', title: '87 / Профиль — изменения сохранены', file: '87-account-profile-saved.svg', svg: accountProfileScreen(true) },
  { id: 'account-address-add', title: '88 / Адрес — добавление', file: '88-account-address-add.svg', svg: accountAddressFormScreen('add') },
  { id: 'account-address-edit', title: '89 / Адрес — изменение', file: '89-account-address-edit.svg', svg: accountAddressFormScreen('edit') },
  { id: 'account-address-delete', title: '90 / Адрес — удаление', file: '90-account-address-delete.svg', svg: accountAddressDeleteScreen() },
  { id: 'product-second-quantity-2', title: '91 / Тоник — количество 2', file: '91-product-second-quantity-2.svg', svg: productSecondScreen('quantity-2') },
  { id: 'product-second-added-2', title: '92 / Тоник — два товара добавлены', file: '92-product-second-added-2.svg', svg: productSecondScreen('added-2') },
  { id: 'cart-single-2', title: '93 / Корзина — один товар, 2 шт.', file: '93-cart-single-2.svg', svg: cartScreen(false, 2) },
  { id: 'cart-single-3', title: '94 / Корзина — один товар, 3 шт.', file: '94-cart-single-3.svg', svg: cartScreen(false, 3) },
  { id: 'product-quantity-3', title: '95 / Карточка — количество 3', file: '95-product-quantity-3.svg', svg: productScreen('quantity-3') },
  { id: 'product-added-3', title: '96 / Три товара добавлены', file: '96-product-added-3.svg', svg: productScreen('product-added-3') },
  { id: 'product-second-quantity-3', title: '97 / Тоник — количество 3', file: '97-product-second-quantity-3.svg', svg: productSecondScreen('quantity-3') },
  { id: 'product-second-added', title: '98 / Тоник — один товар добавлен', file: '98-product-second-added.svg', svg: productSecondScreen('added-1') },
  { id: 'product-second-added-3', title: '99 / Тоник — три товара добавлены', file: '99-product-second-added-3.svg', svg: productSecondScreen('added-3') },
  { id: 'product-second-usage', title: '100 / Тоник — применение', file: '100-product-second-usage.svg', svg: productSecondScreen('usage') },
  { id: 'product-second-composition', title: '101 / Тоник — состав', file: '101-product-second-composition.svg', svg: productSecondScreen('composition') },
  { id: 'product-second-reviews', title: '102 / Тоник — отзывы', file: '102-product-second-reviews.svg', svg: productSecondScreen('reviews') },
  { id: 'product-consultation-filled', title: '103 / Консультация — данные заполнены', file: '103-product-consultation-filled.svg', svg: productConsultationScreen('filled') },
  { id: 'product-consultation-success', title: '104 / Консультация — запрос принят', file: '104-product-consultation-success.svg', svg: productConsultationScreen('success') },
  { id: 'cart-toner-1', title: '105 / Корзина — тоник, 1 шт.', file: '105-cart-toner-1.svg', svg: cartScreen(false, 1, products[1]) },
  { id: 'cart-toner-2', title: '106 / Корзина — тоник, 2 шт.', file: '106-cart-toner-2.svg', svg: cartScreen(false, 2, products[1]) },
  { id: 'cart-toner-3', title: '107 / Корзина — тоник, 3 шт.', file: '107-cart-toner-3.svg', svg: cartScreen(false, 3, products[1]) },
  { id: 'cart-vitamin-1', title: '108 / Корзина — маска, 1 шт.', file: '108-cart-vitamin-1.svg', svg: cartScreen(false, 1, products[2]) },
  { id: 'cart-vitamin-2', title: '109 / Корзина — маска, 2 шт.', file: '109-cart-vitamin-2.svg', svg: cartScreen(false, 2, products[2]) },
  { id: 'cart-vitamin-3', title: '110 / Корзина — маска, 3 шт.', file: '110-cart-vitamin-3.svg', svg: cartScreen(false, 3, products[2]) },
  { id: 'cart-multi-1-1', title: '111 / Корзина — товары 1 + 1', file: '111-cart-multi-1-1.svg', svg: cartStateScreen('multi-1-1') },
  { id: 'cart-multi-1-2', title: '112 / Корзина — товары 1 + 2', file: '112-cart-multi-1-2.svg', svg: cartStateScreen('multi-1-2') },
  { id: 'cart-multi-1-3', title: '113 / Корзина — товары 1 + 3', file: '113-cart-multi-1-3.svg', svg: cartStateScreen('multi-1-3') },
  { id: 'cart-multi-2-2', title: '114 / Корзина — товары 2 + 2', file: '114-cart-multi-2-2.svg', svg: cartStateScreen('multi-2-2') },
  { id: 'cart-multi-2-3', title: '115 / Корзина — товары 2 + 3', file: '115-cart-multi-2-3.svg', svg: cartStateScreen('multi-2-3') },
  { id: 'cart-multi-3-2', title: '116 / Корзина — товары 3 + 2', file: '116-cart-multi-3-2.svg', svg: cartStateScreen('multi-3-2') },
  { id: 'cart-multi-3-3', title: '117 / Корзина — товары 3 + 3', file: '117-cart-multi-3-3.svg', svg: cartStateScreen('multi-3-3') },
  { id: 'account-address-add-filled', title: '118 / Адрес — данные заполнены', file: '118-account-address-add-filled.svg', svg: accountAddressFormScreen('add-filled') },
  { id: 'account-profile-order-off', title: '119 / Профиль — уведомления о заказах выключены', file: '119-account-profile-order-off.svg', svg: accountProfileScreen('order-off') },
  { id: 'account-settings', title: '120 / Кабинет — настройки', file: '120-account-settings.svg', svg: accountSettingsScreen(false) },
  { id: 'account-settings-saved', title: '121 / Настройки — сохранено', file: '121-account-settings-saved.svg', svg: accountSettingsScreen(true) },
  { id: 'forgot-password-filled', title: '122 / Восстановление — email заполнен', file: '122-forgot-password-filled.svg', svg: forgotPasswordScreen(true) },
  { id: 'registration-filled', title: '123 / Регистрация — данные заполнены', file: '123-registration-filled.svg', svg: registrationScreen('filled') },
  { id: 'registration-filled-consent', title: '124 / Регистрация — данные и согласие', file: '124-registration-filled-consent.svg', svg: registrationScreen('filled-consent') },
  { id: 'contact-filled', title: '125 / Контакты — форма заполнена', file: '125-contact-filled.svg', svg: contactsScreen(true) },
  { id: 'checkout-payment-cash', title: '126 / Checkout — оплата при получении', file: '126-checkout-payment-cash.svg', svg: checkoutPaymentScreen(true, 'cash') },
  { id: 'checkout-payment-cash-consent-off', title: '127 / Оплата при получении — согласие выключено', file: '127-checkout-payment-cash-consent-off.svg', svg: checkoutPaymentScreen(false, 'cash') },
  { id: 'lotions', title: '128 / Категория — лосьоны', file: '128-lotions.svg', svg: listingScreen({ title: 'ЛОСЬОНЫ', subtitle: 'Лёгкие формулы для увлажнения, смягчения и ежедневного ухода.', active: 'ПРОДУКЦИЯ', badge: 'ЛОСЬОНЫ', selection: [products[1], products[2], products[0], products[5]] }) },
  { id: 'oils', title: '129 / Категория — масла', file: '129-oils.svg', svg: listingScreen({ title: 'МАСЛА', subtitle: 'Питательные текстуры для комфорта кожи и восстановления барьера.', active: 'ПРОДУКЦИЯ', badge: 'МАСЛА', selection: [products[5], products[2], products[4], products[0]] }) },
  { id: 'milks', title: '130 / Категория — молочко', file: '130-milks.svg', svg: listingScreen({ title: 'МОЛОЧКО', subtitle: 'Деликатное очищение кожи лица и тела без ощущения стянутости.', active: 'ПРОДУКЦИЯ', badge: 'ОЧИЩЕНИЕ', selection: [products[1], products[5], products[2], products[0]] }) },
  { id: 'mousses', title: '131 / Категория — муссы', file: '131-mousses.svg', svg: listingScreen({ title: 'МУССЫ', subtitle: 'Воздушные очищающие формулы для ежедневного ритуала.', active: 'ПРОДУКЦИЯ', badge: 'ОЧИЩЕНИЕ', selection: [products[2], products[1], products[5], products[3]] }) },
  { id: 'peels', title: '132 / Категория — пилинги и скрабы', file: '132-peels.svg', svg: listingScreen({ title: 'ПИЛИНГИ И СКРАБЫ', subtitle: 'Обновление текстуры кожи и подготовка к активному уходу.', active: 'ПРОДУКЦИЯ', badge: 'ЭКСФОЛИАЦИЯ', selection: [products[3], products[2], products[5], products[1]] }) },
  { id: 'foundations', title: '133 / Категория — тональные кремы', file: '133-foundations.svg', svg: listingScreen({ title: 'ТОНАЛЬНЫЕ КРЕМЫ', subtitle: 'Ровный тон, комфортное покрытие и ухаживающие компоненты.', active: 'ПРОДУКЦИЯ', badge: 'MAKE-UP', selection: [products[4], products[0], products[3], products[2]] }) },
  { id: 'emulsions', title: '134 / Категория — эмульсии', file: '134-emulsions.svg', svg: listingScreen({ title: 'ЭМУЛЬСИИ', subtitle: 'Лёгкий уход для увлажнения, баланса и защиты кожи.', active: 'ПРОДУКЦИЯ', badge: 'ЭМУЛЬСИИ', selection: [products[0], products[4], products[1], products[5]] }) },
  { id: 'gels', title: '135 / Категория — гели', file: '135-gels.svg', svg: listingScreen({ title: 'ГЕЛИ', subtitle: 'Свежие текстуры для очищения, увлажнения и локального ухода.', active: 'ПРОДУКЦИЯ', badge: 'ГЕЛИ', selection: [products[1], products[4], products[2], products[5]] }) },
  { id: 'hypo-sensible', title: '136 / Линия Hypo-Sensible', file: '136-hypo-sensible.svg', svg: extendedLineScreen({ title: 'HYPO-SENSIBLE', subtitle: 'Уход для чувствительной кожи.', copy: 'Мягкие формулы для комфорта, очищения и поддержки защитного барьера.', color: C.green, src: images.toner }) },
  { id: 'hydraderm', title: '137 / Линия 100% Hydraderm', file: '137-hydraderm.svg', svg: extendedLineScreen({ title: '100% HYDRADERM', subtitle: 'Линия интенсивного увлажнения.', copy: 'Последовательный уход для обезвоженной кожи и длительного комфорта.', color: '#56798A', src: images.radiance }) },
  { id: 'academy-men', title: '138 / Линия Academie Men', file: '138-academy-men.svg', svg: extendedLineScreen({ title: 'ACADEMIE MEN', subtitle: 'Профессиональный домашний уход для мужчин.', copy: 'Очищение, увлажнение и восстановление в лаконичном протоколе.', color: C.gold, src: images.lift }) },
  { id: 'academy-body', title: '139 / Линия Academie Body', file: '139-academy-body.svg', svg: extendedLineScreen({ title: 'ACADEMIE BODY', subtitle: 'Уход за кожей тела.', copy: 'Очищение, питание и поддержка гладкости кожи в ежедневном ритуале.', color: '#8A6F61', src: images.serum }) },
  { id: 'lines-more', title: '140 / Все линии — продолжение', file: '140-lines-more.svg', svg: linesScreen(2) },
  { id: 'vintage', title: '141 / Линия Vintage', file: '141-vintage.svg', svg: extendedLineScreen({ title: 'VINTAGE', subtitle: 'Лимитированные формулы и исторические рецептуры.', copy: 'Премиальный anti-age уход с акцентом на текстуры и ритуал применения.', color: C.gold, src: images.antiAge }) },
  { id: 'bronzecran', title: '142 / Линия Bronzecran', file: '142-bronzecran.svg', svg: extendedLineScreen({ title: 'BRONZECRAN', subtitle: 'Профессиональная защита кожи от солнца.', copy: 'Средства для лица и тела с разным уровнем SPF и уходом после загара.', color: '#A46A35', src: images.lift }) },
  { id: 'bronzexpress', title: '143 / Линия Bronz’express', file: '143-bronzexpress.svg', svg: extendedLineScreen({ title: "BRONZ’EXPRESS", subtitle: 'Средства для равномерного автозагара.', copy: 'Формулы для лица и тела с увлажняющим и смягчающим действием.', color: '#9A623C', src: images.radiance }) },
  { id: 'acadepil', title: '144 / Линия Acad’Epil', file: '144-acadepil.svg', svg: extendedLineScreen({ title: "ACAD’EPIL", subtitle: 'Специальный уход после депиляции.', copy: 'Смягчение кожи, снижение дискомфорта и поддержка гладкости.', color: '#7B5265', src: images.toner }) },
  { id: 'make-up', title: '145 / Линия Make-Up', file: '145-make-up.svg', svg: extendedLineScreen({ title: 'MAKE-UP', subtitle: 'Тональные продукты с ухаживающими компонентами.', copy: 'Ровный тон, комфортное покрытие и сочетание макияжа с ежедневным уходом.', color: C.ink, src: images.antiAge }) },
  { id: 'ampoules', title: '146 / Линия Ampoules', file: '146-ampoules.svg', svg: extendedLineScreen({ title: 'AMPOULES', subtitle: 'Концентрированные курсы домашнего ухода.', copy: 'Ампулы для увлажнения, сияния и поддержки кожи в интенсивных программах.', color: C.red, src: images.serum }) },
  { id: 'sets', title: '147 / Линия Academie Set', file: '147-sets.svg', svg: extendedLineScreen({ title: 'ACADEMIE SET', subtitle: 'Готовые наборы профессионального ухода.', copy: 'Сочетания продуктов для подарка, знакомства с линией или полного протокола.', color: C.green, src: images.vitamin }) },
  { id: 'youth-active-lift', title: '148 / Линия Youth Active Lift', file: '148-youth-active-lift.svg', svg: extendedLineScreen({ title: 'YOUTH ACTIVE LIFT', subtitle: 'Уход для кожи с признаками возрастных изменений.', copy: 'Поддержка плотности, увлажнения и более гладкого визуального рельефа.', color: '#6E536C', src: images.lift }) },
  { id: 'derm-dehydrated', title: '149 / Derm Acte — обезвоженная кожа', file: '149-derm-dehydrated.svg', svg: listingScreen({ title: 'СИЛЬНО ОБЕЗВОЖЕННАЯ КОЖА', subtitle: 'Derm Acte: интенсивное увлажнение и восстановление ощущения комфорта.', active: 'ЛИНИИ', badge: 'DERM ACTE', selection: [products[0], products[3], products[4], products[1]] }) },
  { id: 'derm-aging', title: '150 / Derm Acte — признаки увядания', file: '150-derm-aging.svg', svg: listingScreen({ title: 'ПРИЗНАКИ УВЯДАНИЯ', subtitle: 'Derm Acte: профессиональные anti-age формулы для плотности и гладкости.', active: 'ЛИНИИ', badge: 'DERM ACTE', selection: [products[3], products[4], products[0], products[2]] }) },
  { id: 'derm-pigmentation', title: '151 / Derm Acte — гиперпигментация', file: '151-derm-pigmentation.svg', svg: listingScreen({ title: 'ГИПЕРПИГМЕНТАЦИЯ', subtitle: 'Derm Acte: подбор для более ровного и сияющего визуального тона.', active: 'ЛИНИИ', badge: 'DERM ACTE', selection: [products[4], products[2], products[5], products[0]] }) },
  { id: 'derm-acne', title: '152 / Derm Acte — проблемная кожа', file: '152-derm-acne.svg', svg: listingScreen({ title: 'ПРОБЛЕМНАЯ КОЖА С АКНЕ', subtitle: 'Derm Acte: деликатное очищение, баланс и последовательный уход.', active: 'ЛИНИИ', badge: 'DERM ACTE', selection: [products[1], products[5], products[2], products[3]] }) },
  { id: 'derm-irritated', title: '153 / Derm Acte — раздражённая кожа', file: '153-derm-irritated.svg', svg: listingScreen({ title: 'РАЗДРАЖЁННАЯ КОЖА', subtitle: 'Derm Acte: мягкие решения для снижения ощущения дискомфорта.', active: 'ЛИНИИ', badge: 'DERM ACTE', selection: [products[1], products[0], products[5], products[2]] }) },
  { id: 'visage-normal', title: '154 / Visage — нормальная и комбинированная кожа', file: '154-visage-normal.svg', svg: listingScreen({ title: 'НОРМАЛЬНАЯ И КОМБИНИРОВАННАЯ КОЖА', subtitle: 'Academie Visage: базовый уход, баланс и ежедневная защита.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[0], products[5], products[1], products[4]] }) },
  { id: 'visage-oily', title: '155 / Visage — жирная кожа', file: '155-visage-oily.svg', svg: listingScreen({ title: 'ЖИРНАЯ КОЖА', subtitle: 'Academie Visage: очищение и лёгкие текстуры для ежедневного баланса.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[1], products[5], products[2], products[4]] }) },
  { id: 'visage-dry', title: '156 / Visage — сухая кожа', file: '156-visage-dry.svg', svg: listingScreen({ title: 'СУХАЯ КОЖА', subtitle: 'Academie Visage: питание, увлажнение и поддержка защитного барьера.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[0], products[4], products[3], products[1]] }) },
  { id: 'visage-redness', title: '157 / Visage — кожа с покраснениями', file: '157-visage-redness.svg', svg: listingScreen({ title: 'КОЖА С ПОКРАСНЕНИЯМИ', subtitle: 'Academie Visage: мягкий уход и комфорт для реактивной кожи.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[1], products[0], products[5], products[2]] }) },
  { id: 'visage-aging', title: '158 / Visage — признаки увядания', file: '158-visage-aging.svg', svg: listingScreen({ title: 'КОЖА С ПРИЗНАКАМИ УВЯДАНИЯ', subtitle: 'Academie Visage: ежедневная поддержка упругости и увлажнения.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[0], products[4], products[3], products[2]] }) },
  { id: 'visage-all', title: '159 / Visage — все типы кожи', file: '159-visage-all.svg', svg: listingScreen({ title: 'ДЛЯ ВСЕХ ТИПОВ КОЖИ', subtitle: 'Academie Visage: универсальные продукты для базового ухода.', active: 'ЛИНИИ', badge: 'ACADEMIE VISAGE', selection: [products[5], products[1], products[0], products[2]] }) },
  { id: 'newsletter', title: '160 / Рассылки', file: '160-newsletter.svg', svg: newsletterScreen() },
  { id: 'newsletter-filled', title: '161 / Рассылки — данные заполнены', file: '161-newsletter-filled.svg', svg: newsletterScreen('filled') },
  { id: 'newsletter-success', title: '162 / Рассылки — подписка оформлена', file: '162-newsletter-success.svg', svg: newsletterScreen('success') },
  { id: 'blog-archive', title: '163 / Архив блога', file: '163-blog-archive.svg', svg: blogArchiveScreen() },
  { id: 'product-review-form', title: '164 / Отзыв — форма', file: '164-product-review-form.svg', svg: productReviewScreen() },
  { id: 'product-review-filled', title: '165 / Отзыв — данные заполнены', file: '165-product-review-filled.svg', svg: productReviewScreen('filled') },
  { id: 'product-review-success', title: '166 / Отзыв — отправлен', file: '166-product-review-success.svg', svg: productReviewScreen('success') },
];

function hotspot(from, to, name, x, y, width, height, transition = 'DISSOLVE') {
  return { from, to, name, x, y, width, height, transition };
}

const interactions = [];
const loggedInScreens = new Set([
  'account', 'orders', 'order-detail', 'account-profile', 'account-addresses',
  'account-profile-saved', 'account-profile-order-off', 'account-settings', 'account-settings-saved', 'account-address-add', 'account-address-add-filled', 'account-address-edit', 'account-address-delete',
]);
const cartFilledScreens = new Set([
  'product-added',
  'product-added-2',
  'product-added-3',
  'product-second-added',
  'product-second-added-2',
  'product-second-added-3',
  'quick-view-added',
  'cart',
  'cart-single-2',
  'cart-single-3',
  'cart-toner-1',
  'cart-toner-2',
  'cart-toner-3',
  'cart-vitamin-1',
  'cart-vitamin-2',
  'cart-vitamin-3',
  'cart-multi-1-1',
  'cart-multi-1-2',
  'cart-multi-1-3',
  'cart-multi-2-2',
  'cart-multi-2-3',
  'cart-multi-3-2',
  'cart-multi-3-3',
  'cart-quantity',
  'cart-quantity-3',
  'cart-promo',
  'cart-promo-error',
  'checkout',
  'checkout-delivery',
  'checkout-post',
  'checkout-validation',
  'checkout-pickup',
  'checkout-courier',
  'checkout-payment',
  'checkout-payment-cash',
  'checkout-payment-cash-consent-off',
  'checkout-consent-off',
  'payment-failed',
]);
const overlayScreens = new Set([
  'quick-view',
  'quick-view-added',
  'product-consultation',
  'product-consultation-filled',
  'product-consultation-success',
  'payment-failed',
  'account-address-delete',
]);
const specificCartTargets = {
  'product-added': 'cart',
  'product-added-2': 'cart-single-2',
  'product-added-3': 'cart-single-3',
  'product-second-added': 'cart-toner-1',
  'product-second-added-2': 'cart-toner-2',
  'product-second-added-3': 'cart-toner-3',
  'quick-view-added': 'cart',
};
for (const screen of screenDefinitions) {
  const cartTarget = screen.id.startsWith('cart')
    ? screen.id
    : specificCartTargets[screen.id] || (cartFilledScreens.has(screen.id) ? 'cart' : 'empty-cart');
  const accountTarget = loggedInScreens.has(screen.id) ? 'account' : 'login';
  if (overlayScreens.has(screen.id)) continue;
  interactions.push(
    hotspot(screen.id, 'contacts', 'WhatsApp → Контакты', 1228, 0, 160, 30),
    hotspot(screen.id, 'home', 'Логотип → Главная', 52, 38, 220, 60),
    hotspot(screen.id, 'catalog', 'Навигация → Каталог', 52, 104, 112, 46),
    hotspot(screen.id, 'popular', 'Навигация → Популярное', 168, 104, 142, 46),
    hotspot(screen.id, 'complexes', 'Навигация → Комплексы', 308, 104, 132, 46),
    hotspot(screen.id, 'menu-lines', 'Навигация → Линии', 440, 104, 90, 46),
    hotspot(screen.id, 'menu-products', 'Навигация → Продукция', 530, 104, 132, 46),
    hotspot(screen.id, 'delivery', 'Навигация → Доставка и оплата', 660, 104, 208, 46),
    hotspot(screen.id, 'contacts', 'Навигация → Контакты', 868, 104, 112, 46),
    hotspot(screen.id, 'discounts', 'Навигация → Скидки', 980, 104, 90, 46),
    hotspot(screen.id, 'new', 'Навигация → Новинки', 1066, 104, 96, 46),
    hotspot(screen.id, 'search-suggestions', 'Поиск → Подсказки', 820, 42, 302, 52),
    hotspot(screen.id, accountTarget, 'Аккаунт', 1148, 42, 98, 52),
    hotspot(screen.id, cartTarget, 'Корзина', 1260, 42, 128, 52),
  );
}

interactions.push(
  hotspot('home', 'catalog', 'Главный CTA → Каталог', 64, 586, 226, 46),
  hotspot('home', 'delivery', 'Главный CTA → Доставка', 307, 586, 244, 46),
  hotspot('home', 'product', 'Главный товар → Карточка', 748, 176, 604, 448),
  hotspot('home', 'derm-acte', 'Категория Derm Acte', 64, 737, 304, 144),
  hotspot('home', 'visage', 'Категория Visage', 392, 737, 304, 144),
  hotspot('menu-lines', 'lines', 'Все линии', 52, 168, 240, 70),
  hotspot('menu-products', 'products', 'Вся продукция', 52, 168, 260, 70),
  hotspot('catalog', 'filter-open', 'Фильтр → Тип продукта', 52, 326, 254, 62),
  hotspot('catalog', 'filter-line-open', 'Фильтр → Линия', 52, 390, 254, 62),
  hotspot('catalog', 'filter-skin-open', 'Фильтр → Задача кожи', 52, 454, 254, 62),
  hotspot('catalog', 'sort-open', 'Открыть сортировку', 1148, 272, 236, 58),
  hotspot('catalog', 'catalog-page-2', 'Каталог → Страница 2', 792, 930, 150, 60),
  hotspot('sort-open', 'catalog', 'Сортировка → Популярность', 1138, 322, 238, 43),
  hotspot('sort-open', 'catalog-page-2', 'Сортировка → Сначала новые', 1138, 364, 238, 43),
  hotspot('sort-open', 'sort-price-asc', 'Сортировка → Цена по возрастанию', 1138, 405, 238, 43),
  hotspot('sort-open', 'sort-price-desc', 'Сортировка → Цена по убыванию', 1138, 446, 238, 48),
  hotspot('sort-price-asc', 'sort-open', 'Изменить сортировку', 1108, 272, 276, 58),
  hotspot('sort-price-desc', 'sort-open', 'Изменить сортировку', 1108, 272, 276, 58),
  hotspot('sort-price-desc', 'product', 'Сортировка desc → Карточка 1', 340, 340, 238, 324),
  hotspot('catalog-page-2', 'catalog', 'Страница 2 → Страница 1', 742, 930, 90, 60),
  hotspot('quick-view', 'catalog', 'Закрыть быстрый просмотр', 1090, 220, 70, 70),
  hotspot('quick-view', 'product-second', 'Открыть полную карточку', 714, 700, 404, 68),
  hotspot('filter-open', 'catalog', 'Тип продукта → Свернуть', 52, 326, 254, 62),
  hotspot('filter-open', 'filtered', 'Тип продукта → Крем', 52, 366, 254, 40),
  hotspot('filter-open', 'serums', 'Тип продукта → Сыворотка', 52, 404, 254, 40),
  hotspot('filter-open', 'masks', 'Тип продукта → Маска', 52, 442, 254, 40),
  hotspot('filter-open', 'toners', 'Тип продукта → Тоник', 52, 480, 254, 40),
  hotspot('filter-open', 'filter-line-open', 'Тип открыт → Линия', 52, 562, 254, 62),
  hotspot('filter-open', 'filter-skin-open', 'Тип открыт → Задача кожи', 52, 626, 254, 62),
  hotspot('filter-line-open', 'filter-open', 'Линия открыта → Тип продукта', 52, 326, 254, 62),
  hotspot('filter-line-open', 'catalog', 'Линия → Свернуть', 52, 390, 254, 62),
  hotspot('filter-line-open', 'filter-line-selected', 'Линия → Derm Acte', 52, 430, 254, 40),
  hotspot('filter-line-open', 'filter-line-selected', 'Линия → Académie Visage', 52, 468, 254, 40),
  hotspot('filter-line-open', 'filter-line-selected', 'Линия → Hypo-Sensible', 52, 506, 254, 40),
  hotspot('filter-line-open', 'filter-line-selected', 'Линия → 100% Hydraderm', 52, 544, 254, 40),
  hotspot('filter-line-open', 'filter-skin-open', 'Линия открыта → Задача кожи', 52, 628, 254, 62),
  hotspot('filter-skin-open', 'filter-open', 'Задача открыта → Тип продукта', 52, 326, 254, 62),
  hotspot('filter-skin-open', 'filter-line-open', 'Задача открыта → Линия', 52, 390, 254, 62),
  hotspot('filter-skin-open', 'catalog', 'Задача кожи → Свернуть', 52, 454, 254, 62),
  hotspot('filter-skin-open', 'filter-skin-selected', 'Задача кожи → Увлажнение', 52, 494, 254, 40),
  hotspot('filter-skin-open', 'filter-skin-selected', 'Задача кожи → Чувствительность', 52, 532, 254, 40),
  hotspot('filter-skin-open', 'filter-skin-selected', 'Задача кожи → Anti-age', 52, 570, 254, 40),
  hotspot('filter-skin-open', 'filter-skin-selected', 'Задача кожи → Восстановление', 52, 608, 254, 40),
  hotspot('filtered', 'filter-open', 'Крем → Снять выбор', 52, 366, 254, 40),
  hotspot('filtered', 'filter-line-open', 'Крем выбран → Линия', 52, 562, 254, 62),
  hotspot('filtered', 'filter-skin-open', 'Крем выбран → Задача кожи', 52, 626, 254, 62),
  hotspot('filtered', 'catalog', 'Крем → Сбросить все', 52, 744, 170, 48),
  hotspot('filtered', 'product', 'Открыть результат', 340, 340, 238, 324),
  hotspot('filter-line-selected', 'filter-line-open', 'Derm Acte → Снять выбор', 52, 430, 254, 40),
  hotspot('filter-line-selected', 'filter-open', 'Линия выбрана → Тип продукта', 52, 326, 254, 62),
  hotspot('filter-line-selected', 'filters-combined', 'Линия выбрана → Добавить задачу', 52, 628, 254, 62),
  hotspot('filter-line-selected', 'catalog', 'Линия → Сбросить все', 52, 748, 190, 48),
  hotspot('filter-skin-selected', 'filter-skin-open', 'Увлажнение → Снять выбор', 52, 494, 254, 40),
  hotspot('filter-skin-selected', 'filter-open', 'Задача выбрана → Тип продукта', 52, 326, 254, 62),
  hotspot('filter-skin-selected', 'filter-line-open', 'Задача выбрана → Линия', 52, 390, 254, 62),
  hotspot('filter-skin-selected', 'catalog', 'Задача → Сбросить все', 52, 790, 190, 48),
  hotspot('filters-combined', 'filter-open', 'Комбинированный фильтр → Тип', 52, 326, 254, 62),
  hotspot('filters-combined', 'filter-line-open', 'Комбинированный фильтр → Линия', 52, 390, 254, 62),
  hotspot('filters-combined', 'filter-skin-open', 'Комбинированный фильтр → Задача', 52, 454, 254, 62),
  hotspot('filters-combined', 'filter-line-selected', 'Чип Крем → Удалить', 52, 558, 236, 40),
  hotspot('filters-combined', 'filtered', 'Чип Derm Acte → Удалить', 52, 598, 236, 40),
  hotspot('filters-combined', 'filter-line-selected', 'Чип Anti-age → Удалить', 52, 638, 236, 40),
  hotspot('filters-combined', 'catalog', 'Комбинированный фильтр → Сбросить', 52, 680, 190, 48),
  hotspot('filter-line-selected', 'product', 'Линия → Карточка товара', 340, 340, 238, 324),
  hotspot('filter-skin-selected', 'product', 'Задача → Карточка товара', 340, 340, 238, 324),
  hotspot('filters-combined', 'product', 'Комбинированный результат → Товар', 340, 340, 238, 324),
  ...[
    'derm-acte', 'visage', 'scientific-system', 'aromatherapie', 'hypo-sensible', 'hydraderm', 'academy-men', 'academy-body',
    'vintage', 'bronzecran', 'bronzexpress', 'acadepil', 'make-up', 'ampoules', 'sets', 'youth-active-lift',
  ].flatMap((source) => [
    hotspot(source, {
      'derm-acte': 'creams',
      visage: 'popular',
      'scientific-system': 'serums',
      aromatherapie: 'products',
      'hypo-sensible': 'toners',
      hydraderm: 'creams',
      'academy-men': 'gels',
      'academy-body': 'lotions',
      vintage: 'creams',
      bronzecran: 'lotions',
      bronzexpress: 'lotions',
      acadepil: 'emulsions',
      'make-up': 'foundations',
      ampoules: 'serums',
      sets: 'complexes',
      'youth-active-lift': 'creams',
    }[source], `${source} → Смотреть товары`, 52, 440, 256, 74),
    ...[0, 1, 2, 3].map((index) => hotspot(
      source,
      index % 2 === 0 ? 'product' : 'product-second',
      `${source} → Товар ${index + 1}`,
      52 + index * 328,
      752,
      324,
      248,
    )),
  ]),
  ...['derm-dehydrated', 'derm-aging', 'derm-pigmentation', 'derm-acne', 'derm-irritated'].map((target, index) => hotspot(
    'derm-acte',
    target,
    `Derm Acte → Задача ${index + 1}`,
    64 + index * 218,
    594,
    200,
    88,
  )),
  ...['visage-normal', 'visage-oily', 'visage-dry', 'visage-redness', 'visage-aging', 'visage-all'].map((target, index) => hotspot(
    'visage',
    target,
    `Academie Visage → Задача ${index + 1}`,
    64 + index * 218,
    594,
    200,
    88,
  )),
  hotspot('complexes', 'product', 'Открыть комплекс', 52, 324, 430, 520),
  hotspot('discounts', 'derm-acte', 'Главная акция → Derm Acte', 52, 414, 250, 70),
  hotspot('discounts', 'products', 'Акция → Каталог продукции', 52, 570, 430, 320),
  hotspot('search', 'product', 'Открыть найденный товар', 340, 340, 238, 324),
  hotspot('search', 'search-empty', 'Демо → Нет результатов', 1120, 240, 268, 60),
  hotspot('search-suggestions', 'search', 'Подсказки → Показать все', 1210, 512, 158, 48),
  hotspot('search-empty', 'catalog', 'Нет результатов → Каталог', 560, 600, 320, 86),
  hotspot('search-empty', 'creams', 'Нет результатов → Кремы', 52, 796, 324, 94),
  hotspot('search-empty', 'serums', 'Нет результатов → Сыворотки', 380, 796, 324, 94),
  hotspot('search-empty', 'masks', 'Нет результатов → Маски', 708, 796, 324, 94),
  hotspot('search-empty', 'derm-acte', 'Нет результатов → Derm Acte', 1036, 796, 340, 94),
  hotspot('product-reviews', 'product-review-form', 'Отзывы → Оставить отзыв', 748, 916, 260, 60),
  hotspot('product-second-reviews', 'product-review-form', 'Отзывы о тонике → Оставить отзыв', 748, 916, 260, 60),
  hotspot('product-review-form', 'product-review-filled', 'Заполнить отзыв', 520, 420, 846, 270),
  hotspot('product-review-form', 'product-review-filled', 'Форма отзыва → Продолжить', 520, 704, 320, 62),
  hotspot('product-review-form', 'product-reviews', 'Отзыв → Отменить', 836, 704, 230, 62),
  hotspot('product-review-filled', 'product-review-success', 'Отправить отзыв', 520, 704, 320, 62),
  hotspot('product-review-filled', 'product-reviews', 'Заполненный отзыв → Отменить', 836, 704, 230, 62),
  hotspot('product-review-success', 'product-reviews', 'Вернуться к отзывам', 782, 666, 342, 72),
  ...['product', 'gallery', 'product-usage', 'product-reviews', 'product-composition', 'product-quantity-2', 'product-quantity-3', 'product-added', 'product-added-2', 'product-added-3'].flatMap((source) => [
    hotspot(source, 'product', 'Таб → Описание', 744, 806, 138, 58),
    hotspot(source, 'product-usage', 'Таб → Применение', 878, 806, 150, 58),
    hotspot(source, 'product-reviews', 'Таб → Отзывы', 1026, 806, 118, 58),
    hotspot(source, 'product-composition', 'Таб → Состав', 1132, 806, 104, 58),
    hotspot(source, 'product', 'Миниатюра → Основное фото', 56, 212, 112, 112),
    hotspot(source, 'gallery', 'Миниатюра → Второе фото', 56, 320, 112, 112),
    hotspot(source, 'delivery', 'Карточка товара → Доставка и оплата', 744, 686, 494, 104),
  ]),
  ...['product', 'gallery', 'product-usage', 'product-reviews', 'product-composition'].flatMap((source) => [
    hotspot(source, 'product-quantity-2', 'Количество → Плюс', 836, 614, 48, 64),
    hotspot(source, 'product-added', 'Добавить 1 товар в корзину', 884, 606, 354, 76),
  ]),
  hotspot('product-quantity-2', 'product', 'Количество 2 → Минус', 754, 614, 48, 64),
  hotspot('product-quantity-2', 'product-quantity-3', 'Количество 2 → Плюс', 836, 614, 48, 64),
  hotspot('product-quantity-2', 'product-added-2', 'Добавить 2 товара в корзину', 884, 606, 354, 76),
  hotspot('product-quantity-3', 'product-quantity-2', 'Количество 3 → Минус', 754, 614, 48, 64),
  hotspot('product-quantity-3', 'product-added-3', 'Добавить 3 товара в корзину', 884, 606, 354, 76),
  hotspot('product-added', 'product-added-2', 'Добавленный товар → Плюс', 836, 614, 48, 64),
  hotspot('product-added-2', 'product-added', 'Два товара → Минус', 754, 614, 48, 64),
  hotspot('product-added-2', 'product-added-3', 'Два товара → Плюс', 836, 614, 48, 64),
  hotspot('product-added-3', 'product-added-2', 'Три товара → Минус', 754, 614, 48, 64),
  hotspot('product-added', 'cart', 'Кнопка товара → Корзина, 1 шт.', 884, 606, 354, 76),
  hotspot('product-added-2', 'cart-single-2', 'Кнопка товара → Корзина, 2 шт.', 884, 606, 354, 76),
  hotspot('product-added-3', 'cart-single-3', 'Кнопка товара → Корзина, 3 шт.', 884, 606, 354, 76),
  hotspot('product-added', 'cart', 'Уведомление → Корзина, 1 шт.', 1002, 156, 382, 128),
  hotspot('product-added-2', 'cart-single-2', 'Уведомление → Корзина, 2 шт.', 1002, 156, 382, 128),
  hotspot('product-added-3', 'cart-single-3', 'Уведомление → Корзина, 3 шт.', 1002, 156, 382, 128),
  ...['product-second', 'product-second-usage', 'product-second-reviews', 'product-second-composition', 'product-second-quantity-2', 'product-second-quantity-3', 'product-second-added', 'product-second-added-2', 'product-second-added-3'].flatMap((source) => [
    hotspot(source, 'product-second', 'Тоник → Описание', 744, 806, 138, 58),
    hotspot(source, 'product-second-usage', 'Тоник → Применение', 878, 806, 150, 58),
    hotspot(source, 'product-second-composition', 'Тоник → Состав', 1026, 806, 112, 58),
    hotspot(source, 'product-second-reviews', 'Тоник → Отзывы', 1132, 806, 104, 58),
    hotspot(source, 'product-consultation', 'Тоник → Консультация', 750, 688, 488, 98),
  ]),
  ...['product-second', 'product-second-usage', 'product-second-reviews', 'product-second-composition'].flatMap((source) => [
    hotspot(source, 'product-second-quantity-2', 'Тоник → Плюс', 836, 614, 48, 64),
    hotspot(source, 'product-second-added', 'Тоник → Добавить 1 товар', 884, 606, 354, 76),
  ]),
  hotspot('product-second-quantity-2', 'product-second', 'Тоник, 2 шт. → Минус', 754, 614, 48, 64),
  hotspot('product-second-quantity-2', 'product-second-quantity-3', 'Тоник, 2 шт. → Плюс', 836, 614, 48, 64),
  hotspot('product-second-quantity-2', 'product-second-added-2', 'Тоник, 2 шт. → Добавить', 884, 606, 354, 76),
  hotspot('product-second-quantity-3', 'product-second-quantity-2', 'Тоник, 3 шт. → Минус', 754, 614, 48, 64),
  hotspot('product-second-quantity-3', 'product-second-added-3', 'Тоник, 3 шт. → Добавить', 884, 606, 354, 76),
  hotspot('product-second-added', 'product-second-added-2', 'Тоник добавлен, 1 шт. → Плюс', 836, 614, 48, 64),
  hotspot('product-second-added-2', 'product-second-added', 'Тоник добавлен, 2 шт. → Минус', 754, 614, 48, 64),
  hotspot('product-second-added-2', 'product-second-added-3', 'Тоник добавлен, 2 шт. → Плюс', 836, 614, 48, 64),
  hotspot('product-second-added-3', 'product-second-added-2', 'Тоник добавлен, 3 шт. → Минус', 754, 614, 48, 64),
  hotspot('product-second-added', 'cart-toner-1', 'Тоник → Корзина, 1 шт.', 884, 606, 354, 76),
  hotspot('product-second-added-2', 'cart-toner-2', 'Тоник → Корзина, 2 шт.', 884, 606, 354, 76),
  hotspot('product-second-added-3', 'cart-toner-3', 'Тоник → Корзина, 3 шт.', 884, 606, 354, 76),
  hotspot('product-second-added', 'cart-toner-1', 'Уведомление тоника → Корзина, 1 шт.', 992, 154, 392, 130),
  hotspot('product-second-added-2', 'cart-toner-2', 'Уведомление тоника → Корзина, 2 шт.', 992, 154, 392, 130),
  hotspot('product-second-added-3', 'cart-toner-3', 'Уведомление тоника → Корзина, 3 шт.', 992, 154, 392, 130),
  hotspot('product-consultation', 'product-second', 'Закрыть консультацию', 936, 250, 74, 70),
  hotspot('product-consultation', 'product-consultation-filled', 'Заполнить форму консультации', 474, 430, 492, 194),
  hotspot('product-consultation', 'product-consultation-filled', 'Продолжить консультацию', 474, 638, 492, 74),
  hotspot('product-consultation-filled', 'product-second', 'Закрыть заполненную консультацию', 936, 250, 74, 70),
  hotspot('product-consultation-filled', 'product-consultation-success', 'Отправить консультацию — демо', 474, 638, 492, 74),
  hotspot('product-consultation-success', 'product-second', 'Закрыть успешную консультацию', 936, 250, 74, 70),
  hotspot('product-consultation-success', 'product-second', 'Вернуться к товару', 526, 532, 388, 82),
  hotspot('quick-view', 'quick-view-added', 'Быстрый просмотр → Добавить', 714, 632, 392, 70),
  hotspot('quick-view-added', 'catalog', 'Закрыть добавленный быстрый просмотр', 1090, 220, 70, 70),
  hotspot('quick-view-added', 'product-second', 'Добавленный быстрый просмотр → Полная карточка', 714, 700, 404, 68),
  hotspot('quick-view-added', 'cart', 'Добавленный быстрый просмотр → Кнопка корзины', 714, 632, 392, 70),
  hotspot('quick-view-added', 'cart', 'Быстрый просмотр → Корзина', 992, 154, 392, 130),
  ...[
    ['cart', 'cart-single-2', 'cart-single-3', 'товар'],
    ['cart-toner-1', 'cart-toner-2', 'cart-toner-3', 'тоник'],
    ['cart-vitamin-1', 'cart-vitamin-2', 'cart-vitamin-3', 'маска'],
  ].flatMap((family) => family.slice(0, 3).flatMap((source, index) => {
    const quantity = index + 1;
    const controls = [
      hotspot(source, 'empty-cart', `${family[3]} → Удалить`, 232, 452, 152, 76),
      hotspot(source, quantity === 1 ? 'empty-cart' : family[index - 1], `${family[3]} ${quantity} → Минус`, 892, 374, 70, 84),
      hotspot(source, 'checkout', `${family[3]} ${quantity} → Оформить`, 880, 730, 490, 96),
      hotspot(source, 'catalog', `${family[3]} ${quantity} → Продолжить покупки`, 42, 770, 250, 72),
    ];
    controls.push(hotspot(
      source,
      family[3] === 'товар' ? ['cart-multi-1-1', 'cart-quantity', 'cart-quantity-3'][index] : 'catalog',
      family[3] === 'товар' ? `Корзина ${quantity} → Добавить маску` : `${family[3]} ${quantity} → Рекомендации`,
      300,
      770,
      390,
      72,
    ));
    if (quantity < 3) controls.push(hotspot(source, family[index + 1], `${family[3]} ${quantity} → Плюс`, 996, 374, 70, 84));
    return controls;
  })),
  hotspot('empty-cart', 'catalog', 'Вернуться в каталог', 575, 606, 290, 68),
  ...[
    ['cart-multi-1-1', 1, 1],
    ['cart-multi-1-2', 1, 2],
    ['cart-multi-1-3', 1, 3],
    ['cart-quantity', 2, 1],
    ['cart-multi-2-2', 2, 2],
    ['cart-multi-2-3', 2, 3],
    ['cart-quantity-3', 3, 1],
    ['cart-multi-3-2', 3, 2],
    ['cart-multi-3-3', 3, 3],
  ].flatMap(([source, first, second]) => {
    const multiId = (a, b) => {
      if (a === 2 && b === 1) return 'cart-quantity';
      if (a === 3 && b === 1) return 'cart-quantity-3';
      return `cart-multi-${a}-${b}`;
    };
    const firstOnly = first === 1 ? 'cart' : `cart-single-${first}`;
    const secondOnly = `cart-vitamin-${second}`;
    const controls = [
      hotspot(source, secondOnly, `Удалить первый товар • остаётся ${second}`, 232, 430, 160, 62),
      hotspot(source, firstOnly, `Удалить второй товар • остаётся ${first}`, 232, 610, 160, 62),
      hotspot(source, first === 1 ? secondOnly : multiId(first - 1, second), `Первый товар ${first} → Минус`, 892, 374, 70, 84),
      hotspot(source, second === 1 ? firstOnly : multiId(first, second - 1), `Второй товар ${second} → Минус`, 892, 554, 70, 84),
      hotspot(source, 'cart-promo-error', 'Поле промокода → Проверить ошибку', 82, 756, 478, 76),
      hotspot(source, 'cart-promo', 'Применить промокод ACADEMIE', 556, 756, 236, 76),
      hotspot(source, 'checkout', 'Корзина с двумя товарами → Оформить', 888, 792, 468, 80),
    ];
    if (first < 3) controls.push(hotspot(source, multiId(first + 1, second), `Первый товар ${first} → Плюс`, 996, 374, 70, 84));
    if (second < 3) controls.push(hotspot(source, multiId(first, second + 1), `Второй товар ${second} → Плюс`, 996, 554, 70, 84));
    return controls;
  }),
  hotspot('cart-promo', 'cart-quantity', 'Убрать промокод', 556, 756, 236, 76),
  hotspot('cart-promo', 'checkout', 'Корзина со скидкой → Оформить', 888, 792, 468, 80),
  hotspot('cart-promo-error', 'cart-quantity', 'Повторить ввод промокода', 556, 756, 236, 76),
  hotspot('cart-promo-error', 'checkout', 'После ошибки промокода → Оформить', 888, 792, 468, 80),
  ...['cart-promo', 'cart-promo-error'].flatMap((source) => [
    hotspot(source, 'cart-vitamin-1', 'Промокод • удалить первый товар', 232, 430, 160, 62),
    hotspot(source, 'cart-single-2', 'Промокод • удалить второй товар', 232, 610, 160, 62),
    hotspot(source, 'cart-multi-1-1', 'Промокод • первый товар → Минус', 892, 374, 70, 84),
    hotspot(source, 'cart-quantity-3', 'Промокод • первый товар → Плюс', 996, 374, 70, 84),
    hotspot(source, 'cart-single-2', 'Промокод • второй товар → Минус', 892, 554, 70, 84),
    hotspot(source, 'cart-multi-2-2', 'Промокод • второй товар → Плюс', 996, 554, 70, 84),
  ]),
  hotspot('checkout', 'checkout-delivery', 'Выбрать СДЭК', 52, 600, 306, 92),
  hotspot('checkout', 'checkout-post', 'Выбрать Почту России', 362, 600, 306, 92),
  hotspot('checkout', 'checkout-courier', 'Выбрать EMS', 674, 600, 306, 92),
  hotspot('checkout', 'checkout-delivery', 'Продолжить оформление', 52, 772, 326, 68),
  hotspot('checkout', 'checkout-validation', 'Демо ошибок формы', 52, 374, 820, 202),
  hotspot('checkout-validation', 'checkout-delivery', 'Исправить данные и продолжить', 52, 636, 326, 84),
  hotspot('checkout-delivery', 'checkout-payment', 'Продолжить к оплате', 936, 778, 420, 70),
  hotspot('checkout-delivery', 'checkout-payment', 'Способ оплаты → Банковская карта', 52, 842, 306, 104),
  hotspot('checkout-delivery', 'checkout-payment-cash', 'Способ оплаты → При получении', 362, 842, 306, 104),
  hotspot('checkout-delivery', 'checkout-consent-off', 'Снять согласие перед оплатой', 936, 706, 54, 54),
  hotspot('checkout-delivery', 'checkout-pickup', 'Выбрать пункт СДЭК', 52, 600, 306, 92),
  hotspot('checkout-delivery', 'checkout-post', 'Переключить на Почту России', 362, 600, 306, 92),
  hotspot('checkout-delivery', 'checkout-courier', 'Выбрать EMS-курьера', 674, 600, 306, 92),
  hotspot('checkout-post', 'checkout-pickup', 'Почта → Переключить на СДЭК', 52, 316, 306, 96),
  hotspot('checkout-post', 'checkout-courier', 'Почта → Переключить на EMS', 674, 316, 306, 96),
  hotspot('checkout-post', 'checkout-payment', 'Почта → Продолжить к оплате', 52, 786, 326, 82),
  hotspot('checkout-pickup', 'checkout-payment', 'Подтвердить пункт выдачи', 916, 610, 448, 82),
  hotspot('checkout-pickup', 'checkout-courier', 'Переключить на курьера', 362, 316, 320, 96),
  hotspot('checkout-courier', 'checkout-payment', 'Курьер → Продолжить', 52, 736, 328, 90),
  hotspot('checkout-courier', 'checkout-pickup', 'Переключить на пункт', 52, 316, 320, 96),
  hotspot('checkout-payment', 'checkout', 'Оплата → Изменить контакты', 52, 366, 824, 100),
  hotspot('checkout-payment', 'checkout-delivery', 'Оплата → Изменить доставку', 52, 510, 824, 116),
  hotspot('checkout-payment', 'checkout-payment-cash', 'Оплата → При получении', 362, 678, 318, 98),
  hotspot('checkout-payment', 'checkout-consent-off', 'Снять согласие', 52, 786, 52, 52),
  hotspot('checkout-payment', 'success', 'Оплатить заказ', 936, 738, 420, 84),
  hotspot('checkout-payment', 'payment-failed', 'Демо ошибки оплаты', 936, 812, 420, 56),
  hotspot('checkout-consent-off', 'checkout', 'Оплата без согласия → Изменить контакты', 52, 366, 824, 100),
  hotspot('checkout-consent-off', 'checkout-delivery', 'Оплата без согласия → Изменить доставку', 52, 510, 824, 116),
  hotspot('checkout-consent-off', 'checkout-payment-cash-consent-off', 'Без согласия → При получении', 362, 678, 318, 98),
  hotspot('checkout-consent-off', 'checkout-payment', 'Принять условия', 52, 786, 52, 52),
  hotspot('checkout-payment-cash', 'checkout', 'Оплата при получении → Изменить контакты', 52, 366, 824, 100),
  hotspot('checkout-payment-cash', 'checkout-delivery', 'Оплата при получении → Изменить доставку', 52, 510, 824, 116),
  hotspot('checkout-payment-cash', 'checkout-payment', 'Оплата при получении → Банковская карта', 52, 678, 318, 98),
  hotspot('checkout-payment-cash', 'checkout-payment-cash-consent-off', 'При получении → Снять согласие', 52, 786, 52, 52),
  hotspot('checkout-payment-cash', 'success', 'Подтвердить заказ при получении', 936, 738, 420, 84),
  hotspot('checkout-payment-cash-consent-off', 'checkout', 'При получении без согласия → Изменить контакты', 52, 366, 824, 100),
  hotspot('checkout-payment-cash-consent-off', 'checkout-delivery', 'При получении без согласия → Изменить доставку', 52, 510, 824, 116),
  hotspot('checkout-payment-cash-consent-off', 'checkout-consent-off', 'При получении без согласия → Банковская карта', 52, 678, 318, 98),
  hotspot('checkout-payment-cash-consent-off', 'checkout-payment-cash', 'При получении → Принять условия', 52, 786, 52, 52),
  hotspot('payment-failed', 'checkout-payment', 'Повторить оплату', 486, 704, 284, 90),
  hotspot('payment-failed', 'cart', 'Ошибка оплаты → Корзина', 770, 704, 204, 90),
  hotspot('success', 'catalog', 'Успех → Каталог', 514, 714, 266, 66),
  hotspot('success', 'home', 'Успех → Главная', 776, 714, 196, 66),
  hotspot('delivery', 'catalog', 'Доставка → Каталог', 736, 782, 266, 66),
  hotspot('contacts', 'contact-filled', 'WhatsApp → Форма обращения', 52, 320, 432, 166),
  hotspot('contacts', 'contact-filled', 'Обратная связь → Форма', 490, 320, 432, 166),
  hotspot('contacts', 'delivery', 'Контакты → Условия доставки', 928, 320, 460, 166),
  hotspot('contacts', 'contact-filled', 'Контакты → Заполнить форму', 772, 580, 584, 204),
  hotspot('contacts', 'contact-filled', 'Контакты → Продолжить отправку', 772, 778, 248, 70),
  hotspot('contact-filled', 'contact-success', 'Отправить заполненную форму — демо', 772, 778, 248, 70),
  hotspot('contact-success', 'contacts', 'Успех формы → Контакты', 910, 650, 308, 82),
  hotspot('blog', 'article', 'Открыть главный материал', 52, 320, 1324, 244),
  hotspot('blog', 'article', 'Открыть карточку статьи', 52, 586, 430, 312),
  hotspot('blog', 'blog-archive', 'Блог → Архив материалов', 1110, 232, 278, 70),
  hotspot('blog-archive', 'blog', 'Архив → Вернуться в блог', 1090, 232, 298, 70),
  ...[0, 1, 2, 3, 4, 5].map((index) => hotspot(
    'blog-archive',
    'article',
    `Архив → Статья ${index + 1}`,
    52 + (index % 3) * 438,
    320 + Math.floor(index / 3) * 270,
    428,
    248,
  )),
  hotspot('newsletter', 'newsletter-filled', 'Рассылка → Заполнить данные', 648, 430, 720, 264),
  hotspot('newsletter', 'newsletter-filled', 'Рассылка → Продолжить', 648, 704, 342, 64),
  hotspot('newsletter-filled', 'newsletter-success', 'Оформить подписку', 648, 704, 342, 64),
  hotspot('newsletter-filled', 'newsletter', 'Согласие → Снять', 648, 644, 720, 54),
  hotspot('newsletter-success', 'home', 'Подписка → На главную', 808, 616, 344, 72),
  hotspot('article', 'products', 'Статья → Средства', 730, 770, 410, 70),
  hotspot('article', 'not-found', 'Демо → 404', 1090, 828, 300, 68),
  hotspot('faq', 'contacts', 'FAQ → Контакты', 52, 874, 1324, 82),
  hotspot('faq', 'faq-expanded', 'FAQ → Раскрыть все ответы', 1180, 240, 208, 64),
  hotspot('faq-expanded', 'contacts', 'FAQ expanded → Контакты', 52, 866, 324, 100),
  ...[0, 1, 2, 3].map((index) => hotspot('faq-expanded', 'faq', `FAQ → Свернуть ответ ${index + 1}`, 52, 318 + index * 132, 1336, 124)),
  hotspot('login', 'login-filled', 'Заполнить данные — демо', 52, 404, 552, 208),
  hotspot('login', 'login-filled', 'Войти → Состояние заполнено', 52, 614, 276, 68),
  hotspot('login-filled', 'account', 'Войти — демо', 52, 614, 276, 68),
  hotspot('login', 'forgot-password', 'Забыли пароль', 324, 620, 286, 62),
  hotspot('login-filled', 'forgot-password', 'Забыли пароль', 324, 620, 286, 62),
  hotspot('login', 'registration', 'Перейти к регистрации', 52, 770, 276, 80),
  hotspot('login-filled', 'registration', 'Перейти к регистрации', 52, 770, 276, 80),
  hotspot('registration', 'registration-filled', 'Регистрация → Заполнить данные', 52, 330, 900, 190),
  hotspot('registration-consent', 'registration-filled-consent', 'Регистрация с согласием → Заполнить данные', 52, 330, 900, 190),
  hotspot('registration', 'registration-consent', 'Регистрация → Включить согласие', 52, 536, 900, 48),
  hotspot('registration-consent', 'registration', 'Регистрация → Выключить согласие', 52, 536, 900, 48),
  hotspot('registration-filled', 'registration-filled-consent', 'Заполненная регистрация → Включить согласие', 52, 536, 900, 48),
  hotspot('registration-filled-consent', 'registration-filled', 'Заполненная регистрация → Выключить согласие', 52, 536, 900, 48),
  hotspot('registration', 'registration-filled', 'Регистрация → Проверить данные', 52, 592, 336, 76),
  hotspot('registration-consent', 'registration-filled-consent', 'Регистрация с согласием → Проверить данные', 52, 592, 336, 76),
  hotspot('registration-filled', 'registration-filled-consent', 'Заполненная регистрация → Проверить согласие', 52, 592, 336, 76),
  hotspot('registration-filled-consent', 'account', 'Зарегистрироваться — демо', 52, 592, 336, 76),
  ...['registration', 'registration-consent', 'registration-filled', 'registration-filled-consent'].map((source) => hotspot(source, 'login', 'Регистрация → Войти', 190, 650, 180, 68)),
  hotspot('forgot-password', 'forgot-password-filled', 'Восстановление → Заполнить email', 468, 462, 504, 90),
  hotspot('forgot-password', 'forgot-password-filled', 'Восстановление → Проверить email', 468, 568, 504, 84),
  hotspot('forgot-password-filled', 'login', 'Отправить ссылку — демо', 468, 568, 504, 84),
  hotspot('forgot-password', 'login', 'Восстановление → Авторизация', 520, 624, 400, 70),
  hotspot('forgot-password-filled', 'login', 'Заполненное восстановление → Авторизация', 520, 624, 400, 70),
  hotspot('account', 'orders', 'Кабинет → Мои заказы', 72, 376, 204, 54),
  hotspot('account', 'account-profile', 'Кабинет → Персональные данные', 72, 428, 220, 54),
  hotspot('account', 'account-addresses', 'Кабинет → Адреса', 72, 480, 220, 54),
  hotspot('account', 'account-settings', 'Кабинет → Настройки', 72, 532, 220, 54),
  hotspot('account', 'login', 'Кабинет → Выйти', 72, 650, 204, 70),
  ...[0, 1, 2].map((index) => hotspot('account', 'order-detail', `Открыть недавний заказ ${index + 1}`, 304, 532 + index * 64, 1080, 64)),
  ...[0, 1, 2].map((index) => hotspot('account', index === 2 ? 'product-second' : 'product', `Рекомендация ${index + 1} → Товар`, 304 + index * 350, 830, 338, 170)),
  ...['account-profile', 'account-profile-saved', 'account-profile-order-off'].flatMap((source) => [
    hotspot(source, 'account', 'Профиль → Обзор', 72, 326, 220, 54),
    hotspot(source, 'orders', 'Профиль → Мои заказы', 72, 380, 220, 54),
    hotspot(source, 'account-addresses', 'Профиль → Адреса', 72, 488, 220, 54),
    hotspot(source, 'account-settings', 'Профиль → Настройки', 72, 542, 220, 54),
    hotspot(source, source === 'account-profile-order-off' ? 'account-profile' : 'account-profile-order-off', 'Уведомления о заказах → Переключить', 346, 632, 560, 48),
    hotspot(source, source === 'account-profile-saved' ? 'account-profile' : 'account-profile-saved', 'Персональные предложения → Переключить', 346, 678, 560, 48),
    hotspot(source, source === 'account-profile-saved' ? 'account' : 'account-profile-saved', source === 'account-profile-saved' ? 'Профиль → Вернуться в кабинет' : 'Сохранить профиль', 350, 756, 274, 76),
    hotspot(source, 'account', 'Профиль → Отменить', 616, 756, 220, 76),
  ]),
  ...['account-settings', 'account-settings-saved'].flatMap((source) => [
    hotspot(source, 'account', 'Настройки → Обзор', 72, 326, 220, 54),
    hotspot(source, 'orders', 'Настройки → Мои заказы', 72, 380, 220, 54),
    hotspot(source, 'account-profile', 'Настройки → Персональные данные', 72, 434, 220, 54),
    hotspot(source, 'account-addresses', 'Настройки → Адреса', 72, 488, 220, 54),
    hotspot(source, source === 'account-settings' ? 'account-settings-saved' : 'account-settings', 'Настройки → Переключить канал связи', 346, 532, 650, 100),
    hotspot(source, source === 'account-settings' ? 'account-settings-saved' : 'account', source === 'account-settings' ? 'Сохранить настройки' : 'Настройки сохранены → Кабинет', 346, 654, 306, 84),
    hotspot(source, 'login', 'Выйти на всех устройствах', 648, 654, 296, 84),
  ]),
  hotspot('account-addresses', 'account', 'Адреса → Кабинет', 52, 842, 288, 92),
  hotspot('account-addresses', 'account-address-edit', 'Изменить основной адрес', 80, 500, 120, 64),
  hotspot('account-addresses', 'account-address-delete', 'Удалить основной адрес', 194, 500, 120, 64),
  hotspot('account-addresses', 'account-address-edit', 'Изменить пункт СДЭК', 630, 500, 120, 64),
  hotspot('account-addresses', 'account-address-delete', 'Удалить пункт СДЭК', 744, 500, 120, 64),
  hotspot('account-addresses', 'account-address-add', 'Добавить адрес', 1152, 330, 236, 256),
  hotspot('account-address-add', 'account-address-add-filled', 'Заполнить новый адрес', 84, 354, 808, 350),
  hotspot('account-address-add', 'account-address-add-filled', 'Продолжить добавление адреса', 84, 742, 306, 82),
  hotspot('account-address-add', 'account-addresses', 'Добавление адреса → Отмена', 382, 742, 206, 82),
  hotspot('account-address-add-filled', 'account-addresses', 'Добавить заполненный адрес', 84, 742, 306, 82),
  hotspot('account-address-add-filled', 'account-addresses', 'Заполненный адрес → Отмена', 382, 742, 206, 82),
  hotspot('account-address-add-filled', 'account-address-add', 'Основной адрес → Выключить', 84, 674, 808, 52),
  hotspot('account-address-edit', 'account-addresses', 'Сохранить адрес — демо', 84, 742, 306, 82),
  hotspot('account-address-edit', 'account-addresses', 'Изменение адреса → Отмена', 382, 742, 206, 82),
  hotspot('account-address-delete', 'account-addresses', 'Закрыть удаление адреса', 936, 318, 74, 70),
  hotspot('account-address-delete', 'account-addresses', 'Подтвердить удаление — демо', 474, 534, 244, 86),
  hotspot('account-address-delete', 'account-addresses', 'Отменить удаление', 712, 534, 244, 86),
  ...[0, 1, 2, 3].map((index) => hotspot('orders', 'order-detail', `Открыть заказ ${index + 1}`, 64, 384 + index * 94, 1312, 94)),
  hotspot('orders', 'account', 'Вернуться в кабинет', 52, 798, 270, 74),
  hotspot('order-detail', 'cart', 'Повторить заказ', 52, 810, 270, 80),
  hotspot('order-detail', 'orders', 'Назад к заказам', 312, 810, 250, 80),
  hotspot('not-found', 'home', '404 → Главная', 480, 612, 240, 82),
  hotspot('not-found', 'catalog', '404 → Каталог', 718, 612, 240, 82),
);

const footerSources = [
  'home', 'complexes', 'empty-cart', 'delivery', 'contacts', 'about', 'blog',
  'article', 'registration', 'registration-consent', 'registration-filled', 'registration-filled-consent',
  'orders', 'order-detail', 'not-found', 'contact-filled', 'contact-success',
  'newsletter', 'newsletter-filled', 'newsletter-success', 'blog-archive',
];
for (const source of footerSources) {
  interactions.push(
    hotspot(source, 'home', 'Footer → Главная', 52, 918, 250, 76),
    hotspot(source, 'catalog', 'Footer → Каталог', 374, 918, 118, 76),
    hotspot(source, 'delivery', 'Footer → Доставка', 492, 918, 142, 76),
    hotspot(source, 'about', 'Footer → О магазине', 634, 918, 142, 76),
    hotspot(source, 'blog', 'Footer → Блог', 776, 918, 84, 76),
    hotspot(source, 'newsletter', 'Footer → Рассылки', 850, 918, 126, 76),
    hotspot(source, 'faq', 'Footer → FAQ', 976, 918, 82, 76),
  );
}

// Click-coverage pass: every repeated visible card/row receives its own named hotspot.
const catalogGridSources = [
  'catalog', 'filter-open', 'filtered', 'filter-line-open', 'filter-skin-open',
  'filter-line-selected', 'filter-skin-selected', 'filters-combined',
  'catalog-page-2', 'sort-price-asc', 'sort-price-desc', 'search',
];
for (const source of catalogGridSources) {
  for (let index = 0; index < 8; index += 1) {
    const column = index % 4;
    const row = Math.floor(index / 4);
    interactions.push(hotspot(
      source,
      index % 2 === 0 ? 'product' : 'product-second',
      `Карточка ${index + 1} → Полная карточка`,
      340 + column * 258,
      340 + row * 334,
      244,
      row === 0 ? 324 : 258,
    ));
  }
  interactions.push(
    hotspot(source, 'sort-open', 'Каталог → Открыть сортировку', 1148, 272, 236, 58),
    hotspot(source, 'catalog-page-2', 'Каталог → Следующая страница', 792, 930, 150, 60),
  );
}

const listingGridSources = [
  'creams', 'serums', 'popular', 'new', 'cleansers', 'masks', 'toners', 'eye-care',
  'lotions', 'oils', 'milks', 'mousses', 'peels', 'foundations', 'emulsions', 'gels',
  'derm-dehydrated', 'derm-aging', 'derm-pigmentation', 'derm-acne', 'derm-irritated',
  'visage-normal', 'visage-oily', 'visage-dry', 'visage-redness', 'visage-aging', 'visage-all',
];
for (const source of listingGridSources) {
  for (let index = 0; index < 8; index += 1) {
    const column = index % 4;
    const row = Math.floor(index / 4);
    interactions.push(hotspot(
      source,
      source === 'popular' && index === 6 ? 'eye-care' : index % 2 === 0 ? 'product' : 'product-second',
      `Товар ${index + 1} → Карточка`,
      52 + column * 328,
      392 + row * 306,
      324,
      292,
    ));
  }
  interactions.push(hotspot(source, 'sort-open', 'Категория → Открыть сортировку', 1146, 330, 242, 66));
}

for (let index = 0; index < 5; index += 1) {
  const target = `faq-answer-${index + 1}`;
  interactions.push(hotspot('faq', target, `FAQ → Открыть ответ ${index + 1}`, 52, 326 + index * 108, 1336, 86));
  for (let sourceIndex = 0; sourceIndex < 5; sourceIndex += 1) {
    const source = `faq-answer-${sourceIndex + 1}`;
    interactions.push(hotspot(
      source,
      sourceIndex === index ? 'faq' : target,
      sourceIndex === index ? `FAQ → Закрыть ответ ${index + 1}` : `FAQ → Открыть ответ ${index + 1}`,
      52,
      326 + index * 108,
      1336,
      86,
    ));
  }
}

interactions.push(
  hotspot('home', 'hypo-sensible', 'Категория Hypo-Sensible', 720, 728, 320, 164),
  hotspot('home', 'academy-men', 'Категория Academie Men', 1040, 728, 336, 164),
  hotspot('complexes', 'product', 'Комплекс 2 → Товар', 490, 324, 430, 520),
  hotspot('complexes', 'product-second', 'Комплекс 3 → Товар', 928, 324, 448, 520),
  hotspot('discounts', 'visage', 'Акция 2 → Линия', 490, 570, 430, 320),
  hotspot('discounts', 'products', 'Акция 3 → Продукция', 928, 570, 448, 320),
  hotspot('search-suggestions', 'search', 'Подсказка 1 → Результаты', 824, 150, 536, 48),
  hotspot('search-suggestions', 'creams', 'Подсказка 2 → Кремы', 824, 202, 536, 48),
  hotspot('search-suggestions', 'derm-acte', 'Подсказка 3 → Derm Acte', 824, 254, 536, 48),
  hotspot('search-suggestions', 'product', 'Подсказка → Товар 1', 840, 370, 520, 84),
  hotspot('search-suggestions', 'product-second', 'Подсказка → Товар 2', 840, 466, 520, 84),
  hotspot('catalog', 'quick-view', 'Карточка 2 → Быстрый просмотр', 598, 556, 238, 58),
);

const productIndexDestinations = [
  'creams', 'lotions', 'masks', 'oils',
  'cleansers', 'mousses', 'peels', 'serums',
  'foundations', 'toners', 'emulsions', 'gels',
];
productIndexDestinations.forEach((destination, index) => {
  const column = index % 4;
  const row = Math.floor(index / 4);
  interactions.push(hotspot('products', destination, `Тип продукта ${index + 1}`, 52 + column * 328, 320 + row * 190, 324, 180));
});

const lineDestinations = ['derm-acte', 'visage', 'hypo-sensible', 'hydraderm', 'academy-men', 'academy-body', 'scientific-system', 'aromatherapie'];
lineDestinations.forEach((destination, index) => {
  const column = index % 4;
  const row = Math.floor(index / 4);
  interactions.push(hotspot('lines', destination, `Линия ${index + 1}`, 52 + column * 328, 320 + row * 290, 324, 274));
});
const additionalLineDestinations = ['vintage', 'bronzecran', 'bronzexpress', 'acadepil', 'make-up', 'ampoules', 'sets', 'youth-active-lift'];
additionalLineDestinations.forEach((destination, index) => {
  const column = index % 4;
  const row = Math.floor(index / 4);
  interactions.push(hotspot('lines-more', destination, `Дополнительная линия ${index + 1}`, 52 + column * 328, 320 + row * 290, 324, 274));
});
interactions.push(
  hotspot('lines', 'lines-more', 'Линии → Ещё 8 линий', 1110, 232, 278, 70),
  hotspot('lines-more', 'lines', 'Линии → Основные линии', 1080, 232, 308, 70),
);

const menuLineItems = [
  [['Derm Acte', 'derm-acte'], ['Academie Visage', 'visage'], ['Youth Active Lift', 'youth-active-lift'], ['Hypo-Sensible', 'hypo-sensible']],
  [['100% Hydraderm', 'hydraderm'], ['Academie Men', 'academy-men'], ['Academie Body', 'academy-body'], ['Bronz’express', 'bronzexpress']],
  [['Ампулы', 'ampoules'], ['Наборы', 'sets'], ['Make-Up', 'make-up'], ['Vintage', 'vintage']],
];
const menuProductItems = [
  [['Крем', 'creams'], ['Сыворотка', 'serums'], ['Маска', 'masks'], ['Тоник', 'toners']],
  [['Молочко', 'milks'], ['Мусс', 'mousses'], ['Гель', 'gels'], ['Пилинги и скрабы', 'peels']],
  [['Масло', 'oils'], ['Эмульсия', 'emulsions'], ['Тональный крем', 'foundations'], ['Наборы', 'complexes']],
];
for (const [screenId, columns] of [['menu-lines', menuLineItems], ['menu-products', menuProductItems]]) {
  columns.forEach((items, columnIndex) => {
    items.forEach(([label, destination], rowIndex) => {
      interactions.push(hotspot(
        screenId,
        destination,
        `${screenId === 'menu-lines' ? 'Линии' : 'Продукция'} → ${label}`,
        52 + columnIndex * 350,
        274 + rowIndex * 48,
        312,
        44,
      ));
    });
  });
}
interactions.push(
  hotspot('menu-lines', 'derm-acte', 'Баннер меню линий → Derm Acte', 1110, 182, 278, 364),
  hotspot('menu-products', 'popular', 'Баннер меню продукции → Популярное', 1110, 182, 278, 364),
  hotspot('blog', 'article', 'Статья 2 → Открыть', 490, 586, 430, 312),
  hotspot('blog', 'article', 'Статья 3 → Открыть', 928, 586, 448, 312),
);

// Figma rejects NAVIGATE when the destination is the same top-level frame.
// Active menu items therefore remain visual states without redundant reactions.
for (let index = interactions.length - 1; index >= 0; index -= 1) {
  if (interactions[index].from === interactions[index].to) interactions.splice(index, 1);
}

// Keep one topmost reaction for identical targets/hitboxes and reject malformed zones.
const exactInteractionKeys = new Set();
for (let index = interactions.length - 1; index >= 0; index -= 1) {
  const interaction = interactions[index];
  const key = [interaction.from, interaction.to, interaction.x, interaction.y, interaction.width, interaction.height].join('|');
  if (exactInteractionKeys.has(key)) {
    interactions.splice(index, 1);
    continue;
  }
  exactInteractionKeys.add(key);
  if (
    interaction.x < 0
    || interaction.y < 0
    || interaction.width <= 0
    || interaction.height <= 0
    || interaction.x + interaction.width > W
    || interaction.y + interaction.height > H
  ) {
    throw new Error(`Некорректная зона клика: ${interaction.from} / ${interaction.name}`);
  }
}

const prototypeMap = {
  version: 6,
  project: 'Academy Shop — AI-assisted Product Prototype',
  role: 'Product Manager',
  canvas: { width: W, height: H },
  sourceAlignment: {
    site: 'https://academieshop.ru/',
    delivery: 'https://academieshop.ru/dostavka/',
    checkedAt: '2026-07-15',
  },
  coverage: {
    auditVersion: 2,
    policy: 'Every visible active affordance has a named hotspot. Inactive minus/plus controls are visibly muted at their limits.',
    families: ['header-navigation', 'full-mega-menus', 'full-line-taxonomy', 'skin-task-collections', 'search', 'filter-accordions', 'filter-options', 'filter-chips', 'sort', 'product-cards', 'gallery', 'quantity-1-2-3', 'product-tabs', 'product-review', 'consultation-form', 'single-and-multi-cart', 'promo-code', 'checkout-options', 'consent', 'newsletter', 'faq-accordions', 'account-navigation', 'account-settings', 'account-addresses'],
    keyStateIds: ['filter-open', 'filter-line-open', 'filter-skin-open', 'filters-combined', 'sort-price-asc', 'product-quantity-2', 'product-quantity-3', 'product-added-3', 'product-second-quantity-2', 'product-second-quantity-3', 'product-review-success', 'product-consultation-success', 'cart-toner-2', 'cart-multi-2-2', 'cart-promo-error', 'checkout-post', 'checkout-consent-off', 'newsletter-success', 'faq-answer-1', 'account-address-add-filled', 'account-settings-saved'],
  },
  flow: {
    name: 'Основной сценарий покупки',
    start: 'home',
    happyPath: ['home', 'catalog', 'filter-open', 'filtered', 'product', 'gallery', 'product-added', 'cart', 'checkout', 'checkout-delivery', 'checkout-payment', 'success'],
  },
  screens: screenDefinitions.map(({ id, title, file }) => ({ id, title, file: `svg/screens/${file}` })),
  interactions,
};

function foundationsBoard() {
  const width = 1920;
  const height = 1420;
  const colorTokens = [
    ['HERITAGE RED', C.red, '#8B0000'],
    ['INK', C.ink, '#171717'],
    ['PAPER', C.paper, '#FBFAF7'],
    ['SOFT', C.soft, '#F1EEE8'],
    ['SUCCESS', C.success, '#315B43'],
  ];
  const body = [
    rect(0, 0, width, height, C.paper),
    text(80, 110, '00 / FOUNDATIONS', 14, { fill: C.red, 'font-weight': 700, 'letter-spacing': 2 }),
    text(80, 180, 'ACADEMY SHOP DESIGN FOUNDATION', 44, { 'font-weight': 700, 'letter-spacing': -1 }),
    text(80, 220, 'SVG-first desktop prototype • Product Manager portfolio case', 16, { fill: C.muted }),
    line(80, 265, 1840, 265),
    text(80, 330, 'COLOR TOKENS', 16, { 'font-weight': 700, 'letter-spacing': 1.4 }),
    ...colorTokens.map(([name, color, hex], index) => {
      const x = 80 + index * 342;
      return `${rect(x, 366, 300, 150, color, { stroke: color === C.paper ? C.line : color })}${text(x, 552, name, 12, { 'font-weight': 700, 'letter-spacing': 1 })}${text(x, 578, hex, 12, { fill: C.muted })}`;
    }),
    text(80, 670, 'TYPOGRAPHY', 16, { 'font-weight': 700, 'letter-spacing': 1.4 }),
    text(80, 742, 'Display / 48 / Bold', 48, { 'font-weight': 700, 'letter-spacing': -1 }),
    text(80, 808, 'Headline / 32 / Bold', 32, { 'font-weight': 700 }),
    text(80, 858, 'Body / 16 / Regular — профессиональный уход и прозрачный сценарий покупки.', 16),
    text(80, 900, 'LABEL / 12 / BOLD / +1.2 TRACKING', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(1040, 670, 'CORE COMPONENTS', 16, { 'font-weight': 700, 'letter-spacing': 1.4 }),
    button(1040, 712, 280, 'PRIMARY ACTION'),
    button(1340, 712, 280, 'SECONDARY ACTION', 'secondary'),
    input(1040, 810, 580, 'FIELD LABEL', 'Input value'),
    radio(1040, 926, true, 'SELECTED OPTION', 'Description and price'),
    radio(1352, 926, false, 'DEFAULT OPTION', 'Description and price'),
    line(80, 1060, 1840, 1060),
    text(80, 1126, 'INTERACTION PRINCIPLES', 16, { 'font-weight': 700, 'letter-spacing': 1.4 }),
    multiline(80, 1174, ['01  Sharp geometry: 0 px radius, no decorative shadows', '02  Red only for primary action, selection and critical status', '03  Delivery conditions visible before checkout', '04  Every prototype state maps to a user decision'], 16, 36, { fill: C.muted }),
    text(1040, 1126, 'LAYOUT', 16, { 'font-weight': 700, 'letter-spacing': 1.4 }),
    multiline(1040, 1174, ['Desktop frame: 1440 × 1000', 'Content grid: 12 columns', 'Side margin: 64 px', 'Base spacing: 8 px'], 16, 36, { fill: C.muted }),
  ].join('');
  return svgDocument('Academy Shop — Foundations', body, width, height);
}

function uiKitBoard() {
  const width = 1920;
  const height = 3280;
  const label = (x, y, value, extra = {}) => text(x, y, value, 10, {
    fill: C.muted,
    'font-weight': 700,
    'letter-spacing': 1,
    ...extra,
  });
  const panel = (x, y, panelWidth, panelHeight, title, content, accent = false) => [
    rect(x, y, panelWidth, panelHeight, accent ? '#F7ECE9' : C.white, {
      stroke: accent ? C.red : C.line,
      'stroke-width': accent ? 2 : 1,
    }),
    text(x + 20, y + 30, title, 10, {
      fill: accent ? C.red : C.muted,
      'font-weight': 700,
      'letter-spacing': 1,
    }),
    content,
  ].join('');
  const body = [
    rect(0, 0, width, height, C.paper),
    rect(0, 0, width, 260, C.ink),
    text(80, 78, '01 / UI KIT', 14, { fill: '#E7C6C0', 'font-weight': 700, 'letter-spacing': 2 }),
    text(80, 150, 'КОМПОНЕНТЫ И СОСТОЯНИЯ', 46, { fill: C.white, 'font-weight': 700, 'letter-spacing': -1 }),
    text(80, 202, 'Единая сетка компонентов для кликабельного прототипа Academy Shop', 16, { fill: '#C7C3BC' }),
    rect(1510, 80, 330, 58, C.red),
    text(1675, 116, 'INTER • 8 PX GRID', 13, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.2, 'text-anchor': 'middle' }),
    text(1510, 188, `${screenDefinitions.length} состояний • ${interactions.length} переходов`, 13, { fill: '#C7C3BC' }),

    text(80, 330, 'КНОПКИ / BUTTONS', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    ...[
      ['PRIMARY / DEFAULT', (x, y) => button(x + 20, y + 60, 280, 'ДОБАВИТЬ В КОРЗИНУ')],
      ['PRIMARY / HOVER', (x, y) => `${rect(x + 20, y + 60, 280, 46, C.redBright)}${text(x + 160, y + 89, 'ДОБАВИТЬ В КОРЗИНУ', 12, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.1, 'text-anchor': 'middle' })}`],
      ['PRIMARY / PRESSED', (x, y) => `${rect(x + 20, y + 60, 280, 46, '#690000')}${text(x + 160, y + 89, 'ДОБАВИТЬ В КОРЗИНУ', 12, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.1, 'text-anchor': 'middle' })}`],
      ['PRIMARY / LOADING', (x, y) => `${rect(x + 20, y + 60, 280, 46, C.red)}${circle(x + 92, y + 83, 7, 'none', { stroke: C.white, 'stroke-width': 2, 'stroke-dasharray': '16 9' })}${text(x + 176, y + 89, 'ЗАГРУЗКА', 12, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.1, 'text-anchor': 'middle' })}`],
      ['PRIMARY / DISABLED', (x, y) => `<g opacity="0.35">${button(x + 20, y + 60, 280, 'НЕДОСТУПНО')}</g>`],
    ].map(([title, render], index) => {
      const x = 80 + index * 352;
      return panel(x, 370, 320, 136, title, render(x, 370));
    }),
    ...[
      ['SECONDARY', (x, y) => button(x + 20, y + 60, 280, 'СМОТРЕТЬ ТОВАР', 'secondary')],
      ['DARK', (x, y) => button(x + 20, y + 60, 280, 'ОФОРМИТЬ ЗАКАЗ', 'dark')],
      ['TEXT LINK', (x, y) => text(x + 20, y + 88, 'ПОДРОБНЕЕ  →', 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.9 })],
      ['SMALL', (x, y) => button(x + 20, y + 64, 188, 'ПРИМЕНИТЬ', 'secondary', 38)],
      ['LARGE', (x, y) => button(x + 20, y + 54, 280, 'ПЕРЕЙТИ К ОПЛАТЕ', 'primary', 58)],
    ].map(([title, render], index) => {
      const x = 80 + index * 352;
      return panel(x, 530, 320, 136, title, render(x, 530));
    }),

    line(80, 716, 1840, 716),
    text(80, 780, 'ПОЛЯ И КОНТРОЛЫ / FORM CONTROLS', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    ...[
      ['INPUT / DEFAULT', (x, y) => input(x + 24, y + 54, 360, 'EMAIL', 'mail@example.ru')],
      ['INPUT / FOCUS', (x, y) => `${text(x + 24, y + 54, 'ТЕЛЕФОН', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}${rect(x + 24, y + 66, 360, 48, C.white, { stroke: C.red, 'stroke-width': 2 })}${text(x + 40, y + 97, '+7 900 000-00-00', 13)}`],
      ['INPUT / FILLED', (x, y) => input(x + 24, y + 54, 360, 'ИМЯ', 'Александр', true)],
      ['INPUT / ERROR', (x, y) => `${text(x + 24, y + 54, 'ПРОМОКОД', 10, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}${rect(x + 24, y + 66, 360, 48, C.white, { stroke: C.red, 'stroke-width': 2 })}${text(x + 40, y + 97, 'ACADEMY', 13)}${text(x + 24, y + 132, 'Промокод не найден', 10, { fill: C.red })}`],
    ].map(([title, render], index) => {
      const x = 80 + index * 440;
      return panel(x, 820, 408, 160, title, render(x, 820), index === 3);
    }),
    panel(80, 1012, 554, 166, 'CHECKBOXES', [
      rect(106, 1082, 20, 20, C.red),
      text(116, 1097, '✓', 13, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' }),
      text(142, 1098, 'Выбрано', 13, { 'font-weight': 600 }),
      rect(286, 1082, 20, 20, C.white, { stroke: C.muted }),
      text(322, 1098, 'Не выбрано', 13, { 'font-weight': 600 }),
    ].join('')),
    panel(666, 1012, 554, 166, 'RADIO CARDS', [
      rect(690, 1068, 240, 74, C.white, { stroke: C.red, 'stroke-width': 2 }),
      circle(714, 1094, 8, C.white, { stroke: C.red, 'stroke-width': 1.5 }),
      circle(714, 1094, 4, C.red),
      text(735, 1095, 'СДЭК', 12, { 'font-weight': 700 }),
      text(735, 1118, 'Бесплатно от 8 000 ₽', 10, { fill: C.muted }),
      rect(950, 1068, 240, 74, C.soft, { stroke: C.line }),
      circle(974, 1094, 8, C.white, { stroke: C.muted, 'stroke-width': 1.5 }),
      text(995, 1095, 'EMS', 12, { 'font-weight': 700 }),
      text(995, 1118, '850 ₽ • курьером', 10, { fill: C.muted }),
    ].join('')),
    panel(1252, 1012, 554, 166, 'FILTER CHIPS', ['КРЕМ  ×', 'DERM ACTE  ×', 'ANTI-AGE  ×'].map((item, index) => `${rect(1278 + index * 168, 1074, 150, 40, index === 0 ? C.red : C.white, { stroke: index === 0 ? C.red : C.line })}${text(1353 + index * 168, 1099, item, 10, { fill: index === 0 ? C.white : C.ink, 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': 0.6 })}`).join('')),
    panel(80, 1210, 408, 154, 'QUANTITY STEPPER', `${rect(104, 1272, 184, 46, C.white, { stroke: C.ink })}${line(165, 1272, 165, 1318, C.line)}${line(227, 1272, 227, 1318, C.line)}${text(135, 1302, '−', 18, { 'font-weight': 700, 'text-anchor': 'middle' })}${text(196, 1302, '2', 13, { 'font-weight': 700, 'text-anchor': 'middle' })}${text(258, 1302, '+', 18, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' })}`),
    panel(520, 1210, 408, 154, 'FILTER / CLOSED', `${rect(544, 1272, 360, 46, C.white, { stroke: C.line })}${text(564, 1301, 'ТИП ПРОДУКТА', 11, { 'font-weight': 700, 'letter-spacing': 0.7 })}${text(878, 1302, '+', 19, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' })}`),
    panel(960, 1210, 408, 154, 'FILTER / OPEN', `${rect(984, 1272, 360, 46, C.soft, { stroke: C.red })}${text(1004, 1301, 'ЛИНИЯ', 11, { 'font-weight': 700, 'letter-spacing': 0.7 })}${text(1318, 1302, '−', 19, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' })}`, true),
    panel(1400, 1210, 408, 154, 'ICON BUTTONS', `${rect(1424, 1272, 46, 46, C.white, { stroke: C.ink })}${text(1447, 1302, '+', 19, { fill: C.red, 'font-weight': 700, 'text-anchor': 'middle' })}${rect(1484, 1272, 46, 46, C.white, { stroke: C.ink })}${text(1507, 1302, '−', 19, { fill: C.ink, 'font-weight': 700, 'text-anchor': 'middle' })}`),

    line(80, 1414, 1840, 1414),
    text(80, 1480, 'КАРТОЧКИ ТОВАРОВ / PRODUCT CARDS', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    label(80, 1522, 'STANDARD'),
    productCard(products[0], 80, 1546, 304, false),
    label(424, 1522, 'COMPACT'),
    productCard(products[1], 424, 1546, 304, true),
    label(768, 1522, 'PROMO'),
    `${rect(768, 1546, 304, 420, C.white, { stroke: C.red, 'stroke-width': 2 })}${rect(768, 1546, 304, 56, C.red)}${text(920, 1581, '−20% ДО ВОСКРЕСЕНЬЯ', 11, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': 0.8 })}${image(802, 1618, 236, 210, images.multi)}${text(792, 1868, 'DERM ACTE AGE-RECOVERY', 14, { 'font-weight': 700 })}${text(792, 1906, '17 388 ₽', 18, { fill: C.red, 'font-weight': 700 })}`,
    label(1112, 1522, 'OUT OF STOCK'),
    `<g opacity="0.5">${productCard(products[4], 1112, 1546, 304, false)}</g>${rect(1136, 1724, 256, 42, C.ink)}${text(1264, 1751, 'НЕТ В НАЛИЧИИ', 10, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': 0.8 })}`,
    label(1456, 1522, 'QUICK VIEW'),
    `${rect(1456, 1546, 304, 420, C.white, { stroke: C.line })}${rect(1456, 1546, 304, 246, C.soft)}${image(1492, 1564, 232, 210, images.vitamin)}${rect(1480, 1714, 256, 46, C.ink, { opacity: 0.94 })}${text(1608, 1743, 'БЫСТРЫЙ ПРОСМОТР', 10, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle', 'letter-spacing': 0.7 })}${text(1480, 1834, 'МАСКА С ВИТАМИНОМ C', 14, { 'font-weight': 700 })}${text(1480, 1876, '1 527 ₽', 18, { fill: C.red, 'font-weight': 700 })}`,

    line(80, 2054, 1840, 2054),
    text(80, 2120, 'КОНТЕНТ И COMMERCE-КАРТОЧКИ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    label(80, 2162, 'CATEGORY'),
    `${rect(80, 2186, 408, 230, C.white, { stroke: C.line })}${rect(80, 2186, 8, 230, C.red)}${image(276, 2202, 184, 150, images.radiance)}${text(108, 2242, 'DERM ACTE', 18, { 'font-weight': 700 })}${text(108, 2274, 'Интенсивная коррекция', 12, { fill: C.muted })}${text(108, 2370, 'ОТКРЫТЬ  →', 10, { fill: C.red, 'font-weight': 700 })}`,
    label(520, 2162, 'ARTICLE'),
    `${rect(520, 2186, 408, 230, C.white, { stroke: C.line })}${rect(520, 2186, 408, 104, C.soft)}${image(680, 2196, 96, 86, images.serum)}${text(548, 2332, 'КАК СОБРАТЬ БАЗОВЫЙ УХОД', 15, { 'font-weight': 700 })}${text(548, 2370, 'ЧИТАТЬ • 8 МИНУТ  →', 10, { fill: C.red, 'font-weight': 700 })}`,
    label(960, 2162, 'ORDER'),
    `${rect(960, 2186, 408, 230, C.white, { stroke: C.line })}${text(988, 2228, 'ЗАКАЗ #AC-89021', 15, { 'font-weight': 700 })}${rect(1210, 2206, 130, 30, C.success)}${text(1275, 2226, 'ДОСТАВЛЕНО', 9, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' })}${text(988, 2278, '14 октября 2025', 12, { fill: C.muted })}${text(988, 2322, '13 215 ₽', 20, { fill: C.red, 'font-weight': 700 })}${text(988, 2370, 'ОТКРЫТЬ ЗАКАЗ  →', 10, { fill: C.red, 'font-weight': 700 })}`,
    label(1400, 2162, 'DELIVERY'),
    `${rect(1400, 2186, 408, 230, C.soft, { stroke: C.line })}${text(1428, 2228, 'СДЭК • ПУНКТ ВЫДАЧИ', 15, { 'font-weight': 700 })}${multiline(1428, 2274, ['2–4 рабочих дня', '650 ₽ • бесплатно от 8 000 ₽'], 13, 24, { fill: C.muted })}${button(1428, 2350, 352, 'ВЫБРАТЬ', 'secondary', 42)}`,

    line(80, 2470, 1840, 2470),
    text(80, 2536, 'НАВИГАЦИЯ И ОБРАТНАЯ СВЯЗЬ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.4 }),
    panel(80, 2576, 520, 132, 'TABS', `${text(104, 2640, 'ОПИСАНИЕ', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 })}${text(246, 2640, 'ПРИМЕНЕНИЕ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 })}${text(406, 2640, 'ОТЗЫВЫ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 })}${rect(104, 2660, 112, 2, C.red)}${line(104, 2662, 540, 2662)}`),
    panel(632, 2576, 360, 132, 'PAGINATION', text(656, 2646, '←     1     2     3     →', 13, { fill: C.red, 'font-weight': 700, 'letter-spacing': 2 })),
    panel(1024, 2576, 816, 132, 'BREADCRUMBS', text(1048, 2646, 'ГЛАВНАЯ   —   КАТАЛОГ   —   КРЕМЫ', 12, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.7 })),
    panel(80, 2750, 554, 144, 'SUCCESS TOAST', `${rect(104, 2804, 506, 66, C.white, { stroke: C.line })}${rect(104, 2804, 6, 66, C.success)}${text(132, 2832, 'ТОВАР ДОБАВЛЕН В КОРЗИНУ', 11, { fill: C.success, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(132, 2856, 'Soin Hydratant Anti-Age • 13 215 ₽', 12)}`),
    panel(666, 2750, 554, 144, 'ERROR BANNER', `${rect(690, 2804, 506, 66, '#F8ECE9', { stroke: C.red })}${text(718, 2832, 'ПЛАТЁЖ НЕ ПРОШЁЛ', 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 0.8 })}${text(718, 2856, 'Попробуйте ещё раз или смените способ оплаты.', 12)}`, true),
    panel(1252, 2750, 588, 270, 'EMPTY STATE', `${circle(1546, 2834, 30, C.soft)}${iconCart(1546, 2834)}${text(1546, 2902, 'В КОРЗИНЕ НЕТ ТОВАРОВ', 17, { 'font-weight': 700, 'text-anchor': 'middle' })}${button(1424, 2940, 244, 'В КАТАЛОГ')}`),
    rect(80, 3080, 1760, 120, C.ink),
    text(112, 3122, 'ПРИНЦИП КОМПОНЕНТОВ', 11, { fill: '#E7C6C0', 'font-weight': 700, 'letter-spacing': 1.2 }),
    text(112, 3162, 'Каждое видимое состояние связано с отдельным SVG-экраном и измеримым действием пользователя.', 15, { fill: C.white, 'font-weight': 600 }),
  ].join('');
  return svgDocument('Academy Shop — UI Kit', body, width, height, 'Inter, Arial, Helvetica, sans-serif');
}

function productStoryBoard() {
  const width = 1920;
  const height = 3220;
  const stageData = [
    ['ПОТРЕБНОСТЬ', 'Need', 'Подобрать профессиональный уход', 'Сложно понять, с чего начать', 'Вход через задачу кожи и линию', 'Переход в каталог'],
    ['ПОИСК', 'Find', 'Быстро сузить ассортимент', 'Много категорий и названий', 'Поиск + фильтр по типу продукта', 'Search success'],
    ['СРАВНЕНИЕ', 'Compare', 'Понять различия и цену', 'Недостаточно контекста на карточке', 'Цена, линия, объём и назначение', 'Product view'],
    ['РЕШЕНИЕ', 'Decide', 'Снять риск перед покупкой', 'Доставка раскрывается слишком поздно', 'Порог бесплатной доставки у CTA', 'Add to cart'],
    ['ОПЛАТА', 'Pay', 'Оформить без сюрпризов', 'Неясная стоимость и предоплата', 'Сравнение СДЭК / Почта / EMS', 'Checkout completion'],
    ['ПОЛУЧЕНИЕ', 'Receive', 'Понимать следующий шаг', 'Нет ясного подтверждения', 'Статус заказа и выбранная доставка', 'Support contacts'],
  ];
  const body = [
    rect(0, 0, width, height, C.paper),
    rect(0, 0, width, 288, C.ink),
    text(80, 80, '03 / PRODUCT STORY', 14, { fill: '#E7C6C0', 'font-weight': 700, 'letter-spacing': 2 }),
    multiline(80, 154, ['ACADEMY SHOP', 'PRODUCT CASE'], 52, 58, { fill: C.white, 'font-weight': 700, 'letter-spacing': -1.2 }),
    rect(1515, 80, 325, 58, C.red),
    text(1678, 116, 'ROLE: PRODUCT MANAGER', 13, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.2, 'text-anchor': 'middle' }),
    text(1515, 183, 'AI-assisted SVG prototype', 14, { fill: '#D8D4CC' }),
    text(1515, 214, 'Public data • no internal KPI claims', 12, { fill: '#97948E' }),
    text(80, 370, 'КОНТЕКСТ И ПРОБЛЕМА', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    rect(80, 406, 560, 268, C.white, { stroke: C.line }),
    text(112, 452, 'КОНТЕКСТ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(112, 496, ['Academy Shop — интернет-магазин', 'профессиональной косметики Académie.', 'Публичный сайт содержит широкий каталог,', 'многоуровневые линии и отдельные', 'условия доставки и оплаты.'], 16, 27, { 'font-weight': 600 }),
    rect(680, 406, 560, 268, C.white, { stroke: C.line }),
    text(712, 452, 'ПРОБЛЕМА ПОЛЬЗОВАТЕЛЯ', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(712, 496, ['Новому покупателю трудно быстро', 'сопоставить задачу кожи, линию, тип', 'продукта, цену и условия получения.', 'Риск: решение о покупке откладывается', 'до консультации или пользователь уходит.'], 16, 27, { 'font-weight': 600 }),
    rect(1280, 406, 560, 268, C.red),
    text(1312, 452, 'ПРОДУКТОВАЯ ЦЕЛЬ', 11, { fill: '#F4D8D3', 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(1312, 496, ['Сделать путь от потребности', 'до понятного оформления заказа', 'короче и прозрачнее, сохранив', 'ассортимент, терминологию и', 'фактические условия магазина.'], 16, 27, { fill: C.white, 'font-weight': 600 }),
    text(80, 758, 'КАК Я ДЕЙСТВОВАЛ КАК PRODUCT MANAGER', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...[
      ['01', 'DIAGNOSE', 'Аудит навигации, каталога, карточки, корзины и условий доставки.'],
      ['02', 'FRAME', 'Problem statement, happy path, User Journey и границы MVP.'],
      ['03', 'PRIORITIZE', 'Ядро discovery → product → cart → checkout плюс полное покрытие информационной архитектуры.'],
      ['04', 'PROTOTYPE', `${screenDefinitions.length} SVG-состояния, UI Kit, офлайн Figma-плагин и проверяемые кликабельные переходы.`],
      ['05', 'VALIDATE', 'План событий, usability-сценарий, KPI funnel и guardrails без выдуманных результатов.'],
    ].map(([num, title, description], index) => {
      const x = 80 + index * 352;
      return `${rect(x, 806, 320, 246, index === 3 ? C.red : C.white, { stroke: index === 3 ? C.red : C.line })}${text(x + 24, 850, num, 12, { fill: index === 3 ? '#F4D8D3' : C.red, 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 24, 895, title, 18, { fill: index === 3 ? C.white : C.ink, 'font-weight': 700 })}${multiline(x + 24, 940, wrapWords(description, 31), 13, 23, { fill: index === 3 ? '#F9EDEB' : C.muted })}`;
    }),
    text(80, 1138, 'USER JOURNEY / ОСНОВНОЙ ПУТЬ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...stageData.map((stage, index) => {
      const x = 80 + (index % 3) * 586;
      const y = 1184 + Math.floor(index / 3) * 282;
      const [ru, en, goal, friction, solution, signal] = stage;
      return [
        rect(x, y, 554, 258, index === 3 ? '#F7ECE9' : C.white, {
          stroke: index === 3 ? C.red : C.line,
          'stroke-width': index === 3 ? 2 : 1,
        }),
        rect(x, y, 6, 258, index === 3 ? C.red : C.ink),
        text(x + 26, y + 40, `0${index + 1}`, 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
        text(x + 26, y + 79, ru, 18, { 'font-weight': 700 }),
        text(x + 26, y + 104, en, 11, { fill: C.muted, 'font-style': 'italic' }),
        text(x + 26, y + 169, 'СИГНАЛ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 26, y + 198, wrapWords(signal, 19), 12, 18, { fill: C.success, 'font-weight': 700 }),
        line(x + 184, y + 26, x + 184, y + 232, C.line),
        text(x + 212, y + 38, 'ЦЕЛЬ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 212, y + 65, wrapWords(goal, 45), 13, 19, { 'font-weight': 600 }),
        text(x + 212, y + 109, 'РИСК', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 212, y + 136, wrapWords(friction, 45), 13, 19, { fill: C.red, 'font-weight': 600 }),
        text(x + 212, y + 181, 'РЕШЕНИЕ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 212, y + 208, wrapWords(solution, 45), 13, 19, { 'font-weight': 600 }),
      ].join('');
    }),
    text(80, 1840, 'ГИПОТЕЗЫ И ПРИОРИТЕТ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...[
      ['P0', 'Доставка рядом с CTA', 'Если показать стоимость и бесплатный порог до корзины, снизится доля отказов из-за неожиданной стоимости.', 'Checkout start → complete'],
      ['P0', 'Фильтр по типу продукта', 'Если дать понятный вход «крем / сыворотка / маска», пользователь быстрее найдёт релевантный продукт.', 'Time to product view'],
      ['P0', 'Прозрачный checkout', 'Если сравнить СДЭК, Почту и EMS в одном шаге, уменьшится число возвратов назад и обращений.', 'Checkout completion'],
      ['P1', 'Поиск с результатом и фильтрами', 'Если поиск не является тупиком, больше пользователей продолжат сценарий после запроса.', 'Search success rate'],
    ].map(([priority, name, hypothesis, metric], index) => {
      const y = 1886 + index * 154;
      return `${rect(80, y, 1760, 128, C.white, { stroke: C.line })}${rect(104, y + 28, 76, 30, priority === 'P0' ? C.red : C.ink)}${text(142, y + 49, priority, 11, { fill: C.white, 'font-weight': 700, 'text-anchor': 'middle' })}${text(214, y + 50, name, 17, { 'font-weight': 700 })}${multiline(214, y + 82, [hypothesis], 13, 20, { fill: C.muted })}${text(1530, y + 50, metric, 12, { fill: C.success, 'font-weight': 700 })}`;
    }),
    text(80, 2580, 'METRIC FRAMEWORK', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    rect(80, 2628, 540, 284, C.ink),
    text(112, 2674, 'NORTH STAR', 11, { fill: '#D8D4CC', 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(112, 2724, ['УСПЕШНО ОПЛАЧЕННЫЕ', 'ЗАКАЗЫ'], 28, 36, { fill: C.white, 'font-weight': 700 }),
    text(112, 2828, 'Определение метрики, не заявленный результат.', 12, { fill: '#A7A39C' }),
    rect(648, 2628, 560, 284, C.white, { stroke: C.line }),
    text(680, 2674, 'FUNNEL', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(680, 2720, ['Catalog view', '→ Product view', '→ Add to cart', '→ Checkout start', '→ Payment success'], 16, 34, { 'font-weight': 700 }),
    rect(1236, 2628, 604, 284, C.white, { stroke: C.line }),
    text(1268, 2674, 'GUARDRAILS', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(1268, 2720, ['• Payment error rate', '• Delivery issue rate', '• Refund / cancellation rate', '• Support contacts per order', '• Page-load performance'], 15, 34, { 'font-weight': 600 }),
    text(80, 3006, 'PRODUCT ROADMAP', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...[
      ['0–2 НЕД.', 'DISCOVERY', 'События, воронка, обращения, интервью'],
      ['3–4 НЕД.', 'PROTOTYPE', 'CJM, SVG, кликабельный flow, usability'],
      ['5–8 НЕД.', 'MVP', 'Каталог, фильтры, PDP, cart, checkout'],
      ['9–12 НЕД.', 'OPTIMIZE', 'A/B delivery copy, funnel, CRM triggers'],
    ].map(([period, phase, scope], index) => {
      const x = 80 + index * 440;
      return `${rect(x, 3044, 408, 126, C.white, { stroke: C.line })}${rect(x, 3044, 408, 60, index === 1 ? C.red : C.ink)}${text(x + 20, 3070, period, 10, { fill: '#D8D4CC', 'font-weight': 700, 'letter-spacing': 1 })}${text(x + 20, 3094, phase, 15, { fill: C.white, 'font-weight': 700 })}${multiline(x + 20, 3132, wrapWords(scope, 38), 12, 18, { fill: C.muted, 'font-weight': 600 })}`;
    }),
  ].join('');
  return svgDocument('Academy Shop — Product Story', body, width, height, 'Inter, Arial, Helvetica, sans-serif');
}

function journeyRoadmapBoard() {
  const width = 1920;
  const height = 3500;
  const journey = [
    ['01', 'ПОТРЕБНОСТЬ', 'Need', 'Понять, какой уход решает мою задачу', 'Формулирует состояние кожи и ожидаемый эффект', 'Профессиональная терминология создаёт барьер', 'Вход через задачу кожи, линию и понятные категории', 'catalog_view'],
    ['02', 'ПОИСК', 'Discover', 'Быстро увидеть релевантный ассортимент', 'Использует меню, поиск или каталог', 'Многоуровневая структура и похожие названия', 'Сохранить фактическую IA сайта, добавить предсказуемые входы', 'search_success'],
    ['03', 'ФИЛЬТРАЦИЯ', 'Filter', 'Сузить выбор без потери контекста', 'Раскрывает «+», выбирает тип, линию и задачу', 'Неясно, что применено и как отменить', 'Независимые аккордеоны, chips и «Сбросить всё»', 'filter_apply'],
    ['04', 'ОЦЕНКА', 'Evaluate', 'Сравнить назначение, цену и условия', 'Открывает карточку, галерею, вкладки и состав', 'Стоимость доставки раскрывается слишком поздно', 'Цена, объём, линия и доставка рядом с CTA', 'product_view'],
    ['05', 'КОРЗИНА', 'Cart', 'Контролировать состав и итог заказа', 'Меняет количество, удаляет товар, вводит промокод', 'Не видно влияния действий на сумму и порог доставки', 'Stepper, пересчёт, удаление и прогресс бесплатной доставки', 'cart_update'],
    ['06', 'ОФОРМЛЕНИЕ', 'Checkout', 'Завершить заказ без сюрпризов', 'Заполняет контакты, выбирает доставку и оплату', 'Разные пороги и обязательная предоплата', 'Сравнение СДЭК / Почта / EMS до подтверждения', 'payment_success'],
    ['07', 'ПОЛУЧЕНИЕ', 'Receive', 'Понимать статус и вернуться за покупкой', 'Получает подтверждение, следит за заказом, повторяет', 'После оплаты неясен следующий шаг', 'Статус, история, адреса и повторный заказ в кабинете', 'fulfilled_order'],
  ];
  const roadmap = [
    ['01', 'DISCOVERY', '0–2 нед.', 'Аудит сайта, воронки, обращений и терминологии', 'Problem statement + baseline событий'],
    ['02', 'PRIORITIZATION', '2–3 нед.', 'RICE / Impact × Confidence × Effort, границы P0', 'Согласованный MVP и guardrails'],
    ['03', 'MVP', '3–7 нед.', 'Каталог, поиск, фильтры, PDP, cart, checkout', 'Сквозной happy path без тупиков'],
    ['04', 'TESTING', '7–9 нед.', 'Usability-сценарии, QA переходов и аналитики', '0 критических блокеров сценария'],
    ['05', 'LAUNCH', '9–10 нед.', 'События, поддержка, мониторинг, rollback plan', 'Контролируемый выпуск и алерты'],
    ['06', 'ITERATIONS', 'после запуска', 'Разрывы funnel, A/B copy, CRM и повторные покупки', 'Рост North Star при guardrails'],
  ];
  const body = [
    rect(0, 0, width, height, C.paper),
    rect(0, 0, width, 260, C.ink),
    text(80, 78, '04 / USER JOURNEY & PRODUCT ROADMAP', 14, { fill: '#E7C6C0', 'font-weight': 700, 'letter-spacing': 2 }),
    text(80, 150, 'ACADEMY SHOP • PRODUCT MANAGER VIEW', 46, { fill: C.white, 'font-weight': 700, 'letter-spacing': -1 }),
    text(80, 202, 'От пользовательской задачи к проверяемому MVP и итерациям', 16, { fill: '#C7C3BC' }),
    rect(1510, 82, 330, 56, C.red),
    text(1675, 117, 'OWNER: PRODUCT MANAGER', 12, { fill: C.white, 'font-weight': 700, 'letter-spacing': 1.2, 'text-anchor': 'middle' }),
    text(1510, 184, `${screenDefinitions.length} states • ${interactions.length} reactions`, 13, { fill: '#C7C3BC' }),

    text(80, 338, 'МОЯ РОЛЬ В ПРОДУКТЕ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...[
      ['PRODUCT OWNERSHIP', 'Я сформулировал проблему, сценарии, приоритеты, границы MVP и критерии качества.'],
      ['DECISIONS', 'Я выбрал структуру фильтров, прозрачную доставку, состояния ошибок и план измерения.'],
      ['AI ASSISTANCE', 'AI ускорял сборку SVG, вариативные состояния и техническую проверку; продуктовые решения оставались за мной.'],
    ].map(([title, copy], index) => {
      const x = 80 + index * 586;
      return `${rect(x, 382, 554, 228, index === 0 ? C.red : C.white, { stroke: index === 0 ? C.red : C.line })}${text(x + 28, 430, title, 13, { fill: index === 0 ? C.white : C.red, 'font-weight': 700, 'letter-spacing': 1 })}${multiline(x + 28, 476, wrapWords(copy, 46), 15, 25, { fill: index === 0 ? '#F9EDEB' : C.muted, 'font-weight': 600 })}`;
    }),

    text(80, 704, 'USER JOURNEY / ОСНОВНОЙ ПУТЬ', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...journey.map(([num, ru, en, goal, action, risk, decision, signal], index) => {
      const x = index < 4 ? 80 + index * 440 : 300 + (index - 4) * 456;
      const y = index < 4 ? 750 : 1254;
      const selected = index === 2 || index === 5;
      return [
        rect(x, y, 408, 480, selected ? '#F7ECE9' : C.white, {
          stroke: selected ? C.red : C.line,
          'stroke-width': selected ? 2 : 1,
        }),
        rect(x, y, 6, 480, selected ? C.red : C.ink),
        text(x + 26, y + 40, num, 11, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 }),
        text(x + 26, y + 79, ru, 17, { 'font-weight': 700 }),
        text(x + 26, y + 104, en, 11, { fill: C.muted, 'font-style': 'italic' }),
        line(x + 26, y + 124, x + 382, y + 124, C.line),
        text(x + 26, y + 151, 'ЦЕЛЬ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 26, y + 176, wrapWords(goal, 44), 13, 19, { 'font-weight': 600 }),
        text(x + 26, y + 219, 'ДЕЙСТВИЕ', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 26, y + 244, wrapWords(action, 44), 13, 19, { 'font-weight': 600 }),
        text(x + 26, y + 287, 'РИСК', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 26, y + 312, wrapWords(risk, 44), 13, 19, { fill: C.red, 'font-weight': 600 }),
        text(x + 26, y + 355, 'PRODUCT DECISION', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 0.8 }),
        multiline(x + 26, y + 380, wrapWords(decision, 44), 13, 19, { 'font-weight': 600 }),
        text(x + 26, y + 427, 'SIGNAL', 9, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        text(x + 26, y + 454, signal, 12, { fill: C.success, 'font-weight': 700 }),
      ].join('');
    }),

    text(80, 1830, 'PRODUCT ROADMAP', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...roadmap.map(([num, phase, period, scope, exit], index) => {
      const x = 80 + (index % 3) * 586;
      const y = 1876 + Math.floor(index / 3) * 344;
      const featured = index === 2;
      return [
        rect(x, y, 554, 320, featured ? C.red : C.white, { stroke: featured ? C.red : C.line }),
        rect(x, y, 554, 62, featured ? '#690000' : C.ink),
        text(x + 24, y + 39, num, 11, { fill: '#D8D4CC', 'font-weight': 700 }),
        text(x + 24, y + 108, phase, 18, { fill: featured ? C.white : C.ink, 'font-weight': 700 }),
        text(x + 24, y + 141, period, 11, { fill: featured ? '#F4D8D3' : C.red, 'font-weight': 700, 'letter-spacing': 0.8 }),
        text(x + 24, y + 184, 'SCOPE', 9, { fill: featured ? '#F4D8D3' : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 24, y + 211, wrapWords(scope, 29), 13, 20, { fill: featured ? C.white : C.muted, 'font-weight': 600 }),
        text(x + 300, y + 184, 'EXIT CRITERIA', 9, { fill: featured ? '#F4D8D3' : C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
        multiline(x + 300, y + 211, wrapWords(exit, 24), 13, 20, { fill: featured ? C.white : C.success, 'font-weight': 700 }),
      ].join('');
    }),

    text(80, 2640, 'MEASUREMENT PLAN', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    rect(80, 2686, 500, 300, C.ink),
    text(112, 2732, 'NORTH STAR', 11, { fill: '#D8D4CC', 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(112, 2780, ['УСПЕШНО ОПЛАЧЕННЫЕ', 'И ВЫПОЛНЕННЫЕ ЗАКАЗЫ'], 23, 31, { fill: C.white, 'font-weight': 700 }),
    text(112, 2904, 'Определение метрики — без заявления фактического uplift.', 11, { fill: '#A7A39C' }),
    rect(608, 2686, 616, 300, C.white, { stroke: C.line }),
    text(640, 2732, 'FUNNEL EVENTS', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(640, 2778, ['catalog_view → filter_apply', '→ product_view → add_to_cart', '→ checkout_start → payment_success', '→ fulfilled_order → repeat_order'], 15, 33, { 'font-weight': 700 }),
    rect(1252, 2686, 588, 300, C.white, { stroke: C.line }),
    text(1284, 2732, 'GUARDRAILS', 11, { fill: C.muted, 'font-weight': 700, 'letter-spacing': 1 }),
    multiline(1284, 2778, ['• Payment error rate', '• Delivery issue / cancellation rate', '• Refund rate', '• Support contacts per order', '• Time to completed order'], 14, 31, { 'font-weight': 600 }),

    text(80, 3090, 'VALIDATION BACKLOG', 16, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1.6 }),
    ...[
      ['USABILITY', 'Найти крем Derm Acte, изменить количество, выбрать доставку и дойти до подтверждения.'],
      ['ANALYTICS QA', 'Проверить уникальность событий, параметры фильтров, сумму корзины и выбранную доставку.'],
      ['EXPERIMENT', 'Сравнить delivery copy рядом с CTA против раскрытия только в checkout.'],
    ].map(([title, copy], index) => {
      const x = 80 + index * 586;
      return `${rect(x, 3136, 554, 194, C.white, { stroke: C.line })}${text(x + 26, 3180, title, 12, { fill: C.red, 'font-weight': 700, 'letter-spacing': 1 })}${multiline(x + 26, 3222, wrapWords(copy, 51), 14, 23, { fill: C.muted, 'font-weight': 600 })}`;
    }),
    text(80, 3412, 'Product decisions by me • AI-assisted production • Public-site facts only • No invented KPI results', 12, { fill: C.muted }),
  ].join('');
  return svgDocument('Academy Shop — User Journey & Product Roadmap', body, width, height, 'Inter, Arial, Helvetica, sans-serif');
}

const boards = {
  foundations: { file: '00-foundations.svg', width: 1920, height: 1420, svg: foundationsBoard() },
  uiKit: { file: '01-ui-kit.svg', width: 1920, height: 3280, svg: uiKitBoard() },
  productStory: { file: '03-product-story.svg', width: 1920, height: 3220, svg: productStoryBoard() },
  journeyRoadmap: { file: '04-user-journey-roadmap.svg', width: 1920, height: 3500, svg: journeyRoadmapBoard() },
};

function buildWebDemo() {
  const screenPayload = screenDefinitions.map(({ id, title, file }) => ({ id, title, file: `svg/screens/${file}` }));
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Academy Shop — интерактивный продуктовый прототип</title>
  <style>
    :root{--ink:#171717;--paper:#fbfaf7;--red:#8b0000;--line:#ddd7cc}
    *{box-sizing:border-box} body{margin:0;background:#e8e3da;color:var(--ink);font-family:Arial,Helvetica,sans-serif}
    .bar{height:60px;background:var(--ink);color:#fff;display:flex;align-items:center;gap:18px;padding:0 24px;position:sticky;top:0;z-index:20}
    .brand{font-weight:700;letter-spacing:.2px}.meta{font-size:12px;color:#bdb9b2}.bar button,.bar select{height:34px;border:1px solid #5c5a56;background:#222;color:#fff;padding:0 13px}.bar button:hover{background:var(--red)}
    .spacer{flex:1}.viewport{padding:28px;display:grid;place-items:center}.stage{position:relative;width:min(calc(100vw - 56px),1440px);aspect-ratio:1440/1000;background:#fff;box-shadow:0 22px 70px rgba(0,0,0,.18);overflow:hidden}
    .stage img{width:100%;height:100%;display:block}.hotspot{position:absolute;background:rgba(139,0,0,0);border:1px solid rgba(139,0,0,0);cursor:pointer}
    body.debug .hotspot{background:rgba(139,0,0,.08);border-color:rgba(139,0,0,.45)}.hotspot:hover{background:rgba(139,0,0,.08);border-color:rgba(139,0,0,.55)}
    .toast{position:fixed;right:22px;bottom:22px;background:var(--ink);color:#fff;padding:12px 16px;font-size:12px;opacity:0;transition:.2s}.toast.show{opacity:1}
    @media(max-width:760px){.meta{display:none}.bar{gap:8px;padding:0 10px}.viewport{padding:10px}.stage{width:calc(100vw - 20px)}}
  </style>
</head>
<body>
  <div class="bar"><div class="brand">Прототип Academy Shop</div><div class="meta">Product Manager • SVG-first</div><select id="screenSelect"></select><button id="back">← Назад</button><button id="debug">Зоны клика</button><div class="spacer"></div><div class="meta">${screenDefinitions.length} экранов • ${interactions.length} переходов</div></div>
  <main class="viewport"><div class="stage" id="stage"><img id="screen" alt="Экран прототипа"/></div></main><div id="toast" class="toast"></div>
  <script>
    const SCREENS=${JSON.stringify(screenPayload)};
    const INTERACTIONS=${JSON.stringify(interactions)};
    const byId=Object.fromEntries(SCREENS.map(s=>[s.id,s])); let current='home'; const history=[];
    const stage=document.getElementById('stage'), img=document.getElementById('screen'), select=document.getElementById('screenSelect'), toast=document.getElementById('toast');
    SCREENS.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.title;select.append(o)});
    function show(id,push=true){if(!byId[id])return;if(push&&current!==id)history.push(current);current=id;img.src=byId[id].file;img.alt=byId[id].title;select.value=id;stage.querySelectorAll('.hotspot').forEach(n=>n.remove());
      INTERACTIONS.filter(i=>i.from===id).forEach(i=>{const b=document.createElement('button');b.className='hotspot';b.title=i.name;b.setAttribute('aria-label',i.name);b.style.left=(i.x/1440*100)+'%';b.style.top=(i.y/1000*100)+'%';b.style.width=(i.width/1440*100)+'%';b.style.height=(i.height/1000*100)+'%';b.onclick=()=>{flash(i.name);show(i.to,true)};stage.append(b)});
      location.hash=id;
    }
    function flash(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),900)}
    select.onchange=()=>show(select.value,true);document.getElementById('back').onclick=()=>{const prev=history.pop();if(prev)show(prev,false)};document.getElementById('debug').onclick=()=>document.body.classList.toggle('debug');
    const initial=location.hash.slice(1);show(byId[initial]?initial:'home',false);
  </script>
</body>
</html>`;
}

function buildPluginUi() {
  const payload = {
    screens: screenDefinitions.map(({ id, title, svg }) => ({ id, title, svg })),
    boards: {
      foundations: boards.foundations,
      uiKit: boards.uiKit,
      productStory: boards.productStory,
      journeyRoadmap: boards.journeyRoadmap,
    },
    map: prototypeMap,
  };
  return `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"/><style>
*{box-sizing:border-box}body{margin:0;padding:22px;background:#fbfaf7;color:#171717;font:13px/1.45 Inter,Arial,sans-serif}.eyebrow{color:#8b0000;font-size:10px;font-weight:700;letter-spacing:1.4px}.title{font-size:22px;font-weight:700;margin:8px 0}.copy{color:#67645f;margin:0 0 18px}.stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}.stat{border:1px solid #ded8cd;background:#fff;padding:10px}.stat b{display:block;font-size:18px}.actions{display:flex;gap:8px;margin-top:16px}button{border:0;border-radius:0;padding:11px 14px;font-weight:700;font-size:11px;letter-spacing:.7px;cursor:pointer}#build{background:#8b0000;color:#fff;flex:1}#close{background:#171717;color:#fff}.status{min-height:20px;margin-top:14px;color:#315b43;font-weight:600}.note{font-size:11px;color:#77736d;border-top:1px solid #ded8cd;padding-top:12px;margin-top:12px}
</style></head><body><div class="eyebrow">PRODUCT MANAGER TOOLKIT • V6</div><div class="title">Academy Shop Full Site Builder</div><p class="copy">Создаёт Foundations, UI Kit, ${screenDefinitions.length} SVG-состояния, Product Story, отдельные User Journey + Product Roadmap, KPI framework и проверенные кликабельные переходы.</p><div class="stats"><div class="stat"><b>${screenDefinitions.length}</b>экранов</div><div class="stat"><b>${interactions.length}</b>переходов</div></div><label style="display:flex;align-items:center;gap:8px;margin-top:12px"><input id="debugHotspots" type="checkbox"/>Показать зоны клика для проверки</label><div class="actions"><button id="build">СОБРАТЬ ПРОТОТИП</button><button id="close">ЗАКРЫТЬ</button></div><div class="status" id="status"></div><div class="note">После сборки откройте страницу «02 Prototype» и нажмите Present. Каждая активная кнопка, карточка, пункт меню, плюс, минус, фильтр и таб подключены отдельным именованным переходом. Повторный запуск заменяет только собственные слои.</div><script>
const PAYLOAD=${JSON.stringify(payload)};
const status=document.getElementById('status');document.getElementById('build').onclick=()=>{status.textContent='Собираю страницы и переходы…';parent.postMessage({pluginMessage:{type:'build',payload:PAYLOAD,options:{debugHotspots:document.getElementById('debugHotspots').checked}}},'*')};document.getElementById('close').onclick=()=>parent.postMessage({pluginMessage:{type:'close'}},'*');onmessage=(event)=>{const m=event.data.pluginMessage;if(!m)return;if(m.type==='status')status.textContent=m.message;if(m.type==='done'){status.textContent=m.message;document.getElementById('build').textContent='ПЕРЕСОБРАТЬ ПРОТОТИП'}};
</script></body></html>`;
}

fs.mkdirSync(SCREEN_DIR, { recursive: true });
fs.mkdirSync(BOARD_DIR, { recursive: true });
fs.mkdirSync(PLUGIN_DIR, { recursive: true });

for (const file of fs.readdirSync(SCREEN_DIR)) {
  if (file.endsWith('.svg')) fs.unlinkSync(path.join(SCREEN_DIR, file));
}
for (const file of fs.readdirSync(BOARD_DIR)) {
  if (file.endsWith('.svg')) fs.unlinkSync(path.join(BOARD_DIR, file));
}

for (const screen of screenDefinitions) {
  fs.writeFileSync(path.join(SCREEN_DIR, screen.file), screen.svg);
}
for (const board of Object.values(boards)) {
  fs.writeFileSync(path.join(BOARD_DIR, board.file), board.svg);
}

fs.writeFileSync(path.join(ROOT, 'prototype-map.json'), `${JSON.stringify(prototypeMap, null, 2)}\n`);
fs.writeFileSync(path.join(ROOT, 'prototype.html'), buildWebDemo());
fs.writeFileSync(path.join(PLUGIN_DIR, 'ui.html'), buildPluginUi());

console.log(`Built ${screenDefinitions.length} screens, ${Object.keys(boards).length} boards and ${interactions.length} interactions.`);
