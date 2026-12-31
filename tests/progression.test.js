import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { createUnit } from '../src/battle/state.js';
import { EXP, gainExp } from '../src/battle/growth.js';
import { growthSteps, growthChanges, nextGrowth, projection } from '../src/battle/progression.js';
import { assignment } from '../src/battle/corps.js';
import { paths } from '../src/battle/promotion.js';
import { TYPES } from '../src/battle/rules.js';

const ally = (officer,level=1,ship=null) => createUnit({officer,level},officers,{},ship,true);
const at = (unit,level) => growthSteps(unit).filter(s=>s.level===level);
const titles = (unit,from=1) => growthChanges(unit,from).map(s=>s.title);

test('B11 · 장수마다 현재 경험치에서 계산한 성장 예상이 일괄 승급과 같고 조회는 저장을 바꾸지 않는다',()=>{
  for (const [id,info] of Object.entries(officers)) {
    if (info.soldier) continue;
    const unit = ally(id,9);
    unit.exp = 299;
    const before = structuredClone(unit);
    const {exp,stats} = projection(unit,91);
    assert.equal(exp,82*EXP.level-299);
    assert.ok(nextGrowth(unit).includes('1레벨'),id);
    assert.deepEqual(unit,before,id);
    gainExp(unit,exp);
    assert.equal(unit.exp,0);
    for (const [key,gain] of Object.entries(stats)) {
      const stat = key==='troops' ? 'maxTroops' : key;
      assert.equal(unit[stat]-before[stat],gain,id);
    }
    assert.ok(growthSteps(unit).every(step=>step.title && step.detail && !step.detail.includes('undefined')),id);
    assert.equal(projection(unit,91),null);
  }
});

test('B11 · 13개 육상·20개 특수·12개 함선의 학습표에는 실제로 배운 것만 레벨순으로 한 번씩 알린다',()=>{
  const regular = new Map();
  for (const [id,info] of Object.entries(officers)) if (!info.soldier && !assignment[id]) regular.set(info.type,id);
  const land = [...regular.values(),...Object.keys(assignment)].map(id=>ally(id,90));
  const ships = Object.keys(TYPES).filter(k=>!paths[k]).map(type=>ally('gimyusin',90,type));
  assert.deepEqual([regular.size,new Set(land.map(u=>u.corps ?? u.type)).size,ships.length],[13,33,12]);
  for (const u of [...land,...ships]) {
    const all = growthSteps(u);
    assert.deepEqual([...new Set(all.map(s=>s.level))],[1,10,20,30,40,50],u.officer);
    const notices = growthChanges(u,1);
    assert.deepEqual(notices,all.filter(s=>s.level>1 && !s.skip));
    assert.equal(new Set(titles(u)).size,notices.length);
    for (const gate of [10,20,30,40,50,70,90]) {
      assert.deepEqual(growthChanges({...u,level:gate},gate-1),notices.filter(s=>s.level===gate));
      assert.deepEqual(growthChanges({...u,level:gate+1},gate),[]);
    }
  }
  assert.deepEqual(titles(ally('yisunsin',50)),['화계 +1회','숙련궁병','학익진','장거리 사격','명궁병']);
  assert.deepEqual(titles(ally('yimongseo',50),20),['정밀 사격','정예신기전대']);
  assert.match(nextGrowth(ally('yimongseo',20)),/레벨 40 · 정밀 사격/);
  assert.match(at(ally('ahmoseI'),30)[0].detail,/기본 사거리 2칸/);
  assert.match(at(ally('yimongseo'),40)[0].detail,/3칸 유지/);
});

test('B11 · 승선과 육상 잔류, 장수별 보충·간파·구호와 고유 기술의 조건을 분리한다',()=>{
  assert.match(at(ally('yisunsin'),30)[0].detail,/해전 전용/);
  const sea = ally('yisunsin',40,'turtle');
  assert.match(at(sea,1)[0].detail,/직선 돌격/);
  assert.match(at(sea,40)[0].title,/육상 전용/);
  assert.match(at(ally('simayi'),30)[0].detail,/4칸.*\n.*3칸/);
  assert.doesNotMatch(at(ally('simayi',30,'panok'),30)[0].detail,/4칸/);
  assert.equal(at(ally('gwonyul'),20).length,1);
  assert.match(at(ally('zhugeliang'),20)[1].detail,/강화 화계/);
  assert.equal(at(ally('hanbei',20,'panok'),20).length,1);
  assert.deepEqual(titles(ally('huatuo',20,'panok'),19),['의원','구호']);
  assert.deepEqual(titles(ally('murai',20,'panok'),19),['의원']);
  assert.match(nextGrowth(ally('huatuo',19)),/의원 · 구호/);
});

test('B11 · 진행 중인 옛 전투에 학습 표식이 없으면 승급만 표시한다',()=>{
  const u = ally('guanyu',51);
  for (const key of ['signature','lesson','drill','tacticMax']) delete u[key];
  assert.deepEqual(titles(u),['숙련기병','정예기병']);
  assert.deepEqual(growthSteps({...u,general:false}),[]);
  assert.deepEqual(growthSteps({...u,growth:null}),[]);
});
