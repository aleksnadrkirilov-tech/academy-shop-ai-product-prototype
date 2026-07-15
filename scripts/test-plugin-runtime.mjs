import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const code = fs.readFileSync(path.join(ROOT, 'figma-plugin', 'code.js'), 'utf8');
const ui = fs.readFileSync(path.join(ROOT, 'figma-plugin', 'ui.html'), 'utf8');
const payloadMatch = ui.match(/const PAYLOAD=(\{.*\});\s*const status=/s);

if (!payloadMatch) throw new Error('Could not extract plugin payload from ui.html.');
const payload = JSON.parse(payloadMatch[1]);

let nodeCounter = 0;

class MockNode {
  constructor(type) {
    this.id = `mock:${++nodeCounter}`;
    this.type = type;
    this.name = type;
    this.children = [];
    this.parent = null;
    this.x = 0;
    this.y = 0;
    this.width = 100;
    this.height = 100;
    this.fills = [];
    this.strokes = [];
    this.reactions = [];
    this.selection = [];
    this.flowStartingPoints = [];
    this.pluginData = new Map();
  }

  appendChild(child) {
    if (child.parent) {
      const index = child.parent.children.indexOf(child);
      if (index >= 0) child.parent.children.splice(index, 1);
    }
    child.parent = this;
    this.children.push(child);
  }

  remove() {
    if (!this.parent) return;
    const index = this.parent.children.indexOf(this);
    if (index >= 0) this.parent.children.splice(index, 1);
    this.parent = null;
  }

  resize(width, height) {
    this.width = width;
    this.height = height;
  }

  resizeWithoutConstraints(width, height) {
    this.resize(width, height);
  }

  setPluginData(key, value) {
    this.pluginData.set(key, value);
  }

  getPluginData(key) {
    return this.pluginData.get(key) || '';
  }

  async loadAsync() {}

  async setReactionsAsync(reactions) {
    this.reactions = reactions;
  }
}

const root = new MockNode('DOCUMENT');
const firstPage = new MockNode('PAGE');
firstPage.name = 'Page 1';
root.appendChild(firstPage);

const messages = [];
const figma = {
  root,
  currentPage: firstPage,
  ui: {
    onmessage: null,
    postMessage(message) {
      messages.push(message);
    },
  },
  viewport: { scrollAndZoomIntoView() {} },
  showUI() {},
  notify() {},
  closePlugin() {},
  async loadAllPagesAsync() {},
  async setCurrentPageAsync(page) {
    this.currentPage = page;
  },
  createPage() {
    const page = new MockNode('PAGE');
    root.appendChild(page);
    return page;
  },
  createFrame() {
    const node = new MockNode('FRAME');
    this.currentPage.appendChild(node);
    return node;
  },
  createRectangle() {
    const node = new MockNode('RECTANGLE');
    this.currentPage.appendChild(node);
    return node;
  },
  createNodeFromSvg(svg) {
    const node = new MockNode('FRAME');
    const width = Number(svg.match(/\bwidth="([\d.]+)"/)?.[1] || 100);
    const height = Number(svg.match(/\bheight="([\d.]+)"/)?.[1] || 100);
    node.resize(width, height);
    this.currentPage.appendChild(node);
    return node;
  },
};

vm.runInNewContext(code, { figma, __html__: '', console });
if (typeof figma.ui.onmessage !== 'function') throw new Error('Plugin did not register a message handler.');

await figma.ui.onmessage({
  type: 'build',
  payload,
  options: { debugHotspots: true },
});

const foundations = root.children.find((page) => page.name === '00 Foundations');
const uiKit = root.children.find((page) => page.name === '01 UI Kit');
const prototype = root.children.find((page) => page.name === '02 Prototype');
const productStory = root.children.find((page) => page.name === '03 Product Story');
const journeyRoadmap = root.children.find((page) => page.name === '04 User Journey & Roadmap');

if (root.children.length !== 5) throw new Error(`Expected 5 pages, found ${root.children.length}.`);
if (!foundations || foundations.children.length !== 1) throw new Error('Foundations page was not built.');
if (!uiKit || uiKit.children.length !== 1) throw new Error('UI Kit page was not built.');
if (!productStory || productStory.children.length !== 1) throw new Error('Product Story page was not built.');
if (!journeyRoadmap || journeyRoadmap.children.length !== 1) throw new Error('User Journey & Roadmap page was not built.');
if (!prototype) throw new Error('Prototype page was not built.');
if (prototype.children.length !== payload.screens.length) {
  throw new Error(`Expected ${payload.screens.length} screen frames, found ${prototype.children.length}.`);
}

const screenFrames = new Map(
  prototype.children.map((frame) => [frame.getPluginData('academyShopScreenId'), frame]),
);
const destinationIds = new Set(prototype.children.map((frame) => frame.id));
let verifiedReactions = 0;

for (const screen of payload.screens) {
  const frame = screenFrames.get(screen.id);
  if (!frame || frame.type !== 'FRAME') throw new Error(`Missing top-level frame: ${screen.id}.`);
  if (frame.width !== 1440 || frame.height !== 1000) throw new Error(`Invalid frame size: ${screen.id}.`);
  if (!frame.children.some((child) => child.name.startsWith('ARTWORK /'))) {
    throw new Error(`Artwork is missing: ${screen.id}.`);
  }

  for (const hotspot of frame.children.filter((child) => child.getPluginData('academyShopInteraction'))) {
    if (hotspot.reactions.length !== 1) throw new Error(`Reaction missing on ${hotspot.name}.`);
    const destinationId = hotspot.reactions[0]?.actions?.[0]?.destinationId;
    if (!destinationIds.has(destinationId)) throw new Error(`Unknown reaction destination: ${destinationId}.`);
    if (destinationId === frame.id) throw new Error(`Self-navigation is invalid in Figma: ${screen.id}.`);
    verifiedReactions += 1;
  }
}

if (verifiedReactions !== payload.map.interactions.length) {
  throw new Error(`Expected ${payload.map.interactions.length} reactions, verified ${verifiedReactions}.`);
}

const start = screenFrames.get(payload.map.flow.start);
if (prototype.selection[0]?.id !== start?.id) throw new Error('Home screen was not selected for Present mode.');
if (prototype.flowStartingPoints[0]?.nodeId !== start?.id) throw new Error('Present-mode flow starting point was not created.');
if (!messages.some((message) => message.type === 'done' && message.message.includes(`${verifiedReactions}/${verifiedReactions}`))) {
  throw new Error('Plugin did not report a successful reaction audit.');
}

// Reproduce an upgrade from the previous file layout and verify safe page migration.
prototype.name = '01 Prototype';
productStory.name = '02 Product Story';
uiKit.remove();

await figma.ui.onmessage({
  type: 'build',
  payload,
  options: { debugHotspots: false },
});

const migratedUiKit = root.children.find((page) => page.name === '01 UI Kit');
const migratedPrototype = root.children.find((page) => page.name === '02 Prototype');
const migratedStory = root.children.find((page) => page.name === '03 Product Story');
const migratedJourney = root.children.find((page) => page.name === '04 User Journey & Roadmap');
if (root.children.length !== 5 || !migratedUiKit || !migratedPrototype || !migratedStory || !migratedJourney) {
  throw new Error('Legacy pages were not migrated to the V6 layout.');
}
if (migratedPrototype.children.length !== payload.screens.length) {
  throw new Error('Legacy migration produced duplicate or missing prototype frames.');
}

console.log(`Plugin runtime passed: fresh build + legacy migration, 5 pages, ${screenFrames.size} frames, ${verifiedReactions} verified reactions.`);
