import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { recommended, joinedRoster, musterOf, deploy } from '../src/battle/muster.js';
import { costAt, reachable } from '../src/battle/movement.js';
import { updatePassages } from '../src/battle/siege.js';
import { featureAt } from '../src/ui/field-map.js';
import { ground } from '../src/battle/overview.js';
import { resumeBattle, usableBattle } from '../src/save.js';
import { accessCheck, optionalStarts, regions } from '../tools/balance/access.mjs';

const fields = new Map();
for (const b of chronicles) for (const step of [...b.steps??[],...b.exercises??[]])
  if (step.battle) fields.set(b.id+'/'+step.id,step.battle);

const crossings=[
  ['ghorid/rudbar','elephant',4,4,'N'],
  ['ghorid/tarainAgain','elephant',10,5,'B'],
  ['ghorid/karasu','elephant',3,4,'N'],
  ['ghorid/jhelum','elephant',2,4,'N'],
  ['ghorid/lahore','elephant',2,4,'N'],
  ['ahmadshah/barari','cannon',6,8,'N'],
  ['eupator/kabeira','chariot',1,5,'N'],
  ['charlesbold/neussField','cannon',12,6,'N'],
  ['henriIV/montdemarsan','cannon',1,7,'N'],
  ['henriIV/aisne','cannon',2,5,'N'],
  ['suleiman/koszeg','cannon',7,4,'n'],
  ['bayinnaung/openGate','elephant',7,5,'B'],
];

test('B4 · 추천·선택·적 부대가 건너는 다리와 나루의 위치, 실제 이동 비용, 지도 표기가 일치한다',()=>{
  for (const [key,type,x,y,mark] of crossings) {
    const data=fields.get(key), s=createBattle(data,officers);
    const at={x,y},label=mark==='B'?'다리':'나루터';
    const units=[...s.units,...optionalStarts(data,officers)].filter(u=>u.type===type);
    assert.ok(units.length,key);
    const check=accessCheck(s,data);
    assert.equal(s.rows[y][x],mark,key);
    assert.equal(featureAt(s,x,y),mark.toLowerCase(),key);
    assert.match(ground(s,at),new RegExp(label+' · 이동력 '+(mark==='B'?1:2)),key);
    for(const u of units){
      assert.ok(canEnter(s,u,at),key);
      assert.equal(costAt(s,u,at),mark==='B'?1:2,key);
      if(u.side===s.sides[0] || u.ai==='advance'){
        const r=check(u);
        assert.ok(['attack','opening'].includes(r.kind),key+' '+u.id+' '+r.kind);
        if(u.side===s.sides[0])assert.notEqual(r.goal,false,key+' '+u.id);
      }
    }
  }
});

test('B4 · 코끼리는 여울을 통과하지 못하고, 네 전투에서 나루나 다리를 실제로 밟아 건널 수 있다',()=>{
  for (const [key,,x,y,mark] of crossings.slice(0,4)) {
    const data=fields.get(key), old=createBattle(data.priorField,officers);
    const s=createBattle(data,officers), u=getUnit(s,'mahoutGH');
    assert.equal(accessCheck(old,data.priorField)(getUnit(old,u.id)).kind,'meeting',key);
    const south=mark==='B'?y+1:y+2;
    const bank={x,y:south};
    assert.ok(!canEnter(old,u,{x,y}),key);
    assert.ok(regions(s)(u).some(c=>c.x===x && c.y===south),key);
    // 다른 부대가 비켜 준 뒤 강둑부터 매 턴 실제 이동 목록으로 북안까지 간다.
    s.units=[u];
    Object.assign(u,bank);
    while (u.y>=y) {
      const next=reachable(s,u.id).get(x+','+(u.y-1));
      assert.ok(next?.stop,key);
      u.y=next.y;
    }
    assert.equal(u.y,y-1);
    assert.ok(s.rows[y].includes('r'));
  }
});

test('B4 · 진주성 남문 두 칸은 같은 문지기를 쓰러뜨린 뒤에만 열리며 옆 성벽은 남는다',()=>{
  const d=fields.get('licunxu/zhenzhou'),s=createBattle(d,officers);
  const p=s.siege.passages[0],cavalry=getUnit(s,'hanzhengshiLX');
  assert.deepEqual(p.cells,[[6,4],[7,4]]);
  for (const open of [false,true]) {
    if(open)getUnit(s,p.guard).troops=0;
    updatePassages(s);
    for(const [x,y] of p.cells){
      assert.equal(featureAt(s,x,y),open?'open':'locked');
      assert.equal(canEnter(s,cavalry,{x,y}),open);
      assert.equal(canEnter(s,getUnit(s,'licunxu'),{x,y}),open);
    }
    assert.equal(featureAt(s,8,4),'wall');
    assert.equal(canEnter(s,cavalry,{x:8,y:4}),false);
    assert.equal(regions(s)(cavalry).some(c=>c.y>4),open);
  }
  const a=fields.get('yusuf/aledo'), field=createBattle(a,officers);
  for (const id of ['cavalry-1','cavalry-2'])
    assert.equal(accessCheck(field,a)(getUnit(field,id)).kind,'attack');
});

test('B4 · 선택 장수의 출발점 검사는 실제 편성 조합에서 생기는 자리만 센다',()=>{
  const d=fields.get('ghorid/karasu'), m=musterOf(d,officers);
  const mark=u=>[u.officer,u.x,u.y].join('/');
  const candidates=new Set(m.choose.map(u=>u.officer)), placements=new Set();
  for (let i=0; i<2**m.choose.length; i++) {
    const picked=m.choose.filter((_,j)=>i & (1<<j)).map(u=>u.officer);
    if (picked.length<m.min || picked.length>m.max) continue;
    for(const u of deploy(d,officers,picked)) if(candidates.has(u.officer))placements.add(mark(u));
  }
  assert.deepEqual(new Set(Array.from(optionalStarts(d,officers),mark)),placements);
  const s=createBattle(d,officers);
  assert.equal(mark(getUnit(s,'mahoutGH')),'mahoutGH/5/7');
  assert.equal(mark(getUnit(createBattle(fields.get('bayinnaung/openGate'),officers),'thammaBN')),'thammaBN/7/7');
});

test('B4 · 본편과 재현의 이전 지도·배치·성문·병력으로 이어하고 새 출전에서만 변경한다',()=>{
  const keys=[...crossings.map(r=>r[0]),'licunxu/zhenzhou','yusuf/aledo','licunxu/yangliuDitch','suleiman/twoTowns'];
  for(const key of keys){
    const d=fields.get(key), before=d.priorField;
    assert.equal(d.fieldVersion,(before.fieldVersion??0)+1,key);
    assert.equal(d.retryVersion,before.fieldVersion??0,key);
    assert.ok(musterOf(d,officers),key);
    for(const prop of ['win','lose','turns','pickups','route'])assert.deepEqual(d[prop],before[prop],key);
    assert.deepEqual(recommended(d,officers),recommended(before,officers),key);
    const ro=joinedRoster(before,officers,{[d.focus]:{level:31,exp:98}});
    const old=createBattle(before,officers,ro), fresh=createBattle(d,officers,ro);
    assert.notDeepEqual([old.rows,old.start],[fresh.rows,fresh.start],key);
    const saved=JSON.parse(JSON.stringify(old));
    saved.turn=2;
    saved.units[0].troops--;
    for (const resumed of [usableBattle(saved,fresh),resumeBattle(saved,d,officers,ro)]) {
      assert.equal(resumed?.turn,2,key);
      assert.deepEqual(resumed.rows,old.rows,key);
      assert.deepEqual(resumed.siege,old.siege,key);
      assert.deepEqual(resumed.start,saved.start,key);
      assert.equal(resumed.units[0].troops,saved.units[0].troops,key);
    }
    assert.equal(resumeBattle(fresh,d,officers,ro).fieldVersion,d.fieldVersion,key);
  }
});
