import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { eupatorAftermath, eupatorEvents, eupatorInquiry, eupatorLife, eupatorOutcomes, eupatorStoryInquiry } from '../data/history/group-eupator.js';
import { EUPATOR as faces } from '../src/art/portraits-eupator.js';
import { EUPATOR as scenes } from '../src/art/scenes-eupator.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='eupator');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('미트리다테스 6세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[20,50]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'eupator').side,'pontos');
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

test('장수들은 기록에 맞는 때에만 선다', () => {
  const units = id => createBattle(fight(id),officers).units, foes = id => units(id).filter(u=>u.side===fight(id).sides[1]).map(u=>u.officer);
  const mine = id => units(id).filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const before = id => order.slice(0,order.indexOf(id)), after = id => order.slice(order.indexOf(id)+1);
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('eupator'),id);
  // 기록에 적힌 죽음이나 떠남 뒤에는 서지 않는다
  absent(after('pitane'),'archelaosEU'); absent(after('rhodos').filter(id=>id!=='patara'),'arkathiasEU'); absent(after('kyzikos'),'aristonikosEU');
  for (const officer of ['dorylaosEU','hermaiosEU','ptolemaiosEU','olthakosEU','mariusEU','metrodorosEU']) absent(after('kabeira'),officer);
  assert.deepEqual(order.filter(id=>pool(id).includes('tigranesEU')),['arsan']);
  assert.deepEqual(order.filter(id=>pool(id).includes('princeEU')),[]);
  assert.deepEqual(order.filter(id=>pool(id).includes('hypsikrateiaEU')),['dasteira']);
  assert.deepEqual(order.filter(id=>foes(id).includes('lucullusEU')),['kyzikos','kabeira','arsan']);
  assert.deepEqual(order.filter(id=>foes(id).includes('pompeiusEU')),['rescue','dasteira']);
  assert.deepEqual(order.filter(id=>pool(id).includes('timotheosEU')),['zela']);
  assert.deepEqual(order.filter(id=>pool(id).includes('gordiosEU')),['halys']);
  assert.deepEqual(order.filter(id=>pool(id).includes('menandrosEU')),['kabeira']);
  for (const officer of ['bituitosEU','gaiosEU','pharnakesEU','archelaosEU']) absent(order,officer);
  // 장군들이 대신 싸운 큰 전투와 왕이 도착하기 전에 끝난 전투는 만들지 않았다
  for (const id of ['amnias','piraeus','chaeronea','orchomenos','miletopolis','lemnos','tigranocerta','panti']) assert.ok(!fights.some(s=>s.id===id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('eupator','pontos',soldier,true,false,equipment('eupator','laodi',{type:'infantry',side:'pontos'},true));
  for (const side of ['rome','kappadok','karia','rhodos','lykia','achaioi','kyzikos','perinthos','chotene']) {
    const other = clothing('eupator',side,soldier,false,false,equipment('eupator','laodi',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(eupatorEvents.eupator).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'eupator/'+s.id).sort();
  for (const group of [eupatorOutcomes,eupatorAftermath,eupatorInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  assert.deepEqual(Object.keys(eupatorStoryInquiry).sort(),book.steps.filter(s=>s.lines).map(s=>'eupator/'+s.id).sort());
  for (const [,,id] of eupatorLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('eupator',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('미트리다테스 6세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^ep[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'pontos'),id);
});
