// 앱 아이콘을 코드로 그려 icons/에 저장한다. 초상화를 고쳤을 때만 다시 실행한다: npm run icons
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { SIZE } from '../src/art/pixels.js';
import { drawPortrait } from '../src/art/portraits.js';

const GOLD = [255, 212, 94];
const DARK = [106, 18, 24];
const face = drawPortrait('liubang', 'han').toRGBA();

function chunk(name, data) {
  const body = Buffer.concat([Buffer.from(name), data]);
  let crc = ~0;
  for (const byte of body) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  const size = Buffer.alloc(4);
  size.writeUInt32BE(data.length);
  const check = Buffer.alloc(4);
  check.writeUInt32BE(~crc >>> 0);
  return Buffer.concat([size, body, check]);
}

// 초상화를 정수배로 키워 가운데에 놓고, 남는 자리는 금색 테와 붉은 바탕으로 채운다.
function icon(size, times, line = 0) {
  const shown = SIZE * times;
  const start = Math.floor((size - shown) / 2);
  const rows = [];
  for (let y = 0; y < size; y += 1) {
    const row = Buffer.alloc(1 + size * 3);
    for (let x = 0; x < size; x += 1) {
      const [px, py] = [x - start, y - start];
      const gap = Math.max(-px, -py, px - shown + 1, py - shown + 1);
      const at = (Math.floor(py / times) * SIZE + Math.floor(px / times)) * 4;
      const color = gap > line ? DARK : gap > 0 ? GOLD : face.subarray(at, at + 3);
      row.set(color, 1 + x * 3);
    }
    rows.push(row);
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0);
  head.writeUInt32BE(size, 4);
  head.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head), chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync('icons', { recursive: true });
writeFileSync('icons/icon-192.png', icon(192, 2));
writeFileSync('icons/icon-512.png', icon(512, 5, 8));
// 휴대폰이 둥글게 자를 수 있어 가운데 80% 안에 그림을 둔다.
writeFileSync('icons/icon-maskable-512.png', icon(512, 4));
writeFileSync('icons/icon-180.png', icon(180, 2));
