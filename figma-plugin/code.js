const PLUGIN_NAMESPACE = 'academy_shop_product_prototype_v1';
const GENERATED_KEY = 'generated';

figma.showUI(__html__, { width: 440, height: 500, themeColors: true });

function notifyUI(message) {
  figma.ui.postMessage({ type: 'status', message });
}

function markGenerated(node) {
  node.setPluginData(PLUGIN_NAMESPACE, GENERATED_KEY);
}

async function getOrCreatePage(name, legacyNames = []) {
  await figma.loadAllPagesAsync();
  let page = figma.root.children.find((candidate) => candidate.name === name);
  if (!page) page = figma.root.children.find((candidate) => legacyNames.includes(candidate.name));
  if (!page) {
    const reusableBlankPage = figma.root.children.find(
      (candidate) => candidate.name === 'Page 1' && candidate.children.length === 0,
    );
    page = reusableBlankPage || figma.createPage();
  }
  page.name = name;
  await page.loadAsync();
  return page;
}

function validatePayload(payload) {
  if (!payload || !Array.isArray(payload.screens) || !payload.map || !Array.isArray(payload.map.interactions)) {
    throw new Error('Некорректный payload прототипа. Импортируйте manifest из нового V6-архива.');
  }
  if (!payload.boards?.foundations?.svg || !payload.boards?.uiKit?.svg || !payload.boards?.productStory?.svg || !payload.boards?.journeyRoadmap?.svg) {
    throw new Error('В V6 payload отсутствует одна из обязательных PM-досок.');
  }

  const screenIds = new Set(payload.screens.map((screen) => screen.id));
  if (screenIds.size !== payload.screens.length) throw new Error('В payload обнаружены повторяющиеся id экранов.');

  for (const interaction of payload.map.interactions) {
    if (!screenIds.has(interaction.from) || !screenIds.has(interaction.to)) {
      throw new Error(`Неизвестный экран в переходе: ${interaction.from} → ${interaction.to}`);
    }
    if (interaction.from === interaction.to) {
      throw new Error(`Недопустимый переход в тот же экран: ${interaction.from} / ${interaction.name}`);
    }
  }
}

async function clearGenerated(page) {
  await page.loadAsync();
  const generated = [...page.children].filter(
    (node) => node.getPluginData(PLUGIN_NAMESPACE) === GENERATED_KEY,
  );
  for (const node of generated) node.remove();
}

async function createSvgNode(page, svg, name, x, y) {
  await figma.setCurrentPageAsync(page);
  const node = figma.createNodeFromSvg(svg);
  node.name = name;
  node.x = x;
  node.y = y;
  if ('clipsContent' in node) node.clipsContent = true;
  markGenerated(node);
  page.appendChild(node);
  return node;
}

async function createScreenFrame(page, screen, x, y) {
  await figma.setCurrentPageAsync(page);

  const artwork = figma.createNodeFromSvg(screen.svg);
  artwork.name = `ARTWORK / ${screen.title}`;
  artwork.x = 0;
  artwork.y = 0;
  artwork.locked = true;

  const frame = figma.createFrame();
  frame.name = screen.title;
  frame.resizeWithoutConstraints(1440, 1000);
  frame.x = x;
  frame.y = y;
  frame.layoutMode = 'NONE';
  frame.clipsContent = true;
  frame.fills = [];
  frame.setPluginData('academyShopScreenId', screen.id);
  markGenerated(frame);
  page.appendChild(frame);
  frame.appendChild(artwork);

  return frame;
}

/** @param {string} name @returns {Transition} */
function transitionFor(name) {
  if (name === 'SMART_ANIMATE') {
    return {
      type: 'SMART_ANIMATE',
      easing: { type: 'EASE_OUT' },
      duration: 0.2,
    };
  }
  return {
    type: 'DISSOLVE',
    easing: { type: 'EASE_OUT' },
    duration: 0.15,
  };
}

async function addHotspot(frame, interaction, destination, debugHotspots = false) {
  if (frame.id === destination.id) {
    throw new Error(`Figma не поддерживает NAVIGATE в тот же экран: ${interaction.from} / ${interaction.name}`);
  }
  const hotspot = figma.createRectangle();
  hotspot.name = `КЛИК / ${interaction.name}`;
  hotspot.x = interaction.x;
  hotspot.y = interaction.y;
  hotspot.resize(interaction.width, interaction.height);
  hotspot.fills = [{
    type: 'SOLID',
    color: { r: 0.545, g: 0, b: 0 },
    opacity: debugHotspots ? 0.14 : 0.001,
  }];
  hotspot.strokes = debugHotspots ? [{
    type: 'SOLID',
    color: { r: 0.545, g: 0, b: 0 },
    opacity: 0.8,
  }] : [];
  hotspot.strokeWeight = debugHotspots ? 1 : 0;
  hotspot.locked = false;
  hotspot.setPluginData('academyShopInteraction', interaction.name);
  frame.appendChild(hotspot);
  await hotspot.setReactionsAsync([{
    trigger: { type: 'ON_CLICK' },
    actions: [{
      type: 'NODE',
      destinationId: destination.id,
      navigation: 'NAVIGATE',
      transition: transitionFor(interaction.transition),
      preserveScrollPosition: false,
    }],
  }]);

  if (!Array.isArray(hotspot.reactions) || hotspot.reactions.length !== 1) {
    throw new Error(`Reaction не установлена: ${interaction.from} → ${interaction.to}`);
  }

  return hotspot;
}

async function buildPrototype(payload, options = {}) {
  validatePayload(payload);

  const foundationsPage = await getOrCreatePage('00 Foundations');
  const uiKitPage = await getOrCreatePage('01 UI Kit');
  const prototypePage = await getOrCreatePage('02 Prototype', ['01 Prototype']);
  const productStoryPage = await getOrCreatePage('03 Product Story', ['02 Product Story']);
  const journeyRoadmapPage = await getOrCreatePage('04 User Journey & Roadmap');

  notifyUI('Очищаю только ранее созданные плагином слои…');
  await clearGenerated(foundationsPage);
  await clearGenerated(uiKitPage);
  await clearGenerated(prototypePage);
  await clearGenerated(productStoryPage);
  await clearGenerated(journeyRoadmapPage);

  notifyUI('Создаю Foundations, UI Kit, Product Story и PM-дорожную карту…');
  await createSvgNode(
    foundationsPage,
    payload.boards.foundations.svg,
    'Academy Shop / Foundations',
    0,
    0,
  );
  await createSvgNode(
    uiKitPage,
    payload.boards.uiKit.svg,
    'Academy Shop / UI Kit / Buttons, Cards & States',
    0,
    0,
  );
  await createSvgNode(
    productStoryPage,
    payload.boards.productStory.svg,
    'Academy Shop / Product Story / Product Manager',
    0,
    0,
  );
  await createSvgNode(
    journeyRoadmapPage,
    payload.boards.journeyRoadmap.svg,
    'Academy Shop / User Journey & Product Roadmap / Product Manager',
    0,
    0,
  );

  notifyUI(`Импортирую ${payload.screens.length} SVG-состояния…`);
  const frames = {};
  for (let index = 0; index < payload.screens.length; index += 1) {
    const screen = payload.screens[index];
    const column = index % 3;
    const row = Math.floor(index / 3);
    const frame = await createScreenFrame(
      prototypePage,
      screen,
      column * 1600,
      row * 1160,
    );
    frames[screen.id] = frame;
  }

  notifyUI('Подключаю кликабельные переходы…');
  let installedReactions = 0;
  for (const interaction of payload.map.interactions) {
    const source = frames[interaction.from];
    const destination = frames[interaction.to];
    if (!source || !destination) continue;
    await addHotspot(source, interaction, destination, Boolean(options.debugHotspots));
    installedReactions += 1;
  }

  if (installedReactions !== payload.map.interactions.length) {
    throw new Error(`Проверка переходов: установлено ${installedReactions} из ${payload.map.interactions.length}`);
  }

  const start = frames[payload.map.flow.start];
  await figma.setCurrentPageAsync(prototypePage);
  if (start) {
    start.setPluginData('academyShopFlowStart', payload.map.flow.name);
    prototypePage.flowStartingPoints = [{ nodeId: start.id, name: payload.map.flow.name }];
    figma.currentPage.selection = [start];
    figma.viewport.scrollAndZoomIntoView([start]);
    if (!prototypePage.flowStartingPoints.some((point) => point.nodeId === start.id)) {
      throw new Error('Не удалось установить стартовую точку режима Present.');
    }
  }

  figma.ui.postMessage({
    type: 'done',
    message: `Готово: ${payload.screens.length} экранов; проверено ${installedReactions}/${payload.map.interactions.length} переходов.`,
  });
  figma.notify(`Academy Shop: ${payload.screens.length} экранов, ${installedReactions} переходов`);
}

figma.ui.onmessage = async (message) => {
  if (message.type === 'close') {
    figma.closePlugin();
    return;
  }
  if (message.type !== 'build') return;

  try {
    await buildPrototype(message.payload, message.options || {});
  } catch (error) {
    const description = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({ type: 'status', message: `Ошибка: ${description}` });
    figma.notify(`Не удалось собрать прототип: ${description}`, { error: true });
  }
};
