import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { outcomes } from '../data/history/outcomes.js';
import { victoryHistory, missedRecords } from '../src/history-outcome.js';
import { interlude } from '../src/interlude.js';
import { heldTurns, outcomeOf, describeReport } from '../src/battle/events.js';

const book = id => chronicles.find(b=>b.id===id);
const chapter = (id,key) => book(id).steps.find(s=>s.id===key);
const result = (id,key,turns) => victoryHistory(book(id),chapter(id,key),{turns});

test('버티기 완료 턴과 다음 아군 턴의 승리 판정을 구분하고 조기 승리와 전용 결말은 보존한다', () => {
  const battle = chapter('gwakjaeu','ep138Jangmun').battle;
  const report = Object.freeze({ turns:5, bonus:[] });
  assert.equal(heldTurns(battle,5),4);
  assert.equal(outcomeOf(battle,5,true),'4턴 버티기 성공');
  assert.match(describeReport(battle,report),/4턴 버티기 성공/);
  assert.equal(report.turns,5);
  assert.equal(heldTurns(battle,3),undefined);
  assert.equal(outcomeOf(battle,3,true),'3턴 만에 지켜 냄');
  const plain = {win:battle.win};
  assert.equal(outcomeOf(plain,5,true),'4턴 버티기 성공');
  assert.equal(outcomeOf(plain,3,true),'3턴 만에 목표 달성');
  assert.equal(outcomeOf({...plain,victory:{report:'포위에서 벗어남'}},5),'포위에서 벗어남');
});

test('결과와 영향은 본편 전투에만 연결하고 출처를 남긴다', () => {
  for (const [key,entry] of Object.entries(outcomes)) {
    const [id,step] = key.split('/');
    assert.ok(chapter(id,step)?.battle,key);
    const [what,impact,[name,url]] = entry;
    assert.ok(what && impact && what!==impact && name,key);
    assert.equal(new URL(url).protocol,'https:',key);
    assert.equal(result(id,step,10).outcome,entry,key);
    assert.equal(victoryHistory(book(id),chapter(id,step),null),null);
  }
  for (const id of ['yisunsin','yungwan','ansiLord','gyebaek','sinrip','liubang','piye','ahmoseI','cuauhtemoc','cortesC5']) {
    for (const s of book(id).steps.filter(s=>s.battle))
      assert.ok(outcomes[id+'/'+s.id],id+'/'+s.id);
  }
});

test('파르살루스 3턴 승리로 못 본 4·6턴을 출처와 함께 제공하고 효과와 승리 기록을 건드리지 않는다', () => {
  const b = book('caesar');
  const step = chapter(b.id,'pharsalus');
  const original = structuredClone(step.battle.turns);
  const report = Object.freeze({turns:3,bonus:Object.freeze([])});
  const notes = victoryHistory(b,step,report);
  assert.match(notes.outcome[0],/보병/);
  assert.match(notes.outcome[1],/무기/);
  assert.deepEqual(notes.missed.map(l=>l.turn),[4,6]);
  assert.ok(notes.missed.every(l=>l.from[1] && !l.effects && !l.by));
  assert.deepEqual(result('caesar','pharsalus',4).missed.map(l=>l.turn),[6]);
  assert.deepEqual(result('caesar','pharsalus',6).missed,[]);
  assert.deepEqual(victoryHistory(b,step,report),notes);
  assert.deepEqual(step.battle.turns,original);
});

test('국지적 목표를 달성해도 패전·철수를 보여주며 다른 시점과 후속 전투를 구분한다', () => {
  assert.match(result('caocao','chibi',3).outcome[0],/패했다/);
  assert.notEqual(result('liubei','redCliff',3).outcome[0], result('caocao','chibi',3).outcome[0]);
  assert.match(result('liubang','guling',8).outcome[0],/패했다/);
  assert.match(result('cuauhtemoc','ep179x3',2).outcome[0],/각색/);
  const recap = result('caocao','chibi',3).missed;
  assert.ok(recap.length);
  const bridge = interlude('caocao',chapter('caocao','chibi'),chapter('caocao','huarong'),{});
  assert.ok(!bridge.lines.some(l=>recap.some(r=>r.text===l.text)));
});

test('이미 나온 해설과 대사·안내·선택·소설·각색·전승을 건너뛰고 방어 성공 직후의 미개시 턴만 포함한다', () => {
  const line = (kind,text) => ({text,from:[kind,'자료']});
  const same = line('기록','같은 줄');
  const data = { win:[{type:'after',turn:3}], turns:[
    {turn:1,talk:[same]},
    {turn:4,talk:[same, line('이설','가'), line('해설','나'), {...same,text:'대사',by:'a'},
      {...same,text:'선택',choices:[]}, ...['소설','각색','전승','안내'].map(kind=>line(kind,kind))],
      get effects() { throw Error('결과 화면에서 턴 효과를 읽음'); }}
  ]};
  assert.deepEqual(missedRecords(data,4).map(l=>l.text),['가','나']);
  assert.deepEqual(missedRecords({...data,win:[]},4),[]);
  for (const n of [undefined,-1,0,'3',NaN]) assert.deepEqual(missedRecords(data,n),[]);
});

test('본편 전체에서 모든 턴을 경계로 이미 본 기록을 거르고 별도 재현에는 역사 결과를 붙이지 않는다', () => {
  for (const b of chronicles) {
    for (const s of b.exercises ?? []) assert.deepEqual(victoryHistory(b,s,{turns:1}),{reenactment:true});
    for (const s of b.steps.filter(s=>s.battle)) {
      const d = s.battle;
      for (const n of new Set([1,...d.turns.map(t=>t.turn)])) {
        const shown = missedRecords(d,n);
        assert.equal(new Set(shown.map(l=>l.text)).size,shown.length);
        for (const [i,l] of shown.entries()) {
          assert.ok(l.turn>n || (l.turn===n && d.win.some(g=>g.type==='after' && g.turn+1===n)),s.id);
          assert.ok(!i || shown[i-1].turn <= l.turn);
          assert.ok(l.from[1] && l.text && !l.effects);
        }
      }
    }
  }
  assert.equal(victoryHistory(book('caesar'),{battle:{training:true}},{turns:1}),null);
});
