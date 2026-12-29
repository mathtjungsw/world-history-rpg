import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { relief } from '../data/campaigns/relief.js';
import { campaignLevels, campaignProgress, originalLevels } from '../data/campaigns/levels-after-reenactments.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { bios } from '../data/bios.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { asMine, guestsIn, joinedRoster, lineupForSave, pickedIn, recommended, withGuests } from '../src/battle/muster.js';
import { createBattle } from '../src/battle/state.js';
import { catchUp, isWon, resumeBattle } from '../src/save.js';
import { appearances, listAlbum } from '../src/album.js';

const one = id => chronicles.find(b => b.id === id);
const fight = (id,key) => [...one(id).steps,...(one(id).exercises??[])].find(s => s.id === key && s.battle).battle;
const choices = (id,key) => fight(id,key).muster.choose.map(p => p.officer);
const fixed = chronicles.flatMap(b => b.steps.filter(s => s.battle?.muster?.former || s.battle?.formerUnits));

test('분리 당시 본편의 적 레벨은 뒤에 재현으로 옮겨도 복원되며 아군의 합류 레벨은 그대로다', () => {
  for (const [book, table] of Object.entries(campaignLevels)) {
    for (const [key,levels] of Object.entries(table)) {
      const d = fight(book,key);
      const ally = u => u.side === d.sides[0];
      assert.deepEqual(d.units.filter(ally),d.formerUnits.filter(ally));
      // 재현 분리 당시의 난이도는 이후 전장 보정 전의 배치에 남는다. 현재판도 아군 합류 레벨은 같다.
      let separated = d;
      while (separated.priorField) separated = separated.priorField;
      assert.deepEqual(separated.units.filter(ally),d.formerUnits.filter(ally));
      assert.deepEqual(separated.units.filter(u => !ally(u)).map(u => u.level),levels);
      assert.equal(d.units.filter(u => !ally(u)).length,levels.length);
      assert.ok(d.units.filter(u => !ally(u)).every(u => Number.isInteger(u.level) && u.level > 0));
      assert.ok(levels.every(v => Number.isInteger(v) && v > 0));
    }
    for (const {id,battle} of one(book).exercises) {
      if (Object.hasOwn(table,id)) assert.deepEqual(originalLevels(one(book),battle).units,battle.formerUnits);
      else assert.ok(!battle.formerUnits);
    }
  }
});

test('시기별 편성표의 실제 전투 ID, 병과와 인물 자료가 모두 연결된다', () => {
  assert.equal(new Set(relief.map(r => r.id)).size, relief.length);
  for (const r of relief) {
    for (const key of r.only ?? r.except) {
      const d=fight(r.book,key);
      const deployed=d.units.filter(u=>u.side===d.sides[0]).concat(d.muster.choose);
      // 쿤두즈차의 바라카처럼 고정 부대가 되는 전투도 허용 목록에 들어간다.
      assert.equal(deployed.some(u=>u.officer===r.model),Boolean(r.only),r.book+'/'+key+' '+r.model);
    }
    const found=one(r.book).steps.some(({battle})=>{
      if(!battle)return false;
      if(battle.muster?.choose.some(p=>p.officer===r.id))return true;
      // 고정 부대에만 서는 대역은 직전 전장과 같은 위치·레벨의 원래 장수를 대신한다.
      const i=battle.units.findIndex(p=>p.officer===r.id);
      if(i<0)return false;
      const original=battle.priorField.units[i];
      assert.equal(original.officer,r.model);
      assert.equal(original.side,r.side);
      assert.deepEqual(battle.units[i],{...original,officer:r.id});
      return true;
    });
    assert.ok(found,r.id);
    assert.equal(officers[r.id].type,officers[r.model].type);
    assert.equal(people[r.id].side,r.side);
    assert.ok(officers[r.id].fictional && PORTRAITS.includes(r.id));
    assert.match(bios[r.id],/가상/);
  }
  for (const {battle:d} of fixed) {
    if (!d.muster.former) continue;
    assert.equal(new Set(d.muster.choose.map(p => p.officer)).size,d.muster.former.length);
    assert.deepEqual(d.muster.choose.map(p => p.level),d.muster.former.map(p => p.level));
  }
});

test('구판에서 키운 부대와 단일 재현은 기존 적 레벨을 쓰고 새 본편은 재접속해도 새 기준을 유지한다', () => {
  for (const [id,key] of [['zhugeliang','wangshuangChase'],['genghis','indus']]) {
    const b = one(id);
    const fresh = campaignProgress(b,{step:b.steps[0].id,records:{},roster:{}});
    const records = { [b.exercises[0].id]:{} };
    assert.equal(campaignProgress(b,{...fresh,records}).levelPlan,'separated');
    assert.equal(campaignProgress(b,{step:key,records}).levelPlan,'original');
    assert.equal(campaignProgress(b,{step:key,roster:{[id]:{level:17,exp:10}}}).levelPlan,'original');
    const d = fight(id,key);
    assert.deepEqual(originalLevels(b,d).units,d.formerUnits);
    assert.notDeepEqual(originalLevels(b,d).units,d.units);
    assert.equal(originalLevels(b,b.exercises[0].battle),b.exercises[0].battle);
  }
  const stage = fight('choiyeong','ep131x15');
  assert.equal(originalLevels(one('choiyeong'),stage),stage);
});

test('시점 경계에서 장억과 장익, 이방실, 장합, 악진을 구분한다', () => {
  assert.ok(choices('jiangwei','ep132x6').includes('zhangyiBoqi'));
  assert.ok(!choices('jiangwei','ep132x7').includes('zhangyiBoqi'));
  assert.ok(choices('jiangwei','ep132x7').includes('zhangyiBogong'));
  assert.ok(choices('choiyeong','ep131x8').includes('yibangsil'));
  assert.ok(!choices('choiyeong','ep131x9').includes('yibangsil'));
  assert.ok(choices('simayi','ep117x4').includes('zhanghe'));
  assert.ok(!choices('simayi','ep117x5').includes('zhanghe'));
  assert.ok(!recommended(fight('zhangliao','ep120x7'),officers).includes('yuejin'));
  assert.ok(choices('zhaoyun','zyJi').every(id => officers[id].fictional));
});

test('구판의 명단과 적 레벨로 시작한 저장은 해당 전투에서만 유지한다', () => {
  for (const {id,battle:d} of fixed) {
    for (const config of [d,asMine(d,d.focus)]) {
      const old = lineupForSave(config, {start:[]});
      assert.deepEqual(old.muster.choose,d.muster.former ?? d.muster.choose);
      const roster = joinedRoster(old,officers,{});
      const state = createBattle(old,officers,roster);
      state.turn = 3;
      const save = JSON.parse(JSON.stringify(state));
      const restored = lineupForSave(config,save);
      const picked = pickedIn(restored,officers,save);
      assert.equal(resumeBattle(save,restored,officers,roster,picked)?.turn,3,id);
      assert.equal(lineupForSave(config,null),config);
      const current = createBattle(config,officers,joinedRoster(config,officers,{}));
      assert.equal(lineupForSave(config,current),config);
    }
  }
});

test('새 초빙 명단은 옛 기본 장수의 성장이나 가상 장수와 섞이지 않고 도감은 옛 전투를 찾는다', () => {
  const d = fight('zhaoyun','zyJi');
  const grown = {liubei:{level:7,exp:33}};
  const owned = {liubei:{level:28,exp:17}};
  const lineup = withGuests(d,officers,owned);
  const roster = joinedRoster(lineup,officers,grown);
  assert.deepEqual(roster.liubei,grown.liubei);
  assert.deepEqual(guestsIn(lineup,owned),owned);
  const party = ['liubei',recommended(lineup,officers)[0]];
  const saved = createBattle(lineup,officers,{...roster,...owned},party);
  assert.equal(saved.units.find(u => u.officer === 'liubei').level,28);
  assert.equal(lineupForSave(d,saved),d);
  assert.deepEqual(guestsIn(withGuests(lineupForSave(d,{start:[]}),officers,owned),owned),{});
  const places = appearances([one('zhaoyun')],officers);
  const met = {liubei:{ally:7,foe:0,with:['zhaoyun/zyJi'],against:[]}};
  assert.equal(listAlbum(met,{},places)[0].seen[0].step,'zyJi');
});

test('분리한 24개 재현은 본편에서 읽고, 기존 승리 기록과 완료 저장은 그대로 유지한다', () => {
  for (const [id,keys] of [['zhugeliang',['bowangFire','xinyeFire','strawBoats','redCliffWind','linglingLure','jinyanLure',
    'chengduGate','threeRebels','firstCatch','lushuiNight','wineCamp','cartPit','earthBags','flyingKnives','beastKing','rattanArmor','jiangweiTrap','ironCarts','xixianRoad','jianweiGuard','eightGates','stormValley']],['genghis',['hulaan','otrar']]]) {
    const book = one(id);
    assert.deepEqual(book.exercises.map(s => s.id),keys);
    const records = Object.fromEntries(book.steps.filter(s => s.battle).map(s => [s.id,{}]));
    assert.equal(catchUp({step:'end',records},book.steps).step,'end');
    for (const step of book.exercises) {
      const current = book.steps.find(s => s.id === step.id);
      assert.ok(current.lines?.length && !current.battle);
      assert.match(step.battle.title,/^(소설|가상) 재현/);
      assert.equal(isWon({records:{[step.id]:{}}},current),false);
      assert.ok(createBattle(step.battle,officers,{}).units.length);
    }
  }
  assert.equal(one('zhugeliang').steps.find(s=>s.battle).id,'upriver');
});
