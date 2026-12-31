// Bundles src/index.ts into the browser/flat builds (tsc builds lib/, lib-esm/ and typings/ itself):
//   umd/unitz.js, umd/unitz.min.js           UMD, ES5, global `Unitz` (named AMD module "Unitz")
//   lib-fesm/index.js, lib-fesm/index.min.js flat ES module, ES2017
// Every file gets a source map. There are no dependencies, so nothing is external.
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';

const input = 'src/index.ts';
const minify = terser({ format: { comments: false } });

const ts = (target, outDir) =>
  typescript({
    tsconfig: './tsconfig.json',
    exclude: ['**/__tests__/**'],
    compilerOptions: { target, outDir, declaration: false, declarationDir: undefined, sourceMap: true },
    noEmitOnError: true,
  });

const umd = (file, plugins = []) => ({
  file,
  format: 'umd',
  name: 'Unitz',
  amd: { id: 'Unitz' },
  esModule: true,
  sourcemap: true,
  plugins,
});

const esm = (file, plugins = []) => ({ file, format: 'es', sourcemap: true, plugins });

export default [
  {
    input,
    plugins: [ts('es5', 'umd')],
    output: [umd('umd/unitz.js'), umd('umd/unitz.min.js', [minify])],
  },
  {
    input,
    plugins: [ts('es2017', 'lib-fesm')],
    output: [esm('lib-fesm/index.js'), esm('lib-fesm/index.min.js', [minify])],
  },
];
