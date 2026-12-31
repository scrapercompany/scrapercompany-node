import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'compat/serpapi': 'src/compat/serpapi.ts',
    'compat/firecrawl': 'src/compat/firecrawl.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: false,
  clean: true,
  target: 'node18',
  treeshake: true,
});
