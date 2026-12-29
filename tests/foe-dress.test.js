import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { everyStep } from '../src/shelf.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';

// 장비표 없이 만든 아홉 편과 하이메 1세 편, 다비트 4세 편. 적군이 아군 옷을 색만 바꿔 입지 않아야 한다.
const books = ['rajendra','clovis','samudragupta','ezana','henriIV','shershah','sonniali','svyatoslav','charlesbold','jaume','davit','alooma','kaloyan','afonso'];

test('아홉 편과 하이메 1세 편, 다비트 4세 편의 모든 전투에서 적군의 옷과 쓰개가 아군과 다르다', () => {
  for (const id of books) {
    const book = chronicles.find(one => one.id === id), looks = new Map();
    for (const { id: step, battle } of everyStep(book)) {
      if (!battle) continue;
      const [ally] = battle.sides;
      for (const type of ['infantry','spear','archer','cavalry']) {
        const look = (side, own) => {
          const it = clothing(id, side, { type, id: type }, own, false, equipment(id, step, { type, side }, own));
          return it.dress + '/' + it.hat;
        };
        for (const side of new Set(battle.units.map(unit => unit.side).filter(side => side !== ally))) {
          assert.notEqual(look(side,false), look(ally,true), `${id}/${step}/${side}/${type}`);
          looks.set(side, look(side,false));
        }
      }
    }
    assert.equal(new Set(looks.values()).size, looks.size, id + ': 적 진영끼리도 구별한다');
  }
});
