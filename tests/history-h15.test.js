import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { lives } from '../data/history/lives.js';
import { reviewArchive } from '../src/review.js';
import { createConnections } from '../src/ui/viewpoints.js';
import { lifeRecord } from '../src/ui/life-record.js';
import { battleHeadings, findEvents } from '../src/event-index.js';
import { createSave } from '../src/save.js';
import { viewpoints, viewsForBook, viewpointFor, relatedChapters } from '../src/viewpoints.js';

const books = new Map(chronicles.map(book=>[book.id,book]));
const completed = (book,turns=3) => ({
  step:'end', records:Object.fromEntries(book.steps.filter(s=>s.battle).map(s=>[s.id,{turns,bonus:[]}]))
});
const ids = list => list.map(item=>item.id);

// 사건 이름·시기만 같아도 엉뚱한 전투가 섞일 수 있다. 대표 장면 하나 이상을 인물별로 대조한다.
const cases = {
  chaeroneia338:[-338,{philip:'chaeroneia',alexander:'chaeroneia'}],
  zama:[-202,{hannibal:'zama',scipio:'zama'}],
  jiangxia208:[208,{ganning:'boxes',zhouyu:'jiangxia',lvmeng:'ep143x0'}],
  chibi:[208,{ganning:'wulin',caocao:'chibi',liubei:'redCliff',zhouyu:'chibi',lvmeng:'ep143x1',zhugeliang:'redCliffWind'}],
  yilingRelief:[null,{ganning:'yiling',zhouyu:'yiling',lvmeng:'ep143x2'}],
  wan214:[214,{ganning:'wan',lvmeng:'ep143x5'}],
  shallows215:[215,{ganning:'shallows',guanyu:'guanyuShallows'}],
  hefei215:[215,{ganning:'hefei',zhangliao:'ep120Hefei'}],
  ford215:[215,{ganning:'ford',lvmeng:'ep143x7',zhangliao:'ep120x9'}],
  gate1107:[1107,{yungwan:'ykGuests',cheok:'wine'}],
  stone1107:[1107,{yungwan:'ykStone',cheok:'stone'}],
  gahan1108:[1108,{yungwan:'ykPath',cheok:'gahan'}],
  yeong1108:[1108,{yungwan:'ykGate',cheok:'yeong'}],
  mohi:[1241,{subutai:'mohi',batu:'ep167x5',bela:'mohi'}],
  ankara1402:[1402,{timur:'ankaraField',bayezidY:'ankara'}],
  rocca1496:[1496,{doriaC5:'rocca',cordobaAD:'rocca'}],
  garigliano1503:[1503,{cordobaAD:'garigliano',bayard:'mola'}],
  tenochtitlan:[1521,{cortesC5:'ep178x5',cuauhtemoc:'ep179x0'}],
  tunis1535:[1535,{charles5:'wells',hayreddinC5:'wells'}],
  preveza1538:[1538,{hayreddinC5:'preveza',doriaC5:'preveza'}],
  mima1569:[1569,{shingen:'tsMi',masayuki:'mima'}],
  mikata1572:[1572,{shingen:'tsMika',masayuki:'mikata',ieyasu:'retreat',honda:'ep153x3'}],
  naga1575:[1575,{nobunaga:'nagashino',ieyasu:'nagashino',hashiba:'hyNagashino',honda:'ep153x4',masayuki:'naga'}],
  matsu1590:[1590,{masayuki:'matsu',sanadaN:'ep151Matsuida'}],
  wood1590:[1590,{masayuki:'wood',honda:'ep153Hachi'}],
  noryang:[1598,{yisunsin:'noryang',shimazu:'ep152x4'}],
  ueda1600:[1600,{masayuki:'last',sanadaN:'ep151x0'}],
  waterloo:[1815,{napoleon:'hougoumont',wellington:'hougoumontGate',ney:'ep165x11'}]
};

test('H11 · 모든 인물 관계의 관련 장면은 그 열전의 본편에서 실제로 읽힌다', t=>{
  let links=0, shared=0;
  const connections=createConnections(chronicles,{},book=>reviewArchive(book,completed(book)));
  const locked=createConnections(chronicles,{},book=>reviewArchive(book,null));
  for(const book of chronicles){
    const saved=completed(book);
    const before=structuredClone(saved);
    const chapters=reviewArchive(book,saved);
    const actions=connections.ties(book);
    assert.equal(lifeRecord(book,false,connections),null,book.id);
    assert.equal(locked.ties(book).size,0,book.id);
    for(const [name,,id] of lives[book.id].ties){
      const key=book.id+'/'+id+' · '+name;
      const chapter=chapters.find(ch=>ch.id===id);
      assert.equal(typeof actions.get(id),'function',key);
      assert.equal(chapter?.bookId,book.id,key);
      assert.equal(book.steps[chapter.index].id,id,key);
      assert.ok(chapter.read().sections.some(section=>section.lines?.length),key);
      if(book.exercises?.some(ex=>ex.id===id)){
        shared++;
        assert.equal(chapter.report,null,key);
      }
      links++;
    }
    assert.deepEqual(saved,before,book.id);
  }
  t.diagnostic(chronicles.length+'편 · 인물 관계 '+links+'건 · 재현과 ID가 겹치는 본편 이야기 '+shared+'건');
});

test('H15 · 28개 사건의 인물·근거·연대를 확인하고 지정된 본편 장면과 그 배경만 연결한다', t=>{
  assert.deepEqual(ids(viewpoints),Object.keys(cases));
  const linked=new Map();
  let people=0, intros=0;
  for(const event of viewpoints){
    const [year,anchors]=cases[event.id];
    for(const text of [event.title,event.date,event.question,event.context,event.note]) assert.ok(text?.trim(),event.id);
    assert.deepEqual(event.people.map(p=>p.book).sort(),Object.keys(anchors).sort(),event.id);
    for(const person of event.people){
      people++;
      const {book:id,scenes,role,text,source}=person;
      const book=books.get(id);
      assert.ok(role?.trim() && text?.trim() && source?.[0]?.trim(),id);
      assert.equal(new URL(source[1]).protocol,'https:',id);
      assert.ok(scenes.includes(anchors[id]),id);
      assert.equal(new Set(scenes).size,scenes.length,id);
      for(const sid of scenes){
        const step=book.steps.find(s=>s.id===sid);
        // 이릉 구원은 주유 편만 208년 말로 잡는다. 두 편의 연도 범위를 그대로 검증한다.
        const when=event.id==='yilingRelief' && id==='zhouyu'?208:year;
        assert.equal(step.history[0],when,id+'/'+sid);
        if(when===null) assert.match(step.history[1],/208.*209/,id+'/'+sid);
        const intro=step.battle && book.steps.find(s=>s.id===sid+'Story');
        for(const item of intro ? [intro,step] : [step]){
          assert.ok(!linked.has(item) || linked.get(item)===event,id+'/'+item.id);
          linked.set(item,event);
        }
        if(intro) intros++;
      }
    }
  }
  for(const book of chronicles){
    const events=viewpoints.filter(e=>e.people.some(p=>p.book===book.id));
    assert.deepEqual(viewsForBook(book),events,book.id);
    assert.deepEqual(viewsForBook({...book,isFree:true}),[],book.id);
    for(const step of book.steps){
      const key=book.id+'/'+step.id;
      assert.equal(viewpointFor(book,step),linked.get(step) ?? null,key);
      if(linked.has(step)){
        assert.equal(viewpointFor({...book,isFree:true},step),null,key);
        const training={id:step.id,battle:{training:true}};
        assert.equal(viewpointFor({...book,steps:[training]},training),null,key);
      }
    }
    for(const extra of [...(book.exercises ?? []),...(book.shelf ?? [])]){
      assert.equal(viewpointFor(book,extra),null,book.id+'/'+extra.id);
    }
  }
  t.diagnostic(people+'명 · 본편 '+linked.size+'장 중 전투 배경 '+intros+'장');
});

test('H15 · 관련 장은 본편 순서로 열며 현재·미래 장과 보고서가 없는 전투는 감춘다', ()=>{
  for(const event of viewpoints){
    for(const person of event.people){
      const book=books.get(person.book);
      const saved=completed(book);
      const before=structuredClone(saved);
      const review=state=>relatedChapters(person,reviewArchive(book,state));
      const expected=book.steps.filter(step=>viewpointFor(book,step)===event);
      assert.deepEqual(ids(review(saved)),ids(expected),book.id);
      assert.deepEqual(review(null),[]);
      for(const step of expected){
        const key=book.id+'/'+step.id;
        const previous=expected.slice(0,expected.indexOf(step));
        const current={...saved,step:step.id};
        assert.deepEqual(ids(review(current)),ids(previous),key);
        if(!step.battle) continue;
        assert.deepEqual(ids(review({...current,aftermath:step.id})),ids(previous),key);
        const next=book.steps[book.steps.indexOf(step)+1]?.id;
        if(!next) continue;
        const records={...saved.records};
        delete records[step.id];
        assert.deepEqual(ids(review({step:next,records})),ids(previous),key);
        records[step.id]={turns:0};
        assert.deepEqual(ids(review({step:next,records})),ids(previous),key);
      }
      assert.deepEqual(saved,before,book.id);
    }
  }
});

test('H15 · 같은 전투명은 인물별로 먼저 표시하되 넓은 지명 검색 결과와 자료를 보존한다', ()=>{
  for (const [query,count] of [['적벽',6],['워 털 루',3],['모히',3],['자마',2],['노량',2],['노량 해전',2],['테노치티틀란',2]]) {
    const results = findEvents(chronicles,{query});
    const initial = [...results];
    const main = battleHeadings(results,query);
    assert.equal(main.length,count,query);
    assert.equal(new Set(main.map(e=>e.book.id)).size,count,query);
    assert.ok(main.every(e=>e.steps.some(step=>viewpointFor(e.book,step))),query);
    assert.deepEqual(results,initial);
    assert.ok(results.length>main.length);
  }
  for (const query of ['한니발','명량','조조','없는 전투']){
    const all=findEvents(chronicles,{query});
    assert.equal(battleHeadings(all,query).length,all.length,query);
  }
});

test('H15 · 자마의 동명 장면과 자동·수동 저장의 전적은 섞이지 않는다', ()=>{
  const event=viewpoints.find(e=>e.id==='zama');
  const person=event.people.find(p=>p.book==='scipio');
  const book=books.get(person.book);
  const other=books.get('hannibal');
  const data=new Map();
  const save=createSave({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},book.id);
  assert.ok(save.store({...completed(book),step:'zama'}));
  assert.ok(save.store(completed(book,7),1));
  const before=new Map(data);
  const review=slot=>relatedChapters(person,reviewArchive(book,save.load(slot)));
  assert.ok(!ids(review()).includes('zama'));
  assert.equal(review(1).find(ch=>ch.id==='zama').report.turns,7);
  assert.deepEqual(review(2),[]);
  assert.deepEqual(relatedChapters(person,reviewArchive(other,completed(other))),[]);
  assert.ok(!ids(review()).includes('zama'));
  assert.deepEqual(data,before);
});
