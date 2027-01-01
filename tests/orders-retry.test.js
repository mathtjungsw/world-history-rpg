import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { books, battles, simulate } from '../tools/simulate.mjs';
import { directOrders } from '../src/battle/discipline.js';
import { rosterOf } from '../src/battle/growth.js';
import { stalled } from '../src/battle/progress.js';

const {trials}=JSON.parse(readFileSync(new URL('../docs/balance/b12/retry.json',import.meta.url),'utf8'));
for (const trial of trials) {
  test('B12 · '+trial.title+' 기존 특수 자동에서 이어받은 추천 편성으로 재도전한다',()=>{
    const steps=battles(books.find(b=>b.id===trial.book));
    const index=steps.findIndex(b=>b.id===trial.id);
    const data=steps[index].battle;
    let roster=trial.before.entry;
    const first=[];
    // 기존의 패배 횟수를 그대로 거친 뒤 자동 판단만 바꾼다.
    for (let n=0;n<=trial.spent+trial.retry.losses;n++) {
      const {state}=simulate(data,roster,undefined,null,240,{
        start(s) {
          s.autoCorps=true;
          s.autoTactics=n>=trial.spent;
          directOrders(s,false);
          if (n===trial.spent) assert.deepEqual(rosterOf(s),trial.retry.entry);
        },
        turn(s) { assert.ok(!stalled(s)); },
        action(s,u,a) {
          if (n===trial.spent && s.turn===1 && s.side===s.sides[0]) first.push([u.id,u.x,u.y,a.name??a.type,a.target??null]);
        },
      });
      roster=rosterOf(state);
      if (n===trial.spent+trial.retry.losses) {
        assert.equal(state.result,'win');
        assert.equal(state.turn,trial.retry.turns);
      } else assert.equal(state.result,'lose');
    }
    assert.deepEqual(first,trial.retry.first);
    assert.deepEqual(trial.later.map(r=>r.id),steps.slice(index+1).map(r=>r.id));
    assert.ok(trial.later.every(r=>r.turns && !r.stop));
  });
}

test('B12 · 풀을 태운 고원에서 책략가가 집중 공격을 피하고 경험치를 이월해 돌파한다',()=>{
  const field=battles(books.find(b=>b.id==='lijingTang')).find(s=>s.id==='ljWest').battle;
  // 첫 장부터 지휘만 켜고 진행한 진입값. 초기 실험에서 이 편성은 102패까지 이어졌다.
  let roster={
    lijingTang:{level:34,exp:210}, lijingTangRelief_lishiji:{level:33,exp:102},
    lijingTangRelief_zhanggongjin:{level:34,exp:60}, lijingTangRelief_lishimin:{level:34,exp:238},
  };
  for (const outcome of ['lose','win']) {
    const {state}=simulate(field,roster,undefined,null,40,{
      start(s) { s.autoTactics=true; directOrders(s,false); },
      turn(s) { assert.ok(!stalled(s)); },
    });
    assert.equal(state.result,outcome);
    if (outcome==='win') assert.equal(state.turn,7);
    roster=rosterOf(state);
  }
});
