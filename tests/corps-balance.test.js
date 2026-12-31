import test from 'node:test';
import assert from 'node:assert/strict';
import { books, battles } from '../tools/simulate.mjs';
import { officers } from '../data/officers.js';
import { attack } from '../src/battle/actions.js';
import { activeCorps, assignment, corps, corpsFactor } from '../src/battle/corps.js';
import { forecastAttack } from '../src/battle/combat.js';
import { counterRange, directOrders, movement, reach } from '../src/battle/discipline.js';
import { musterOf, recommended, withGuests } from '../src/battle/muster.js';
import { classNameOf, paths, promotion } from '../src/battle/promotion.js';
import { TYPES } from '../src/battle/rules.js';
import { createBattle, createUnit, getUnit } from '../src/battle/state.js';
import { equipment } from '../src/render/equipment.js';
import { resumeBattle } from '../src/save.js';
import { candidates, retryTip } from '../src/ui/muster-screen.js';
import { findPeople } from '../src/ui/album-screen.js';
import { compareCorps, factorText, mountedNote } from '../src/ui/corps-guide.js';
import { restoreOrders } from '../src/ui/tactics.js';

const copy = value => JSON.parse(JSON.stringify(value));
const field = (book,id) => battles(books.find(b=>b.id===book)).find(s=>s.id===id).battle;
const added = {charlesboldRelief_middletonCT:'bow', blackPrinceBow:'english', mehmedIIBow:'janissary'};
const expectedGear = {bow:'장궁',english:'잉글랜드 장궁',janissary:'예니체리의 초기 화기'};

test('B10 · 실제 추천 명단으로 재도전할 때만 교체 후보를 알리고 편성을 바꾸지 않는다',()=>{
  for (const [campaign,chapter,hint] of [['liubei','dingjun','황권 → 장저 / 유봉'],
    ['wellington','sanMarcial','프란시스코 데 롱가 → 로리 콜']]) {
    const data = {...field(campaign,chapter),campaign,chapter};
    const picked = recommended(data,officers);
    assert.equal(retryTip(data,[],officers),'');
    assert.ok(retryTip(data,picked,officers).includes(hint));
    assert.deepEqual(picked,recommended(data,officers));
    assert.equal(retryTip({...data,chapter:'other'},picked,officers),'');
    assert.equal(retryTip({...data,muster:{choose:[]}},picked,officers),'');
  }
});

test('B10 · 후보를 직접 선택해 본편과 재현의 모든 특수 배정, 양측 자동, 승선과 옛 저장 확인', () => {
  const playable = new Set(), seen = new Set(), counts = {};
  let posts = 0;
  for (const book of books) for (const [main,steps] of [[true,book.steps],[false,book.exercises??[]]]) {
    for (const {id,battle:data} of steps) if (data) {
      const muster = musterOf(data,officers);
      for (const p of [...data.units,...(muster?.max ? muster.choose : [])]) {
        const branch = p.corps ?? assignment[p.officer];
        if (!branch) continue;
        const picks = recommended(data,officers);
        if (!data.units.includes(p) && !picks.includes(p.officer)) picks.splice(-1,1,p.officer);
        const s = createBattle(data,officers,{},picks);
        const u = getUnit(s,p.id ?? p.officer);
        const mine = u.side===s.sides[0];
        assert.equal(officers[p.officer].type,corps[branch].type);
        assert.equal(u.afloat ? u.landCorps : u.corps,branch);
        if (u.general) {
          seen.add(u.officer);
          assert.deepEqual(promotion(u).names,corps[branch].names);
        } else {
          assert.deepEqual([book.id,id,u.id,u.officer,main,mine],['leonidas','leImmortals','infantry-1','soldierInfantry',true,false]);
          assert.equal(classNameOf(u),'불사부대');
          assert.equal(promotion(u),null);
          assert.equal(getUnit(s,'infantry-2').corps,undefined);
          posts++;
        }
        if (main && mine && !u.afloat) playable.add(branch);
        for (const autoCorps of [true,false]) {
          restoreOrders({autoCorps},s);
          directOrders(s,false);
          for (const v of s.units) assert.equal(activeCorps(v)?.id,autoCorps ? v.corps : undefined);
        }
        directOrders(s,true);
        assert.equal(activeCorps(u)?.id,u.corps);
        const weapon = equipment(book.id,id,u,mine);
        if (u.corps==='cross') assert.equal(weapon.weapon,'cross');
        if (added[u.officer]) {
          const key = u.afloat ? 'ship' : branch;
          counts[key] = (counts[key]??0)+1;
          if (u.afloat) assert.deepEqual([weapon.weapon,reach(u)],['cog',TYPES[u.type].range]);
          else assert.equal(weapon.label,expectedGear[branch]);
        }
        const saved = copy(s), old = getUnit(saved,u.id);
        old.troops -= 37;
        old.acted = true;
        for (const legacy of [false,true]) {
          if (legacy) {
            delete old.corps;
            delete old.landCorps;
            delete old.basicOrders;
          }
          const resumed = resumeBattle(copy(saved),data,officers,{},picks);
          assert.deepEqual(copy(getUnit(resumed,u.id)),old);
        }
      }
    }
  }
  assert.deepEqual(counts,{bow:7,english:15,ship:1,janissary:21});
  assert.equal(posts,1);
  assert.deepEqual(seen,new Set(Object.keys(assignment)));
  assert.deepEqual(Object.keys(corps).filter(id=>!playable.has(id)),['immortal']);
});

test('B10 · 이름만 같은 부대, 호환되지 않는 병과, 다른 테르모필레 지휘대에 전술을 주지 않는다', () => {
  const d = field('leonidas','leGate');
  assert.ok(createBattle(d,officers).units.every(u=>!u.corps));
  for (const name of ['예니체리','군단병','장궁병','불사부대']) {
    const u = createUnit({officer:'soldierInfantry',side:'rome',name},officers);
    assert.equal(activeCorps(u),null);
    assert.equal(classNameOf(u),'군단병 · 보병');
  }
  assert.equal(createUnit({officer:'soldierShield',corps:'immortal'},officers).corps,undefined);
  assert.equal(createUnit({officer:'blackPrinceBow',corps:'rocket'},officers).corps,'english');
});

test('B10 · 고정 승급명으로 도감과 출전 검색, 미영입과 이야기 인물은 숨김 유지', () => {
  for (const [id,branch] of Object.entries(assignment)) {
    const c = corps[branch];
    assert.deepEqual([1,19,20,49,50].map(level=>classNameOf(createUnit({officer:id,level},officers))),
      [c.name,c.name,c.names[1],c.names[1],c.names[2]]);
    const u = createUnit({officer:id,level:50},officers);
    const one = {id,level:50,book:{name:'열전'},seen:[]};
    for (const term of c.names) {
      assert.deepEqual(candidates([u],term,''),[u]);
      assert.deepEqual(findPeople([one],officers,term,''),[one]);
    }
    const hidden = [{...one,pending:true},{...one,told:true}];
    assert.deepEqual(findPeople(hidden,officers,c.names[2],''),[]);
  }
});

test('B10 · 초빙 시 본래 병종과 경험치 유지, 승선하면 배 역할만 적용', () => {
  for (const officer of ['caesar','gimyusin','chandragupta']) {
    const roster = {[officer]:{level:50,exp:97}};
    for (const [book,id] of [['leonidas','leImmortals'],['blackPrince','ep161Winchelsea']]) {
      const data = withGuests(field(book,id),officers,roster);
      const picks = recommended(data,officers);
      picks[0] = officer;
      const s = createBattle(data,officers,roster,picks), u = getUnit(s,officer);
      directOrders(s,true);
      assert.deepEqual([u.level,u.exp,promotion(u).name],[50,97,corps[assignment[officer]].names[2]]);
      if (!data.sea) assert.equal(activeCorps(u).id,assignment[officer]);
      else {
        assert.ok(u.afloat && !activeCorps(u) && !u.drill);
        assert.deepEqual([movement(u),reach(u),counterRange(u)],[TYPES[u.type].move,TYPES[u.type].range,TYPES[u.type].range]);
      }
      assert.equal(getUnit(resumeBattle(copy(s),data,officers,roster,picks),officer).exp,97);
    }
  }
});

const compare = (id,foe,level=1,mode='direct',defend=false,tile='.') =>
  compareCorps({id,foe,level,mode,defend,tile}).rows;

test('B10 · 석궁 인접, 기병과 궁기병, 신기전 39→40레벨 일반 피해와 반격', () => {
  const [near,far] = compare('cross','cavalry');
  assert.deepEqual([near.total.toFixed(4),far.total.toFixed(3),far.damage,far.counter],['0.8208','0.864',259,0]);
  assert.equal(compare('cross','horsearcher')[1].total,1.08);
  assert.equal(compare('cross','cavalry',40,'basic')[1].total,.8);
  assert.deepEqual(compare('rocket','infantry',39).map(r=>r.damage),[307,375,413]);
  assert.deepEqual(compare('rocket','infantry',40).map(r=>r.damage),[307,375,433]);
  assert.deepEqual(compare('rocket','infantry',40,'special').map(r=>r.damage),[307,375,413]);
  assert.deepEqual(compare('rocket','infantry',40,'basic').map(r=>r.damage),[375,375]);
  assert.equal(compare('rocket','archer',40,'direct',true)[1].counter,0);
  assert.equal(compare('immortal','infantry',1,'direct',true,'c')[0].special,.86);
  assert.equal(compare('immortal','infantry',1,'special',true)[0].special,1.05);
});

test('B10 · 양쪽 특수 병종과 지형에 따른 실제 교전, 자동 전환, 반격과 공격 예고 일치', () => {
  const a = createUnit({officer:'huangzhong',side:'shu',x:0,y:0,level:40},officers,{},null,true);
  const d = createUnit({officer:'murat',side:'france',x:2,y:0,level:40},officers);
  const s = {units:[a,d],sides:['shu','france'],side:'shu',rows:['...'],win:[],lose:[],pickups:[],turn:1};
  assert.equal(corpsFactor(s,a,d),1.08*.91);
  assert.match(mountedNote(a),/인접 ×0.8208 · 두 칸 ×0.864/);
  assert.match(factorText(s,a,d),/병종 합계 ×0.78624/);
  directOrders(s,false,false);
  assert.equal(factorText(s,a,d),'');
  assert.equal(mountedNote(a),'');
  directOrders(s,false,true);
  assert.equal(corpsFactor(s,a,d),1.08*.91);
  const p = forecastAttack(s,a.id,d.id);
  const result = attack(s,a.id,d.id);
  assert.deepEqual([result.damage,result.counter,d.troops],[p.damage,p.counter,p.defenderLeft]);
});

test('B10 · 20종과 기초 병과 13종의 공방에서 세 지휘 방식의 유효 사거리만 비교', () => {
  for (const id of Object.keys(corps)) for (const foe of Object.keys(paths)) {
    for (const mode of ['direct','special','basic']) for (const defend of [true,false]) {
      const {rows,unit} = compareCorps({id,foe,level:40,mode,defend,tile:'f'});
      assert.equal(rows.length,defend ? TYPES[foe].range : reach(unit));
      for (const row of rows) {
        assert.ok(row.damage>0 && row.counter>=0);
        if (mode==='basic') assert.equal(row.special,1);
        if (mode!=='direct') assert.equal(row.precision,1);
      }
    }
  }
});
