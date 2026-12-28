import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { sites, siteFor } from '../data/history/sites.js';
import { eventsFor, findEvents } from '../src/event-index.js';
import { mapFrame } from '../src/ui/event-map.js';

const book = id => chronicles.find(b => b.id === id);
const find = (query,filters) => findEvents(chronicles,{query,...filters});
const has = (results,id,step) => results.some(e => e.book.id === id && e.steps.some(s => s.id === step));

function checkSource([name,url],key) {
  assert.ok(name?.trim(),key);
  assert.equal(new URL(url).protocol,'https:',key);
}

test('사건 자료는 실제 본편 단계와 시점 근거를 갖고, 지도 지점에는 별도 위치 근거가 있다', () => {
  for (const [key,site] of Object.entries(sites)) {
    const [id,sid] = key.split('/');
    const b = book(id);
    const step = b?.steps.find(s => s.id === sid);
    assert.ok(step?.history && site.name.trim(),key);
    assert.equal(siteFor(b,step),site,key);
    if (site.history) assert.equal(step.history,site.history,key);
    const [year,date,place,role,source] = step.history;
    assert.ok(year === null || (Number.isInteger(year) && year !== 0),key);
    assert.ok(date && place && role,key);
    checkSource(source,key);
    const entry = eventsFor(b).find(e=>e.steps.includes(step));
    assert.equal(entry?.name,site.name,key);
    assert.equal(entry.year,year,key);
    if (!site.loc) continue;
    const {lat,lon,label,source:location} = site.loc;
    assert.ok(label?.trim() && Number.isFinite(lat) && Math.abs(lat) <= 90,key);
    assert.ok(Number.isFinite(lon) && Math.abs(lon) <= 180,key);
    checkSource(location,key);
  }
});

test('시점이 같은 도입은 전장 위치를 공유하고 검색 목록에는 본편 임무 한 번만 나온다', () => {
  const b = book('ney');
  const battle = b.steps.find(s=>s.id === 'ep165x11');
  const intro = b.steps.find(s=>s.id === battle.id+'Story');
  assert.equal(intro.history,battle.history);
  assert.ok(siteFor(b,battle)?.loc);
  assert.equal(siteFor(b,intro),siteFor(b,battle));
  for (const history of [undefined, [...battle.history]]) {
    const separate = {...intro,history};
    assert.equal(siteFor({...b,steps:[separate,battle]},separate),null);
  }
  assert.equal(siteFor({...b,isFree:true},battle),null);
  const steps = eventsFor(b).flatMap(e=>e.steps);
  assert.equal(steps.filter(s=>s===battle).length,1);
  assert.ok(!steps.includes(intro));
});

test('명량·노량과 워털루를 장소·별칭·띄어쓰기로 찾고 같은 전투의 국면을 인물별로 묶는다', () => {
  for (const q of ['명 량','명량 대첩','울돌목']) {
    assert.ok(has(find(q),'yisunsin','myeongnyang'),q);
  }
  const naval = find('노량');
  assert.ok(has(naval,'yisunsin','noryang'));
  assert.ok(has(naval,'shimazu','ep152x4'));
  for (const q of ['워털루','워터루','WaterLoo']) {
    const results = find(q);
    assert.ok(has(results,'ney','ep165x11'),q);
    for (const [id,first,last] of [['napoleon','hougoumont','guard'],['wellington','hougoumontGate','lastGuard']]) {
      const event = results.find(e=>e.book.id===id && e.steps.some(s=>s.id===first));
      assert.equal(event?.year,1815,q);
      assert.ok(event.steps.some(s=>s.id===last),q);
    }
  }
});

test('사건 연도로 시대를 나누고 시기 미상과 위치 미확인을 구분한다', () => {
  const ancient = find('자마',{period:'-1'});
  const battle = ancient.find(e=>e.book.id==='scipio' && e.steps.some(s=>s.id==='zama'));
  const siege = ancient.find(e=>e.book.id==='marius' && e.steps.some(s=>s.id==='gmZam'));
  assert.equal(battle.year,-202);
  assert.equal(siege.year,-109);
  assert.notEqual(battle.name,siege.name);
  assert.ok(!find('자마').some(e=>/오케하자마|괘자마/.test(e.name)));
  assert.ok(ancient.indexOf(battle)<ancient.indexOf(siege));
  assert.ok(has(find('명량',{period:'3',mapped:true}),'yisunsin','myeongnyang'));
  assert.ok(!has(find('명량',{period:'2'}),'yisunsin','myeongnyang'));
  assert.ok(has(find('파르살루스'),'caesar','pharsalus'));
  assert.ok(!has(find('파르살루스',{mapped:true}),'caesar','pharsalus'));
  // 출생 연도나 연고지, 역할에 들어간 숫자를 사건 시기나 위치로 대체하지 않는다.
  const b = {...book('yisunsin'),steps:[
    {id:'a',name:'미상',history:[null,'연대 미상','옛 도읍','1597년 이후 활동',['자료','https://example.org/']]},
    {id:'b',name:'이전',history:[-1,'기원전 1년','항구','사절',['자료','https://example.org/']]}
  ]};
  assert.deepEqual(findEvents([b],{period:'unknown'}).map(e=>e.name),['미상']);
  assert.deepEqual(findEvents([b],{period:'3'}),[]);
  assert.deepEqual(findEvents([b],{mapped:true}),[]);
  assert.deepEqual(findEvents([b]).map(e=>e.name),['이전','미상']);
});

test('재현과 자유 전투, 훈련은 검색에서 제외하고 같은 ID의 일반 이야기는 유지한다', () => {
  for (const b of chronicles) {
    const found = eventsFor(b).flatMap(e=>e.steps);
    for (const ex of b.exercises ?? []) {
      assert.ok(!found.includes(ex),b.id+'/'+ex.id);
      assert.equal(siteFor(b,ex),null,b.id+'/'+ex.id);
    }
  }
  const b = book('zhugeliang');
  const story = b.steps.find(s=>s.id==='redCliffWind');
  assert.ok(!story.battle && find('적벽').some(e=>e.steps.includes(story)));
  assert.ok(has(find('나당 동맹'),'gimchunchu','ep115x1'));
  assert.deepEqual(findEvents([{...b,isFree:true}]),[]);
  assert.deepEqual(findEvents([{...b,steps:[{id:'training',battle:{training:true}}]}]),[]);
});

test('비교 지도 안에 전장과 연고지가 함께 들어오며 확대 지도는 해당 전장을 중심에 둔다', () => {
  for (const [key,{loc}] of Object.entries(sites)) {
    if (!loc) continue;
    const {home} = book(key.split('/')[0]);
    const frame = mapFrame(home,loc,true);
    assert.ok(frame.homeVisible,key);
    for (const point of [loc,home]) {
      const [x,y] = frame.project(point);
      assert.ok(x>0 && x<640 && y>0 && y<316,key);
    }
    const close = mapFrame(home,loc);
    assert.equal(close.lat,loc.lat,key);
    assert.equal(close.lon,loc.lon,key);
  }
});
