import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { catchUp } from '../src/save.js';

const books = chronicles.slice(114,132);
const chapter = (id,key) => books.find(b=>b.id===id).steps.find(s=>s.id===key);

test('115~132편의 순서, 저장 키, 각 전투 직전 이야기와 배치 보존', () => {
  assert.deepEqual(books.map(b=>b.id), 'gimchunchu luxun simayi hamilcar spartacus zhangliao jeongji akbar banchao garibaldi leloi peterI charlesXII hodong haraldIII khalid choiyeong jiangwei'.split(' '));
  for (const book of books) {
    assert.equal(book.saveKey,'yeoljeon-'+book.id);
    for (const [i,s] of book.steps.entries()) {
      if (!s.battle) continue;
      assert.equal(book.steps[i-1].id,s.id+'Story');
      const units=s.battle.units;
      assert.equal(new Set(units.map(u=>u.x+','+u.y)).size,units.length,s.id);
    }
  }
});

test('김춘추와 호동의 이야기 저장 및 아크바르 중간 이야기', () => {
  for (const b of books.filter(b=>['gimchunchu','hodong'].includes(b.id))) {
    if(b.id==='gimchunchu'){
      assert.deepEqual(b.steps.filter(s=>s.battle).map(s=>s.id),['ep115Irye','ep115South','ep115Wang']);
      for(const id of ['opening','ep115x0','ep115x1','ep115x2','farewell'])assert.ok(chapter(b.id,id).lines);
    }else {
      assert.equal(b.steps.length,9);
      for(const id of ['opening','ep128x0','ep128x1','ep128x2','farewell'])assert.ok(chapter('hodong',id).lines);
      assert.ok(b.steps.every(step=>!step.battle));
    }
    for (const s of b.steps.filter(s=>s.lines)) {
      assert.ok(s.lines && !s.battle);
      assert.equal(catchUp({step:s.id,roster:{},records:{},battle:null},b.steps).step,s.id);
    }
  }
  assert.ok(chapter('akbar','ep122x2').lines);
});

test('폴타바의 두 관점과 관음포·강구트 함정', () => {
  assert.equal(chapter('charlesXII','ep127x10').battle.victory.verb,'철수 성공');
  assert.equal(chapter('peterI','ep126x9').battle.victory.verb,'지켜 냄');
  assert.equal(chapter('peterI','ep126x11').battle.ship,'gunboat');
  assert.equal(chapter('jeongji','ep121x6').battle.ship,'nuseon');
});
