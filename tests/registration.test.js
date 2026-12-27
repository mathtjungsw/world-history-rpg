import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { heroes } from '../src/art/units.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { signatures, skillTargets, previewSkill } from '../src/battle/signature.js';
import { createBattle } from '../src/battle/state.js';
import { useTactic } from '../src/battle/actions.js';
import { classNameOf } from '../src/battle/promotion.js';
import { EFFECTS } from '../src/render/effects.js';
import { SOUNDS } from '../src/sound.js';

const table = readFileSync(new URL('../docs/skills.md', import.meta.url), 'utf8');

function sample(id, sea = false) {
  const row = sea ? 'sssss' : '.....';
  return createBattle({
    rows:[row,row,row], sides:['han','chu'], sea, win:[], lose:[],
    units:[{id:'lead', officer:id, side:'han', level:30, x:1, y:1},
      ...[[2,1],[2,0],[2,2],[3,1]].map(([x,y],i) =>
        ({id:'enemy'+i,officer:'fankuai',side:'chu',x,y,troops:5000}))],
  }, officers);
}

for (const {id,name,steps} of chronicles) test(name + ' · 출처, 도트, 기술 배정과 실제 발동', () => {
  const skill = signatures[id];
  assert.ok(officers[id] && !officers[id].soldier, id + ' 장수 누락');
  assert.ok(heroes.includes(id) && PORTRAITS.includes(id), id + ' 도트 누락');
  assert.ok(steps.some(step => step.lines?.some(line =>
    ['기록','해설'].includes(line.from?.[0]) && line.from?.[1]?.trim())), id + ' 출처 누락');
  assert.ok(skill?.name && skill.rule && skill.line, id + ' 고유 기술 누락');
  assert.ok(table.includes('| ' + name + ' | ' + skill.name + ' | ' + skill.rule + ' |'), id + ' 배정표 확인');
  assert.ok(EFFECTS[skill.effect] && SOUNDS[skill.effect], id + ' 연출 누락');
  const state = sample(id, skill.effect === 'wings');
  const [u,t] = state.units;
  const hits = previewSkill(state,u,t);
  assert.ok(hits.length > 1);
  assert.deepEqual(useTactic(state,u.id,'signature',t.id).hits,hits);
  assert.equal(skillTargets(state,u).length,0);
});

test('포위와 돌파의 방향, 미등록 장수, 지역별 호칭', () => {
  for (const [id,targets] of [['hannibal',[0,2,1]],['xiangyu',[0,3]]]) {
    const s = sample(id);
    assert.deepEqual(previewSkill(s,s.units[0],s.units[1]).map(h=>h.id),targets.map(i=>'enemy'+i));
  }
  const s = sample('fankuai');
  assert.deepEqual(skillTargets(s,s.units[0]),[]);
  assert.equal(classNameOf({side:'rome',type:'infantry'}),'군단병 · 보병');
  assert.equal(classNameOf({side:'macedon',type:'spear'}),'팔랑크스 · 창병');
});
