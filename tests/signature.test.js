import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { attack, endTurn, moveUnit, useTactic } from '../src/battle/actions.js';
import { gainExp } from '../src/battle/growth.js';
import { attackTargets } from '../src/battle/combat.js';
import { directOrders } from '../src/battle/discipline.js';
import { reachable } from '../src/battle/movement.js';
import { decide } from '../src/ai/decide.js';
import { usableBattle } from '../src/save.js';
import { skillTargets, previewSkill, warnedTarget, warningText, skillNote } from '../src/battle/signature.js';

function scenario(hero='guanyu', {level=30, sea=false, enemy=false}={}) {
  const units=[hero,'liubang','fankuai','caocao'].map((officer,i)=>({
    officer,level:i===0?level:40,x:i,y:1,side:((i===0)!==enemy)?'han':'chu',troops:4000,
  }));
  const row=sea?'ssssss':'......';
  const s=createBattle({rows:[row,row,row],sides:['han','chu'],units,sea,
    win:[{type:'rout',side:'chu'}],lose:[{type:'rout',side:'han'}]},officers);
  directOrders(s,true);
  return s;
}

test('청룡참은 30레벨에 열리고 미리보기와 취소는 무료이며 한 번만 정산된다',()=>{
  const s=scenario('guanyu',{level:29});
  const [hero,front,back,last]=s.units;
  assert.deepEqual(skillTargets(s,hero),[]);
  assert.throws(()=>useTactic(s,hero.id,'signature',front.id));
  gainExp(hero,300);
  const before=structuredClone(s);
  const hits=previewSkill(s,hero,front);
  assert.deepEqual(hits.map(h=>h.id),[front.id,back.id]);
  assert.deepEqual(s,before);
  assert.throws(()=>useTactic(s,hero.id,'signature',back.id));
  assert.deepEqual(s,before);
  const used=useTactic(s,hero.id,'signature',front.id);
  assert.deepEqual(used.hits,hits);
  assert.deepEqual([front.troops,back.troops],hits.map(h=>h.left));
  assert.equal(last.troops,4000);
  assert.equal(used.gains.length,1);
  assert.ok(hero.acted && hero.signature.used);
  assert.equal(hero.troops,before.units[0].troops);
  endTurn(s); endTurn(s);
  assert.throws(()=>useTactic(s,hero.id,'signature',front.id));
  const loaded=usableBattle(JSON.parse(JSON.stringify(s)),scenario('guanyu',{level:29}));
  assert.match(skillNote(loaded.units[0]),/사용 완료/);
  assert.equal(skillTargets(loaded,loaded.units[0]).length,0);
  assert.equal(scenario().units[0].signature.used,false);
});

test('청룡참은 아군·퇴각 부대를 건너뛰지 않으며 퇴각 장수는 사용 불가',()=>{
  const s=scenario();
  const [u,t,b]=s.units;
  b.side=u.side;
  assert.equal(previewSkill(s,u,t).length,1);
  b.side=t.side;
  b.troops=0;
  assert.equal(previewSkill(s,u,t).length,1);
  t.troops=1;
  useTactic(s,u.id,'signature',t.id);
  assert.equal(t.troops,0);
  const fresh=scenario();
  fresh.units[0].troops=0;
  assert.throws(()=>useTactic(fresh,'guanyu','signature','liubang'));
});

test('팔진도는 다음 차례의 이동만 봉쇄하고 공격을 허용한다. 저장과 해제도 일치한다',()=>{
  const s=scenario('zhugeliang',{level:40});
  const [u,t,b,c]=s.units;
  const before=s.units.map(x=>x.troops);
  useTactic(s,u.id,'signature',b.id);
  assert.deepEqual(s.units.map(x=>x.troops),before);
  assert.ok(t.bound && b.bound && c.bound && !u.bound);
  const restored=usableBattle(JSON.parse(JSON.stringify(s)),scenario('zhugeliang',{level:40}));
  endTurn(restored);
  const trapped=getUnit(restored,t.id);
  assert.equal(reachable(restored,t.id).size,1);
  assert.throws(()=>moveUnit(restored,t.id,1,0));
  assert.ok(attackTargets(restored,t.id).some(x=>x.id===u.id));
  attack(restored,t.id,u.id);
  endTurn(restored);
  assert.ok(!trapped.bound && reachable(restored,t.id).size>1);
});

test('학익진은 함선에서 적선에만 적용되고 인접 적선 두 척까지 포격한다',()=>{
  const land=scenario('yisunsin');
  assert.deepEqual(skillTargets(land,land.units[0]),[]);
  const s=scenario('yisunsin',{sea:true,level:50});
  const [u,t,b,c]=s.units;
  assert.equal(previewSkill(s,u,c).length,0);
  assert.equal(previewSkill(s,u,b).length,3);
  t.afloat=false;
  assert.equal(previewSkill(s,u,t).length,0);
  assert.deepEqual(useTactic(s,u.id,'signature',b.id).hits.map(h=>h.id),[b.id,c.id]);
  assert.equal(t.troops,4000);
});

test('적 청룡참은 예고한 위치를 확인하고 회피 또는 대상 퇴각 시 재조준하지 않는다',()=>{
  for (const evade of ['stay','move','dead']) {
    const s=scenario('guanyu',{enemy:true});
    const [u,t]=s.units;
    assert.match(warningText(s),/청룡참/);
    assert.equal(warnedTarget(s,u),t);
    if (evade==='move') moveUnit(s,t.id,1,0);
    if (evade==='dead') t.troops=0;
    const copy=usableBattle(JSON.parse(JSON.stringify(s)),scenario('guanyu',{enemy:true}));
    endTurn(copy);
    const plan=decide(copy,u.id);
    if (evade==='stay') {
      assert.equal(plan.action.name,'signature');
      useTactic(copy,u.id,'signature',t.id);
      assert.ok(copy.units[0].signature.used);
    } else {
      assert.notEqual(plan.action.name,'signature');
      assert.throws(()=>useTactic(copy,u.id,'signature',t.id));
      assert.equal(copy.units[0].signature.used,false);
    }
  }
});

test('고유 기술 자동 사용은 설정이 켜져 있고 적이 두 부대 이상일 때만 가능하며 구형 전투에 기술을 추가하지 않는다',()=>{
  const s=scenario();
  const u=s.units[0];
  assert.notEqual(decide(s,u.id,{rash:true}).action.name,'signature');
  s.autoSkill=true;
  assert.equal(decide(s,u.id,{rash:true}).action.name,'signature');
  s.units[2].troops=0;
  assert.notEqual(decide(s,u.id,{rash:true}).action.name,'signature');
  delete u.signature;
  const old=usableBattle(s,scenario());
  assert.equal(skillNote(old.units[0]),'');
  assert.throws(()=>useTactic(old,u.id,'signature','liubang'));
});
