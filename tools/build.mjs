import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const result = await build({
  entryPoints: ['src/main.js'], bundle: true, write: false, charset: 'utf8',
  format: 'esm', target: 'es2020', minify: true, legalComments: 'inline',
});
const source = result.outputFiles[0].text;
const version = createHash('sha256').update(source).digest('hex').slice(0, 12);
function emit(path, content) {
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== content) throw Error(path + ' 갱신 필요. npm run build 실행');
  } else writeFileSync(path, content);
}
emit('game.js', source);
for (const path of ['index.html', 'sw.js']) {
  const text = readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
  if (!/game\.js\?v=[a-f0-9]{12}/.test(text)) throw Error(path);
  emit(path, text.replace(/game\.js\?v=[a-f0-9]{12}/, 'game.js?v=' + version));
}
console.log(version, Buffer.byteLength(source));
