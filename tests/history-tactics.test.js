import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle, getUnit, canEnter } from '../src/battle/state.js';
import { startEvents } from '../src/battle/events.js';
import { reachable } from '../src/battle/movement.js';
import { phaseOf, phaseDetail } from '../src/ui/phase-report.js';
import { relief } from '../data/campaigns/relief.js';
import { recommended } from '../src/battle/muster.js';
import { fieldSettings } from '../data/campaigns/field-settings.js';
import { tacticalEvents } from '../data/campaigns/tactical-events.js';
import { resumeBattle, usableBattle } from '../src/save.js';
import { noteProgress, stalled, tryDetour } from '../src/battle/progress.js';
import { decide } from '../src/ai/decide.js';

// 본편에서 별도 재현으로 분리된 전장에도 구판 저장이 남아 있다.
const fields=new Map(chronicles.flatMap(b=>[...b.steps,...(b.exercises??[])].filter(s=>s.battle).map(s=>[b.id+'/'+s.id,s.battle])));
const create=key=>createBattle(fields.get(key),officers);
const saved=s=>JSON.parse(JSON.stringify(s));
const event=(s,key,n)=>{s.turn=n;return startEvents(s,fields.get(key));};

test('H14 · 전술 사건 56개는 실제 대상과 출처가 있고 같은 턴의 효과는 중복 실행하지 않는다',()=>{
  let count=0;
  for(const [key,events] of Object.entries(tacticalEvents)){
    const state=create(key);
    for(const t of fields.get(key).turns){
      const phase=event(state,key,t.turn);
      if(!events.includes(t)) continue;
      count++;
      assert.equal(phase,t);
      assert.equal(phaseOf(state,fields.get(key)),t);
      assert.match(t.source[1],/^https:\/\//);
      assert.equal(t.talk[1].from[0],'각색');
      assert.ok(state.phase.active.length);
      assert.equal(phaseDetail(state,t),t.detail);
      const first=saved(state);
      assert.equal(startEvents(state,fields.get(key)),null);
      assert.deepEqual(saved(state),first);
    }
  }
  assert.equal(count,56);
});

test('H14 · 아르수프의 양 시점과 워털루 대기·전진, 양양의 공격 방향을 구분한다',()=>{
  let k='richard/arsufPatience',s=create(k);
  const rear=getUnit(s,'garnierN');
  rear.troops=1;
  event(s,k,2);
  assert.equal(rear.troops,1);
  assert.equal(resumeBattle(saved(s),fields.get(k),officers,{}).phase.turn,2);
  k='saladin/arsuf';s=create(k);
  event(s,k,2);
  assert.equal(getUnit(s,'cavalry-1').ai,'guard');
  event(s,k,3);
  assert.equal(getUnit(s,'cavalry-1').ai,'advance');
  k='napoleon/guard';s=create(k);
  event(s,k,2);event(s,k,3);
  assert.equal(getUnit(s,'maitland').ai,'guard');
  event(s,k,4);
  assert.equal(getUnit(s,'maitland').ai,'advance');
  k='yuefei/xiangyangRiver';s=create(k);
  event(s,k,2);
  assert.equal(getUnit(s,'infantry-1').confused,true);
  assert.deepEqual(s.flags.map(f=>[f.x,f.y]),[[7,2],[7,7]]);
});

test('H14 · 사다리와 돌파구가 성벽과 구별되고 문 위 수비대가 조기 출격하지 않는다',()=>{
  for(const key of ['napoleon/fortAlexandria','wellington/badajozBreach']){
    const s=create(key);
    const infantry={type:'infantry'};
    for (const p of s.siege.passages) for(const [x,y] of p.cells) assert.ok(canEnter(s,infantry,{x,y}));
    assert.ok(s.siege.walls.length);
    for(const pos of s.siege.walls) assert.ok(!canEnter(s,infantry,{x:pos%s.rows[0].length,y:Math.floor(pos/s.rows[0].length)}));
  }
  const key='suleiman/fehervar',s=create(key);
  assert.equal(reachable(s,'cavalry-1').size,1);
  event(s,key,4);
  assert.ok(reachable(s,'cavalry-1').size>1);
});

test('H14 · 성에서 매턴 피해를 회복하는 적에게만 사격하는 상황에서 우회한다',()=>{
  // 26묶음에서 적 전력이 한 번 더 바뀌었다. H14의 사다리를 놓기 전 원래 성을 재현한다.
  let original=fields.get('napoleon/fortAlexandria');
  while(original.priorField)original=original.priorField;
  assert.ok(!original.siege);
  const s=createBattle(original,officers);
  const hero=getUnit(s,'napoleon');
  for(const u of s.units) if(!['napoleon','koraim','musket-1','musket-2','cannon-1'].includes(u.id))u.troops=0;
  Object.assign(hero,{x:6,y:3,troops:466});
  hero.tactics.confuse=0; // 반복 사격 시점에는 혼란을 이미 소진했다.
  const choose=()=>decide(s,hero.id,{rash:true});
  assert.equal(choose().action.type,'attack');
  assert.equal(choose().action.target,'musket-1');
  for(s.turn=8;s.turn<=10;s.turn++)noteProgress(s);
  assert.ok(tryDetour(s));
  assert.notEqual(choose().action.target,'musket-1');
  assert.notDeepEqual(choose().move,{x:6,y:3});
  for(;s.turn<=12;s.turn++)noteProgress(s);
  assert.ok(stalled(s));
  hero.x++;
  noteProgress(s);
  assert.ok(!stalled(s));
});

test('H14 · 구버전과 새 편성의 맵·적 전력·명단을 각각 복구하고 아군 시작 레벨은 보존한다',()=>{
  for(const key of Object.keys(fieldSettings))assert.ok(fields.get(key)?.priorField,key);
  for(const [key,d] of fields)if(d.priorField){
    const old=createBattle(d.priorField,officers);
    const fresh=createBattle(d,officers);
    const allies=s=>s.start.filter(u=>getUnit(s,u.id).side===s.sides[0]);
    // 기강은 의병이 타는 배만 누선에서 쾌선으로 바뀌었다. 명단·병력·레벨을 그대로 검증한다.
    if(key==='gwakjaeu/ep138x0') {
      assert.ok(allies(old).every(u=>u.type==='nuseon'));
      assert.deepEqual(allies(old).map(u=>({...u,type:'kwaeseon'})),allies(fresh),key);
    } else if (key.startsWith('leonidas/')) {
      // B8에서 길잡이 대신 디에네케스가 추천된다. 종전 편성은 직접 고르면 능력과 순서가 그대로다.
      const previous = createBattle(d,officers,{},recommended(d.priorField,officers));
      assert.deepEqual(allies(previous),allies(old),key);
      assert.deepEqual(allies(fresh),allies(old).map(u=>u.id==='leonidasScout'
        ? {id:'dienekes',type:'shield',level:1,maxTroops:965} : u),key);
    } else {
      // 이 전장에서 명시적으로 교체한 직책만 원래 ID로 대조한다. 위치와 시작 수치, 순서는 같아야 한다.
      const [book,step]=key.split('/');
      const before=allies(old);
      const restored=allies(fresh).map((u,i)=>{
        if(u.id===before[i]?.id)return u;
        const substitute=relief.find(r=>r.book===book && r.id===u.id &&
          (r.only?!r.only.includes(step):r.except.includes(step)));
        assert.ok(substitute,key+' '+u.id);
        return {...u,id:substitute.model};
      });
      assert.deepEqual(before,restored,key);
    }
    assert.deepEqual(old.win,fresh.win,key);
    assert.deepEqual(old.lose,fresh.lose,key);
    for(const initial of [old,fresh]){
      const snap=saved(initial);
      const loaded=resumeBattle(snap,d,officers,{});
      assert.deepEqual(saved(loaded),snap,key);
      assert.deepEqual(saved(usableBattle(snap,fresh)),snap,key);
    }
  }
});
