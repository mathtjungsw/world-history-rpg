import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';

const battle = (id, key) => chronicles.find(b => b.id === id).steps.find(s => s.id === key).battle;

test('알프레드의 두 해전에서 데인 함선 수와 배치가 보존된다', () => {
  for (const [key, count] of [['afSeven', 7], ['afFour', 4]]) {
    const b = battle('alfred', key);
    const fleet = b.units.filter(u => u.side === 'danes');
    assert.equal(b.ship, 'kwaeseon');
    assert.equal(fleet.length, count);
    assert.ok(fleet.every(u => u.officer === 'soldierKwaeseon'));
    assert.equal(new Set(b.units.map(u => u.x + ',' + u.y)).size, b.units.length);
  }
});

test('폼페이우스 함대와 겐신·장비·프리드리히의 임무', () => {
  assert.equal(battle('pompey', 'gpKor').ship, 'quinquereme');
  assert.deepEqual(battle('kenshin', 'ukFour').sides, ['uesugi','takeda']);
  assert.equal(battle('zhangfei', 'zfGu').victory.verb, '지연 성공');
  assert.equal(battle('staufen', 'fbLeg').victory.verb, '지켜 냄');
});
