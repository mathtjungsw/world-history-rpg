import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { bios } from '../data/bios.js';
import { appearances, createAlbum, listAlbum } from '../src/album.js';
import { profileOf } from '../src/ui/album-screen.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { joinedRoster, lineupForSave, pickedIn, recommended, withGuests } from '../src/battle/muster.js';
import { attack, endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import { advantage, forecastAttack, strike } from '../src/battle/combat.js';
import { unitNote, movement, reach } from '../src/battle/discipline.js';
import { costAt, reachable } from '../src/battle/movement.js';
import { previewSkill } from '../src/battle/signature.js';
import { promotion } from '../src/battle/promotion.js';
import { resumeBattle } from '../src/save.js';
import { equipment } from '../src/render/equipment.js';

const books = chronicles.filter(b => ['leonidas','alexander'].includes(b.id));
const fields = Object.fromEntries(books.flatMap(b => b.steps.filter(s => s.battle).map(s => [s.id, s.battle])));
const sparta = ['leGate','leImmortals','leChange','leWide','leLast'];
const macedon = ['issos','gaugamela'];
const copy = x => JSON.parse(JSON.stringify(x));
function sortie(id, roster = {}) {
  const d = fields[id];
  const picks = recommended(d, officers).map(o =>
    (id === 'issos' && o === 'perdikkas') || (id === 'gaugamela' && o === 'nikanor') ? 'attalosAg' : o);
  return createBattle(d, officers, roster, picks);
}

test('B8 · 기병 아탈로스와 구분해 두 장수를 배치하고 적은 지정된 보병 세 부대만 바꾼다', () => {
  assert.equal(officers.attalusP.type, 'cavalry');
  assert.equal(officers.leonidasScout.type, 'infantry');
  const replaced = {leImmortals:'infantry-2', sagalassos:'infantry-4', kossaioi:'infantry-4'};
  for (const [id,d] of Object.entries(fields)) {
    const candidates = d.muster?.choose.map(u => u.officer) ?? [];
    assert.equal(candidates.includes('dienekes'), sparta.includes(id));
    assert.equal(candidates.includes('attalosAg'), macedon.includes(id));
    const soldiers = d.units.filter(u => ['soldierShield','soldierMountain'].includes(u.officer));
    assert.deepEqual(soldiers.map(u => u.id), replaced[id] ? [replaced[id]] : []);
    if (!sparta.includes(id) && !macedon.includes(id) && !replaced[id]) continue;
    const old = d.priorField;
    assert.deepEqual([d.rows,d.win,d.lose,d.turns,d.muster.size], [old.rows,old.win,old.lose,old.turns,old.muster.size]);
    if (sparta.includes(id)) {
      assert.ok(candidates.includes('leonidasScout'));
      assert.ok(recommended(d,officers).includes('dienekes'));
    } else assert.deepEqual(recommended(d,officers), recommended(old,officers));
    for (const u of soldiers) {
      assert.deepEqual({...u, officer:'soldierInfantry',name:old.units.find(v=>v.id===u.id).name},
        old.units.find(v=>v.id===u.id));
      const field = sortie(id), enemy = getUnit(field,u.id);
      assert.ok(!enemy.general);
      assert.equal(equipment(id==='leImmortals'?'leonidas':'alexander',id,enemy,false).label,
        id==='leImmortals'?'엮은 방패와 짧은 창':'산지 보병의 짧은 창');
    }
    // 패치 직전 시작해 둔 전투와 초빙을 포함한 임의 편성 모두 그대로 이어진다.
    for (const data of [old,d]) {
      const roster = {guanyu:{level:37,exp:19}};
      const picks = recommended(data,officers);
      picks[0] = 'guanyu';
      const saved = copy(createBattle(withGuests(data,officers,roster),officers,roster,picks));
      saved.units[0].troops -= 73;
      const source = withGuests(lineupForSave(d,saved),officers,roster);
      const loaded = resumeBattle(saved,source,officers,roster,pickedIn(source,officers,saved));
      assert.deepEqual(loaded.units, saved.units, id);
    }
  }
  const first = joinedRoster(fields.issos,officers,{});
  assert.equal(first.attalosAg.level,27);
  first.attalosAg = {level:29,exp:72};
  assert.deepEqual(joinedRoster(fields.gaugamela,officers,first).attalosAg,first.attalosAg);
});

test('B8 · 방패 대기를 선택해야 일반 공격에만 30% 감소, 고유기·턴 종료·다음 차례와 구별', () => {
  const s = sortie('leGate'), u = getUnit(s,'dienekes'), enemy = getUnit(s,'infantry-2');
  Object.assign(enemy,{x:u.x+1,y:u.y,troops:1000,attack:80,level:1});
  const plain = forecastAttack(s,enemy.id,u.id).damage;
  const skip = copy(s);
  endTurn(skip);
  assert.ok(!getUnit(skip,u.id).braced);
  assert.equal(forecastAttack(skip,enemy.id,u.id).damage,plain);
  const before = strike(s,enemy,u,1000,1,false);
  wait(s,u.id);
  endTurn(s);
  assert.ok(u.braced);
  assert.ok(getUnit(resumeBattle(copy(s),fields.leGate,officers,{}),u.id).braced);
  const reduced = forecastAttack(s,enemy.id,u.id).damage;
  assert.equal(reduced,Math.round(plain*.7));
  assert.equal(strike(s,enemy,u,1000,1,false),before);
  u.warded = true;
  assert.equal(forecastAttack(s,enemy.id,u.id).damage,reduced);
  delete u.warded;
  assert.equal(attack(s,enemy.id,u.id).damage,reduced);
  endTurn(s);
  assert.ok(!u.braced);

  const real = sortie('leImmortals',{leonidas:{level:30,exp:0}});
  const leader = getUnit(real,'leonidas'), guard = getUnit(real,'infantry-2');
  Object.assign(leader,{x:guard.x-1,y:guard.y,troops:500});
  const skill = () => previewSkill(real,leader,guard)[0].damage;
  const full = skill();
  endTurn(real);
  wait(real,guard.id);
  endTurn(real);
  assert.ok(full > 0 && guard.braced);
  assert.equal(skill(),full);
  assert.ok(forecastAttack(real,leader.id,guard.id).damage < full);
});

test('B8 · 좁은 길에서 방패 대기를 거듭해도 피해와 퇴각을 피하지 못한다', () => {
  const s = createBattle({rows:['ssss','....','ssss'],sides:['sparta','persia'],
    units:[{officer:'dienekes',side:'sparta',x:1,y:1},{officer:'soldierArcher',side:'persia',x:3,y:1}],
    win:[{type:'rout',side:'persia'}],lose:[{type:'rout',side:'sparta'}]}, officers);
  const [u,v] = s.units;
  for(let i=0;i<12 && !s.result;i++) {
    wait(s,u.id);
    endTurn(s);
    assert.ok(!reachable(s,v.id).has('0,1'));
    assert.ok(attack(s,v.id,u.id).damage>0);
    if (!s.result) endTurn(s);
  }
  assert.equal(s.result,'lose');
});

test('B8 · 이소스의 숲과 산, 적 옆 정지와 깊은 강, 임무 순서를 모두 지킨다', () => {
  const s = sortie('issos'), u = getUnit(s,'attalosAg');
  assert.deepEqual([movement(u),reach(u),costAt(s,u,{x:5,y:1}),costAt(s,u,{x:6,y:1})],[4,1,1,2]);
  assert.equal(advantage(getUnit(s,'cavalry-1'),u)>1,true);
  assert.ok(!canEnter(s,u,{x:7,y:4}));
  Object.assign(u,{x:6,y:2});
  const cells = reachable(s,u.id);
  assert.equal(cells.get('6,0').cost,4);
  assert.equal(cells.get('5,1').cost,2);
  assert.ok(!cells.has('5,0')); // (4,1)의 적 때문에 숲에 도달하면 멈춘다.
  moveUnit(s,u.id,6,0);
  undoMove(s,u.id);
  assert.deepEqual([u.x,u.y],[6,2]);
  assert.equal(s.result,null);

  // 경유 임무가 있는 경우에도 산길을 타고 도착점만 선점해서는 이길 수 없다.
  const trial = createBattle({rows:['.fmm..'],sides:s.sides,units:[
    {officer:u.id,side:s.sides[0],x:0,y:0},
    {officer:'soldierInfantry',side:s.sides[1],x:5,y:0}],
    route:{unit:u.id,stages:[{cells:[[1,0]]}]},win:[{type:'reach',unit:u.id,cells:[[2,0]]}],lose:[]},officers);
  moveUnit(trial,u.id,2,0);
  wait(trial,u.id);
  assert.deepEqual([trial.route.index,trial.result],[0,null]);
  endTurn(trial);endTurn(trial);
  moveUnit(trial,u.id,1,0);
  wait(trial,u.id);
  assert.deepEqual([trial.route.index,trial.result],[1,null]);
  endTurn(trial);endTurn(trial);
  moveUnit(trial,u.id,2,0);
  wait(trial,u.id);
  assert.equal(trial.result,'win');
});

test('B8 · 장수 도감, 장비와 단일 승급 경로에 실제 등장 부대가 보인다', () => {
  const storage = new Map();
  const album = createAlbum({getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)});
  const gear = (id,step,name) => equipment(id,step,getUnit(sortie(step),name),true);
  assert.equal(gear('leonidas','leGate','dienekes').weapon,'spear');
  assert.equal(gear('leonidas','leLast','dienekes').weapon,'sword');
  assert.equal(gear('alexander','issos','attalosAg').weapon,'javelin');
  album.meet('leImmortals',sortie('leImmortals'),'leonidas');
  album.meet('issos',sortie('issos'),'alexander');
  const entries = listAlbum(album.all(), {}, appearances(books,officers));
  for(const [id,step,names] of [
    ['dienekes','leGate',['방패병','중장방패병','근위방패병']],
    ['attalosAg','issos',['산악병','숙련산악병','정예산악병']],
  ]) {
    const u = getUnit(sortie(step),id);
    assert.deepEqual([19,20,49,50].map(level=>promotion({...u,level}).name),[names[0],names[1],names[1],names[2]]);
    const entry = entries.find(one=>one.id===id);
    assert.ok(entry,id);
    const lines = profileOf(entry,officers,{},bios).flat(2);
    assert.ok(!lines.some(s=>s.trim()==='강한 상대:'));
    assert.ok(lines.includes(bios[id]));
    assert.ok(lines.includes(unitNote(u)));
  }
  assert.ok(!entries.some(one=>one.id==='soldierShield'));
});
