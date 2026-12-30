import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { inquiryText } from '../src/inquiry.js';
import { reviewArchive } from '../src/review.js';
import { studyCards, studyRound } from '../src/study.js';

const book = id => chronicles.find(b=>b.id===id);
const won = (...ids) => Object.fromEntries(ids.map(id=>[id,{turns:3,bonus:[]}]));
const archive = (b,step,records={}) => reviewArchive(b,{step,records});
const complete = b => archive(b,'end',won(...b.steps.filter(s=>s.battle).map(s=>s.id)));
const topics = cards => cards.filter(c=>c.kind==='inquiry').map(c=>c.chapters[0].id).sort();
const key = card => card.kind+'/'+card.chapters.map(c=>c.id).join('/');
const liu = book('liubang');

test('H19 · 시작 전, 현재 장과 이후 장은 전적이 있어도 문제에 나오지 않는다', ()=>{
  const records = won('feng','dang','gaixia');
  for (const step of ['youth','unknown']) {
    assert.deepEqual(studyCards(liu,archive(liu,step,records)),[]);
  }
  for (const state of [{},{battle:{turn:1}},{aftermath:'feng'}]) {
    const chapters = reviewArchive(liu,{step:'feng',records,...state});
    const cards = studyCards(liu,chapters);
    assert.deepEqual(topics(cards),['uprising','youth']);
    assert.ok(cards.flatMap(c=>c.chapters).every(ch=>ch.index<2));
  }
  assert.deepEqual(studyCards(liu,archive(liu,'end',won('gaixia'))),[]);
  assert.ok(topics(studyCards(liu,archive(liu,'feng-after',records))).includes('feng'));
});

test('H19 · 저장과 필터를 바꿔도 선택한 장 밖의 해설이나 연도를 섞지 않는다', ()=>{
  const auto = complete(liu);
  const manual = archive(liu,'uprising');
  const fights = auto.filter(ch=>ch.report).reverse();
  const stories = auto.filter(ch=>!ch.report);
  for (const rows of [auto,manual,fights,stories,manual]) {
    const cards = studyCards(liu,Object.freeze(rows));
    assert.ok(cards.length);
    for (const c of cards) assert.ok(c.chapters.every(ch=>rows.includes(ch)),key(c));
    if (rows===manual) assert.deepEqual(topics(cards),['youth']);
  }
  assert.deepEqual(studyCards(liu,complete(book('yisunsin'))),[]);
  const row = {...manual[0],read(){ assert.fail('문항을 만들 때 원고를 실행함'); }};
  assert.deepEqual(topics(studyCards(liu,[row,row,{...row,index:1}])),['youth']);
});

test('H19 · 누락되거나 잘못된 승리 기록은 전투 문제와 연도 비교에서 모두 빠진다', ()=>{
  for (const turns of [undefined,0,-1,1.5,'3',Number.MAX_SAFE_INTEGER+1]) {
    const records = won('dang');
    if (turns!==undefined) records.feng = {turns};
    const cards = studyCards(liu,archive(liu,'feng-again',records));
    assert.ok(topics(cards).includes('dang'));
    assert.ok(!cards.some(c=>c.chapters.some(ch=>ch.id==='feng')));
  }
  const fight = archive(liu,'feng-after',won('feng')).at(-1);
  assert.deepEqual(studyCards(liu,[{...fight,report:null}]),[]);
});

test('H19 · 이야기 전용 열전을 지원하고 같은 ID의 본편 이야기와 재현 전투를 구별한다', ()=>{
  const kim = book('gimchunchu');
  assert.deepEqual(studyCards(kim,archive(kim,'ep115x0')),[]);
  const cards = studyCards(kim,archive(kim,'ep115Rabbit'));
  assert.deepEqual(topics(cards),['ep115x0']);
  assert.match(cards.find(c=>c.kind==='inquiry').question,/김유신/);
  const jang = book('jangbogo');
  const story = archive(jang,'end',won('convoy','cheonghae')).find(ch=>ch.id==='convoy');
  assert.equal(story.report,null);
  const [card] = studyCards(jang,[story]);
  assert.equal(card.question,story.read().inquiry.question);
  assert.deepEqual(studyCards({...jang,isFree:true},[story]),[]);
});

test('H19 · 전 열전 완독 시 원래의 질문, 선택별 해설, 근거와 해당 장이 일치한다', t=>{
  let battles = 0, stories = 0, pairs = 0, chapters = 0;
  for (const b of chronicles) {
    const rows = complete(b);
    chapters += rows.length;
    const cards = studyCards(b,rows);
    const expected = rows.filter(ch=>inquiryText(b,b.steps[ch.index])).map(ch=>ch.id).sort();
    assert.ok(expected.length,b.id);
    assert.deepEqual(topics(cards),expected,b.id);
    assert.equal(new Set(cards.map(key)).size,cards.length,b.id);
    for (const card of cards) {
      const label = b.id+'/'+key(card);
      assert.ok(card.chapters.every(ch=>rows.includes(ch)),label);
      assert.ok(card.question.trim(),label);
      assert.ok([0,1].includes(card.stronger),label);
      assert.equal(card.choices.length,2,label);
      assert.notEqual(card.choices[0][0].trim(),card.choices[1][0].trim(),label);
      for (const [text,note] of card.choices) assert.ok(text.trim() && note.trim(),label);
      assert.ok(card.sources.length,label);
      for (const [name,url] of card.sources) {
        assert.ok(name.trim(),label);
        assert.equal(new URL(url).protocol,'https:',label);
      }
      if (card.kind==='order') {
        assert.equal(card.chapters.length,2,label);
        pairs++;
        continue;
      }
      assert.equal(card.kind,'inquiry',label);
      assert.equal(card.chapters.length,1,label);
      const [ch] = card.chapters;
      const q = inquiryText(b,b.steps[ch.index]);
      for (const field of ['question','choices','stronger','sources']) {
        assert.deepEqual(card[field],q[field],label+'/'+field);
      }
      if (ch.report) battles++;
      else stories++;
    }
  }
  assert.ok(pairs>0);
  t.diagnostic(chronicles.length+'편 · '+chapters+'장 · 탐구 '+(stories+battles)+'개(이야기 '+stories+'개, 전투 '+battles+'개) · 순서 '+pairs+'개');
});

test('H19 · 한 번에 다섯 문제까지 중복 없이 뽑고 보기를 섞어도 근거와 정답, 저장은 유지한다', ()=>{
  const saved = {step:'feng-again',records:won('feng','lbXue','lbFirst','lbXiao','dang'),
    roster:{liubang:{level:8,exp:47}},savedAt:1234};
  const original = structuredClone(saved);
  const cards = studyCards(liu,reviewArchive(liu,saved));
  const snapshot = list => list.map(c=>[key(c),c.question,c.choices,c.stronger,c.sources]);
  const before = structuredClone(snapshot(cards));
  assert.ok(cards.length>5);
  const positions = new Set();
  for (const value of [0,0.99999]) {
    for (const pool of [[],cards.slice(0,1),cards.slice(0,3),cards]) {
      const round = studyRound(Object.freeze(pool),()=>value);
      assert.equal(round.length,Math.min(pool.length,5));
      assert.equal(new Set(round.map(key)).size,round.length);
      assert.deepEqual(new Set(round.map(c=>c.kind)),new Set(pool.map(c=>c.kind)));
      if (pool.length===1) positions.add(round[0].stronger);
      for (const c of round) {
        const source = pool.find(s=>key(c)===key(s));
        assert.ok(source);
        assert.equal(c.question,source.question);
        assert.deepEqual(c.choices[c.stronger],source.choices[source.stronger]);
        assert.deepEqual(c.choices[1-c.stronger],source.choices[1-source.stronger]);
        assert.deepEqual(c.sources,source.sources);
      }
    }
  }
  assert.equal(positions.size,2);
  assert.deepEqual(snapshot(cards),before);
  assert.deepEqual(saved,original);
});
