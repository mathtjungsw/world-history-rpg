import test from 'node:test';
import assert from 'node:assert/strict';
import { attack, endTurn, moveUnit, undoMove, wait } from '../src/battle/actions.js';
import { fireDamage, forecastAttack, strike } from '../src/battle/combat.js';
import { canGuard, coverSource, coverStatus } from '../src/battle/cover.js';
import { directOrders, movement } from '../src/battle/discipline.js';
import { cavalryThreats } from '../src/battle/overview.js';
import { createBattle, createUnit } from '../src/battle/state.js';
import { usableBattle } from '../src/save.js';

function field(positions,level=40) {
  const officers = {};
  const units = positions.map(([id,type,x,y]) => {
    officers[id] = { name:id, type, level, troops:1000, attack:100, defense:100, intellect:100,
      growth:{ troops:0, attack:0, defense:0, intellect:0 } };
    return { officer:id,x,y,side:id.startsWith('e') ? 'chu' : 'han' };
  });
  const s = createBattle({rows:Array(7).fill('.........'),sides:['han','chu'],units,
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]},officers);
  directOrders(s,true);
  return s;
}
const line = () => field([['a','infantry',1,3],['b','infantry',2,3],['e','infantry',3,3],['c','infantry',2,2]]);

test('상하좌우로 두 명이 엄호해도 피해 감소는 한 번만, 방패·철벽은 30% 우선',()=>{
  const s=line(), [a,b,e,c]=s.units;
  const damage = () => forecastAttack(s,e.id,b.id).damage;
  const fire=fireDamage(s,e,b);
  assert.equal(damage(),300);
  wait(s,a.id);
  assert.equal(coverSource(s,a),undefined);
  assert.equal(coverSource(s,b),a);
  assert.match(coverStatus(s,b),/엄호/);
  assert.equal(damage(),270);
  wait(s,c.id);
  assert.equal(damage(),270);
  assert.equal(fireDamage(s,e,b),fire);
  assert.equal(strike(s,e,b,1000,1,false),300);
  b.warded=true;
  assert.equal(damage(),210);
  assert.equal(coverSource(s,b),undefined);
  delete b.warded;
  b.type='shield';
  wait(s,b.id);
  assert.equal(damage(),210);
  assert.equal(coverSource(s,b),undefined);
});

test('엄호는 이동·취소·혼란·퇴각을 즉시 반영한다. 함선과 대각선은 제외한다',()=>{
  const s=line(), [a,b,e,c]=s.units;
  wait(s,a.id);
  assert.equal(coverSource(s,c),undefined);
  assert.equal(coverSource(s,e),undefined);
  moveUnit(s,b.id,2,4);
  assert.equal(coverSource(s,b),undefined);
  undoMove(s,b.id);
  assert.equal(coverSource(s,b),a);
  b.afloat=true;
  assert.equal(coverSource(s,b),undefined);
  delete b.afloat;
  a.confused=true;
  assert.equal(coverSource(s,b),undefined);
  a.confused=false;
  a.troops=0;
  assert.equal(coverSource(s,b),undefined);
});

test('엄호 중 저장·이어하기·자동 전환 후에도 반격과 적 공격의 예상값이 실전과 같다',()=>{
  const s=line();
  wait(s,'a');
  const copy=usableBattle(JSON.parse(JSON.stringify(s)),line());
  directOrders(copy,false);
  const p=forecastAttack(copy,'b','e');
  assert.deepEqual([p.damage,p.counter],[300,132]);
  assert.equal(attack(copy,'b','e').counter,p.counter);
  endTurn(copy);
  const q=forecastAttack(copy,'e','b');
  assert.equal(q.damage,189);
  assert.equal(attack(copy,'e','b').damage,q.damage);
  endTurn(copy);
  assert.equal(copy.units[0].guarding,false);
  assert.equal(coverSource(copy,copy.units[1]),undefined);
});

test('직접 대기 또는 자동 엄호를 선택할 때만 발동한다. 옛 저장, 일반 병사, 배, 적은 제외한다',()=>{
  for (const turn of [1,4,5,6]) for (const direct of [false,true]) for (const autoCover of [false,true]) {
    const s=line();
    s.turn=turn;
    s.autoCover=autoCover;
    directOrders(s,direct,true);
    wait(s,'a');
    assert.equal(s.units[0].guarding,direct||(autoCover && turn>=5));
  }
  const old=line();
  delete old.units[0].guarding;
  const s=usableBattle(old,line());
  s.autoCover=true;
  wait(s,'a');
  assert.equal(canGuard(s.units[0]),false);
  assert.equal(coverSource(s,s.units[1]),undefined);
  assert.equal(canGuard(s.units[2]),false);
  const u={type:'infantry',attack:10,defense:10,intellect:10,troops:1000,growth:{troops:1,attack:1,defense:1,intellect:1}};
  for (const [soldier,ship] of [[true,null],[false,'panok']]) {
    assert.equal(canGuard(createUnit({officer:'foot'},{foot:{...u,soldier}}, {},ship,true)),false);
  }
});

test('동급 보병·창병과 기병의 상성, 40레벨 기동, 자동 전투 이동력',()=>{
  for (const level of [1,10,20,30,39,40,50]) for (const type of ['infantry','spear']) {
    const s=field([['a','cavalry',2,2],['e',type,3,2]],level);
    const [horse,foot]=s.units;
    for (const [direct,special] of [[true,true],[false,false],[false,true]]) {
      directOrders(s,direct,special);
      assert.equal(movement(horse),direct && level>=40 ? 7 : 6);
      assert.equal(movement(foot),type==='spear' ? 3 : 4);
      const p=forecastAttack(s,'a','e'),q=forecastAttack(s,'e','a');
      assert.deepEqual([p.damage,p.counter,q.damage,q.counter],[240,200,375,105]);
    }
  }
});

test('관통 30%는 네 방향에서 뒤쪽 적의 방어력과 숲을 적용한다. 자동 지휘 중에는 관통하지 않는다',()=>{
  for (const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]) {
    const x=3+2*dx,y=3+2*dy;
    const s=field([['a','spear',3,3],['e1','cavalry',3+dx,3+dy],['e2','spear',x,y]]);
    s.rows[y]='.'.repeat(x)+'f'+'.'.repeat(8-x);
    s.units[2].defense=200;
    directOrders(s,false,true);
    assert.deepEqual(forecastAttack(s,'a','e1').extra,[]);
    directOrders(s,true);
    const q=forecastAttack(s,'a','e1');
    assert.equal(q.damage,375);
    assert.deepEqual(q.extra,[{id:'e2',x,y,damage:36,left:964}]);
    assert.deepEqual(attack(s,'a','e1').extra,q.extra);
    assert.equal(s.units[2].troops,964);
  }
});

test('기병 예고는 적 부대별 한 번씩만 센다. 퇴각·혼란·고정 수비·통행 불가를 반영한다',()=>{
  const s=field([['a','cavalry',3,3],['e1','infantry',4,3],['e2','spear',3,0],
    ['e3','infantry',0,3],['e4','spear',5,4],['e5','archer',3,4],['b','spear',2,3]]);
  const [a,t,spear,fixed,confused]=s.units;
  fixed.ai='guard';
  confused.confused=true;
  const threats=()=>cavalryThreats(s,a,t,forecastAttack(s,a.id,t.id));
  const before=structuredClone(s);
  assert.deepEqual(threats(),{infantry:1,spear:1});
  assert.deepEqual(s,before);
  t.troops=1;
  assert.deepEqual(threats(),{infantry:0,spear:1});
  s.rows[1]='rrrrrrrrr';
  assert.deepEqual(threats(),{infantry:0,spear:0});
  spear.y=2;
  spear.bound=true;
  assert.deepEqual(threats(),{infantry:0,spear:1});
  assert.deepEqual(cavalryThreats(s,a,t,{attackerLeft:0,defenderLeft:100}),{infantry:0,spear:0});
});

test('수문장을 쓰러뜨려 통로가 열리는 경우에만 뒤의 창병을 경고하고 원래 지도는 보존한다',()=>{
  const s=field([['a','cavalry',3,3],['e1','infantry',4,3],['e2','spear',6,3]]);
  const [horse,guard]=s.units;
  s.rows[2]=s.rows[4]='rrrrrrrrr';
  s.rows[3]='....c....';
  s.siege={passages:[{cells:[[4,3]],guard:guard.id}],walls:[]};
  const preview=()=>cavalryThreats(s,horse,guard,forecastAttack(s,horse.id,guard.id));
  assert.deepEqual(preview(),{spear:0,infantry:1});
  guard.troops=1;
  const old=structuredClone(s);
  assert.deepEqual(preview(),{spear:1,infantry:0});
  assert.deepEqual(s,old);
});
