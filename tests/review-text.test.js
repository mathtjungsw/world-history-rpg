import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { reviewSections } from '../src/review-text.js';

const lookup = (id,sid) => {
  const book = chronicles.find(item=>item.id===id);
  return [book,book.steps.find(item=>item.id===sid)];
};

test('본편 모든 이야기와 전투의 복습 원고에 표식과 선택별 대사가 남고 재현 전투는 빠진다', () => {
  for (const book of chronicles) {
    const records = {};
    for (const step of book.steps) {
      const label = book.id+'/'+step.id;
      if (step.battle) {
        const last = step.battle.turns.at(-1).turn;
        records[step.id] = {turns:last,bonus:[]};
      }
      const sections = reviewSections(book,step,records);
      assert.ok(sections.length,label);
      for (const {title,lines} of sections) {
        assert.ok(title && lines.length,label);
        for (const line of lines) {
          assert.ok(line.text && line.from?.length,label);
          assert.ok(!line.effects,label);
          for (const {text,reply} of line.choices ?? []) {
            assert.ok(text && reply?.length && reply.every(r=>r.text && r.from?.length),label);
          }
        }
      }
    }
    for (const exercise of book.exercises ?? []) {
      assert.deepEqual(reviewSections(book,exercise,{[exercise.id]:{turns:5}}),[]);
    }
  }
});

test('연결 대사를 앞에 한 번만 보이고 턴 조작 안내는 빼며 선택별 답변과 전투 뒤 장면을 보존한다', () => {
  const [book,step] = lookup('liubang','feng-again');
  const before = structuredClone(step.battle.turns);
  const records = Object.freeze({[step.id]:Object.freeze({turns:5})});
  const sections = reviewSections(book,step,records);
  assert.deepEqual(sections.map(s=>s.title),['출전 전','3턴','전투 뒤']);
  assert.ok(sections[0].lines.some(l=>l.choices?.length===2));
  const lines = sections.flatMap(s=>s.lines);
  assert.equal(lines.filter(l=>l.text===before[0].talk[0].text).length,1);
  assert.ok(!lines.some(l=>l.from[0]==='안내'));
  assert.deepEqual(step.battle.turns,before);
  assert.deepEqual(reviewSections(book,step,records),sections);
  assert.deepEqual(reviewSections(book,step,{}),[]);
  assert.deepEqual(reviewSections({...book,isFree:true},step,records),[]);
});

test('빠른 승리 이후는 보충 기록으로 분리하고 방어 임무 종료 턴의 각색 대사·효과를 재생하지 않는다', () => {
  const [book,step] = lookup('caesar','pharsalus');
  const sections = reviewSections(book,step,{pharsalus:{turns:3}});
  const missed = sections.find(s=>s.title==='지나친 기록');
  assert.deepEqual(missed.lines.map(l=>l.from[1]),['4턴','6턴']);
  assert.ok(!sections.some(s=>s.title==='4턴' || s.title==='6턴'));
  const defense = {id:'defense',battle:{win:[{type:'after',turn:3}],turns:[
    {turn:4,talk:[{by:'a',text:'사라질 대사',from:['각색']},{text:'보충 해설',from:['해설']}],
      get effects() { throw new Error('효과 접근'); }}
  ]}};
  const result = reviewSections({id:'test',steps:[defense]},defense,{defense:{turns:4}});
  assert.deepEqual(result.flatMap(s=>s.lines.map(l=>l.text)),['보충 해설']);
});

test('함수형 결말은 해당 전적에 맞춰 다시 읽고 구판에서 도전 목록이 빠져도 열린다', () => {
  const [book,step] = lookup('liubang','epilogue');
  const read = report => reviewSections(book,step,{pengcheng:report})[0].lines.map(l=>l.text).join('\n');
  const rescued = read({turns:3,bonus:[{done:true,text:'구출'}]});
  assert.match(rescued,/두 분을 태운/);
  assert.match(rescued,/팽성 탈출.*구출 달성/);
  assert.match(read({turns:3,bonus:[]}),/두 분을 놓쳤지만/);
  assert.match(read({turns:3}),/팽성 탈출/);
});
