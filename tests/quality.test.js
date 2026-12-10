import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

function scanFiles(dir, extensions = ['.ts', '.tsx', '.html', '.css', '.md']) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    if (file === 'node_modules' || file === 'dist' || file === '.git' || file === '.wrangler') continue;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(scanFiles(fullPath, extensions));
    } else {
      const ext = path.extname(file);
      if (extensions.includes(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

test('Enforce zero em-dashes across all source, data, and docs', () => {
  const rootDir = path.resolve('.');
  const files = scanFiles(rootDir);
  const emDashRegex = /\u2014|—/;
  const violations = [];

  for (const filePath of files) {
    if (filePath.endsWith('quality.test.js')) continue;
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    lines.forEach((line, index) => {
      if (emDashRegex.test(line)) {
        violations.push(`${path.relative(rootDir, filePath)}:${index + 1} -> ${line.trim()}`);
      }
    });
  }

  assert.strictEqual(
    violations.length,
    0,
    `Found em-dashes in project files:\n${violations.join('\n')}`
  );
});

test('Enforce zero sub-12px micro-text classes in UI components', () => {
  const srcDir = path.resolve('src');
  const files = scanFiles(srcDir, ['.ts', '.tsx', '.css']);
  const microTextRegex = /text-\[(?:[1-9]|1[01])px\]/;
  const violations = [];

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8');
    if (microTextRegex.test(content)) {
      violations.push(path.relative(srcDir, filePath));
    }
  }

  assert.strictEqual(
    violations.length,
    0,
    `Found sub-12px micro-text classes in: ${violations.join(', ')}`
  );
});

test('Verify zero AI meta-jargon phrases in user-facing copy', () => {
  const srcDir = path.resolve('src');
  const files = scanFiles(srcDir, ['.ts', '.tsx']);
  const bannedPhrases = [
    /as an ai/i,
    /recorded on openstreetmap/i,
    /editable in localstorage/i,
    /sam created this/i,
    /sam built this/i,
  ];
  const violations = [];

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const pattern of bannedPhrases) {
      if (pattern.test(content)) {
        violations.push(`${path.relative(srcDir, filePath)} matched ${pattern}`);
      }
    }
  }

  assert.strictEqual(
    violations.length,
    0,
    `Found banned AI meta-jargon:\n${violations.join('\n')}`
  );
});

test('Verify required fonts, DESIGN.md, noindex policy, and noscript emergency fallback in index.html', () => {
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  assert.ok(html.includes('Bricolage+Grotesque'), 'Missing Bricolage Grotesque font link');
  assert.ok(html.includes('IBM+Plex+Sans'), 'Missing IBM Plex Sans font link');
  assert.ok(html.includes('IBM+Plex+Mono'), 'Missing IBM Plex Mono font link');
  assert.ok(html.includes('noindex, nofollow'), 'Missing noindex robots meta');
  assert.ok(html.includes('<noscript>') && html.includes('116 016'), 'Missing noscript emergency fallback');
  assert.ok(fs.existsSync(path.resolve('DESIGN.md')), 'Missing project DESIGN.md');
  assert.ok(fs.existsSync(path.resolve('public/favicon.svg')), 'Missing public/favicon.svg');
  assert.ok(fs.existsSync(path.resolve('public/robots.txt')), 'Missing public/robots.txt');
  assert.ok(fs.existsSync(path.resolve('public/_headers')), 'Missing public/_headers');
});

test('Verify 44px touch targets, tactile motion, mobile table collapse, and print styles in index.css', () => {
  const css = fs.readFileSync(path.resolve('src/index.css'), 'utf8');
  assert.ok(css.includes('min-height: 44px;'), 'Missing 44px touch target floor');
  assert.ok(css.includes('transform: translateY(-2px)'), 'Missing tactile hover lift');
  assert.ok(css.includes('transform: scale(0.97)'), 'Missing tactile active press');
  assert.ok(css.includes('max-width: 700px'), 'Missing mobile <=700px table collapse');
  assert.ok(css.includes('@media print'), 'Missing printable pocket card styles');
  assert.ok(css.includes('prefers-reduced-motion'), 'Missing reduced-motion guard');
});
