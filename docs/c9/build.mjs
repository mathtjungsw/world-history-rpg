// Generate one transparent portrait sheet and compact captions from game data.
import {writeFileSync} from 'node:fs'
import {deflateSync} from 'node:zlib'
import {drawPortrait} from '../../src/art/portraits.js'
import {Pixels} from '../../src/art/pixels.js'
import {background} from '../../src/art/portrait-parts.js'
import {INK} from '../../src/art/palette.js'
import {bios} from '../../data/bios.js'
import {officers} from '../../data/officers.js'
import {assignment} from '../../src/battle/corps.js'
import {people} from '../c85/people.js'
import {TYPES} from '../../src/battle/rules.js'

// PNG writer adapted from tools/make-icons.mjs.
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


const width=96*9,height=96*Math.ceil(people.length/9)
const rows=Array.from({length:height},()=>Buffer.alloc(width*4+1))
const ground=new Pixels()
background(ground,INK.han)
const cast={}
for(const [index,[id,name]] of people.entries()){
 const p=drawPortrait(id,'han')
 const rgba=p.toRGBA()
 // The team-colored ground fills the square. Flood only the connected exterior.
 const seen=new Set(),queue=Array.from({length:96},(_,x)=>[x,x*96,x*96+95]).flat()
 while(queue.length){
  const u=queue.pop()
  if(seen.has(u)||p.ink[u]!==INK.han||ground.tone[u]!==p.tone[u])continue
  seen.add(u)
  rgba[u*4+3]=0
  if(u%96)queue.push(u-1)
  if(u%96<95)queue.push(u+1)
  queue.push(u+96,u-96)
 }
 for(let y=0;y<96;y++)rows[Math.floor(index/9)*96+y].set(rgba.subarray(y*384,(y+1)*384),1+index%9*384)
 const type=officers[id].type
 cast[id]={index,name,type,unit:TYPES[type].name,branch:assignment[id],bio:bios[id]}
}
const head=Buffer.alloc(13)
head.writeUInt32BE(width,0)
head.writeUInt32BE(height,4)
head.set([8,6],8)
const png=Buffer.concat([
 Buffer.from([137,80,78,71,13,10,26,10]),
 chunk('IHDR',head),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))
])
writeFileSync(new URL('faces.png',import.meta.url),png)
writeFileSync(new URL('cast.js',import.meta.url),'export const cast='+JSON.stringify(cast,null,1)+'\n')
