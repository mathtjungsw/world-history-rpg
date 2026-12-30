import { studyRound } from '../study.js';
import { node, button, reference } from './review-elements.js';

const types = { inquiry:'역사 탐구', order:'사건 순서' };
const pad = n=>String(n).padStart(2,'0');
const nameOf = ch=>(ch.index+1)+'장 · '+ch.title;
const status = (card,answer)=>answer===null?'건너뜀':answer===card.stronger?'맞힘':'다시 보기';

// 같은 복습 창을 잠시 빌린다. 돌아갈 때 목록과 펼친 대사, 지도, 위치까지 원래대로 둔다.
export function startStudy({body,nav,controls,caption,cards,scope,label,read,redraw,onExit}) {
  let back, round, answers, remaining, at;
  function keep() {
    const contents = [...body.children], buttons = [...nav.children], y = body.scrollTop;
    const focus = document.activeElement;
    const title = caption.textContent, hidden = controls.hidden, before = back;
    return ()=>{
      controls.hidden = hidden;
      caption.textContent = title;
      body.replaceChildren(...contents);
      nav.replaceChildren(...buttons);
      redraw();
      body.scrollTop = y;
      (body.contains(focus)||nav.contains(focus) ? focus : body).focus({preventScroll:true});
      back = before;
    };
  }
  const restore = keep();
  function exit() {
    restore();
    onExit();
  }
  function show(page,cancel,...actions) {
    back = cancel;
    controls.hidden = true;
    caption.textContent = '자율 복습 · '+label;
    body.replaceChildren(page);
    nav.replaceChildren(...actions);
    body.scrollTop = 0;
    redraw();
    body.focus({preventScroll:true});
  }

  function menu() {
    const page = node('section','study');
    page.append(node('small','study-kicker',scope+' · 지나온 장'),
      node('h3','','어떻게 복습할까요?'),
      node('p','study-note','한 번에 최대 5문제예요. 답을 고르거나 건너뛰어도 진행과 보상은 그대로예요.'));
    const topics = cards.filter(c=>c.kind==='inquiry');
    const orders = cards.filter(c=>c.kind==='order');
    function mode(kind,title,hint,pool) {
      if (!pool.length) return;
      const row = button('',()=>begin(pool),'study-mode');
      row.dataset.kind = kind;
      const copy = node('span');
      copy.append(node('b','',title),node('small','',hint));
      row.append(copy,node('strong','',Math.min(5,pool.length)+'문제 ›'));
      page.append(row);
    }
    if (topics.length && orders.length) mode('mix','섞어서 풀기','해석과 순서를 번갈아 봐요.',cards);
    mode('inquiry','역사 탐구','자료에 더 잘 맞는 해석을 찾아요.',topics);
    mode('order','사건 순서','시기가 더 이른 장면을 골라요.',orders);
    if (!orders.length) page.append(node('p','study-note','연도가 분명하고 서로 다른 해의 사건이 모이면 순서 문제도 열려요.'));
    page.append(node('p','study-note','답은 이 복습 창을 나가면 남지 않아요.'));
    show(page,exit,button('목록으로',exit));
  }

  function begin(pool,retry=false) {
    round = studyRound(pool);
    if (!retry) {
      // 한 묶음을 마치고 다음 문제를 고르면 아직 풀지 않은 문항에서만 뽑는다.
      remaining = pool.filter(card=>!round.some(other=>other.chapters===card.chapters));
    }
    answers = [];
    at = 0;
    ask();
  }
  const leave = ()=>button(scope===null?'읽던 장으로':'목록으로',exit);
  const cancel = ()=>scope===null ? exit() : menu();

  function intro(card,index) {
    const page = node('section','study');
    page.dataset.kind = card.kind;
    const head = node('div','study-meta');
    head.append(node('b','',types[card.kind]),node('span','',pad(index+1)+' / '+pad(round.length)));
    const track = node('div','study-track');
    track.setAttribute('aria-hidden','true');
    for (let i=0;i<round.length;i++) track.append(node('i',i===index?'here':i<index?'done':''));
    page.append(head,track);
    if (card.kind==='inquiry') page.append(node('small','study-kicker',nameOf(card.chapters[0])));
    page.append(node('h3','',card.question));
    return page;
  }

  function ask() {
    const card = round[at];
    const page = intro(card,at);
    function choose(index) {
      answers.push(index);
      explain(at);
    }
    card.choices.forEach(([text],i)=>{
      const row = button('',()=>choose(i),'study-choice');
      row.append(node('span','',i+1),node('b','',text));
      page.append(row);
    });
    page.append(node('p','study-note','고르면 두 보기의 풀이와 근거 자료가 열려요.'));
    show(page,cancel,leave(),button('건너뛰기',()=>{ answers.push(null); next(); }),
      button('풀이 보기',()=>choose(null)));
  }

  function next() {
    at++;
    if (at<round.length) ask();
    else finish();
  }

  function explain(index,fromSummary=false) {
    const card = round[index], choice = answers[index];
    const page = intro(card,index);
    const result = node('p','study-result',choice===null?'선택 없이 풀이를 열었어요.':
      choice===card.stronger?'맞았어요.':'두 보기의 근거를 비교해 보세요.');
    result.setAttribute('role','status');
    page.append(result);
    for (const i of [card.stronger,1-card.stronger]) {
      const match = i===card.stronger;
      const panel = node('article','study-reason'+(match?' supported':''));
      const tag = card.kind==='order' ? (match?'먼저':'나중') : (match?'자료와 맞는 해석':'다른 해석');
      panel.append(node('small','',(i+1)+'번 · '+tag+(i===choice?' · 내 선택':'')),
        node('b','',card.choices[i][0]),node('p','',card.choices[i][1]));
      page.append(panel);
    }
    const refs = node('div','study-sources');
    refs.append(node('h4','','근거 자료'),...card.sources.map(reference));
    page.append(refs);
    for (const chapter of card.chapters) {
      page.append(button('다시 읽기 · '+nameOf(chapter)+' ›',()=>{
        const resume = keep();
        show(read(chapter),resume,button('풀이로 돌아가기',resume,'primary'));
      },'study-read'));
    }
    if (fromSummary) show(page,finish,button('결과로 돌아가기',finish,'primary'));
    else show(page,cancel,leave(),button(index+1<round.length?'다음 문제':'결과 보기',next,'primary'));
  }

  function finish() {
    const page = node('section','study');
    const missed = round.filter((c,i)=>answers[i]!==c.stronger);
    const skipped = answers.filter(a=>a===null).length;
    page.append(node('small','study-kicker','이번 복습'),node('h3','','풀이를 다시 살펴보세요.'));
    const totals = node('div','study-totals');
    for (const [title,count] of [['맞힘',round.length-missed.length],['다시 보기',missed.length-skipped],['건너뜀',skipped]]) {
      const column = node('span');
      column.append(node('b','',count),node('small','',title));
      totals.append(column);
    }
    page.append(totals);
    round.forEach((card,i)=>{
      const row = button('',()=>explain(i,true),'study-summary');
      row.append(node('small','',pad(i+1)+' · '+status(card,answers[i])),
        node('span','',card.kind==='order'?card.chapters.map(c=>c.title).join(' · '):card.question));
      page.append(row);
    });
    if (missed.length) page.append(button('틀리거나 건너뛴 '+missed.length+'문제 다시 풀기',()=>begin(missed,true),'study-retry'));
    page.append(node('p','study-note','복습 결과는 저장하지 않아요. 진행과 보상은 그대로예요.'));
    const actions = [leave()];
    if (remaining.length) actions.push(button('다음 '+Math.min(5,remaining.length)+'문제',()=>begin(remaining),'primary'));
    else if (scope!==null) actions.push(button('유형 고르기',menu,'primary'));
    show(page,cancel,...actions);
  }

  if (scope===null) begin(cards);
  else menu();
  return {back:()=>back()};
}
