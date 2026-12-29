import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { reviewArchive } from '../src/review.js';

const book = id => chronicles.find(b => b.id === id);
const won = (...ids) => Object.fromEntries(ids.map(id => [id,{turns:3,bonus:[]}]));
const ids = chapters => chapters.map(chapter => chapter.id);
const liubang = book('liubang');

test('같은 회차의 현재 장 직전까지만 연다. 승리 결과창과 전투 뒤 장면도 현재 장이다', () => {
  const records = won('feng','dang','gaixia');
  const saved = {step:'feng',records,battle:null};
  for (const change of [{},{battle:{turn:2}},{introduced:'feng'},{aftermath:'feng'}]) {
    assert.deepEqual(ids(reviewArchive(liubang,{...saved,...change})),['youth','uprising']);
  }
  const after = reviewArchive(liubang,{...saved,step:'feng-after'});
  assert.deepEqual(ids(after),['youth','uprising','feng']);
  const read = after.at(-1).read();
  assert.equal(read.battle.title,liubang.steps.find(s=>s.id==='feng').battle.title);
  assert.ok(read.sections.length && read.inquiry?.question);
  for (const state of [null,{step:'unknown',records},{step:'end',battle:{turn:1},records},
    {step:'youth',records:{},again:true}]) {
    assert.deepEqual(reviewArchive(liubang,state),[]);
  }
});

test('보고서가 없는 전투만 빼고 지난 이야기와 다른 정상 전투의 순서를 보존한다', () => {
  for (const turns of [undefined, 0, -1, 2.5, '3', Number.MAX_SAFE_INTEGER+1]) {
    const records = won('dang');
    if (turns !== undefined) records.feng = {turns,bonus:[]};
    const list = reviewArchive(liubang,{step:'feng-again',records});
    const expected=['youth','uprising','feng-after','lbXueStory','lbFirstStory','lbMeet','lbXiaoStory','dang','lbXiaStory','lbSecondStory'];
    assert.deepEqual(ids(list),expected);
    assert.deepEqual(list.map(ch=>ch.index),expected.map(id=>liubang.steps.findIndex(s=>s.id===id)));
    assert.deepEqual(list.find(ch=>ch.id==='dang').report,records.dang);
  }
});

test('예전 완독 저장의 새 장과 보관된 단계는 이어하기와 같은 지점에서 잠근다', () => {
  const old = {step:'end', records:won('yaoguan','pengcheng','gaixia')};
  assert.deepEqual(reviewArchive(liubang,old),[]);
  assert.deepEqual(reviewArchive(liubang,{step:'end',records:{feng:{turns:0,bonus:[]}}}),[]);
  assert.deepEqual(ids(reviewArchive(liubang,{step:'end',records:won('feng')})),['youth','uprising','feng']);
  for (const b of chronicles.filter(one=>one.shelf?.length)) {
    for (const {id,next} of b.shelf) {
      const records = won(id,...b.steps.filter(step=>step.battle).map(step=>step.id));
      const saved = {step:id,battle:{turn:2},records};
      const before = structuredClone(saved);
      const boundary = b.steps.findIndex(step=>step.id===next);
      assert.deepEqual(ids(reviewArchive(b,saved)),ids(b.steps.slice(0,boundary)),b.id+'/'+id);
      assert.deepEqual(saved,before);
    }
  }
});

test('자유 전투와 훈련·재현 보고서는 본편을 열지 않고 같은 ID의 일반 이야기는 읽을 수 있다', () => {
  const saved = {step:'end',records:won('cheonghae','convoy')};
  const b = book('jangbogo');
  assert.deepEqual(reviewArchive({...b,isFree:true},saved),[]);
  const chapter = reviewArchive(b,saved).find(ch=>ch.id==='convoy');
  assert.equal(chapter.report,null);
  assert.equal(chapter.read().battle,undefined);
  assert.equal(chapter.read().sections[0].title,'이야기');
  const training = {id:'training',battle:{training:true}};
  const extra = {...b,steps:[training,...b.exercises,...b.steps]};
  const records = {...saved.records,...won('training')};
  assert.deepEqual(ids(reviewArchive(extra,{step:'end',records})),ids(b.steps));
});

test('이야기 전용 열전은 마지막 줄에서 열던 탐구도 다음 장부터 복습한다', () => {
  const b = book('gimchunchu');
  const here = reviewArchive(b,{step:'ep115x0',records:{}});
  assert.deepEqual(ids(here),['opening']);
  const next = reviewArchive(b,{step:'ep115Rabbit',records:{}});
  const content = next.at(-1).read();
  assert.match(content.inquiry.question,/김유신/);
  assert.equal(content.inquiry.result,null);
  assert.ok(content.sections[0].lines.some(line=>line.voice?.[0]==='회상'));
});

test('복습과 해설 재열람이 저장한 성장·도전·턴 기록을 바꾸지 않는다', () => {
  const saved = {
    step:'feng-after',battle:null,roster:{liubang:{level:8,exp:47}},savedAt:1234,
    records:{feng:{turns:2,bonus:[null,{text:'도전',done:true},{done:false}]}},
  };
  const before = structuredClone(saved);
  const chapter = reviewArchive(liubang,saved).at(-1);
  assert.deepEqual(chapter.report,{turns:2,bonus:[{text:'도전',done:true}]});
  assert.deepEqual(chapter.read(),chapter.read());
  chapter.report.bonus[0].done = false;
  assert.deepEqual(saved,before);
});

test('완독한 모든 열전은 본편 차례를 빠짐없이 한 번씩 열고 보고서를 해당 전투에만 연결한다', t => {
  let stories = 0, battles = 0;
  for (const b of chronicles) {
    const records = won(...b.steps.filter(step=>step.battle).map(step=>step.id));
    const list = reviewArchive(b,{step:'end',records});
    assert.deepEqual(ids(list),ids(b.steps),b.id);
    for (const [index,chapter] of list.entries()) {
      assert.equal(Boolean(chapter.report),Boolean(b.steps[index].battle),b.id+'/'+chapter.id);
      if (chapter.report) battles++;
      else stories++;
    }
  }
  t.diagnostic(chronicles.length+'편 · 이야기 '+stories+'장 · 전투 '+battles+'개');
});
