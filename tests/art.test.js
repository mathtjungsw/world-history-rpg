import assert from 'node:assert/strict';
import { test } from 'node:test';
import { everyStep } from '../src/shelf.js';
import { about, all, sample, whole } from './sampling.js';
import { sampleBattle } from '../data/battles/sample.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { fillArt, warmArt } from '../src/art/index.js';
import { INK } from '../src/art/palette.js';
import { SIZE, finely } from '../src/art/pixels.js';
import { PORTRAITS, drawPortrait } from '../src/art/portraits.js';
import { SCENES, drawScene } from '../src/art/scenes.js';
import { HOUSES } from '../src/art/castles.js';
import { drawTerrain, terrainName } from '../src/art/terrain.js';
import { drawFlag, drawPerson, drawUnit, heroes } from '../src/art/units.js';
import { SIDES, TERRAIN, TYPES } from '../src/battle/rules.js';

const filled = (art) => {
  let count = 0;
  for (let i = 3; i < art.length; i += 4) if (art[i] === 255) count += 1;
  return count;
};

test('색 묶음은 모두 외곽선과 5단 명암으로 이루어진다', () => {
  const light = ([r, g, b]) => r * 0.3 + g * 0.59 + b * 0.11;
  for (const [name, ink] of Object.entries(INK)) {
    assert.equal(ink.length, 6, name);
    for (let i = 1; i < 6; i += 1) assert.ok(light(ink[i]) > light(ink[i - 1]), `${name} ${i}단계`);
  }
});

// 새로 만드는 열전(CHECK_BOOKS)에 나오는 진영별 병과와 장수
const drawnIn = new Map();
const casts = new Set();
for (const book of chronicles) {
  if (all || !whole(book.id)) continue;
  for (const { battle } of everyStep(book)) {
    for (const { officer, side } of [...(battle?.units ?? []), ...(battle?.muster?.choose ?? []).map(({ officer }) => ({ officer, side: battle.sides[0] }))]) {
      casts.add(officer);
      if (!officers[officer]) continue;
      if (!drawnIn.has(side)) drawnIn.set(side, new Set());
      drawnIn.get(side).add(officers[officer].type);
    }
  }
}

test('모든 병과와 진영의 유닛을 그리고, 병력 막대 자리는 비워 둔다', (t) => {
  t.diagnostic(about);
  const types = Object.keys(TYPES);
  for (const side of Object.keys(SIDES)) {
    // 진영마다 무작위로 뽑는다. 새로 만드는 열전에 나오는 진영과 병과는 모두 본다.
    const needed = [...(drawnIn.get(side) ?? [])];
    for (const type of new Set([...needed, ...sample(types, 6)])) {
      for (const general of [false, true]) {
        const art = drawUnit(side, type, general).toRGBA();
        const name = `${side} ${type} ${general}`;
        assert.equal(art.length, SIZE * SIZE * 4);
        assert.ok(filled(art) > 2000, name);
        assert.equal(filled(art.slice(SIZE * 89 * 4)), 0, `${name}: 발이 너무 낮다`);
      }
    }
  }
});

const key = (art) => Buffer.from(art.toRGBA()).toString('base64');

test('바다에서는 모든 병과가 배로 나오고, 책략가와 치료사의 배도 서로 다르다', () => {
  const arts = ['panok', 'turtle', 'seki', 'atake', 'trireme', 'quinquereme', 'nuseon', 'kwaeseon', 'tekko', 'frigate', 'liner', 'gunboat', 'strategist', 'healer'].map((type) => {
    const art = drawUnit('joseon', type, true, false, true);
    assert.equal(filled(art.toRGBA().slice(SIZE * 89 * 4)), 0, type);
    return key(art);
  });
  assert.equal(new Set(arts).size, arts.length);
  assert.notEqual(key(drawUnit('joseon', 'healer', true, false, true)), key(drawUnit('joseon', 'healer', true)));
});

test('열전의 주인공은 병과가 같은 다른 장수와 다른 모습이다. 땅에서도 배에서도 마찬가지다', () => {
  assert.deepEqual([...heroes].sort(), chronicles.filter(({ steps }) => steps).map(({ id }) => id).sort());
  for (const side of ['han', 'joseon']) {
    const ships = heroes.map((id) => key(drawUnit(side, 'panok', true, false, true, id)));
    assert.equal(new Set([...ships, key(drawUnit(side, 'panok', true, false, true))]).size, heroes.length + 1);
    for (const id of heroes) {
      const { type } = officers[id];
      const art = drawUnit(side, type, true, false, false, id);
      assert.notEqual(key(art), key(drawUnit(side, type, true)), id);
      assert.notEqual(key(art), key(drawUnit(side, type, true, true, false, id)), `${id}: 왼쪽을 볼 때`);
      for (const one of [art, drawUnit(side, 'panok', true, false, true, id)]) assert.equal(filled(one.toRGBA().slice(SIZE * 89 * 4)), 0, `${id}: 발이 너무 낮다`);
    }
  }
});

test('모든 장수에게 초상화가 있고 서로 다르다', (t) => {
  t.diagnostic(about);
  assert.deepEqual(Object.keys(officers).filter((id) => !PORTRAITS.includes(id)), []);
  // 있는지는 모두 보고, 그림은 새로 만드는 열전의 장수 모두와 무작위로 뽑은 1,500명을 견준다.
  const ids = [...new Set([...PORTRAITS.filter((id) => casts.has(id)), ...sample(PORTRAITS, 1500)])];
  const arts = ids.map((id) => drawPortrait(id, 'han').toRGBA());
  arts.forEach((art) => assert.equal(filled(art), SIZE * SIZE));
  assert.equal(new Set(arts.map((art) => Buffer.from(art).toString('base64'))).size, ids.length);
});

test('임시 맵의 모든 지형을 빈틈없이 그린다', () => {
  const rows = [...sampleBattle.rows, 'sssssswwssssss', 'swwsssssssssws', 'rdnbBNrdnbBNrr'];
  const names = new Set(['', 'snow', 'sand', 'deck', 'fog', 'night'].flatMap((theme) => rows.flatMap((row, y) => [...row].map((mark, x) => terrainName(rows, x, y, theme)))));
  assert.deepEqual(new Set([...names].map((name) => name.split(':')[1])), new Set(Object.keys(TERRAIN)));
  for (const name of names) {
    const [, mark, look, theme] = name.split(':');
    assert.equal(filled(drawTerrain(mark, look, theme).toRGBA()), SIZE * SIZE, name);
  }
});

test('성: 짓는 방식마다 다른 그림이고 빈틈이 없으며, 이웃한 성벽은 돌의 줄이 이어진다', () => {
  const looks = ['00000000', '00100000', '00000010', '00100010', '00001000', '10101010'];
  const seen = new Set();
  const key = (art) => Buffer.from(art.toRGBA()).toString('base64');
  for (const look of looks) {
    seen.add(key(drawTerrain('c', look)));
    for (const [build, houses] of Object.entries(HOUSES)) {
      for (const house of new Set(look[4] === '1' ? houses : [0])) {
        const art = drawTerrain('c', look, '', `${build}${house}`);
        assert.equal(filled(art.toRGBA()), SIZE * SIZE, `${build}${house} ${look}`);
        seen.add(key(art));
      }
    }
  }
  assert.equal(seen.size, 15 * 4 + 2 * (1 + 3 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 + 3 + 3 + 3));
  assert.equal(terrainName(['c'], 0, 0), 'terrain:c:00000000');
  assert.equal(terrainName(['c'], 0, 0, 'night', 'west'), 'terrain:c:00000000::west0');
  assert.equal(terrainName(['.'], 0, 0, '', 'west'), terrainName(['.'], 0, 0));
});

test('성: 열전의 땅에 맞는 방식으로 짓는다', () => {
  const styles = steps => [...new Set(steps.filter(({ battle }) => battle?.rows.some(row => row.includes('c')))
    .map(({ battle }) => battle.build ?? ''))].sort();
  const used = Object.fromEntries(chronicles.map(({ id, steps }) => [id, styles(steps)]));
  const replay = id => styles(chronicles.find(b=>b.id===id).exercises ?? []);
  const { hannibal, scipio, alexander, caesar, vercingetorix, napoleon, genghis, saladin, jeanne, washington, wellington, richard, bolivar, suleiman, belisarius, timur, babur, nelson, thutmose, lakshmibai, cyrus, chandragupta, charlemagne, sundiata, pachacuti, ashurbanipal, jayavarman, shapur, suvorov, huoqubing, qijiguang, liuyu, guoziyi, liyuanhao, aguda, yangsu, xiuge, surena, abumuslim, krishnadevaraya, itzcoatl, charles5, baibars, gustav, sobieski, bayinnaung, ismail, shershah, tuobatao, licunxu, rajendra, theodoric, clovis, yusuf, abdrahman, suppiluliuma, samudragupta, ezana, henriIV, seleukos, kultegin, trinring, murongke, ghorid, sonniali, svyatoslav, charlesbold, jagiello, askia, jaume, davit, alooma, kaloyan, afonso, ranjit, bela, dusan, ahmadshah, ottokar, eupator, mumin, yaqub, cordobaAD, bayard, guiscard, williamI, shivaji, basilII, subutai, vladIII, pyrrhus, mehmedII, frederick, nader, edwardI, zizka, marius, staufen, pompey, alfred, bruce, tupacInca, tecumseh, weiqing, alpArslan, ramesses, piye, ahmoseI, samori, nzinga, hunyadi, savoyE, jebe, batu, jalal, ghazniM, bajirao, tipu, uzunAq, quangTrung, alaung, gimchunchu, hamilcar, akbar, banchao, garibaldi, leloi, peterI, charlesXII, xenophon, bayezidY, koxinga, aurelian, goseonji, philip, lythuongkiet, ...others } = used;
  assert.deepEqual(akbar, ['indic']);
  assert.deepEqual(banchao, ['stockade']);
  assert.deepEqual(gimchunchu, ['', 'stockade']);
  assert.deepEqual(hamilcar, ['classic']);
  assert.deepEqual(quangTrung, ['timber']);
  assert.deepEqual(alaung, ['stockade']);
  for (const one of [hunyadi, savoyE, batu]) assert.deepEqual(one, ['west']);
  assert.deepEqual(jebe, ['greatwall', 'islam']);
  assert.deepEqual(jalal, ['indic', 'islam', 'west']);
  assert.deepEqual(ghazniM, ['indic', 'islam']);
  for (const one of [bajirao, tipu]) assert.deepEqual(one, ['indic']);
  assert.deepEqual(uzunAq, ['islam']);
  for (const one of [piye, ahmoseI]) assert.deepEqual(one, ['levant']);
  assert.deepEqual(samori, ['mud']);
  assert.deepEqual(nzinga, ['west']);
  assert.deepEqual(ismail, ['islam']);
  assert.deepEqual(shershah, ['indic']);
  assert.deepEqual(tuobatao, ['', 'stockade']);
  assert.deepEqual(licunxu, ['']);
  assert.deepEqual(rajendra, ['indic']);
  assert.deepEqual(theodoric, ['classic', 'yurt']);
  assert.deepEqual(clovis, ['classic']);
  assert.deepEqual(yusuf, ['islam', 'west']);
  assert.deepEqual(abdrahman, ['islam']);
  assert.deepEqual(suppiluliuma, ['levant', 'stockade']);
  assert.deepEqual(samudragupta, ['indic']);
  assert.deepEqual(ezana, ['mud']);
  assert.deepEqual(henriIV, ['west']);
  assert.deepEqual(seleukos, ['classic']);
  assert.deepEqual(kultegin, ['yurt']);
  // 리마스터에서 별도 재현으로 옮긴 성도 원래 양식을 유지한다.
  assert.deepEqual(trinring, ['classic']);
  assert.deepEqual(replay('trinring'), ['mud']);
  assert.deepEqual(murongke, ['', 'timber', 'yurt']);
  assert.deepEqual(ghorid, ['indic', 'islam', 'mud', 'yurt']);
  assert.deepEqual(sonniali, ['mud']);
  assert.deepEqual(svyatoslav, ['classic']);
  assert.deepEqual(charlesbold, ['west']);
  assert.deepEqual(jagiello, ['west']);
  assert.deepEqual(askia, ['mud']);
  assert.deepEqual(jaume, ['islam', 'west']);
  assert.deepEqual(davit, ['islam']);
  assert.deepEqual(replay('davit'), ['islam','west']);
  assert.deepEqual(alooma, ['mud', 'stockade']);
  assert.deepEqual(kaloyan, ['classic']);
  assert.deepEqual(afonso.sort(), ['islam', 'west']);
  assert.deepEqual(ranjit.sort(), ['indic', 'islam']);
  assert.deepEqual(bela.sort(), ['classic', 'timber', 'west']);
  assert.deepEqual(dusan.sort(), ['classic', 'timber', 'west']);
  assert.deepEqual(ahmadshah.sort(), ['indic', 'islam', 'timber']);
  assert.deepEqual(ottokar.sort(), ['timber', 'west']);
  assert.deepEqual(eupator.sort(), ['timber', 'west']);
  assert.deepEqual(mumin.sort(), ['islam', 'timber']);
  assert.deepEqual(yaqub, ['islam']);
  assert.deepEqual(cordobaAD, ['islam', 'west']);
  assert.deepEqual(xenophon, ['classic', 'stockade', 'timber']);
  assert.deepEqual(philip, ['classic']);
  assert.deepEqual(lythuongkiet, ['classic']);
  assert.deepEqual(bayezidY, ['islam', 'west']);
  assert.deepEqual(koxinga, ['classic', 'west']);
  assert.deepEqual(aurelian, ['classic']);
  assert.deepEqual(goseonji, ['classic']);
  assert.deepEqual(bayard, ['west']);
  assert.deepEqual(basilII, ['classic']);
  assert.deepEqual(subutai, ['yurt']);
  assert.deepEqual(vladIII, ['west']);
  assert.deepEqual(pyrrhus, ['classic']);
  assert.deepEqual(mehmedII, ['west']);
  assert.deepEqual(frederick, ['west']);
  assert.deepEqual(nader, ['islam']);
  assert.deepEqual(edwardI, ['west']);
  assert.deepEqual(zizka, ['west']);
  assert.deepEqual(marius, ['classic']);
  assert.deepEqual(staufen, ['west']);
  assert.deepEqual(alfred, ['west']);
  assert.deepEqual(bruce, ['west']);
  assert.deepEqual(tecumseh, ['west']);
  assert.deepEqual(pompey, ['classic', 'levant']);
  assert.deepEqual(guiscard, ['west']);
  assert.deepEqual(williamI, ['west']);
  assert.deepEqual(shivaji, ['indic']);
  assert.deepEqual(bayinnaung, ['stockade', 'timber']);
  for (const one of [hannibal, scipio, alexander, caesar, vercingetorix, belisarius]) assert.deepEqual(one, ['classic']);
  for (const one of [napoleon, saladin, wellington, richard, suleiman, timur, suvorov, charles5, baibars, sobieski]) assert.deepEqual(one, ['islam', 'west']);
  assert.deepEqual(genghis, ['', 'islam']);
  // 비자야나가르 편에는 인도의 성과, 데칸 술탄들의 성과 목책 진영이 함께 나온다
  assert.deepEqual(krishnadevaraya, ['indic', 'islam', 'stockade']);
  assert.deepEqual(itzcoatl, ['aztec']);
  for (const one of [babur, lakshmibai, abumuslim]) assert.deepEqual(one, ['islam']);
  assert.deepEqual(thutmose, ['levant']);
  assert.deepEqual(cyrus, ['classic', 'levant']);
  assert.deepEqual(chandragupta, ['indic']);
  assert.deepEqual(charlemagne, ['timber', 'west']);
  assert.deepEqual(sundiata, ['mud']);
  assert.deepEqual(pachacuti, ['inca']);
  assert.deepEqual(tupacInca, ['inca']);
  for (const one of [ashurbanipal, shapur, surena]) assert.deepEqual(one, ['ashur']);
  assert.deepEqual(jayavarman, ['khmer']);
  assert.deepEqual(huoqubing, ['yurt']);
  assert.deepEqual(weiqing, ['yurt']);
  assert.deepEqual(ramesses, ['levant']);
  assert.deepEqual(alpArslan, ['islam']);
  assert.deepEqual(qijiguang, ['', 'greatwall', 'stockade']);
  for (const one of [liuyu, guoziyi, liyuanhao, aguda, yangsu, xiuge]) assert.deepEqual(one, ['', 'stockade']);
  for (const one of [jeanne, washington, bolivar, nelson, gustav, garibaldi, peterI]) assert.deepEqual(one, ['west']);
  assert.deepEqual(leloi, ['']);
  assert.deepEqual(charlesXII, ['stockade']);
  // 강감찬 편처럼 성이 없는 열전도 있다
  for (const [id, one] of Object.entries(others)) assert.deepEqual(one.filter(Boolean), [], id);
});

test('눈 덮인 땅은 풀밭과 다른 그림이고, 풀밭을 바꾸지 않는다', () => {
  const before = drawTerrain('.', '1').toRGBA();
  for (const theme of ['snow', 'sand', 'deck']) assert.notDeepEqual(drawTerrain('.', '1', theme).toRGBA(), before);
  assert.deepEqual(drawTerrain('.', '1').toRGBA(), before);
});

test('강은 이웃한 강과 이어지고 땅과 만나는 쪽에만 기슭이 생긴다', () => {
  const rows = ['.r.', '.r.', '...'];
  assert.equal(terrainName(rows, 1, 0), 'terrain:r:11001001');
  assert.equal(terrainName(rows, 1, 1), 'terrain:r:10000000');
});

test('같은 이름은 언제나 같은 그림이다', () => {
  for (const mark of ['.', 'f', 'm']) {
    assert.deepEqual(drawTerrain(mark, '1').toRGBA(), drawTerrain(mark, '1').toRGBA());
  }
});

test('이야기 배경은 화면을 빈틈없이 채우고 깃발은 배경이 비어 있다', (t) => {
  t.diagnostic(about);
  // 가장 최근에 넣은 40장은 늘 보고, 나머지는 무작위로 뽑는다.
  for (const name of new Set([...SCENES.slice(-40), ...sample(SCENES, 600)])) assert.equal(filled(drawScene(name).toRGBA()), SIZE * SIZE, name);
  const flag = filled(drawFlag('han').toRGBA());
  assert.ok(flag > 500 && flag < SIZE * SIZE / 2);
  const pickups = chronicles.flatMap(book=>book.steps.flatMap(step=>step.battle?.pickups?.map(p=>p.id) ?? []));
  for (const person of new Set(['children','oxen',...pickups])) {
    const size = filled(drawPerson(person).toRGBA());
    assert.ok(size > 1000 && size < SIZE * SIZE * 0.7, person);
  }
});

test('이야기 배경은 4배로 그려도 빈틈이 없다', (t) => {
  t.diagnostic(about);
  for (const name of sample(SCENES, 60)) {
    const art = finely(4, () => drawScene(name)).toRGBA();
    assert.equal(art.length, (SIZE * 4) ** 2 * 4, name);
    assert.equal(filled(art), (SIZE * 4) ** 2, name);
  }
});

test('배경과 초상화만 곱게 그리고, 지형과 유닛은 언제나 96×96이다', async () => {
  const before = [globalThis.document, globalThis.ImageData];
  const drawn = []; // 새로 그린 그림의 가로 픽셀
  const canvas = () => ({
    width: 0,
    height: 0,
    getContext() { return { putImageData: (data) => drawn.push(data.width), drawImage() {} }; },
  });
  globalThis.document = { createElement: canvas };
  globalThis.ImageData = class { constructor(data, width) { this.width = width; } };
  const sizeOf = (name, size) => {
    drawn.length = 0;
    fillArt(canvas(), name, size, 1);
    return drawn[0];
  };
  try {
    assert.equal(sizeOf('scene:camp', 384), 384);
    assert.equal(sizeOf('scene:camp', 384), undefined, '방금 그린 배경은 다시 그리지 않는다');
    assert.equal(sizeOf('portrait:liubang:han', 300), 384);
    assert.equal(sizeOf('portrait:liubang:han', 100), 192);
    assert.equal(sizeOf('portrait:liubang:han', 48), SIZE);
    assert.equal(sizeOf('unit:han:infantry:general:own:land', 288), SIZE);
    assert.equal(sizeOf('terrain:.:0', 288), SIZE);
    drawn.length = 0;
    warmArt([['scene:village', 384]]);
    await new Promise((done) => { setTimeout(done, 400); });
    assert.deepEqual(drawn, [384], '미리 그려 둔다');
    assert.equal(sizeOf('scene:village', 384), undefined);
    for (const name of SCENES.slice(0, 45)) sizeOf(`scene:${name}`, 384);
    assert.equal(sizeOf(`scene:${SCENES[1]}`, 384), 384, '오래된 그림은 버린다');
  } finally {
    [globalThis.document, globalThis.ImageData] = before;
  }
});
