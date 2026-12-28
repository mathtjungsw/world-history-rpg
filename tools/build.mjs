import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const result = await build({
  // The original C1–5 galleries load classic scripts. Scope them inside the soldier module.
  plugins: [{name:'field-art',setup(builder){
    // Gallery cache-busting suffixes must not bundle duplicate copies.
    builder.onResolve({filter:/[.]js[?]c[0-9]+$/}, ({path,resolveDir})=>
      builder.resolve(path.split('?')[0],{resolveDir,kind:'import-statement'}))
    builder.onLoad({filter:/[\\/]c7[\\/]soldier\.js$/}, ({path})=>{
      const parts=['c1/figures','c2/body','c3/gear','c4/mount','c5/oriented']
      return {contents:[...parts.map(name=>readFileSync('docs/'+name+'.js','utf8')),
        readFileSync(path,'utf8')].join('\n')}
    })
  }}],
  logOverride: { 'duplicate-object-key': 'error' },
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
  if (/^(?:<<<<<<< |=======\s*$|>>>>>>> )/m.test(text) ||
      (text.match(/game\.js\?v=[a-f0-9]{12}/g) ?? []).length !== 1) {
    throw Error(path + '의 병합 상태와 게임 버전 표시를 확인하세요.');
  }
  emit(path, text.replace(/game\.js\?v=[a-f0-9]{12}/, 'game.js?v=' + version));
}
console.log(version, Buffer.byteLength(source));
