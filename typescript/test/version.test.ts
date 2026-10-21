import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { VERSION } from '../src/index.js';

const pkgDir = join(dirname(fileURLToPath(import.meta.url)), '..');

it('VERSION matches package.json', () => {
  const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
  expect(VERSION).toBe(pkg.version);
});

it('CHANGELOG has an entry for VERSION', () => {
  expect(readFileSync(join(pkgDir, 'CHANGELOG.md'), 'utf8')).toContain(`[${VERSION}]`);
});
