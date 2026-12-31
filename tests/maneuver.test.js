import { test } from 'node:test';
import assert from 'node:assert/strict';
import { attack, endTurn, moveUnit, undoMove } from '../src/battle/actions.js';
import { forecastAttack, canReply } from '../src/battle/combat.js';
import { counterRange, directOrders, movement, reach } from '../src/battle/discipline.js';
import { firingPositions, firingPreview, pushOption } from '../src/battle/maneuver.js';
import { createBattle, createUnit, distance } from '../src/battle/state.js';
import { usableBattle } from '../src/save.js';

const general=type=>({name:type,type,level:20,troops:1000,attack:100,defense:100,intellect:100,
  growth:{troops:0,attack:0,defense:0,intellect:0}});
function field(type='elephant',enemy='spear',x=4,y=3) {
  const units=[{officer:'a',side:'han',x:3,y:3},{officer:'b',side:'chu',x,y}];
  const s=createBattle({rows:Array(7).fill('............'),sides:['han','chu'],units,
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]}, {a:general(type),b:general(enemy)});
  directOrders(s,true);
  return s;
}
const shot=s=>forecastAttack(s,'a','b');
const positions=s=>firingPositions(s,s.units[0]).get('b')??[];
const option=s=>pushOption(s,...s.units.slice(0,2),shot(s));
const shove=s=>attack(s,'a','b',undefined,true);
const terrain=(s,x,y,c)=>{s.rows[y]=s.rows[y].slice(0,x)+c+s.rows[y].slice(x+1);};

test('전차의 평지 기동 사격은 일반 이동 1회와 일반 공격 1회로 끝난다',()=>{
  const s=field('chariot','infantry'),[u,t]=s.units;
  assert.deepEqual([movement(u),reach(u),counterRange(u)],[6,2,2]);
  assert.deepEqual([shot(s).damage,shot(s).counter],[375,105]);
  const snapshot=structuredClone(s);
  assert.ok(positions(s).length>1);
  const {field:preview,spot}=firingPreview(s,u,t.id,positions(s)[1]);
  assert.deepEqual([shot(preview).damage,shot(preview).counter],[375,0]);
  assert.equal(distance(preview.units[0],t),2);
  assert.deepEqual(s,snapshot);
  moveUnit(s,u.id,spot.x,spot.y);
  assert.deepEqual(positions(s),[]);
  assert.equal(undoMove(s,u.id),true);
  assert.ok(positions(s).length);
  moveUnit(s,u.id,spot.x,spot.y);
  const result=attack(s,u.id,t.id);
  assert.equal(result.damage,shot(preview).damage);
  assert.equal(result.counter,0);
  assert.deepEqual([u.acted,t.troops,u.troops],[true,625,1000]);
  assert.throws(()=>attack(s,u.id,t.id),/이미 행동/);
  assert.throws(()=>moveUnit(s,u.id,3,3),/이미 행동/);
});

test('적 전차는 두 칸에서 반격하며 기존 근접·원거리 위력은 같다',()=>{
  const s=field('chariot','chariot'),[u,t]=s.units;
  assert.deepEqual([shot(s).damage,shot(s).counter],[300,147]);
  const {spot,field:p}=firingPreview(s,u,t.id);
  assert.ok(canReply(t,spot));
  assert.deepEqual([shot(p).damage,shot(p).counter],[300,147]);
  moveUnit(s,u.id,spot.x,spot.y);
  const {damage,counter}=attack(s,u.id,t.id);
  assert.deepEqual([damage,counter],[300,147]);
});

test('기동 사격은 실제로 갈 수 있는 적과 맞닿지 않은 평지만 제시한다',()=>{
  const s=field('chariot','infantry',11,3);
  assert.deepEqual(positions(s),[{x:9,y:3,cost:6}]);
  for(const c of ['m','r','s','f','c','b','n']) {
    const copy=structuredClone(s);
    terrain(copy,9,3,c);
    assert.deepEqual(positions(copy),[]);
  }
  terrain(s,6,3,'f');
  assert.deepEqual(positions(s),[]);
  const normal=field('chariot','infantry'),[u,t]=normal.units;
  const {spot}=firingPreview(normal,u,t.id);
  for(const [side,dy] of [['han',0],['chu',1]]) {
    const v=structuredClone(normal);
    v.units.push({...v.units[1],side,id:'c',x:spot.x,y:spot.y+dy});
    assert.throws(()=>firingPreview(v,v.units[0],t.id,spot),/없는 칸/);
  }
  assert.throws(()=>firingPreview(normal,u,t.id,u),/없는 칸/);
  normal.siege={gate:[spot.x,spot.y],open:true};
  assert.throws(()=>firingPreview(normal,u,t.id,spot),/없는 칸/);
});

test('코끼리는 반격과 경험치를 원래 칸에서 한 번 계산한 뒤 상대만 한 칸 민다',()=>{
  for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    const s=field('elephant','spear',3+dx,3+dy),[u,t]=s.units;
    const to={x:3+2*dx,y:3+2*dy};
    terrain(s,to.x,to.y,'f');
    const fresh=structuredClone(s);
    const normal=structuredClone(s);
    const expected=attack(normal,'a','b');
    assert.deepEqual(option(s),{to});
    const {push,...result}=shove(s);
    assert.deepEqual(result,expected);
    assert.deepEqual(push,{from:{x:3+dx,y:3+dy},to});
    assert.deepEqual(u,normal.units[0]);
    assert.deepEqual(t,{...normal.units[1],...to});
    assert.throws(()=>shove(s),/이미 행동/);
    const resumed=usableBattle(structuredClone(s),fresh);
    assert.deepEqual(resumed.units,s.units);
    endTurn(resumed);
    assert.equal(resumed.units[1].acted,false);
  }
});

function denied(s) {
  const before=structuredClone(s);
  assert.ok(!option(s)?.to);
  assert.throws(()=>shove(s),/밀어낼 수 없는/);
  assert.deepEqual(s,before);
}

test('밀기 금지 칸과 막힌 문·성벽은 일반 공격만 허용한다',()=>{
  for (const code of ['r','d','s','w','m']) {
    const s=field();
    terrain(s,5,3,code);
    denied(s);
    assert.equal(attack(s,'a','b').damage,375);
  }
  for(const source of [true,false]) {
    const s=field();
    terrain(s,source?4:5,3,'m');
    denied(s);
  }
  const edge=field();
  edge.units[0].x=10;
  edge.units[1].x=11;
  denied(edge);
  for(const side of ['han','chu']) {
    const s=field();
    s.units.push({...s.units[1],x:5,id:'c',side});
    denied(s);
  }
  for (const siege of [{gate:[5,3],open:false},{gate:[9,1],guard:'b'},
      {passages:[{cells:[[5,3]],open:true}],walls:[]},{passages:[],walls:[41]}]) {
    const s=field();
    if (siege.walls?.length) terrain(s,5,3,'c');
    s.siege=siege;
    denied(s);
  }
});

test('문지기·고정 수비·호위와 승패 대상·경유지·구출 칸을 강제로 움직이지 않는다',()=>{
  for (const changes of [{gateDuty:true},{rampart:true},{ai:'guard'},{bound:true},{afloat:true}]) {
    const s=field();
    Object.assign(s.units[1],changes);
    denied(s);
  }
  for (const update of [
    {win:[{type:'defeat',unit:'b'}]}, {lose:[{type:'defeatAll',units:['b']}]},
    {route:{unit:'b',stages:[]}}, {route:{unit:'a',stages:[{cells:[[5,3]]}]}},
    {route:{unit:'a',stages:[{cells:[[4,3]]}]}},
    {win:[{type:'reach',unit:'a',cells:[[5,3]]}]},
    {pickups:[{x:5,y:3,by:'a',taken:false}]}, {pickups:[{x:8,y:2,by:'b',taken:true}]},
  ]) denied(Object.assign(field(),update));
});

test('퇴각이 예정된 공방은 밀기 전에 막고, 혼란으로 반격하지 못하는 생존 부대는 밀 수 있다',()=>{
  const s=field();
  s.units[1].troops=1;
  denied(s);
  s.units[1].troops=1000;
  s.units[0].troops=1;
  denied(s);
  s.units[1].confused=true;
  const res=shove(s);
  assert.deepEqual([res.counter,s.units[1].x],[0,5]);
});

test('자동 지휘·봉쇄·옛 전투에서 새 명령이 나타나지 않는다. 일반 병사·적·함선은 제외한다',()=>{
  for (const type of ['elephant','chariot']) {
    const old=field(type);
    delete old.units[0].maneuver;
    const resumed=usableBattle(old,field(type));
    const automatic=field(type);
    directOrders(automatic,false,true);
    const locked=field(type);
    locked.units[0].bound=true;
    for(const s of [resumed,automatic,locked]) {
      assert.deepEqual(positions(s),[]);
      denied(s);
      const result=attack(s,'a','b');
      assert.ok(!result.push);
      assert.equal(s.units[1].x,4);
    }
    for(const [ship,soldier,ally] of [['panok',false,true],[null,true,true],[null,false,false]]) {
      const u=createUnit({officer:'u'},{u:{...general(type),soldier}}, {},ship,ally);
      assert.equal(u.maneuver,undefined);
    }
  }
});
