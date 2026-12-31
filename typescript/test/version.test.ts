import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { VERSION } from '../src/index.js';

it('VERSION matches package.json (and the Python package when present)', () => {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
  const pkg = JSON.parse(readFileSync(join(root, 'typescript', 'package.json'), 'utf8'));
  expect(VERSION).toBe(pkg.version);
  const pyPath = join(root, 'python', 'src', 'scrapercompany', '_version.py');
  if (existsSync(pyPath)) {
    const py = /__version__ = "([^"]+)"/.exec(readFileSync(pyPath, 'utf8'));
    expect(VERSION).toBe(py?.[1]);
  }
});
