import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { lives } from '../data/history/lives.js';
import { createAlbum } from '../src/album.js';
import { createVault } from '../src/backup.js';
import { createCollection } from '../src/collection.js';
import { createSave, resumeBattle } from '../src/save.js';
import { asMine, joinedRoster, pickedIn } from '../src/battle/muster.js';
import { createBattle } from '../src/battle/state.js';
import { describeReport, startEvents } from '../src/battle/events.js';
import { victoryHistory } from '../src/history-outcome.js';
import { reviewArchive } from '../src/review.js';
import { studyCards, studyRound } from '../src/study.js';
import { relatedChapters, viewpointFor, viewsForBook } from '../src/viewpoints.js';
import { comparisonProfile, peers, sharedYears } from '../src/contemporaries.js';
import { createConnections } from '../src/ui/viewpoints.js';
import { lifeRecord } from '../src/ui/life-record.js';
import { overview } from '../src/ui/library.js';

// 브라우저 저장소만 메모리로 바꾸고 실제 저장·영입·도감·백업 경로를 거친다.
function fixture(book) {
  const entries = new Map();
  const raw = {
    writes:0,
    getItem:key=>entries.get(key) ?? null,
    setItem(key,text) { this.writes++; entries.set(key,text); },
    removeItem(key) { this.writes++; entries.delete(key); }
  };
  const vault = createVault(raw,[book]);
  const save = createSave(vault.storage,book.saveKey);
  const free = createSave(vault.storage,book.saveKey+'-free');
  return { raw,vault,save,free };
}

// 모의 승리 보고서는 복습 경계와 함수형 결말 검사용이다. 승률이나 자동전투 결과가 아니다.
function reports(steps,done) {
  return Object.fromEntries(steps.filter(s=>s.battle).map(({id,battle},i)=>[id,{
    turns:1+i%5, bonus:(battle.bonus ?? []).map(({text})=>({text,done}))
  }]));
}

test('H20 · 자동·수동·자유 전투를 함께 복원해도 인물 관계와 자율 복습은 선택한 칸에서만 열린다', async t=>{
  let storyOnly=0, scenes=0, endings=0, dynamic=0, cards=0;
  const profiles = chronicles.map(comparisonProfile);
  for (const profile of profiles) {
    const book = profile.book;
    const { id,steps,exercises=[] } = book;
    const { raw,vault,save,free } = fixture(book);
    const list = createCollection(vault.storage,[id]);
    const album = createAlbum(vault.storage);
    const last = steps.at(-1);
    const fights = steps.filter(s=>s.battle);
    if (!fights.length) storyOnly++;
    const done = { step:'end', battle:null, records:reports(steps,true), roster:{[id]:{level:18,exp:30}} };
    const pending = { ...done, step:last.id, records:reports(steps,false) };
    assert.ok(save.store(pending,1),id);
    assert.ok(free.store({step:'list', battle:null, records:reports(exercises,false), roster:{}}),id);
    const live = { ...book,save,progress:save.load(1) };
    const links = createConnections([live],{},b=>reviewArchive(b,b.save.load()));
    // 수동 칸에 마지막 장까지 와도 자동 저장에 지나온 장은 없고, 주인공은 아직 미영입이다.
    assert.equal(links.ties(live).size,0,id);
    assert.equal(lifeRecord(live,list.all()[id],links),null,id);
    assert.equal(overview(live,live.progress,list.all()[id]).status,'진행 중',id);
    const beforeEnd = reviewArchive(live,live.progress);
    assert.ok(studyCards(live,beforeEnd).every(card=>card.chapters.every(ch=>ch.id!==last.id)),id);
    assert.ok(!beforeEnd.some(ch=>ch.id===last.id),id);
    assert.deepEqual(list.all(),{},id);

    // 완독 후 영입한 장수는 본편 원래 편성의 레벨과 독립적으로 성장한다.
    assert.ok(save.store(done),id);
    list.add(id);
    assert.deepEqual(list.all()[id],{level:1,exp:0},id);
    list.grow({[id]:{level:4,exp:42}});
    album.hear(live,steps);
    const snapshot = vault.snapshot(), writes = raw.writes;
    const saved = save.load(), before = structuredClone(live.progress);
    const archive = reviewArchive(live,saved);
    assert.equal(archive.length,steps.length,id);
    assert.equal(overview(live,saved,list.all()[id]).status,'완료',id);
    assert.equal(lifeRecord(live,list.all()[id],links)?.label,'완독 해설',id);
    const unlocked = links.ties(live);
    const tied = new Set(lives[id].ties.map(([, ,scene])=>scene));
    for (const scene of tied) assert.ok(unlocked.has(scene),id+'/'+scene);

    for (const event of viewsForBook(live)) {
      const person = event.people.find(p=>p.book===id);
      for (const ch of relatedChapters(person,archive)) {
        assert.equal(viewpointFor(live,steps[ch.index]),event,id);
        assert.ok(ch.read().sections.length,id+'/'+ch.id);
        scenes++;
      }
    }
    const learn = studyCards(live,archive);
    // 진행 중인 한 칸의 활동 비교가 다른 저장의 전적이나 열람 범위를 바꾸지 않는다.
    const active = comparisonProfile(live);
    assert.deepEqual(active.activity,profile.activity,id);
    for (const other of peers(profiles,active)) {
      for (const year of sharedYears(active,other)) {
        assert.ok(active.activity.some(a=>a.year===year && !a.approximate),id);
      }
    }
    assert.deepEqual(reviewArchive(live,live.progress).map(ch=>ch.id),beforeEnd.map(ch=>ch.id),id);
    // 보기 순서를 섞은 뒤 문제에서 다시 연 장도 원래 승리 보고서와 같은 근거를 읽는다.
    for (const card of studyRound(learn,()=>0)) {
      for (const ch of card.chapters) {
        assert.ok(ch.read().sections.length,id+'/'+ch.id);
        if (ch.report) assert.deepEqual(ch.report,done.records[ch.id],id+'/'+ch.id);
      }
    }
    cards+=learn.length;
    const summary = fights.map(s=>describeReport(s.battle,done.records[s.id]));
    const expected = typeof last.lines==='function' ? last.lines(done.records,summary) : last.lines;
    assert.ok(expected?.length,id);
    assert.deepEqual(archive.at(-1).read().sections[0].lines,expected,id);
    endings++;
    if (typeof last.lines==='function') dynamic++;

    assert.deepEqual(live.progress,before,id);
    assert.deepEqual(saved,JSON.parse(snapshot.entries[book.saveKey]),id);
    assert.deepEqual(vault.snapshot().entries,snapshot.entries,id);
    assert.equal(raw.writes,writes,id);
    assert.equal(vault.dirty(),false,id);
    const copy = fixture(book);
    copy.vault.restore(await copy.vault.unpack(await vault.pack(snapshot)),copy.vault.snapshot());
    assert.deepEqual(copy.vault.snapshot().entries,snapshot.entries,id);
    assert.deepEqual(copy.save.load(1),before,id);
    assert.deepEqual(createCollection(copy.vault.storage,[id]).all()[id],{level:4,exp:42},id);
    assert.deepEqual(createAlbum(copy.vault.storage).heard(),album.heard(),id);
    assert.deepEqual(reviewArchive(book,copy.save.load()).at(-1).read().sections[0].lines,expected,id);
  }
  t.diagnostic('완독·복원 '+endings+'편 · 함수형 결말 '+dynamic+'편 · 이야기 전용 '+storyOnly+'편 · 같은 사건 '+scenes+'장 · 복습 '+cards+'문항');
});

test('H20 · 모든 본편과 재현의 첫 턴을 저장하고 복습한 뒤에도 실제 재개 상태가 같다', t=>{
  let fights=0, replays=0;
  for (const book of chronicles) {
    const { raw,save,free } = fixture(book);
    const wins = reports(book.steps,true), records = {};
    const exercises = book.exercises ?? [];
    const side = { ...book, isFree:true, steps:exercises };
    let roster={}, completed;
    for (const step of [...book.steps.filter(s=>s.battle),...exercises]) {
      const replay = exercises.includes(step);
      if (replay && !completed) {
        assert.ok(save.store({step:'end',battle:null,roster,records}),book.id);
        completed = save.load();
      }
      const data = replay ? asMine(step.battle,book.id) : step.battle;
      const key = book.id+'/'+step.id;
      const target = replay ? free : save;
      roster = joinedRoster(data,officers,replay ? {} : roster);
      const state = createBattle(data,officers,roster);
      startEvents(state,data);
      const saved = {step:step.id,battle:state,roster,records};
      assert.ok(target.store(saved),key);
      const current = target.load();
      const writes = raw.writes;
      const chapters = reviewArchive(replay?side:book,current);
      if (replay) {
        assert.deepEqual(chapters,[],key);
        assert.deepEqual(victoryHistory(side,step,{turns:2}),{reenactment:true},key);
        assert.equal(viewpointFor(side,step),null,key);
        assert.equal(comparisonProfile(side),null,key);
        assert.deepEqual(save.load(),completed,key);
        const same = reviewArchive(book,completed).find(ch=>ch.id===step.id);
        assert.ok(same && !same.report && !same.read().battle,key);
        replays++;
      } else {
        assert.equal(chapters.length,book.steps.indexOf(step),key);
        const prior = chapters.at(-1);
        if (prior) {
          const material = prior.read();
          const [card] = studyCards(book,[prior]);
          if (card) assert.equal(card.question,material.inquiry?.question,key);
        }
        fights++;
      }
      assert.equal(raw.writes,writes,key);
      const picked = pickedIn(data,officers,current.battle);
      const resumed = resumeBattle(current.battle,data,officers,current.roster,picked);
      assert.ok(resumed,key);
      const stored = target.load();
      assert.deepEqual(current,stored,key);
      assert.deepEqual(JSON.parse(JSON.stringify(resumed)),stored.battle,key);
      if (!replay) records[step.id] = wins[step.id];
    }
  }
  t.diagnostic('첫 턴 재개 · 본편 '+fights+'전 · 별도 재현 '+replays+'전');
});
