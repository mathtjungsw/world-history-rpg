import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { finely } from '../src/art/pixels.js';
import { drawScene } from '../src/art/scenes.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='ieyasu');
const fights = book.steps.filter(s=>s.battle);
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) {
    for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
  }
}

test('이에야스 편의 모든 기본 편성과 초빙 표본의 출전 자리', () => {
  assert.equal(fights.length,19);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'ieyasu').side,'tokugawa');
      assert.deepEqual(pickedIn(battle,officers,state),picked);
    }
    const data = withGuests(battle,officers,owned);
    // 전체 초빙 조합은 check-books --lineups에서 시드별로 표본을 뽑는다.
    const guest=data.muster.choose.find(p=>p.guest);
    for (let i=0;i<max;i++) {
      const chosen = pool.slice(0,max);
      chosen[i]=guest.officer;
      createBattle(data,officers,owned,chosen);
    }
  }
});

test('이에야스의 귀환·탈출과 엔딩 및 전용 장면', () => {
  const records = {};
  const escape=book.exercises.find(s=>s.id==='iga');
  assert.ok(escape?.battle);
  for (const {id,battle} of [...fights,escape]) {
    if (['otaka','retreat','iga'].includes(id)) {
      assert.equal(battle.win[0].type,'reach');
      assert.equal(battle.win[0].unit,'ieyasu');
      assert.ok(battle.win[0].cells.length>=2);
    }
    if(id!=='iga')records[id] = {turns:5,bonus:[]};
  }
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
  for (const name of ['ieChild','ieRice','ieDesk','ieLamp','ieCamp']) {
    for (const scale of [1,4]) {
      const pixels = finely(scale,()=>drawScene(name)).toRGBA();
      assert.ok(pixels.every((v,i)=>i%4!==3 || v===255),name);
    }
  }
});
