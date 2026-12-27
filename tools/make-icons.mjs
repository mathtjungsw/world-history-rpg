// 세계사 열전 · 별자리 나침반과 펼친 책. npm run icons
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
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

// Work on a shared pixel grid. Keep the maskable emblem inside the safe circle.
function emblem(x,y){
  const u=Math.abs(x),v=y+6,r=Math.hypot(u,v);
  const edge=0x9d5924,gold=0xf2b54f,glint=0xffedab,ink=0x091e2c;
  let color=r<19?0x124858:r<25?0x0c3444:ink;
  if(r>=16&&r<19)color=r>=18?edge:r<17?gold:glint;
  if(r>13&&r<16&&Math.abs(Math.sin(12*Math.atan2(v,x)))<.32)color=gold;
  if(u+Math.abs(v)<15&&Math.abs(u-Math.abs(v))<2)color=gold;
  if(u/5+Math.abs(v)/21<=1||Math.abs(v)/5+u/22<=1){
    color=u>Math.abs(v)?(v<0?glint:gold):(x<0?glint:gold);
  }
  if(r<4.5)color=ink;
  if(r<3.2)color=0xe45435;
  if(r<1.5)color=glint;
  const lip=Math.round(10-6*Math.sin(u/24*2.2));
  if(u<=24&&y>=lip-1&&y<=lip+13){
    color=ink;
    if(y>=lip+3&&y<=lip+12)color=y>=lip+11?edge:gold;
    if(u<=21&&y>=lip&&y<lip+10)color=y<lip+7?(x<0?0xfff2bf:0xffdf8c):0xcb853d;
    if(y===lip+8&&u<21)color=glint;
    if(u<1.5)color=0x76371c;
  }
  if(u<=2&&y>=16&&y<26-u)color=x<0?0xff7046:0xd33c26;
  return color;
}
function icon(size,masked=false) {
  const extent=masked?78:60;
  const rows = [];
  for (let y = 0; y < size; y += 1) {
    const row = Buffer.alloc(1 + size * 3);
    for (let x = 0; x < size; x += 1) {
      const at=n=>Math.round(((n+.5)/size-.5)*extent);
      const rgb=emblem(at(x),at(y));
      row.writeUIntBE(rgb,1+x*3,3);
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
for(const size of [180,192,512])writeFileSync('icons/icon-'+size+'.png',icon(size));
writeFileSync('icons/icon-maskable-512.png',icon(512,true));
