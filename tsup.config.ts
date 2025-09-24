import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/lib/easy-form-animations/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'framer-motion', 'clsx', 'next'],
  outDir: 'dist',
  target: 'es2017',
  minify: true,
  treeshake: true,
  banner: {
    js: '/* Ease-Kit Animation Library */',
  },
  tsconfig: 'tsconfig.lib.json',
});