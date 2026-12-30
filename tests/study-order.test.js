import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { reviewArchive } from '../src/review.js';
import { activityDate } from '../src/contemporaries.js';
import { orderCards } from '../src/study-order.js';

const complete = book=>reviewArchive(book,{step:'end',records:Object.fromEntries(
  book.steps.filter(step=>step.battle).map(step=>[step.id,{turns:3}])
)});
const names = cards=>cards.map(card=>card.chapters.map(ch=>ch.title));
const xiang = chronicles.find(b=>b.id==='xiangyu');
const yi = chronicles.find(b=>b.id==='yisunsin');

test('H19 순서 · 선택 범위 안에서만 묻고 최신순과 오래된 순의 결과가 같다',()=>{
  const rows = complete(yi);
  for (const subset of [rows,rows.filter(ch=>ch.report),rows.filter(ch=>!ch.report)]) {
    const before = subset.slice();
    const cards = orderCards(yi,Object.freeze(subset));
    assert.deepEqual(names(cards),names(orderCards(yi,[...subset].reverse())));
    assert.ok(cards.every(card=>card.chapters.every(ch=>subset.includes(ch))));
    assert.deepEqual(subset,before);
  }
  const [card] = orderCards(yi,rows);
  assert.deepEqual(names([card]),[['건원보 전투','녹둔도 전투']]);
  assert.match(card.choices[0][1],/1583년.*건원보/);
  assert.match(card.choices[1][1],/1587년.*녹둔도/);
  assert.deepEqual(orderCards(yi,[card.chapters[0]]),[]);
  assert.deepEqual(orderCards(yi,complete(xiang)),[]);
  assert.deepEqual(orderCards({...yi,isFree:true},rows),[]);
  assert.deepEqual(orderCards(yi,[card.chapters[0],{...card.chapters[1],report:null}]),[]);
});

test('H19 순서 · 기원전의 선후, 같은 해·중복 제목·유효하지 않은 연대·출처·전승과 사후 자료',()=>{
  const [card] = orderCards(xiang,complete(xiang));
  assert.match(card.choices[0][1],/기원전 209년/);
  assert.match(card.choices[1][1],/기원전 208년/);
  const [a,b] = card.chapters;
  const steps = xiang.steps.slice();
  const book = {...xiang,steps};
  const original = steps[b.index];
  const [year,date,place,role,source] = original.history;
  const check = (history,change={})=>{
    steps[b.index] = {...original,history,...change};
    return orderCards(book,[a,{...b,title:steps[b.index].name}]);
  };
  for (const text of [date+'경',date+' 추정',date+' · 게임상 가정',date+'부터 기원전 207년까지',
    date+' 겨울~이듬해 봄','기원전 209~208년','208년','연도 미상','기원전 209년']) {
    assert.deepEqual(check([year,text,place,role,source]),[],text);
  }
  assert.deepEqual(check([-209,'기원전 209년',place,role,source]),[]);
  assert.deepEqual(check([-100,'기원전 100년',place,role,source]),[]);
  assert.deepEqual(check([year,date,place,'전승 속 왕',source]),[]);
  assert.deepEqual(check([year,date,place,role,['자료','']]),[]);
  assert.deepEqual(check(original.history,{name:a.title}),[]);
  assert.deepEqual(check(original.history,{name:'기원전 208년의 첫 전투'}),[]);
  assert.deepEqual(check(original.history,{battle:{training:true}}),[]);
  steps[b.index] = original;
  assert.deepEqual(orderCards({...book,exercises:[{id:a.id}]},card.chapters),[]);
});

test('H19 순서 · 모든 열전에서 서로 다른 확실한 연도와 두 장의 실제 근거를 사용한다',t=>{
  let count=0, books=0, story=0;
  for (const book of chronicles) {
    const rows = complete(book);
    const cards = orderCards(book,rows);
    if (cards.length) books++;
    const firstYears = new Set();
    for (const {kind,chapters,choices,stronger,sources} of cards) {
      count++;
      if (chapters.some(ch=>!ch.report)) story++;
      const [a,b] = chapters.map(ch=>activityDate(book.steps[ch.index]));
      assert.equal(kind,'order');
      assert.equal(a.approximate,false);
      assert.equal(b.approximate,false);
      assert.ok(a.year<b.year,book.id);
      assert.ok(!firstYears.has(a.year));
      firstYears.add(a.year);
      assert.equal(stronger,0);
      assert.equal(sources.length,new Set(chapters.map(ch=>ch.moment.source[1])).size);
      chapters.forEach((ch,i)=>{
        assert.ok(rows.includes(ch));
        assert.equal(choices[i][0],ch.title);
        assert.ok(choices[i][1].includes(ch.moment.where));
        assert.ok(sources.some(s=>s[1]===ch.moment.source[1]));
      });
    }
  }
  assert.ok(count && story);
  t.diagnostic(chronicles.length+'편 중 '+books+'편 · 순서 '+count+'개 · 이야기 포함 '+story+'개');
});
