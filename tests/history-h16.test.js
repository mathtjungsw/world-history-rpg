import assert from 'node:assert/strict';
import test from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { earlyPairs } from '../data/history/contemporaries-early.js';
import { latePairs } from '../data/history/contemporaries-late.js';
import { activityDate, comparisonProfile, comparisonFor, peers, periodLabel, sharedYears } from '../src/contemporaries.js';
import { lifespan, yearIndex } from '../src/history-time.js';
import { regionOf } from '../src/region.js';

const profiles = chronicles.map(comparisonProfile);
const profile = id => profiles.find(p=>p.book.id===id);
const ids = list => list.map(p=>p.book.id).sort();
const validYear = y => Number.isInteger(y) && y!==0;

function sourceFor(step,key) {
  const [title,url] = step.history[4];
  assert.ok(title.trim(),key);
  assert.equal(new URL(url).protocol,'https:',key);
}

test('H16 · 모든 열전의 생몰년과 활동 근거를 구분하고 재현이나 사후 장면을 제외한다', t=>{
  const counts = {};
  for (const [i,book] of chronicles.entries()) {
    const p = profiles[i];
    assert.equal(p.book,book,book.id);
    assert.equal(p.region.id,regionOf(book).id,book.id);
    assert.equal(comparisonProfile({...book,isFree:true}),null,book.id);
    counts[p.kind] = (counts[p.kind] ?? 0)+1;
    const life = lifespan(book);
    if (p.kind==='undated') {
      assert.deepEqual([p.start,p.end],[null,null],book.id);
    } else {
      assert.ok(validYear(p.start) && validYear(p.end) && p.start<=p.end,book.id);
    }
    if (life.kind==='known' || life.kind==='estimated') {
      assert.equal(p.kind,life.kind==='known'?'life':'estimated',book.id);
      assert.deepEqual([p.start,p.end],book.life,book.id);
    } else if (p.kind!=='undated') {
      assert.equal(p.kind,'activity',book.id);
      const years = p.activity.map(a=>a.year);
      assert.deepEqual([p.start,p.end],[Math.min(...years),Math.max(...years)],book.id);
    }
    for (const {year,step,approximate} of p.activity) {
      const key = book.id+'/'+step.id;
      assert.ok(book.steps.includes(step) && !step.battle?.training,key);
      assert.ok(!book.exercises?.includes(step) && !book.shelf?.includes(step),key);
      assert.ok(validYear(year) && year>=p.start && year<=p.end,key);
      assert.equal(step.history[0],year,key);
      assert.equal(typeof approximate,'boolean',key);
      sourceFor(step,key);
    }
  }
  t.diagnostic(chronicles.length+'편 · '+JSON.stringify(counts));
});

test('H16 · 사망 연대, 역산한 생년, 전승과 각색을 확정 활동 시점으로 삼지 않는다', ()=>{
  for (const id of ['daejo','piye','ahmoseI','gangisik','hodong','samudragupta','ezana']) {
    const p = profile(id);
    assert.equal(p.kind,'undated',id);
    assert.deepEqual(peers(profiles,p,{allRegions:true}),[],id);
  }
  const eulji = profile('eulji');
  assert.equal(eulji.kind,'activity');
  assert.deepEqual([eulji.start,eulji.end],[612,612]);
  assert.equal(profile('yungwan').start,1104);
  assert.equal(profile('gyebaek').start,660);
  assert.ok(profile('xiuge').end<1004);
  assert.equal(profile('hannibal').kind,'estimated');
  assert.equal(profile('sunjian').kind,'estimated');
  assert.equal(profile('thutmose').kind,'estimated');
  const port = profile('jangbogo');
  assert.deepEqual([port.kind,port.start,port.end],['activity',828,839]);
  assert.ok(port.activity.every(a=>!a.step.battle));
  const wang = profile('wangjian');
  assert.deepEqual([wang.start,wang.end],[-236,-223]);
  assert.equal(periodLabel(wang),'기원전 236~223년');
  assert.equal(periodLabel(eulji),'612년');
  assert.equal(periodLabel(profile('hodong')),'연도 비교 보류');
});

test('H16 · 게임에서 정한 해와 이설이 있는 해는 같은 해의 활동으로 단정하지 않는다', ()=>{
  for (const [id,stepId] of [['pachacuti','pacaRiver'],['rajendra','tuluva'],['shershah','groveVillage']]) {
    const p = profile(id);
    const s = p.book.steps.find(step=>step.id===stepId);
    assert.ok(s?.history?.[0],id);
    assert.equal(activityDate(s),null,id);
    assert.ok(!p.activity.some(item=>item.step===s),id);
  }
  for (const [id,stepId] of [['alpArslan','aaGha'],['haraldIII','ep129x3'],['afonso','valdevez'],
    ['svyatoslav','thrace'],['shivaji','svRustam']]) {
    const p = profile(id);
    const step = p.book.steps.find(s=>s.id===stepId);
    const item = activityDate(step);
    assert.ok(item?.approximate,id);
    const sameYear = {activity:[{year:item.year,approximate:false}]};
    assert.deepEqual(sharedYears({activity:[item]},sameYear),[],id);
  }
});

test('H16 · 자유 전투와 훈련, 재현, 보관본, 잘못된 연도는 활동 근거로 쓰지 않는다', ()=>{
  const book=profile('eulji').book;
  const sample=book.steps.find(s=>s.battle);
  function fake(id,year) {
    return {...sample,id,history:[year,...sample.history.slice(1)]};
  }
  assert.equal(activityDate({history:[612,'612년','장소','역할']}),null);
  const training={...fake('training',601),battle:{...sample.battle,training:true}};
  const steps=[training,fake('unknown',null),fake('zero',0),fake('float',600.5),fake('string','600'),sample];
  const probe={...book,steps,exercises:[fake('replay',602)],shelf:[fake('old',603)]};
  assert.equal(comparisonProfile({...probe,isFree:true}),null);
  const {activity}=comparisonProfile(probe);
  assert.deepEqual(activity.map(a=>a.step.id),[sample.id]);
});

test('H16 · 전체 인물 쌍의 기간 교집합과 지역 필터를 양쪽 관점에서 검증한다', t=>{
  const exact = new Map(profiles.map(p=>[p,new Set(p.activity.filter(a=>!a.approximate).map(a=>a.year))]));
  const uncertain = p => p.kind==='estimated' ||
    (p.kind==='activity' && (!exact.get(p).has(p.start) || !exact.get(p).has(p.end)));
  let pairs=0, remote=0, shared=0;
  for (const a of profiles) {
    const all=[], elsewhere=[];
    for (const b of profiles) {
      const key = a.book.id+'/'+b.book.id;
      const start=Math.max(a.start,b.start), end=Math.min(a.end,b.end);
      const match=comparisonFor(a,b);
      if (a===b || a.kind==='undated' || b.kind==='undated' || start>end) {
        assert.equal(match,null,key);
        continue;
      }
      assert.deepEqual([match.start,match.end],[start,end],key);
      assert.equal(match.estimated,uncertain(a)||uncertain(b),key);
      assert.equal(match.activity,a.kind==='activity' || b.kind==='activity',key);
      const common=[...exact.get(a)].filter(y=>exact.get(b).has(y));
      assert.deepEqual(sharedYears(a,b),common,key);
      if (common.length) shared++;
      all.push(b);
      if (a.region.id!==b.region.id) elsewhere.push(b);
    }
    assert.deepEqual(ids(peers(profiles,a)),ids(elsewhere),a.book.id);
    assert.deepEqual(ids(peers(profiles,a,{allRegions:true})),ids(all),a.book.id);
    pairs+=all.length;
    remote+=elsewhere.length;
  }
  t.diagnostic('사람 쌍 '+profiles.length*(profiles.length-1)/2+'개 중 겹침 '+pairs/2+'개 · 다른 지역 '+remote/2+'개 · 활동 연도 일치 '+shared/2+'개');
});

test('H16 · 연도 필터는 양쪽 끝을 포함하고 기원전과 서기 사이에 0년을 넣지 않는다', ()=>{
  const noryang=profile('yisunsin').activity.find(a=>a.step.id==='noryang');
  assert.equal(noryang.approximate,false,'같은 해의 11월 18~19일');
  const germanicus=profile('germanicus');
  assert.equal(periodLabel(germanicus),'기원전 15~서기 19년');
  assert.equal(yearIndex(germanicus.end)-yearIndex(germanicus.start),33);
  const across={...profile('huoqubing'),start:-1,end:1};
  const list = [germanicus,across];
  for (const year of [-1,1]) assert.deepEqual(peers(list,germanicus,{year}),[across]);
  for (const year of [-2,0,2,0.5,NaN,'1']) assert.deepEqual(peers(list,germanicus,{year}),[]);
  const has = (id,other,year) => peers(profiles,profile(id),{year}).includes(profile(other));
  assert.ok(has('timur','skanderbeg',1405));
  assert.ok(!has('timur','skanderbeg',1404) && !has('timur','skanderbeg',1406));
  assert.equal(comparisonFor(profile('suleiman'),profile('masamuneD')),null);
  assert.ok(has('marius','huoqubing',-117));
  assert.ok(!has('marius','huoqubing',-116));
});

test('H16 · 편집한 비교 사례는 같은 해의 서로 다른 지역에서 실제 본편 장면과 근거를 가진다', t=>{
  assert.ok(earlyPairs.length && latePairs.length);
  const keys = new Set();
  for (const {year,question,people,note} of [...earlyPairs,...latePairs]) {
    assert.ok(validYear(year) && question.trim() && note.trim());
    assert.equal(people.length,2,question);
    const [a,b] = people.map(({book,step,text})=>{
      const p = profile(book);
      const scene = p.book.steps.find(s=>s.id===step);
      const key = book+'/'+step;
      assert.equal(scene?.history?.[0],year,key);
      assert.ok(text.trim() && !scene.battle?.training,key);
      sourceFor(scene,key);
      assert.ok(p.activity.some(item=>item.step===scene && !item.approximate),key);
      return p;
    });
    assert.notEqual(a.region.id,b.region.id,question);
    assert.ok(peers(profiles,a,{year}).includes(b),question);
    assert.ok(sharedYears(a,b).includes(year),question);
    const key = year+'/'+ids([a,b]).join('/');
    assert.ok(!keys.has(key),key);
    keys.add(key);
  }
  t.diagnostic('편집 사례 '+keys.size+'쌍');
});

test('H16 · 필리포스와 아들은 같은 지역에 있으며 시점이 불명확한 공성전은 연도 비교에서 빠진다',()=>{
  const king=profile('philip'), prince=profile('alexander');
  assert.equal(king.region.id,prince.region.id);
  assert.ok(!peers(profiles,king).includes(prince));
  assert.ok(peers(profiles,king,{allRegions:true}).includes(prince));
  assert.ok(sharedYears(king,prince).includes(-338));
  for(const p of [king,prince]){
    assert.ok(p.activity.some(e=>e.step.id==='chaeroneia' && e.year===-338));
  }
  assert.ok(!king.activity.some(e=>['pharcadon','carae'].includes(e.step.id)));
});

test('H16 · 대월과 고려의 1104년을 비교하고 사당의 전승은 빼 둔다',()=>{
  const ly=profile('lythuongkiet'), yun=profile('yungwan');
  assert.equal(ly.region.id,'southeast');
  assert.deepEqual(sharedYears(ly,yun),[1104]);
  assert.ok(peers(profiles,ly).includes(yun));
  assert.ok(ly.activity.some(e=>e.year===1104 && e.step.id==='champa'));
  assert.ok(!ly.activity.some(e=>e.step.id==='shrine'));
});
