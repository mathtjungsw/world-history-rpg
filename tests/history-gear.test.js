import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createUnit, shipIn } from '../src/battle/state.js';
import { musterOf } from '../src/battle/muster.js';
import { promotion } from '../src/battle/promotion.js';
import { equipment } from '../src/render/equipment.js';
import { clothing } from '../src/render/period.js';
import { weaponOf, EFFECTS } from '../src/render/effects.js';
import { artFor } from '../docs/c7/registry.js';
import { kits } from '../docs/c9/kits.js';

const books=new Map(chronicles.map(b=>[b.id,b]));
const campaigns='napoleon washington wellington bolivar thutmose pachacuti suvorov itzcoatl frederick tupacInca ramesses garibaldi peterI charlesXII savoyE ney jalal ghazniM bajirao tipu uzunAq piye ahmoseI samori menelikII nzinga cortesC5 cuauhtemoc lautaro quangTrung alaung gimchunchu luxun simayi hamilcar'.split(' ');
function lineup(book,chapter){
  const d=books.get(book).steps.find(s=>s.id===chapter).battle;
  return [...d.units,...(musterOf(d,officers)?.choose??[])].map(p=>{
    const unit=createUnit(p,officers,{},shipIn(d,p));
    const own=unit.side===d.sides[0];
    const kit=equipment(book,chapter,unit,own);
    return {unit,own,kit};
  });
}
function find(book,chapter,id){
  const found=lineup(book,chapter).find(({unit:u})=>u.officer===id||u.id===id);
  assert.ok(found,book+'/'+chapter+'/'+id);
  return found.kit;
}

test('35편 816개 임무에서 초기 부대와 합류 후보가 양쪽 모두 장비와 연출을 가지며 전투 상태는 바뀌지 않는다',()=>{
  let battles=0;
  for(const book of campaigns)for(const {id,battle} of books.get(book).steps){
    if(!battle || book==='peterI' && battle.sea)continue;
    const all=lineup(book,id);
    assert.equal(new Set(all.map(o=>o.own)).size,2);
    for(const {unit,own,kit} of all){
      const key=[book,id,unit.officer].join('/');
      assert.ok(kit?.label,key);
      const u=structuredClone(unit), rank=promotion(unit);
      assert.deepEqual(equipment(book,id,u,own),kit,key);
      const p=clothing(book,u.side,artFor(u),own,u.general,kit);
      assert.ok(p.dress && p.hat && p.body && p.metal,key);
      assert.ok(EFFECTS[weaponOf(u,kit)],key);
      assert.deepEqual(promotion(u),rank,key);
      assert.deepEqual(u,unit,key);
    }
    battles++;
  }
  assert.equal(battles,816);
});

test('나일강의 전차와 야생 코끼리, 아흐모세 길잡이, 쿠시를 구별한다',()=>{
  assert.equal(find('thutmose','niy','niyElephant').weapon,'wild');
  assert.equal(find('ramesses','rrCamp','soldierChariot').weapon,'chariot');
  assert.equal(find('ahmoseI','ep174x0','ahmoseI').group,'nile');
  assert.equal(find('piye','ep173x0','piye').group,'kush');
  for(const book of ['cuauhtemoc','ahmoseI']){
    const scout=books.get(book).steps.filter(x=>x.battle)
      .flatMap(s=>lineup(book,s.id)).find(x=>x.unit.officer===book+'Scout'&&!x.unit.afloat);
    assert.equal(scout.unit.type,'cavalry');
    assert.equal(scout.kit.weapon,'scout');
  }
});

test('양쪽이 바뀌는 원정군과 현지군, 호수의 배와 안데스의 투석구를 분리한다',()=>{
  assert.equal(find('cortesC5','ep178x0','soldierInfantry').group,'maya');
  assert.equal(find('cortesC5','ep178x2','soldierArcher').weapon,'cross');
  assert.equal(find('cortesC5','ep178x4','soldierInfantry').weapon,'mac');
  assert.equal(find('cuauhtemoc','ep179x0','soldierArcher').weapon,'cross');
  assert.equal(find('cuauhtemoc','ep179x3','cuauhtemoc').weapon,'canoe');
  assert.equal(find('cuauhtemoc','ep179x3','gunboat-1').weapon,'brig');
  assert.equal(find('cortesC5','ep178x5','cortesC5').weapon,'brig');
  assert.equal(find('cortesC5','ep178x5','soldierKwaeseon').weapon,'canoe');
  assert.equal(find('lautaro','ep180x0','lautaro').group,'mapuche');
  assert.equal(find('lautaro','ep180x0','soldierArcher').group,'expedition');
  const slinger=find('pachacuti','caytoTown','soldierArcher');
  assert.equal(slinger.weapon,'sling');
  assert.equal(weaponOf({type:'archer'},slinger),'stones');
});

test('워털루의 방진·총병·중기병·포수와 같은 편의 다른 나라 병사',()=>{
  assert.equal(find('wellington','greatSquares','milhaud').weapon,'cuirass');
  assert.equal(find('wellington','greatSquares','lefebvreD').weapon,'sabre');
  assert.equal(find('wellington','greatSquares','mercerC').weapon,'horseGun');
  assert.equal(find('wellington','erlonAttack','soldierCavalry').weapon,'lance');
  assert.equal(find('napoleon','guard','zieten').nation,'prussia');
  assert.equal(find('napoleon','lahaye','soldierInfantry').weapon,'square');
  assert.equal(find('ney','ep165x11','spear-1').weapon,'square');
  assert.equal(find('ney','ep165x11','archer-1').effect,'shot');
  assert.equal(kits.get('ney').mount,'도보');
});

test('초빙한 주인공의 고유 차림을 유지하고 다른 시대의 동명 진영에는 총검을 씌우지 않는다',()=>{
  const u={officer:'cuauhtemoc',side:'france',type:'infantry'};
  assert.equal(equipment('napoleon','guard',u,true).weapon,'mac');
  const medieval=equipment('guesclin','ep162x2',{side:'france',type:'infantry'},true);
  assert.equal(medieval.weapon,'sword');
  assert.equal(medieval.napoleonic,false);
  assert.equal(equipment('zhugeliang','', {side:'shu',type:'archer'},true),null);
});
