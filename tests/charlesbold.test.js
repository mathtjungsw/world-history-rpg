import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { charlesboldAftermath, charlesboldEvents, charlesboldInquiry, charlesboldLife, charlesboldOutcomes, charlesboldStoryInquiry } from '../data/history/group-charlesbold.js';
import { CHARLESBOLD as faces } from '../src/art/portraits-charlesbold.js';
import { CHARLESBOLD as scenes } from '../src/art/scenes-charlesbold.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='charlesbold');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('용담공 샤를 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[24,51]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'charlesbold').side,'toison');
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

test('장수들은 기록에 맞는 때에만 서고, 그가 이끌지 않은 싸움은 넣지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), after = id => from(id).slice(1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('charlesbold'),id);
  // 큰형 코르네유는 첫 싸움에서, 자크 드 랄랭은 푸크에서 쓰러진다. 장 도시는 젊은 백작의 스승이었다
  assert.ok(mine('rupelmonde').includes('corneilleCT')); absent(after('rupelmonde'),'corneilleCT'); absent(after('poucques'),'jacquesCT'); absent(from('montlhery'),'auxyCT');
  // 생폴 백작은 프랑스 왕의 대원수가 된 뒤에도 디낭까지는 함께했고, 보두앵은 1470년에, 코민은 1472년 여름에 떠났다
  absent(from('brustem'),'saintpolCT'); absent(from('picquigny'),'baudouinCT'); absent(from('nijmegen'),'commynesCT');
  // 의사 마테우와 이탈리아·잉글랜드 사람들은 저마다 온 뒤에만 선다
  absent(before('nijmegen'),'mateuCT'); for (const id of ['galeottoCT','campobassoCT','middletonCT']) absent(before('neussStorm'),id);
  // 비에브르는 로렌을 맡아 산으로 가지 않았고, 샤토기용은 그랑송에서 쓰러졌고, 캄포바소는 마지막 싸움 전에 떠났다
  for (const id of ['grandsonCastle','grandson','moratStorm','morat']) absent([id],'bievresCT'); absent(after('grandson'),'chateauguyonCT'); absent(['nancy5'],'campobassoCT'); absent(before('nancy2'),'engelbertCT');
  for (const [id,officer] of [['poucques','jacquesCT'],['montlhery','saintpolCT'],['montlhery','contayCT'],['liegeNight','commynesCT'],['beauvais','commynesCT'],['nancy1','bievresCT'],['grandson','chateauguyonCT'],['moratStorm','romontCT'],['nancy2','campobassoCT'],['nancy5','engelbertCT']]) assert.ok(pool(id).includes(officer),id+officer);
  // 이기지 못한 싸움은 버티면 끝난다
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['beauvais','neussStorm','grandson','moratStorm','morat','nancy2','nancy5']);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(charlesboldEvents.charlesbold).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'charlesbold/'+s.id).sort();
  for (const group of [charlesboldOutcomes,charlesboldAftermath,charlesboldInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(charlesboldStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'charlesbold/'+s.id===key),key);
  for (const [,,id] of charlesboldLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('charlesbold',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('용담공 샤를 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('cb')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'toison'),id);
});
