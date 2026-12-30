// H20 · 진행·복습·완독의 연결을 확인하고 편 번호순으로 표를 재생성한다.
// npm test·전투 모의전·브라우저 검사는 별도로 실행한다.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { chronicles } from '../data/chronicles.js';
import { lives } from '../data/history/lives.js';
import { createCollection } from '../src/collection.js';
import { reviewArchive } from '../src/review.js';
import { createSave, SLOTS } from '../src/save.js';
import { studyCards } from '../src/study.js';
import { overview } from '../src/ui/library.js';
import { lifeRecord } from '../src/ui/life-record.js';

const args = process.argv.slice(2);
assert.ok(!args.length || (args.length===1 && args[0]==='--write'),'node tools/check-h20.mjs [--write]');
const docs = new URL('../docs/',import.meta.url);
const files = new Set(readdirSync(docs));
const lines = file=>readFileSync(new URL(file,docs),'utf8').split(/\r?\n/);
const good = value=>typeof value==='string' && value.trim().length>0;
const reference = pair=>good(pair?.[0]) && URL.canParse(pair[1]) && pair[1].startsWith('https://');

// 4단계 표는 첫 열이 묶음 번호, 4.5단계 표는 첫 열이 편 번호다.
const reviews = new Map();
for (const row of lines('history-review.md').filter(row=>/^\|\d+\|/.test(row))) {
  const cells = row.slice(1,-1).split('|');
  if (cells.length===9) cells.shift();
  const [n,name,fights,...rest] = cells;
  assert.ok(cells.length===8 && rest.slice(0,4).every(state=>state==='완료'),row);
  const file = rest.at(-1).match(/\]\(([^)]+\.md)\)/)?.[1];
  assert.ok(files.has(file) && !reviews.has(+n),row);
  reviews.set(+n,{file,name,fights:+fights});
}
assert.equal(reviews.size,chronicles.length,'기존 검수표의 편수');
const newer = new Map();
for (const row of lines('history-45-7.md')) {
  const hit = row.match(/^\|(\d+) \[([^\]]+)\]\(([^)]+)\)\|(\d+)\|(\d+)\|(\d+)\|(\d+)\|/);
  if (!hit) continue;
  const [,n,name,file,total,fights,replays,other] = hit;
  assert.ok(!newer.has(+n) && Number(total)===Number(fights)+Number(replays)+Number(other),row);
  newer.set(+n,{file,name,fights:+fights,replays:+replays});
}
assert.equal(newer.size,35,'4.5단계 35편 최종 대조표');

function inspect(book,idx) {
  const n = idx+1;
  const {id,name,steps,exercises=[]} = book;
  const label = n+'편 '+name;
  const fights = steps.filter(s=>s.battle);
  const file = (id==='hashiba'?'hideyoshi':id)+'.md';
  const oldName = id==='seleukos'?'셀레우코스 1세':name;
  assert.deepEqual(reviews.get(n),{file,name:oldName,fights:fights.length},label+' 검수표');
  if (n>=183 && n<=217) {
    assert.deepEqual(newer.get(n),{file,name,fights:fights.length,replays:exercises.length},label+' 4.5단계');
  }
  const ids = new Set(steps.map(s=>s.id));
  assert.equal(ids.size,steps.length,label+' 장 ID');
  const last = steps.at(-1);
  assert.ok(last.lines && !last.battle,label+' 결말');
  for (const replay of exercises) {
    const main = steps.find(s=>s.id===replay.id);
    assert.ok(replay.battle && main?.lines && !main.battle,label+' 재현 '+replay.id);
  }

  // 한 편씩 임시 저장소를 만들고, 출제·열람이 다른 칸이나 영입 명단에 쓰지 않는지 확인한다.
  const data = new Map();
  const storage = {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  const save = createSave(storage,book.saveKey);
  const collection = createCollection(storage,[id]);
  const records = {};
  assert.equal(lifeRecord(book,false),null,label+' 영입 전 해설');
  for (const [index,step] of steps.entries()) {
    const past = reviewArchive(book,{step:step.id,records,battle:null});
    assert.equal(past.length,index,label+' 진행 경계 '+step.id);
    assert.ok(past.every((ch,i)=>ch.index===i && ch.id===steps[i].id),label+' 지난 장 순서 '+step.id);
    if (step.battle) records[step.id] = {turns:3,bonus:[]};
  }
  assert.ok(save.store({step:steps[0].id,battle:null,records:{}},SLOTS[0]),label+' 수동 저장');
  assert.ok(save.store({step:'end',battle:null,records}),label+' 완독 저장');
  const full = save.load(), start = save.load(SLOTS[0]);
  assert.deepEqual(full.records,records,label+' 자동 저장 복원');
  assert.equal(reviewArchive(book,start).length,0,label+' 첫 장 저장');
  assert.equal(overview(book,start,false).status,'진행 중',label+' 시작');
  collection.add(id);
  const owner = collection.all()[id];
  assert.deepEqual(owner,{level:1,exp:0},label+' 영입 초기값');
  assert.equal(overview(book,full,owner).status,'완료',label+' 완독');
  const snapshot = structuredClone(data);
  const chapters = reviewArchive(book,full);
  assert.equal(chapters.length,steps.length,label+' 복습');
  const life = lives[id];
  assert.ok(lifeRecord(book,owner) && life.sources.length && life.sources.every(reference),label+' 완독 해설');
  for (const tie of life.ties) assert.ok(ids.has(tie[2]),label+' 관계 '+tie[2]);

  let events=0, results=0, moments=0, inquiries=0, battleTopics=0;
  for (const [i,chapter] of chapters.entries()) {
    const step = steps[i], key = id+'/'+step.id;
    assert.ok(chapter.id===step.id && !!chapter.report===!!step.battle,key+' 복습 장 구분');
    const {sections,inquiry,outcome} = chapter.read();
    assert.ok(sections.some(part=>part.lines.some(line=>good(line.text))),key+' 복습 본문');
    if (chapter.moment) {
      assert.ok(reference(chapter.moment.source),key+' 시점 자료');
      moments++;
    }
    if (inquiry) inquiries++;
    if (!step.battle) continue;
    assert.ok(chapter.moment && good(outcome?.[0]) && good(outcome[1]) && reference(outcome[2]),key+' 결과·영향·근거');
    assert.ok(sections.some(part=>part.title==='전투 뒤' && part.lines.length),key+' 전투 뒤 장면');
    results++;
    if (inquiry) battleTopics++;
    for (const turn of step.battle.turns??[]) {
      if (!turn.title && !turn.detail && !turn.source) continue;
      assert.ok(good(turn.title) && good(turn.detail) && reference(turn.source) &&
        turn.talk?.some(line=>good(line.text)) && turn.effects?.length,key+' 전황 설명·근거·효과');
      events++;
    }
  }
  assert.ok(!fights.length || events>0,label+' 전황');
  assert.equal(battleTopics,fights.length,label+' 전투 탐구');
  const cards = studyCards(book,chapters);
  const orders = cards.filter(c=>c.kind==='order').length;
  assert.equal(cards.length-orders,inquiries,label+' 자율 복습 탐구');
  assert.deepEqual(data,snapshot,label+' 저장 변경');
  assert.deepEqual(save.load(),full,label+' 자동 저장 변경');
  assert.deepEqual(save.load(SLOTS[0]),start,label+' 수동 저장 변경');
  return {n,name,file,stories:steps.length-fights.length,fights:fights.length,replays:exercises.length,
    events,results,moments,inquiries,orders,ties:life.ties.length,read:chapters.length,
    dynamic:typeof last.lines==='function',shelf:book.shelf?.length??0};
}

const all = chronicles.map(inspect);
const total = key=>all.reduce((sum,row)=>sum+row[key],0);
const number = n=>n.toLocaleString('ko-KR');
const count = key=>number(total(key));
const names = rows=>rows.map(r=>r.name).join('·');
const stories = all.filter(r=>!r.fights);
const replayBooks = all.filter(r=>r.replays);
const orderBooks = all.filter(r=>r.orders);
const report = [
  '# H20 · ' + all.length + '편의 본편과 복습 연결 검수표',
  '',
  '[전체 계획](history-remaster.md) · [개별 근거와 보류 사유](history-review.md) · [4.5단계 최종 대조](history-45-7.md) · [검사 도구](../tools/check-h20.mjs)',
  '',
  '게임의 편 번호순이다. 인물 이름을 누르면 해당 열전의 조사 기록이 열린다. 본편 전투는 한 전투의 여러 국면을 나눌 수 있으므로 역사상 독립된 교전 수와 다르다.',
  '',
  '## 숫자를 읽는 법',
  '',
  '|항목|합계|확인한 범위|',
  '|---|---:|---|',
  '|이야기|'+count('stories')+'장|대화와 결말이 담긴 본편 장이다. 별도 전투 없이 이야기로만 진행하는 '+stories.length+'편도 포함한다.|',
  '|본편|'+count('fights')+'전|전투가 있는 '+(all.length-stories.length)+'편의 본편 임무다.|',
  '|재현|'+count('replays')+'전|'+replayBooks.length+'편에서 본편의 같은 ID가 이야기로 남아 있다. 재현 전투를 끝내지 않아도 완독할 수 있다.|',
  '|시점|'+count('moments')+'장|시기와 장소의 자료가 연결된 장이다. 추정과 미상도 포함한다. 이야기 '+number(total('read')-total('moments'))+'장에는 별도 시점 자료가 없다.|',
  '|결과|'+count('results')+'전|실제 역사 속 결과·영향·출처와 전투 뒤 장면이 모두 있는 본편 전투다.|',
  '|전황|'+count('events')+'건|본편 전투 중 제목·상황 설명·대사·근거 자료·효과가 함께 있는 턴을 센다. 일반 턴 대사는 제외한다.|',
  '|관계|'+count('ties')+'건|완독 해설의 인물 관계가 연결된 본편 장을 찾았다. 한 장에 여러 관계가 있을 수 있다.|',
  '|탐구|'+count('inquiries')+'개|이야기 '+number(total('inquiries')-total('fights'))+'개와 본편 전투 '+count('fights')+'개를 포함한 [역사 탐구](history-h8.md) 문항이다.|',
  '|순서|'+count('orders')+'개|완독 후 전체 목록에서 [자율 복습](history-h19.md)으로 비교할 수 있는 사건 쌍이다. '+orderBooks.length+'편에 해당하며 선택한 저장과 필터에 따라 바뀐다.|',
  '|복습|'+count('read')+'장|임시 완독 기록에서 다시 읽을 수 있는 본편 장이다. 이야기와 본편 전투의 합이다.|',
  '',
  '## 구별해서 확인한 경우',
  '',
  '- 이야기 전용은 '+names(stories)+'다. 이 중 '+names(stories.filter(r=>r.replays))+' 편에만 별도 재현이 있다.',
  '- 본편 마지막 장은 모두 이야기다. '+names(all.filter(r=>r.dynamic))+' 편은 전적에 따라 원고가 달라져 모의 기록 한 가지로 읽었다.',
  '- 예전 저장을 이어 주는 보관 단계 '+count('shelf')+'개는 본편과 재현에서 모두 뺐다. 셀레우코스는 기존 검수표의 셀레우코스 1세와 같은 인물이다.',
  '- 이야기 전용 편에는 본편 초빙 전장이 없다. 다른 열전에서 초빙할 때는 이미 양군에 있거나 기본 후보인 장수를 중복으로 추가하지 않는다. 초빙 편성은 [별도 검사](../tools/check-books.mjs)에서 전장마다 최대 4명을 표본으로 확인한다.',
  '',
  '## 확인 방식과 한계',
  '',
  '각 장의 시작 시점에 지금까지 끝낸 장만 복습되는지 검사했다. 전투마다 3턴짜리 모의 승리 기록을 넣어 첫 장 수동 저장과 완독 자동 저장을 분리하고, 주인공 영입 후 지난 장을 읽고 문제 목록을 만들어도 저장과 영입 정보가 그대로인지 대조했다. 영입 전 해설 잠금과 영입 직후의 레벨·경험치도 확인했다.',
  '',
  '자료는 연결과 주소 형식을 검사했다. 원문 재열람, 실제 전투 승리, 결말의 모든 분기, 모든 초빙 조합과 실물 휴대폰 조작은 이 표의 검사 범위에 포함되지 않는다.',
  '',
  '저장소에서 `node tools/check-h20.mjs`로 현재 자료와 표의 일치를 확인한다. 변경할 때는 기존 검수표부터 갱신한 뒤 `node tools/check-h20.mjs --write`로 이 표를 다시 만든다.',
];
for (let i=0;i<all.length;i+=20) {
  report.push('','## '+(i+1)+'~'+Math.min(i+20,all.length)+'편','',
    '|편|인물|이야기|본편|재현|시점|결과|전황|관계|탐구|순서|복습|',
    '|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const r of all.slice(i,i+20)) {
    const values = [r.n,'['+r.name+']('+r.file+')',r.stories,r.fights,r.replays,r.moments,
      r.results,r.events,r.ties,r.inquiries,r.orders,r.read];
    report.push('|'+values.join('|')+'|');
  }
}

const target = new URL('history-h20-books.md',docs);
const output = report.join('\n')+'\n';
if (args.includes('--write')) writeFileSync(target,output,'utf8');
assert.ok(readFileSync(target,'utf8').replace(/\r\n/g,'\n')===output,
  'H20 표가 현재 데이터와 다릅니다. 원인을 확인한 뒤 node tools/check-h20.mjs --write로 갱신하세요.');
console.log({books:all.length,storyOnly:stories.length,replayBooks:replayBooks.length,orderBooks:orderBooks.length,
  ...Object.fromEntries(['stories','fights','replays','shelf','moments','results','events','ties','inquiries','orders','read']
    .map(key=>[key,total(key)]))});
