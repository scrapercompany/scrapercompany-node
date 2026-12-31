import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ScraperCompany } from '../src/index.js';
import { json, OPERATIONS, readJson } from './helpers.js';

const here = dirname(fileURLToPath(import.meta.url));
const README = readFileSync(join(here, '..', 'README.md'), 'utf8');
const BLOCKS = [...README.matchAll(/```ts\n([\s\S]*?)```/g)].map((m) => m[1] as string);

const importLines = (block: string) => block.split('\n').filter((l) => l.startsWith('import '));
const body = (block: string) =>
  block
    .split('\n')
    .filter((l) => !l.startsWith('import '))
    .join('\n');

afterEach(() => vi.unstubAllEnvs());

describe('README', () => {
  it('has a short quickstart', () => {
    const code = (BLOCKS[0] ?? '').split('\n').filter((l) => l.trim() && !l.trim().startsWith('//'));
    // one import, then the example itself
    expect(code.length - 1).toBeLessThanOrEqual(10);
  });

  it('quickstart runs against the recorded fixtures', async () => {
    vi.stubEnv('SCRAPERCOMPANY_API_KEY', 'sk_readme_test');
    const byRoute = new Map(OPERATIONS.map((o) => [`${o.http_method} ${o.path}`, o]));
    const stubFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const op = byRoute.get(`${init?.method ?? 'GET'} ${url.pathname}`);
      return json(op ? readJson(op.response_fixture) : {}, 200, {
        'x-credits-charged': String(op?.credits ?? 0),
        'x-credits-remaining': '999',
      });
    }) as typeof fetch;
    class Patched extends ScraperCompany {
      constructor(options = {}) {
        super({ fetch: stubFetch, ...options });
      }
    }
    const logs: string[] = [];
    vi.spyOn(console, 'log').mockImplementation((...args: unknown[]) => {
      logs.push(args.join(' '));
    });
    const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor as new (
      ...args: string[]
    ) => (...a: unknown[]) => Promise<void>;
    await new AsyncFunction('ScraperCompany', body(BLOCKS[0] as string))(Patched);
    vi.restoreAllMocks();
    expect(logs.length).toBeGreaterThanOrEqual(2);
    const calCredits = OPERATIONS.find((o) => o.operation_id === 'google_calendar')?.credits ?? 8;
    expect(logs.at(-1)).toBe(`charged ${calCredits}, 999 credits left`);
  });

  it('every ts block typechecks against the package types', () => {
    const imports = new Set<string>();
    let source = '';
    BLOCKS.forEach((block, i) => {
      for (const line of importLines(block))
        imports.add(
          line
            .replace("'scrapercompany'", "'../src/index.js'")
            .replace("'scrapercompany/compat/serpapi'", "'../src/compat/serpapi.js'")
            .replace("'scrapercompany/compat/firecrawl'", "'../src/compat/firecrawl.js'"),
        );
      // Blocks that declare their own client/token get no parameter of that name.
      const params = [
        /\b(?:const|let) client\b/.test(block) ? '' : 'client: ScraperCompany',
        /\b(?:const|let) token\b/.test(block) ? '' : 'token: string',
      ].filter(Boolean);
      source += `\nexport async function example${i}(${params.join(', ')}) {\n${body(block)}\n}\n`;
    });
    const dedupedImports = [...imports]
      .filter((l) => !l.includes('{ ScraperCompany }'))
      .map((l) => l.replace(/\bScraperCompany,\s*/g, '').replace(/,\s*ScraperCompany\b/g, ''));
    source = `import { ScraperCompany } from '../src/index.js';\n${dedupedImports.join('\n')}\n${source}`;
    const file = join(here, '__readme_check__.ts');
    const host = ts.createCompilerHost({});
    const original = host.readFile.bind(host);
    host.readFile = (name) => (name === file ? source : original(name));
    const exists = host.fileExists.bind(host);
    host.fileExists = (name) => name === file || exists(name);
    const program = ts.createProgram(
      [file],
      {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
        types: ['node'],
        noUnusedLocals: false,
      },
      host,
    );
    const diagnostics = ts
      .getPreEmitDiagnostics(program)
      .filter((d) => d.file?.fileName === file)
      .map(
        (d) =>
          `${ts.flattenDiagnosticMessageText(d.messageText, '\n')} (line ${d.file?.getLineAndCharacterOfPosition(d.start ?? 0).line})`,
      );
    expect(diagnostics).toEqual([]);
  });

  it('only references methods that exist', () => {
    const known = new Set(OPERATIONS.map((o) => `${o.ts_resource}.${o.ts_method}`));
    for (const [, res, method] of README.matchAll(/client\.([a-zA-Z]+)\.([a-zA-Z]+)\(/g)) {
      if (res === 'withOptions') continue;
      expect(known.has(`${res}.${method}`), `README mentions client.${res}.${method}()`).toBe(true);
    }
  });
});
