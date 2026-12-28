import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { licunxuAftermath, licunxuEvents, licunxuInquiry, licunxuLife, licunxuOutcomes, licunxuStoryInquiry } from '../data/history/group-licunxu.js';
import { LICUNXU as faces } from '../src/art/portraits-licunxu.js';
import { LICUNXU as scenes } from '../src/art/scenes-licunxu.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='licunxu');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('이존욱 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[23,57]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'licunxu').side,'hedong');
      assert.deepEqual(pickedIn(battle,officers,state),picked);
    }
    const data = withGuests(battle,officers,owned);
    const guest = data.muster.choose.find(p=>p.guest);
    for (let i=0;i<max;i++) {
      const chosen = pool.slice(0,max);
      chosen[i] = guest.officer;
      createBattle(data,officers,owned,chosen);
    }
  }
});

test('버티고 뚫고 나오는 임무는 기록의 결말에 맞춘 목표를 쓴다', () => {
  for (const id of ['liyang','xingjiao']) {
    const [hold] = fight(id).win;
    assert.equal(hold.type,'after',id);
    assert.equal(hold.turn,8,id);
  }
  for (const id of ['weixian','dikeRing','panzhang']) {
    const [goal] = fight(id).win;
    assert.equal(goal.type,'reach',id);
    assert.ok(goal.cells.length>=2,id);
  }
});

test('죽거나 떠난 장수는 뒤의 출전 후보에 남지 않는다', () => {
  const pool = id => [...fight(id).units.map(u=>u.officer),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const after = id => fights.slice(fights.findIndex(s=>s.id===id)).map(s=>s.id);
  // 주덕위는 918년 호류피, 사건당은 921년 진주에서 죽었다. 이건급은 920년에 군대를 내놓았고 염보·이사소·이존장·이존진은 922년에 죽었다.
  for (const [who,from] of [['zhoudeweiLX','huliu'],['shijiantangLX','zhenzhou'],['jianjiLX','qicheng'],['yanbaoLX','xincheng'],['sizhaoLX','yangliuDitch'],['cunzhangLX','yangliuDitch'],['cunjinLX','yangliuDitch'],['fuxiLX','zhongdu'],['cunshenLX','zhongdu'],['chongtaoLX','xingjiao'],['luqiLX','xingjiao'],['siyuanLX','xingjiao']])
    for (const id of after(from)) assert.ok(!pool(id).includes(who),who+' '+id);
  // 양나라에서 항복한 염보와 강연효는 항복한 뒤에만 나온다.
  for (const [who,from] of [['yanbaoLX','liyang'],['yanxiaoLX','zhongdu']])
    for (const {id} of fights.slice(0,fights.findIndex(s=>s.id===from))) assert.ok(!pool(id).includes(who),who+' '+id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(licunxuEvents.licunxu).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'licunxu/'+s.id).sort();
  for (const group of [licunxuOutcomes,licunxuAftermath,licunxuInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(licunxuStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'licunxu/'+s.id===key),key);
  for (const [,,id] of licunxuLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('licunxu',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('이존욱 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('lx')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'hedong'),id);
});
