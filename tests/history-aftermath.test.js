import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { people } from '../data/people.js';
import { outcomes } from '../data/history/outcomes.js';
import { aftermath, afterScenes } from '../data/history/aftermath.js';
import { afterBattle } from '../src/aftermath.js';
import { interlude, storyStepIndex } from '../src/interlude.js';
import { drawScene } from '../src/art/scenes.js';
import { PORTRAITS } from '../src/art/portraits.js';

const book = id => chronicles.find(b=>b.id===id);
const lookup = (id,sid) => book(id).steps.find(s=>s.id===sid);
const win = Object.freeze({turns:2,bonus:Object.freeze([])});

test('역사 결과가 있는 본편의 앞뒤 장면과 화자, 배경을 잇고 실제 기록과 각색을 구분한다', () => {
  assert.deepEqual(Object.keys(aftermath).sort(),Object.keys(outcomes).sort());
  for (const k of Object.keys(afterScenes)) assert.ok(aftermath[k],k);
  const scenes = new Set();
  const seen = new Set();
  for (const key of Object.keys(aftermath)) {
    const [id,sid] = key.split('/');
    const b = book(id), step = lookup(id,sid);
    const at = b.steps.indexOf(step);
    const prev = b.steps[at-1], next = b.steps[at+1];
    const before = prev.battle ? interlude(id,prev,step)?.lines : prev.lines;
    assert.ok(before?.length,key);
    const following = next?.battle ? interlude(id,step,next)?.lines : next?.lines;
    const existing = [before,following,...(step.battle.turns ?? []).map(e=>e.talk)]
      .filter(Array.isArray).flat().map(l=>l.text);
    const scene = afterBattle(b,step,win);
    assert.equal(scene.chapter,'전투 뒤 · '+step.battle.title,key);
    assert.ok([2,3].includes(scene.lines.length),key);
    scenes.add(scene.lines[0].scene);
    for (const line of scene.lines) {
      assert.equal(storyStepIndex(b.steps,at,line),at,key);
      assert.deepEqual(line.from,['각색'],key);
      assert.ok(line.by===null || (people[line.by] && PORTRAITS.includes(line.by)), key+' '+line.by);
      assert.ok(line.text.trim() && !existing.includes(line.text) && !seen.has(line.text),key);
      assert.ok(!line.choices && !line.effects && !outcomes[key].includes(line.text),key);
      seen.add(line.text);
    }
    scene.lines[0].text = '열람 중 수정';
    assert.notEqual(afterBattle(b,step,win).lines[0].text,scene.lines[0].text,key);
  }
  for (const scene of scenes) assert.ok(drawScene(scene).toRGBA().length,scene);
});

test('승리 기록이 없거나 훈련·별도 재현·골라 하기인 경우 전투 뒤 이야기를 열지 않는다', () => {
  const b = book('caesar'), s = lookup(b.id,'pharsalus');
  for (const report of [undefined,null,{}, {turns:0},{turns:1.2},{turns:-2}])
    assert.equal(afterBattle(b,s,report),null);
  assert.equal(afterBattle(b,b.steps.find(step=>!step.battle),win),null);
  assert.equal(afterBattle({...b,isFree:true},s,win),null);
  assert.equal(afterBattle({...b,exercises:[s]},s,win),null);
  assert.equal(afterBattle(b,{...s,battle:{training:true}},win),null);
  assert.equal(afterBattle(b,{...s,id:'no-story'},win),null);
});

test('도입에서 미리 말하던 승패는 결과창으로, 사후의 지문은 화자 없이 둔다', () => {
  const b = book('liubang');
  const before = id => b.steps[b.steps.indexOf(lookup(b.id,id))-1].lines.map(l=>l.text).join(' ');
  const xiao=lookup('liubang','lbXiao'),dang=lookup('liubang','dang');
  assert.equal(b.steps.indexOf(dang),b.steps.indexOf(xiao)+1);
  assert.match(interlude(b.id,xiao,dang).lines.map(l=>l.text).join(' '),/탕현/);
  assert.match(before('dongyuan'),/동원성/);
  assert.doesNotMatch(before('jingsuo'),/서쪽으로 가지 못했다/);
  assert.match(outcomes['liubang/jingsuo'][1],/격파/);
  assert.doesNotMatch(lookup(b.id,'guling').battle.turns[0].talk[0].text,/크게 무찔렀/);
  const last = lookup('cuauhtemoc','ep179x3Story').lines.find(l=>l.text.includes('피신'));
  assert.deepEqual(last.from,['각색']);
  assert.ok(lookup('cuauhtemoc','farewell').lines.every(l=>!l.by));
});
