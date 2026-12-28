import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { bios } from '../data/bios.js';
import { europeSites } from '../data/history/sites-europe.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { TYPES } from '../src/battle/rules.js';

const books = new Map(chronicles.map(book => [book.id, book]));
const battleOf = (book, id) => books.get(book).steps.find(step => step.id === id).battle;
const enter = (book, id) => createBattle(battleOf(book, id), officers);

test('워털루 당일 세 시점의 임무 10개가 진영 ID를 보존하고 연합군과 프로이센을 구분한다', () => {
  const listed = Object.entries(europeSites).filter(([key, site]) =>
    /^(napoleon|wellington|ney)\//.test(key) && site.name === '워털루 전투');
  assert.equal(listed.length, 10);
  for (const [key] of listed) {
    const [book, id] = key.split('/');
    const data = battleOf(book, id);
    const sides = book === 'wellington' ? ['britain','france']
      : ['france', id === 'plancenoit' ? 'prussia' : book === 'ney' ? 'opposition' : 'britain'];
    assert.deepEqual(data.sides, sides, key);
    if (sides.includes('britain')) assert.equal(data.sideNames.britain, '연합군', key);
    const { units } = enter(book, id);
    assert.ok(units.some(u => u.type === 'cavalry' || u.type === 'cannon'), key);
    if (book !== 'ney') assert.ok(units.some(u => u.type === 'cannon'), key);
    for (const unit of units) assert.doesNotMatch(unit.name, /궁병|창병|활잡이|방패대장/, key);
  }
});

test('나폴레옹 편의 라에생트 수비대와 방진, 웰링턴 편의 포병과 기병은 역할이 다르다', () => {
  const farm = enter('napoleon', 'lahaye');
  assert.equal(getUnit(farm, 'musket-1').name, '국왕 독일군단 소총병');
  assert.equal(farm.units.filter(u => u.type === 'infantry' && u.name.includes('방진')).length, 2);
  assert.equal(getUnit(farm, 'cavalry-1').name, '영국 중기병');
  assert.equal(getUnit(enter('wellington', 'erlonAttack'), 'cavalry-1').name, '프랑스 창기병');
  const squares = enter('wellington', 'greatSquares');
  assert.equal(getUnit(squares, 'mercerC').type, 'cannon');
  assert.equal(getUnit(squares, 'cannon-1').side, 'france');
  assert.equal(squares.units.filter(u => u.type === 'cavalry' && u.name === '흉갑기병').length, 5);
  const dialogue = battleOf('wellington','greatSquares').turns.flatMap(t => t.talk ?? []);
  assert.ok(dialogue.some(l => !l.by && l.from[0] === '해설' && l.text.includes('기마포병')));
  assert.ok(dialogue.some(l => l.by === 'mercerC' && l.from[0] === '각색'));
});

test('미셸 네 편 전체에서 고정 병과와 부대 ID를 보존하고 외형 이름은 총기 시대에 맞춘다', () => {
  for (const [officer,type] of [['ney','infantry'],['neyGuard','spear'],['neyBow','archer'],['neyScout','cavalry']]) {
    assert.equal(officers[officer].type, type);
    if (officer !== 'ney') assert.doesNotMatch(bios[officer], /방패대장|활잡이|긴 창/);
  }
  for (const { battle } of books.get('ney').steps.filter(step => step.battle)) {
    const { units } = createBattle(battle, officers);
    for (const u of units) {
      if (u.officer === 'soldierArcher') assert.match(u.name, /총병/);
      if (u.officer === 'soldierSpear') assert.doesNotMatch(u.name, /창병/);
    }
  }
  const field = enter('ney','ep165x11');
  const cover = getUnit(field,'archer-1');
  assert.equal(cover.name, '포대 엄호 총병');
  assert.equal(TYPES[cover.type].range, 2);
  assert.equal(getUnit(field,'spear-1').name, '보병 방진');
  assert.equal(getUnit(field,'spear-2').name, '보병 방진');
  assert.equal(getUnit(field,'neyScout').type, 'cavalry');
  assert.deepEqual(field.win, [{type:'after',turn:4}, {type:'rout',side:'opposition'}]);
});
