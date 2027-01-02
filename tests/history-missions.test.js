import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { routeLevels } from '../data/campaigns/route-levels.js';
import { lineupForSave } from '../src/battle/muster.js';
import { createBattle, canEnter, getUnit } from '../src/battle/state.js';
import { travelCosts } from '../src/battle/movement.js';
import { endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import { decide } from '../src/ai/decide.js';
import { resumeBattle } from '../src/save.js';

const battles = new Map(chronicles.slice(72).flatMap(book =>
  [...book.steps,...(book.exercises??[]).filter(s=>s.battle?.priorRoute)].filter(s=>s.battle).map(s=>[book.id+'/'+s.id,s.battle])));
const route = key => createBattle(battles.get(key),officers);
const save = state => JSON.parse(JSON.stringify(state));
const command = state => getUnit(state,state.route.unit);
const round = state => {endTurn(state);endTurn(state);};

test('H13 · 조운과 프리드리히의 새 목표 3개를 포함한 모든 경유지에 주인공이 직접 닿는다',()=>{
  const kinds = new Set();
  let total=0, pairs=0, holds=0;
  for (const [key,d] of battles) {
    assert.doesNotMatch(d.goal,/동쪽 끝/,key);
    if (!d.route) continue;
    // 새로 만든 구출 임무에는 동쪽 끝까지 가던 구판 지도가 없다.
    if (key==='yanggyu/murodae'||key==='yanggyu/yeori'||key==='doriaC5/tow'||key==='doriaC5/rescue'||
      ['cheok/jeongju','cheok/gahan','cheok/escort','xenophon/cold'].includes(key)) {
      assert.ok(!d.priorRoute && d.route.kind==='rescue',key);
      assert.deepEqual(d.route.stages[0].cells,d.pickups.map(({x,y})=>[x,y]),key);
      assert.doesNotMatch(JSON.stringify(d.turns),/동쪽 끝|표식/,key);
    } else if (key==='hayreddinC5/carrack') {
      assert.ok(!d.priorRoute && d.route.kind==='flank',key);
      assert.deepEqual(d.route.stages.map(s=>s.name),['범선 북쪽','남쪽 항로']);
    } else if (key.startsWith('lythuongkiet/')) {
      const tasks={
        south:['retreat','고갯길','나루'],yong:['flank','성벽 앞','성안 큰길'],
        night:['flank','갈대밭','북안 진지 앞'],
      };
      assert.ok(!d.priorRoute && !d.sea,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('philip/')) {
      const tasks={
        argaeus:['flank','낮은 둔덕','메토네 길목'],rocks:['retreat','산기슭','들판'],
        olynthusTwo:['flank','밭둑','적의 옆길'],pharcadon:['flank','성 앞','맞은편 성벽 안쪽'],
        carae:['retreat','철거 현장','뒤쪽 수레'],perinthus:['flank','무너진 틈','비탈 위 집 사이'],
        triballi:['retreat','쓰러진 말','뒤쪽 골짜기'],
      };
      assert.ok(!d.priorRoute && !d.sea,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('deruyter/')) {
      const tasks={
        river:['flank','강 가운데','교역소 앞'],
        plymouth:['flank','마지막 상선','선단 앞길'],
        scheveningen:['flank','기함 앞 물길','브레데로더 곁'],
        medway:['retreat','예인선 옆','강어귀'],
        first:['flank','여울 끝','프랑스 전열 틈'],
        augusta:['retreat','선두 전대 끝','뒤쪽 전열'],
      };
      assert.ok(!d.priorRoute && d.sea,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('goseonji/')) {
      const tasks={
        lianyun:['flank','건너편 물가','보루 앞 고지'],talas:['retreat','중군 깃발','협곡 입구'],
        shan:['retreat','태원창 앞','서쪽 관도'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('aurelian/')) {
      const tasks={
        haemus:['flank','고갯마루','보병의 깃발'],placentia:['retreat','갈림길','숲 밖'],
        tyana:['flank','둔덕','성문'],immae:['flank','강변','적의 첫 대열'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('koxinga/')) {
      const tasks={
        quan:['retreat','중앙 길목','옆길'],chang:['flank','엄호 진지','북문 언덕'],
        relief:['retreat','중앙 진영','하이청 길'],haimen:['flank','해협','안쪽 항구'],
        nanjing:['retreat','관음산','강가'],zeelandia:['flank','외곽 보루','포격 진지'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
      assert.equal(d.route.stages[0].hold,1);
    } else if (key.startsWith('bayezidY/')) {
      const tasks={
        kastamonu:['flank','남쪽 공터','산성 아래'],rovine:['retreat','여울','강둑'],
        malatya:['flank','둑','성문'],ankara:['retreat','중앙 기치','언덕'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key.startsWith('xenophon/')) {
      const tasks={
        hills:['retreat','고갯길','골짜기'],feint:['retreat','굽이','산길 어귀'],
        paths:['flank','남쪽 샛길','선두 깃발'],centrites:['flank','아래 여울','나루 건너편'],
        rocks:['flank','소나무 숲','요새 입구'],drilai:['retreat','목책 문','도랑 밖'],
        tower:['retreat','탑 아래','동쪽 길'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key.startsWith('masayuki/')) {
      const tasks={naga:['retreat','개울가','동쪽 숲길'],hill:['flank','남쪽 길','서쪽 성 아래'],last:['retreat','바깥문','안채']};
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key.startsWith('ganning/')) {
      const tasks={ford:['retreat','길목','다리 어귀'],raid:['flank','녹각 틈','남쪽 진 뒤']};
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key==='cheok/palace') {
      assert.ok(!d.priorRoute && d.route.kind==='retreat',key);
      assert.deepEqual(d.route.stages.map(s=>s.name),['좌액문 앞','춘덕문']);
    } else if (key.startsWith('bayard/')) {
      const tasks={
        mola:['retreat','동쪽 다릿목','가에타 길'], bassano:['flank','북쪽 숲길','남쪽 길'],
        pavia:['retreat','골목 어귀','오른쪽 둑'], spurs:['defend','생울타리 앞'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key.startsWith('cordobaAD/')) {
      const tasks={
        seminara:['retreat','낮은 둑','고갯길'], laino:['flank','상류 여울','다릿목'],
        atella:['raid','위쪽 물레','아래 방앗간'], bridge:['defend','다리 입구'],
        garigliano:['ford','새 배다리','가에타 길'],
      };
      assert.ok(!d.priorRoute,key);
      assert.deepEqual([d.route.kind,...d.route.stages.map(s=>s.name)],tasks[key.split('/')[1]],key);
    } else if (key==='elcid/valencia') {
      assert.ok(!d.priorRoute && d.route.kind==='siege',key);
      assert.deepEqual(d.route.stages.map(s=>s.name),['서문 앞','남문 길목']);
      assert.doesNotMatch(JSON.stringify(d.turns),/동쪽|표식/,key);
    } else {
      assert.match(d.priorRoute.goal,/동쪽 끝/,key);
      assert.doesNotMatch(JSON.stringify(d.turns),/동쪽|표식/,key);
    }
    const state = createBattle(d,officers);
    const hero = command(state);
    let start = [[hero.x,hero.y]];
    assert.equal(hero.id,d.focus,key);
    for (const stage of d.route.stages) {
      for (const [x,y] of stage.cells) {
        assert.ok(canEnter(state,hero,{x,y}),key);
        const costs = travelCosts(state,hero,{x,y},4);
        assert.ok(start.every(p=>costs.has(p.join(','))),key);
        assert.ok(!start.some(p=>p[0]===x && p[1]===y),key);
      }
      if (stage.hold) holds++;
      start=stage.cells;
    }
    assert.deepEqual(start,d.win[0].cells);
    kinds.add(d.route.kind);
    total++;
    if (d.route.stages.length===2) pairs++;
  }
  assert.deepEqual([total,kinds.size,pairs,holds],[312,13,116,55]);
});

test('H13 · 장료가 돌아오는 곳에서 출발해도 구출 전 승리할 수 없고 이동 취소로는 구출되지 않는다',()=>{
  const key='zhangliao/ep120x8';
  const state=route(key), hero=command(state);
  wait(state,hero.id);
  assert.equal(state.result,null);
  round(state);
  Object.assign(hero,{x:7,y:4});
  moveUnit(state,hero.id,8,4);
  assert.equal(state.route.index,0);
  assert.equal(undoMove(state,hero.id),true);
  assert.equal(state.route.index,0);
  moveUnit(state,hero.id,8,4);
  wait(state,hero.id);
  assert.equal(state.route.index,1);
  const loaded = resumeBattle(save(state),battles.get(key),officers,{});
  assert.equal(loaded.route.index,1);
  round(loaded);
  Object.assign(command(loaded),{x:1,y:4});
  wait(loaded,hero.id);
  assert.equal(loaded.result,'win');
  assert.equal(state.result,null);
});

test('H13 · 모히의 같은 강, 하류를 거쳐야 하는 수부타이와 다리를 연속 방어하는 바투',()=>{
  const key='batu/ep167x5', bridge=route(key), flank=route('subutai/mohi');
  assert.deepEqual(bridge.rows,flank.rows);
  const take = (s,x,y) => {
    Object.assign(command(s),{x,y});
    wait(s,s.route.unit);
  };
  take(flank,10,2);
  assert.equal(flank.route.index,0);
  round(flank);
  take(flank,6,6);
  assert.equal(flank.route.index,1);
  round(flank);
  take(flank,10,2);
  assert.equal(flank.result,'win');
  take(bridge,6,2);
  endTurn(bridge);
  assert.equal(bridge.route.held,0);
  endTurn(bridge);
  assert.equal(bridge.route.held,1);
  const loaded=resumeBattle(save(bridge),battles.get(key),officers,{});
  take(loaded,5,2);
  round(loaded);
  assert.equal(loaded.route.held,0);
  assert.equal(loaded.result,null);
  round(bridge);
  assert.equal(bridge.result,'win');
});

test('H13 · 카누 합류 전에는 호수 물목이 승리 지점이 아니다. 적이 없으면 자동 전투도 귀환 칸을 비운다',()=>{
  const state=route('cuauhtemoc/ep179x3');
  Object.assign(command(state),{x:10,y:3});
  wait(state,state.route.unit);
  assert.equal(state.result,null);
  const rescue=route('zhangliao/ep120x8');
  rescue.route.index=1;
  for (const u of rescue.units) if (u.side!==rescue.side) u.troops=0;
  Object.assign(command(rescue),{x:8,y:4});
  for (const [i,u] of rescue.units.slice(1,4).entries()) {
    Object.assign(u,{x:1,y:i+3});
    const {move}=decide(rescue,u.id,{rash:true});
    assert.ok(move.x!==1 || move.y<3 || move.y>5);
  }
});

test('H13 · 구 지도·적 레벨로 저장한 전투와 새 전투를 각각 원래 내용 그대로 복원한다',()=>{
  for (const key of Object.keys(routeLevels)) {
    const current=battles.get(key);
    // 전장 개정이 겹친 경우 H13 시점의 레벨은 바로 전 편성에 남아 있다.
    const data=current.priorField??current;
    assert.deepEqual(data.units.filter(u=>u.side!==data.sides[0]).map(u=>u.level),routeLevels[key],key);
  }
  let checked=0;
  for (const [key,d] of battles) {
    if (!d.priorRoute) continue;
    for (const version of [d.priorRoute,d]) {
      const before = createBattle(version,officers);
      const saved=save(before);
      assert.equal(lineupForSave(d,saved)===version,true,key);
      const loaded=resumeBattle(saved,d,officers,{});
      assert.ok(loaded,key);
      assert.deepEqual(loaded.win,before.win,key);
      assert.deepEqual(loaded.rows,before.rows,key);
      assert.deepEqual(loaded.start,before.start,key);
      checked++;
    }
  }
  assert.equal(checked,1052);
});
