import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUND_SIZE, paintRiver, paintForest, paintRidges, groundPixels, prepareGround, groundOf } from '../src/art/ground.js';
import { drawTerrain } from '../src/art/terrain.js';
import { terrainLayer } from '../src/art/index.js';
import { chronicles } from '../data/chronicles.js';

function paint(rows, theme) {
  const task = groundPixels(rows,theme);
  let step;
  do { step = task.next(); } while (!step.done);
  return step.value;
}

test('같은 지도 복원은 같은 지면이며 계절과 위치에 따라 달라진다', () => {
  const rows = Object.freeze(['.mf.', '....', '.rc.']);
  const {width,height,data} = paint(rows);
  assert.equal(width,4*GROUND_SIZE);
  assert.equal(height,3*GROUND_SIZE);
  assert.deepEqual(paint([...rows]).data,data);
  assert.ok(data.every((v,i) => i%4!==3 || v===255));
  for (const theme of ['sand','snow']) assert.notDeepEqual(paint(rows,theme).data,data);
  assert.notDeepEqual(data.slice(0,GROUND_SIZE*4),data.slice(GROUND_SIZE*4,GROUND_SIZE*8));
});

test('아무 지형이 없는 평야에서 칸 경계가 다른 곳보다 도드라지지 않는다', () => {
  const {width,height,data} = paint(Array(6).fill('........'));
  for (const axis of ['x','y']) {
    let edge=0,inside=0,n=0;
    for (let y=1;y<height;y++) for (let x=1;x<width;x++) {
      const k=(y*width+x)*4+1;
      const gap=Math.abs(data[k]-data[k-(axis==='x'?4:width*4)]);
      if ((axis==='x'?x:y)%GROUND_SIZE===0) { edge+=gap; n++; }
      else inside+=gap;
    }
    assert.ok(edge/n < 1.25*inside/((height-1)*(width-1)-n));
  }
});

test('산과 숲, 강 가장자리에서 바탕이 비치고 설원에서도 물체가 남는다', () => {
  for (const theme of ['','sand','snow']) for (const [id,look] of [['m','2'],['f','1'],['r','10001000']]) {
    const pixels=drawTerrain(id,look,theme,'',true).toRGBA();
    assert.ok(pixels.some((v,i)=>i%4===3 && v===0));
    assert.ok(pixels.some((v,i)=>i%4===3 && v===255));
  }
});

test('재시작 시 바닥 한 장을 재사용하며 해상과 갑판 지형을 구분한다', async t => {
  const canvas={getContext:()=>({putImageData(){},save(){},restore(){},translate(){},scale(){},transform(){},fillRect(){}})};
  const before=Object.getOwnPropertyDescriptors(globalThis);
  t.after(()=>{
    for (const k of ['document','ImageData']) {
      if (before[k]) Object.defineProperty(globalThis,k,before[k]);
      else delete globalThis[k];
    }
  });
  let count=0;
  globalThis.document={createElement(){count++;return canvas;}};
  globalThis.ImageData=class {};
  const state={rows:['.fm','r.c'],theme:''};
  await prepareGround(state);
  const {names}=terrainLayer(state);
  assert.equal(names[0][0],null);
  assert.equal(names[0][2],null);
  assert.equal(names[0][1],null);
  assert.ok(names[1][2].startsWith('terrain:c:'));
  const copy=structuredClone(state);
  await prepareGround(copy);
  assert.equal(groundOf(copy),canvas);
  const dry={rows:['.fm'],theme:'deck'};
  await prepareGround(dry);
  assert.equal(groundOf(dry),null);
  assert.equal(count,1);
  const sea={rows:['ssw'],theme:''};
  await prepareGround(sea);
  assert.deepEqual(terrainLayer(sea).names,[[null,null,null]]);
  const deck={rows:['sf.mc'],theme:'deck'};
  await prepareGround(deck);
  const [tiles]=terrainLayer(deck).names;
  assert.equal(tiles[0],null);
  assert.ok(tiles.slice(1).every(name=>name.startsWith('terrain:')));
  assert.equal(count,3);
  await prepareGround(state,{region:'east',season:'spring'});
  await prepareGround(copy,{region:'east',season:'spring'});
  assert.equal(count,4);
  await prepareGround(copy,{region:'east',season:'autumn'});
  await prepareGround(copy,{region:'steppe',season:'autumn'});
  assert.equal(count,6);
});

test('모든 열전의 지형 그림 이름과 바탕 크기 확인', () => {
  for (const book of chronicles) for (const {battle} of book.steps ?? []) {
    if (!battle) continue;
    const {names}=terrainLayer(battle);
    assert.ok(names.length*GROUND_SIZE<=768 && names[0].length*GROUND_SIZE<=960);
    assert.ok(names.flat().every(name=>name.startsWith('terrain:')));
  }
});

test('능선은 경계를 잇고 한 칸 길, 성과 물 위에는 바위를 그리지 않는다',()=>{
  const rows=['mm.mm','mc.rm','mm.mm','.....','mm.mm'];
  const size=GROUND_SIZE, w=size*5;
  const data=new Uint8ClampedArray(w*w*4);
  const fixed=()=>.5;
  for(const _ of paintRidges(rows,'',w,w,data,fixed,fixed,fixed,fixed)) {}
  const at=(x,y)=>data[(y*w+x)*4];
  for(let y=0;y<w;y++) for(let x=0;x<w;x++)
    if(rows[Math.floor(y/size)][Math.floor(x/size)]!=='m') assert.equal(at(x,y),0);
  for(const d of [-1,0,1]) {
    assert.ok(at(size+d,16)>0);
    assert.ok(at(20,size+d)>0);
  }
});

test('숲은 이웃한 숲으로 이어지고 좁은 통로와 산·성·강을 침범하지 않는다',()=>{
  const rows=['ff.f','mcfr','ff.f'];
  const w=4*GROUND_SIZE;
  for(const theme of ['','snow','sand']) {
    const data=new Uint8ClampedArray(w*3*GROUND_SIZE*4);
    const fixed=()=>.5;
    for(const _ of paintForest(rows,theme,w,data,fixed,fixed,fixed)) {}
    for(let y=0;y<3;y++) for(let x=0;x<4;x++) {
      let colored=0;
      for(let j=0;j<GROUND_SIZE;j++) for(let i=0;i<GROUND_SIZE;i++) {
        if(data[((y*GROUND_SIZE+j)*w+x*GROUND_SIZE+i)*4]) colored++;
      }
      if(rows[y][x]==='f') assert.ok(colored>900);
      else assert.equal(colored,0);
    }
    assert.ok(data[(32*w+GROUND_SIZE)*4]);
  }
});

test('여울은 깊은 강보다 밝고 강둑이 땅이나 바다를 침범하지 않는다',()=>{
  const rows=['.rd.','fmcs','bBnN'],w=4*GROUND_SIZE;
  const fixed=()=>.5;
  for(const theme of ['','snow','sand']) {
    const data=new Uint8ClampedArray(w*3*GROUND_SIZE*4);
    for(const _ of paintRiver(rows,theme,w,data,fixed,fixed,fixed,fixed)) {}
    const green=(x,y)=>data[(y*w+x)*4+1];
    for(let y=0;y<3*GROUND_SIZE;y++) for(let x=0;x<w;x++) {
      if(!'rdbBnN'.includes(rows[Math.floor(y/GROUND_SIZE)][Math.floor(x/GROUND_SIZE)]))
        assert.equal(green(x,y),0);
    }
    let delta=0;
    for(let y=10;y<40;y++) delta+=green(96,y)-green(160,y);
    assert.ok(delta>30*35);
    for(let x=32;x<w;x+=GROUND_SIZE) assert.ok(green(x,160)>0);
  }
});

test('가로·세로 다리와 나룻배는 물이 비치는 별도 그림이다',()=>{
  for(const mark of 'bBnN') {
    const a=drawTerrain(mark,'11111111','','',true).toRGBA();
    assert.ok(a.some((v,i)=>i%4===3 && v===0));
    assert.ok(a.some((v,i)=>i%4===3 && v===255));
  }
});

test('바다 물결은 복원해도 같고 거센 물살에는 흰 파도가 더 많다',()=>{
  const rows=['ssww','ssww'];
  const {width,height,data}=paint(rows);
  assert.deepEqual(data,paint([...rows]).data);
  const white=[0,0];
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const k=(y*width+x)*4;
    assert.equal(data[k+3],255);
    if(data[k]>96) white[Number(x>=width/2)]++;
  }
  assert.ok(white[1]>white[0]+width*height*.02);
});

test('뱃전 바깥에만 바다를 그리고 돛과 돛대 칸은 비운다',()=>{
  const rows=['sssss','.mfcs'];
  const {width,height,data}=paint(rows,'deck');
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const water=rows[Math.floor(y/GROUND_SIZE)][Math.floor(x/GROUND_SIZE)]==='s';
    assert.equal(data[(y*width+x)*4+3],water?255:0);
  }
});
