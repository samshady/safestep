import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

// Parse TypeScript data modules safely via regex/source inspection + runtime dynamic check
// using Node's native TypeScript stripping (Node 24 supports importing .ts directly).
const { EMERGENCY_CONTACTS, EVIDENCE_LAYERS, CORE_HABITS, ESD_PRINCIPLES, BYSTANDER_5DS } = await import(
  '../src/data/emergency.ts'
);
const { SCENARIOS, SCENARIO_MEDIA } = await import('../src/data/scenarios.ts');
const { SAFETY_TOOLS, TOOL_CATEGORIES } = await import('../src/data/tools.ts');
const { CHECKLIST_GROUPS, CHECKLIST_ITEMS } = await import('../src/data/checklist.ts');
const { GERMAN_LAW_ROWS, TRAVEL_AND_PRIVACY_RULES, DO_NOT_BUY_ITEMS, MYTH_FACT_CHECKS } = await import(
  '../src/data/lawAndMyths.ts'
);
const { EN_BUNDLE } = await import('../src/i18n/en.ts');
const { DE_BUNDLE } = await import('../src/i18n/de.ts');

test('Zero duplicate IDs across scenarios, tools, checklist items, and emergency contacts', () => {
  const assertUnique = (arr, label) => {
    const ids = arr.map((x) => x.id);
    const unique = new Set(ids);
    assert.strictEqual(unique.size, ids.length, `Duplicate ID found in ${label}`);
  };
  assertUnique(SCENARIOS, 'SCENARIOS');
  assertUnique(SAFETY_TOOLS, 'SAFETY_TOOLS');
  assertUnique(CHECKLIST_ITEMS, 'CHECKLIST_ITEMS');
  assertUnique(EMERGENCY_CONTACTS, 'EMERGENCY_CONTACTS');
});

test('Every scenario recommendedToolId resolves to an existing vetted tool', () => {
  const toolIds = new Set(SAFETY_TOOLS.map((t) => t.id));
  for (const scenario of SCENARIOS) {
    assert.ok(scenario.recommendedToolIds.length >= 2, `Scenario ${scenario.id} should recommend >= 2 tools`);
    for (const id of scenario.recommendedToolIds) {
      assert.ok(toolIds.has(id), `Scenario "${scenario.id}" references missing tool ID "${id}"`);
    }
  }
});

test('Every scenario provides complete Before, During, and If-Off guidance with lead-in headlines', () => {
  assert.ok(SCENARIOS.length >= 8, 'Expected at least 8 situational playbooks');
  for (const s of SCENARIOS) {
    for (const phase of ['before', 'during', 'ifOff']) {
      assert.ok(Array.isArray(s[phase]) && s[phase].length >= 2, `${s.id}.${phase} needs >= 2 steps`);
      for (const step of s[phase]) {
        assert.ok(step.lead.trim().length > 0, `${s.id}.${phase} has empty lead`);
        assert.ok(step.detail.trim().length > 10, `${s.id}.${phase} has too-short detail`);
      }
    }
  }
});

test('Every vetted tool carries a direct buy URL, local image, honest limitation, and valid HTTPS source', () => {
  const validCategories = new Set(TOOL_CATEGORIES.map((c) => c.id));
  assert.ok(SAFETY_TOOLS.length >= 18, 'Expected at least 18 vetted items including resqme whistle');
  for (const tool of SAFETY_TOOLS) {
    assert.ok(validCategories.has(tool.category), `Unknown category "${tool.category}" on ${tool.id}`);
    assert.ok(tool.watchOutFor.trim().length > 15, `Tool ${tool.id} missing honest watchOutFor limitation`);
    assert.ok(tool.buyLabel.trim().length > 3, `Tool ${tool.id} missing buyLabel`);
    assert.ok(tool.buyUrl.startsWith('https://'), `Tool ${tool.id} buyUrl must be https://`);
    if (tool.secondaryBuyUrl) {
      assert.ok(tool.secondaryBuyUrl.startsWith('https://'), `Tool ${tool.id} secondaryBuyUrl must be https://`);
    }
    assert.ok(tool.sourceUrl.startsWith('https://'), `Tool ${tool.id} sourceUrl must be https://`);
    assert.ok(['any', '14+', '18+'].includes(tool.ageRule), `Invalid ageRule on ${tool.id}`);
    const relImg = tool.image.replace(/^\.\//, '');
    const fullImg = path.resolve('public', relImg);
    assert.ok(fs.existsSync(fullImg), `Missing local product image for ${tool.id}: ${fullImg}`);
    assert.ok(fs.statSync(fullImg).size > 2000, `Product image for ${tool.id} looks too small/corrupt`);
  }
});

test('All editorial WebP artwork assets exist in public/images/ and every scenario has a unique image', () => {
  const requiredImages = [
    'hero-walk.webp',
    'evidence-training.webp',
    'gear-everyday.webp',
    'support-network.webp',
    'travel-transit.webp',
    'scenario-nightlife.webp',
    'scenario-solo-travel.webp',
    'scenario-home-apartment.webp',
    'scenario-running-driving.webp',
    'scenario-under-18.webp',
    'scenario-giving-gift.webp',
    'scenario-active-threat.webp',
  ];
  for (const file of requiredImages) {
    const full = path.resolve('public/images', file);
    assert.ok(fs.existsSync(full), `Missing editorial image: ${file}`);
    assert.ok(fs.statSync(full).size > 5000, `Editorial image ${file} looks unexpectedly small/corrupt`);
  }

  const seenSrcs = new Set();
  for (const s of SCENARIOS) {
    const media = SCENARIO_MEDIA[s.id];
    assert.ok(media, `Missing SCENARIO_MEDIA entry for scenario "${s.id}"`);
    assert.ok(media.alt.trim().length > 15, `Scenario "${s.id}" missing descriptive alt text`);
    const rel = media.src.replace(/^\.\//, '');
    const full = path.resolve('public', rel);
    assert.ok(fs.existsSync(full), `Scenario "${s.id}" image missing on disk: ${full}`);
    assert.ok(!seenSrcs.has(media.src), `Scenario "${s.id}" reuses duplicate image "${media.src}"`);
    seenSrcs.add(media.src);
  }
  assert.strictEqual(seenSrcs.size, SCENARIOS.length, 'Every scenario must have its own unique image');
});

test('Emergency dial links are clean tel: URIs without spaces and core German helplines exist', () => {
  const ids = new Set(EMERGENCY_CONTACTS.map((c) => c.id));
  for (const required of ['police', 'ambulance', 'hilfetelefon', 'heimwegtelefon', 'nora', 'luisa']) {
    assert.ok(ids.has(required), `Missing required emergency entry: ${required}`);
  }
  for (const c of EMERGENCY_CONTACTS) {
    if (c.telHref) {
      assert.match(c.telHref, /^tel:\+?\d+$/, `Invalid telHref "${c.telHref}" on ${c.id}`);
    }
  }
});

test('Checklist items map cleanly to defined groups with zero orphans', () => {
  const groupIds = new Set(CHECKLIST_GROUPS.map((g) => g.id));
  assert.ok(CHECKLIST_ITEMS.length >= 10, 'Checklist should contain >= 10 practical items');
  for (const item of CHECKLIST_ITEMS) {
    assert.ok(groupIds.has(item.group), `Checklist item "${item.id}" has unknown group "${item.group}"`);
    assert.ok(item.timeEstimate.trim().length > 0, `Checklist item "${item.id}" missing timeEstimate`);
  }
});

test('Critical German statutory accuracy invariants hold (WaffG § 3 Abs. 2, travel bans, discontinued WayGuard)', () => {
  const ptbRow = GERMAN_LAW_ROWS.find((r) => r.item.includes('PTB-tested'));
  assert.ok(ptbRow, 'Missing PTB-tested spray row in GERMAN_LAW_ROWS');
  assert.ok(ptbRow.age.includes('14+'), 'PTB sprays must state 14+ per § 3 Abs. 2 WaffG');
  assert.ok(
    ptbRow.status.toLowerCase().includes('no kleiner waffenschein'),
    'PTB sprays must clarify no Kleiner Waffenschein is required'
  );

  const tierRow = GERMAN_LAW_ROWS.find((r) => r.item.includes('Tierabwehrspray'));
  assert.ok(tierRow, 'Missing Tierabwehrspray row');
  for (const country of ['NL', 'BE', 'UK', 'DK']) {
    assert.ok(tierRow.carryLimits.includes(country), `Tierabwehrspray must warn about ${country} ban`);
  }

  const wayguardMyth = MYTH_FACT_CHECKS.find((m) => m.claim.includes('WayGuard'));
  assert.ok(wayguardMyth && wayguardMyth.reality.includes('2022'), 'Must note WayGuard shut down in 2022');

  assert.ok(EVIDENCE_LAYERS.length === 4, 'Evidence stack should have 4 ranked layers');
  assert.ok(CORE_HABITS.length === 3, 'Core habits should have 3 focused items');
  assert.ok(ESD_PRINCIPLES.length === 5, 'ESD framework should have 5 principles');
  assert.ok(BYSTANDER_5DS.length === 5, '5Ds framework should have 5 items');
  assert.ok(TRAVEL_AND_PRIVACY_RULES.length >= 4, 'Travel & privacy rules should cover flights, borders, §201, §8');
  assert.ok(DO_NOT_BUY_ITEMS.length >= 7, 'Do Not Buy list should cover key illegal traps');
});

test('Cloudflare static headers enforce security and noindex rules', () => {
  const headers = fs.readFileSync(path.resolve('public/_headers'), 'utf8');
  assert.ok(headers.includes('X-Robots-Tag: noindex, nofollow'));
  assert.ok(headers.includes('X-Frame-Options: DENY'));
  assert.ok(headers.includes('Content-Security-Policy:'));
});

test('EN and DE i18n bundles have matching UI keys and identical dataset counts', () => {
  const enUiKeys = Object.keys(EN_BUNDLE.ui).sort();
  const deUiKeys = Object.keys(DE_BUNDLE.ui).sort();
  assert.deepStrictEqual(deUiKeys, enUiKeys, 'DE ui keys must match EN ui keys');
  assert.strictEqual(DE_BUNDLE.tools.length, EN_BUNDLE.tools.length);
  assert.strictEqual(DE_BUNDLE.scenarios.length, EN_BUNDLE.scenarios.length);
  assert.strictEqual(DE_BUNDLE.checklistItems.length, EN_BUNDLE.checklistItems.length);
  assert.strictEqual(DE_BUNDLE.lawRows.length, EN_BUNDLE.lawRows.length);
  assert.strictEqual(DE_BUNDLE.myths.length, EN_BUNDLE.myths.length);
  assert.strictEqual(DE_BUNDLE.doNotBuy.length, EN_BUNDLE.doNotBuy.length);
});

test('Every tool in SAFETY_TOOLS, EN_BUNDLE, and DE_BUNDLE has a valid 3-step demo and optional HTTPS video link', () => {
  for (const [label, list] of [
    ['SAFETY_TOOLS', SAFETY_TOOLS],
    ['EN_BUNDLE.tools', EN_BUNDLE.tools],
    ['DE_BUNDLE.tools', DE_BUNDLE.tools],
  ]) {
    for (const tool of list) {
      assert.ok(tool.demo && tool.demo.kind, `${label}.${tool.id} missing demo.kind`);
      assert.ok(Array.isArray(tool.demo.steps) && tool.demo.steps.length === 3, `${label}.${tool.id} must have 3 demo steps`);
      for (const s of tool.demo.steps) {
        assert.ok(s.title.trim().length > 3, `${label}.${tool.id} has empty demo step title`);
        assert.ok(s.detail.trim().length > 10, `${label}.${tool.id} has empty demo step detail`);
      }
      if (tool.demo.videoUrl) {
        assert.ok(tool.demo.videoUrl.startsWith('https://'), `${label}.${tool.id} videoUrl must be https://`);
        assert.ok(tool.demo.videoLabel && tool.demo.videoLabel.trim().length > 3, `${label}.${tool.id} missing videoLabel`);
      }
    }
  }
});
