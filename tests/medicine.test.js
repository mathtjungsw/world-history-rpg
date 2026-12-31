import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { createBattle, createUnit, distance, gateClosed } from '../src/battle/state.js';
import { asMine, withGuests } from '../src/battle/muster.js';
import { rosterOf } from '../src/battle/growth.js';
import { directOrders, movement } from '../src/battle/discipline.js';
import { attack, endTurn, useTactic, wait } from '../src/battle/actions.js';
import { forecastTactic, tacticTargets } from '../src/battle/combat.js';
import { startEvents } from '../src/battle/events.js';
import { autoAvailable } from '../src/battle/lessons.js';
import { medicNote, medicRate, SUPPORT_LIMIT } from '../src/battle/medicine.js';
import { createSave, ownedParty, usableBattle } from '../src/save.js';
import { decide } from '../src/ai/decide.js';

const medic = 'isaHakkari';
function setup({level=20,sea=false,enemy=false}={}) {
  const slots = [
    [medic,1,1,enemy?'chu':'han'], ['liubang',2,1,'han'], ['guanyu',3,1,'han'],
    ['liubei',2,0,'han'], ['soldierInfantry',7,1,'chu'],
  ];
  const data = {
    sea, rows:Array(4).fill((sea?'s':'.').repeat(9)),sides:['han','chu'],
    units:slots.map(([officer,x,y,side])=>({officer,x,y,side,level,troops:1000})),
    win:[{type:'rout',side:'chu'}],lose:[{type:'defeat',unit:'liubang'}],
  };
  const s = createBattle(data,officers);
  directOrders(s,true);
  s.units[0].intellect = 100;
  return s;
}
const round = s => { endTurn(s); endTurn(s); };
const use = (s,name='heal',who='liubang') => useTactic(s,medic,name,who);
const plan = (s,name='heal',who='liubang') => forecastTactic(s,medic,name,who);
const auto = s => decide(s,medic,{rash:true});

test('B3 · 지력 20마다 1%p, 최대 36%. 결손만 회복하고 예측과 실제 경험치가 같다',()=>{
  for (const [intellect,rate] of [[1,30],[19,30],[20,31],[79,33],[100,35],[120,36],[400,36]]) {
    for (const missing of [1,100,299,750]) {
      const s=setup(),[u,t]=s.units;
      u.intellect=intellect;
      t.troops-=missing;
      const expected=Math.min(rate*10,missing);
      const points=Math.min(24,Math.floor(72*expected/1000));
      assert.equal(medicRate(u),rate);
      const before=structuredClone(s);
      assert.deepEqual(plan(s),{change:expected,support:points});
      assert.deepEqual(s,before);
      const result=use(s);
      assert.equal(t.troops,1000-missing+expected);
      assert.equal(result.change,expected);
      assert.equal(u.exp,points);
      assert.equal(u.medic.earned,points);
      assert.equal(result.gains.length,points?1:0);
      assert.equal(u.tactics.heal,u.tacticMax.heal-1);
      assert.throws(()=>use(s));
    }
  }
});

test('B3 · 빈 회복·퇴각·적군·범위 밖 취소는 무료이며 기본 자동으로 전환해도 상한을 공유한다',()=>{
  const s=setup(),[u,t,dead,far,foe]=s.units;
  dead.troops=0;
  far.x=6; far.troops=100; foe.troops=100;
  const before=structuredClone(s);
  for (const target of [t,dead,far,foe]) assert.throws(()=>use(s,'heal',target.id));
  assert.deepEqual(s,before);
  assert.equal(plan(s).support,0);
  u.tactics.heal=6;
  for(let i=0;i<5;i++) {
    t.troops=100;
    if (i===4) directOrders(s,false);
    assert.equal(use(s).support,i===4?0:24);
    round(s);
  }
  assert.equal(u.exp,SUPPORT_LIMIT);
  assert.equal(u.tactics.heal,1);
  assert.ok(!autoAvailable(u,'heal',s));
  directOrders(s,true);
  assert.equal(use(s).support,0);
  assert.equal(u.exp,SUPPORT_LIMIT);
});

test('B3 · 간파는 혼란 때문에 놓친 차례만 되돌리고 이동 봉쇄와 다른 제한을 구별한다',()=>{
  const s=setup({level:1}),[u,t]=s.units;
  u.bound=true;
  assert.throws(()=>use(s,'cleanse',u.id));
  assert.throws(()=>use(s,'cleanse'));
  endTurn(s);
  t.confused=t.bound=true;
  endTurn(s);
  assert.equal(t.acted,true);
  assert.equal(movement(t),0);
  assert.deepEqual(plan(s,'cleanse'),{name:'간파',effect:'heal',change:0,status:'cleanse',support:0});
  const count=u.tactics.heal;
  assert.deepEqual(use(s,'cleanse').gains,[]);
  assert.equal(t.acted,false);
  assert.equal(t.confused,false);
  assert.ok(movement(t)>0);
  assert.equal(u.tactics.heal,count);
  wait(s,t.id);
  round(s);
  t.bound=true;
  assert.throws(()=>use(s,'cleanse'));
  for(const acted of [false,true]) {
    const state=setup(),target=state.units[1];
    if (acted) wait(state,target.id);
    startEvents(state,{turns:[{turn:1,effects:[{type:'confuse',units:[target.id]}]}]});
    target.gateDuty=target.bound=true;
    use(state,'cleanse');
    assert.equal(target.acted,acted);
    assert.equal(movement(target),0);
  }
});

test('B3 · 구호는 20레벨부터 3칸 안의 대상과 바로 옆의 가장 위급한 부대만 한 번 치료한다',()=>{
  const low=setup({level:19});
  low.units[1].troops=low.units[2].troops=500;
  assert.throws(()=>use(low,'relief'));
  const s=setup(),[u,t,a,b]=s.units;
  t.troops=950;
  assert.throws(()=>use(s,'relief'));
  a.troops=400;
  b.troops=500; b.maxTroops=2000;
  const before=structuredClone(s);
  const expected=plan(s,'relief');
  assert.deepEqual(s,before);
  assert.equal(expected.change,50);
  assert.equal(expected.aid.id,b.id);
  assert.equal(expected.aid.change,400);
  assert.equal(expected.support,17);
  const result=use(s,'relief');
  assert.deepEqual(result.gains.map(g=>g.exp),[17]);
  assert.deepEqual([t.troops,a.troops,b.troops],[1000,400,900]);
  assert.equal(u.tactics.heal,before.units[0].tactics.heal);
  assert.equal(u.acted,true);
  round(s);
  t.troops=100;
  assert.throws(()=>use(s,'relief'));
  const edge=setup(),[doc,p,q]=edge.units;
  doc.tactics.heal=0;
  p.x=4; q.x=5; p.troops=q.troops=100;
  assert.deepEqual(tacticTargets(edge,medic,'relief'),[p]);
  assert.equal(use(edge,'relief').support,24);
  assert.deepEqual([p.troops,q.troops],[300,300]);
});

test('B3 · 일반 자동·적·예전 전투는 기존 회복량을 보존한다. 치료사로 승선한 아군은 직접 지휘 가능',()=>{
  for (const sea of [true,false]) {
    const s=setup({sea}),[u,t]=s.units;
    t.troops=100;
    directOrders(s,false);
    assert.deepEqual(plan(s),{change:300,support:10});
    s.autoMedic=true;
    assert.deepEqual(plan(s),{change:350,support:24});
    t.bound=true;
    assert.throws(()=>use(s,'cleanse'));
    directOrders(s,true);
    assert.equal(tacticTargets(s,medic,'cleanse')[0],t);
    assert.ok(medicNote(u).includes('35%'));
    delete u.medic;
    const old=usableBattle(structuredClone(s),setup({sea}));
    assert.deepEqual(plan(old),{change:300});
    assert.equal(use(old).gains[0].exp,10);
    assert.equal(medicNote(old.units[0]),'');
  }
  const enemy=setup({enemy:true});
  enemy.autoMedic=true;
  enemy.units[0].troops=200;
  assert.equal(enemy.units[0].medic,undefined);
  assert.deepEqual(plan(enemy,'heal',medic),{change:300});
  assert.equal(createUnit({officer:medic,ship:'panok'},officers,{},'panok',true).medic,undefined);
});

test('B3 · 저장과 이어하기는 사용 횟수 및 구조 우선을 보존하고 새 전투는 초기화한다',()=>{
  const s=setup(),[u,t,a]=s.units;
  s.autoMedic=true;
  t.troops=a.troops=100;
  use(s,'relief');
  round(s);
  a.bound=true;
  use(s,'cleanse',a.id);
  const data=new Map();
  const save=createSave({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},'b3');
  for (const slot of [undefined,1,2,3]) {
    save.store({step:'b3',battle:s},slot);
    const copy=usableBattle(save.load(slot).battle,setup());
    assert.deepEqual(copy,s);
    assert.deepEqual(copy.units[0].medic,{earned:24,cleanse:true,relief:true});
    assert.equal(copy.units[0].tactics.heal,u.tacticMax.heal);
  }
  assert.deepEqual(setup().units[0].medic,{earned:0,cleanse:false,relief:false});
  assert.ok(!setup().autoMedic);
});

test('B3 · 구조 우선은 패배 조건 장수와 다음 한 타에 퇴각할 아군을 구별한다',()=>{
  const s=setup(),[u,t,a,,foe]=s.units;
  directOrders(s,false);
  s.autoMedic=true;
  t.troops=450;
  a.troops=200;
  foe.ai='guard'; foe.x=4;
  foe.attack=1;
  assert.equal(auto(s).action.target,t.id);
  foe.attack=a.defense;
  const before=structuredClone(s);
  const rescue=auto(s);
  assert.deepEqual(s,before);
  assert.deepEqual(rescue.action,{type:'tactic',name:'heal',target:a.id});
  assert.ok(distance(rescue.move,a)<=3);
  foe.attack=5000;
  assert.equal(auto(s).action.target,t.id);
  foe.attack=a.defense;
  foe.confused=true;
  assert.equal(auto(s).action.target,t.id);
  u.tactics.heal=1;
  assert.notEqual(auto(s).action.name,'heal');
});

test('B3 · 치명적인 근접 돌진을 피하면서 단독 공격과 탈출 임무는 계속한다',()=>{
  const s=setup(),[u,t,a,b,foe]=s.units;
  directOrders(s,false);
  foe.x=1; foe.y=2; foe.ai='guard'; foe.troops=foe.maxTroops=10000;
  foe.attack=5000;
  assert.equal(auto(s).action.type,'attack');
  s.autoMedic=true;
  const avoid=auto(s);
  assert.equal(avoid.action.type,'wait');
  assert.ok(distance(avoid.move,foe)>1);
  s.win=[{type:'reach',unit:u.id,cells:[[0,1]]}];
  assert.deepEqual(auto(s).move,{x:0,y:1});
  s.win=[{type:'rout',side:'chu'}];
  t.troops=a.troops=b.troops=0;
  assert.equal(auto(s).action.type,'attack');
});

test('B3 · 전투 골라 하기에서 초빙한 치료사가 20레벨에 구호를 얻고 성장만 이월한다',()=>{
  const mine={[medic]:{level:19,exp:295}};
  const replay=asMine({
    rows:['.......','.......'],sides:['han','chu'],
    units:[{officer:'liubang',level:8,x:1,y:0,side:'han'},{officer:'guanyu',x:5,y:0,side:'chu'}],
    muster:{size:[1,2],spots:[[0,0]],choose:[]},
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}],
  },'liubang');
  const data=withGuests(replay,officers,mine);
  const s=createBattle(data,officers,mine,[medic]);
  const [hero,doc]=s.units;
  directOrders(s,true);
  hero.troops=doc.troops=1;
  assert.throws(()=>use(s,'relief'));
  const {support}=use(s);
  assert.equal(doc.level,20);
  assert.equal(doc.exp,support-5);
  round(s);
  use(s,'relief');
  const returning=ownedParty(data,null,rosterOf(s));
  assert.deepEqual(returning,{[medic]:{level:20,exp:doc.exp}});
  const retry=createBattle(data,officers,returning,[medic]).units[1];
  assert.equal(retry.level,20);
  assert.equal(retry.medic.earned,0);
  assert.equal(retry.medic.relief,false);
  assert.equal(retry.tactics.heal,retry.tacticMax.heal);
});

test('B3 · 성문을 지키는 적을 치료하는 횟수는 유한하며 격파하면 성문이 열린다',()=>{
  const s=createBattle({
    rows:['...c...','.......','...c...'],sides:['han','chu'],
    units:[
      {officer:'liubang',side:'han',x:2,y:1,troops:3000},
      {officer:'soldierInfantry',id:'gate',side:'chu',x:3,y:1,troops:1000},
      {officer:medic,side:'chu',x:4,y:1,ai:'guard'},
    ],
    siege:{walls:[3,17],passages:[{cells:[[3,1]],guard:'gate'}]},
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}],
  },officers);
  const [hero,gate,doc]=s.units;
  s.autoMedic=true;
  const count=doc.tactics.heal;
  assert.ok(count>0);
  for(let i=0;i<=count;i++) {
    gate.troops=100;
    endTurn(s);
    const {action}=auto(s);
    if (i<count) {
      assert.equal(action.name,'heal');
      assert.equal(use(s,'heal','gate').change,300);
      assert.equal(doc.tactics.heal,count-i-1);
    } else assert.equal(action.type,'wait');
    endTurn(s);
  }
  assert.equal(gateClosed(s,gate),true);
  attack(s,hero.id,gate.id);
  assert.equal(gate.troops,0);
  assert.equal(gateClosed(s,gate),false);
});
