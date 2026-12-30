import { portraitName } from '../art/index.js';
import { drawWhenSeen } from './album-screen.js';
import { timeNotes } from './journey.js';
import { voiceLabel, voiceNote } from './voice.js';
import { references } from '../../data/history/refs.js';
import { siteFor } from '../../data/history/sites.js';
import { eventMap } from './event-map.js';
import { viewpointFor } from '../viewpoints.js';

import { node, button, reference } from './review-elements.js';
import { heldTurns } from '../battle/events.js';
import { studyCards } from '../study.js';
import { startStudy } from './study.js';

function face(id,side,age,expression) {
  const canvas = node('canvas','review-face');
  canvas.setAttribute('aria-hidden','true');
  canvas.dataset.art = portraitName({ officer:id, side }) + (age || expression ? ':'+(age||'adult')+':'+(expression||'normal') : '');
  return canvas;
}

function more(label,...parts) {
  const details = node('details');
  details.append(node('summary','',label),...parts);
  return details;
}

function passage({by,from,text,voice,choices,portraitAge,expression},people) {
  const article = node('article','review-passage');
  const person = people[by];
  const head = node('div','review-speaker');
  if (person) head.append(face(by,person.side,portraitAge,expression),node('b','',person.name));
  if (from?.length) {
    const origin = node('span','review-origin',from.filter(Boolean).join(' · '));
    origin.dataset.kind = from[0];
    head.append(origin);
  }
  if (head.childElementCount) article.append(head);
  article.append(node('p','',text));
  if (voice) article.append(more(voiceLabel(voice),voiceNote(voice,from?.[0])));
  if (choices?.length) {
    const answers = node('div','review-replies');
    answers.append(node('small','','선택별 답변 · 당시 고른 답은 저장되지 않아요.'));
    for (const {text,reply} of choices) {
      answers.append(more(text,...reply.map(line=>passage(line,people))));
    }
    article.append(answers);
  }
  return article;
}

function reviewDetail(book,chapter,people) {
  const {report,moment,title,index} = chapter;
  const {sections,inquiry,outcome,battle} = chapter.read();
  const page = node('div','review-page');
  page.append(node('div','review-kicker',(index+1)+'장 · '+(report?'전투':'이야기')),
    node('h3','',title));
  if (moment) {
    page.append(node('p','review-place',moment.where+'\n'+moment.who));
    page.append(more('시기와 장소의 근거',...timeNotes(book,index)));
    const step = book.steps[index];
    if (siteFor(book,step)?.loc) {
      const map = more('전장 지도');
      map.ontoggle = () => {
        if (map.open && map.childElementCount === 1) map.append(eventMap(book,step));
      };
      page.append(map);
    }
  }
  if (report) {
    const score = node('section','review-score');
    const held = heldTurns(book.steps[index].battle,report.turns);
    score.append(node('h4','','내 기록 · '+(held ? held+'턴 버티기 성공' : report.turns+'턴에 작전 성공')));
    if (battle.title !== title) score.append(node('b','',battle.title));
    score.append(node('p','',battle.goal.split(' · ')[0].replace(/^목표:\s*/,'')));
    for (const {done,text} of report.bonus) score.append(node('small','',(done?'달성':'미달성')+' · '+text));
    page.append(score);
  }
  if (outcome) {
    const history = node('section','review-history');
    history.append(node('h4','','역사 속 결과'),node('p','',outcome[0]+' '+outcome[1]),reference(outcome[2]));
    page.append(history);
  }
  for (const {title,note,lines} of sections) {
    const section = node('section','review-lines');
    if (report) section.append(node('h4','',title));
    if (note) section.append(node('small','',note));
    for (const line of lines) section.append(passage(line,people));
    page.append(section);
  }
  if (inquiry) {
    const summary = more('역사 탐구 해설',node('b','',inquiry.question));
    inquiry.choices.forEach(([text,explanation],i)=>{
      const item = node('article','review-interpretation');
      item.append(node('strong','',i === inquiry.stronger ? '자료와 맞는 해석' : '다른 해석'),
        node('p','',text),node('small','',explanation));
      summary.append(item);
    });
    for (const source of inquiry.sources) summary.append(reference(source));
    page.append(summary);
  }
  const reading = references[book.id];
  if (reading && !page.querySelector('a')) {
    page.append(more(book.name+' 편 입문 자료',reference(reading)));
  }
  return page;
}

// 독립된 읽기 창. 본편 메뉴·대사·전투는 그 아래에 그대로 둔다.
export function openReview(book,archives,people,first,{connections,returnTo}={}) {
  const dialog = node('dialog','chapter-reader');
  dialog.id = returnTo ? 'related-review' : 'review';
  dialog.setAttribute('aria-labelledby',dialog.id+'-heading');
  const header = node('div','review-header');
  const heading = node('h2','',book.name+' 편');
  heading.id = dialog.id+'-heading';
  const headingText = node('div');
  const caption = node('small','','지난 장 복습');
  headingText.append(caption,heading);
  const large = button('큰 글씨',()=>setSize(!dialog.classList.contains('large')));
  function setSize(on) {
    dialog.classList.toggle('large',on);
    large.setAttribute('aria-pressed',String(on));
  }
  setSize(document.querySelector('#story').classList.contains('large'));
  header.append(face(book.id,book.side),headingText,large);
  const controls = node('div','review-controls');
  const body = node('div','review-body');
  body.tabIndex = 0;
  const nav = node('div','review-nav');
  dialog.append(header,controls,body,nav);
  document.body.append(dialog);
  let archive = archives[0], filter = '전체', selected = null, rows = [];
  let study = null;
  function practice(cards,scope) {
    study = startStudy({ body, nav, caption, controls, cards, scope, label:archive.label,
      read:chapter=>reviewDetail(book,chapter,people),
      redraw, onExit:()=>{ study=null; }
    });
  }
  let stopArt = ()=>{}, offset = 0;

  function redraw() {
    stopArt();
    stopArt = drawWhenSeen(dialog);
  }
  function showList(backTo) {
    selected = null;
    caption.textContent = '지난 장 복습 · '+archive.label;
    controls.hidden = false;
    controls.replaceChildren();
    if (archives.length > 1) {
      const selector = node('select');
      selector.setAttribute('aria-label','복습할 저장 기록');
      archives.forEach(({label,chapters},i) => {
        const option = node('option','',label+' · 복습할 장 '+chapters.length+'개');
        option.value = i;
        option.selected = archives[i] === archive;
        selector.append(option);
      });
      selector.onchange = () => {
        archive = archives[Number(selector.value)];
        filter = '전체';
        showList();
        controls.querySelector('select').focus();
      };
      controls.append(selector);
    }
    const tabs = node('div','review-tabs');
    rows = [...archive.chapters].reverse();
    for (const label of ['전체','이야기','전투']) {
      const subset = archive.chapters.filter(c => label === '전체' || Boolean(c.report) === (label === '전투'));
      if (!subset.length) continue;
      if (label === filter) rows = [...subset].reverse();
      const tab = button(label+' '+subset.length,()=>{
        filter = label;
        showList();
        controls.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
      });
      tab.setAttribute('aria-pressed',String(label === filter));
      tabs.append(tab);
    }
    if (tabs.childElementCount > 2) controls.append(tabs);
    const cards = studyCards(book,rows);
    body.replaceChildren(node('p','review-note',cards.length ?
      '지나온 장을 다시 읽거나 문제를 풀어 보세요. 진행과 보상은 그대로예요.' :
      '아직 이 목록에는 근거가 갖춰진 복습 문제가 없어요. 지나온 장은 다시 읽을 수 있어요.'));
    const list = node('div','review-list');
    for (const chapter of rows) {
      const {report,index,moment,title,id} = chapter;
      const row = button('',()=>{
        offset = body.scrollTop;
        showPage(chapter);
      });
      row.dataset.step = id;
      const number = node('span','review-number',String(index+1).padStart(2,'0'));
      const info = node('span','review-label');
      const held = report && heldTurns(book.steps[index].battle,report.turns);
      const status = report ? '전투 · '+(held ? held+'턴 버팀' : report.turns+'턴') : '이야기';
      info.append(node('small','',[status,moment?.date].filter(Boolean).join(' · ')),node('b','',title));
      row.classList.toggle('fight',Boolean(report));
      const arrow = node('span','review-arrow','›');
      arrow.setAttribute('aria-hidden','true');
      row.append(number,info,arrow);
      list.append(row);
    }
    body.append(list);
    nav.replaceChildren(button('닫기',()=>dialog.close(),cards.length?'':'primary'));
    if (cards.length) nav.append(button('자율 복습',()=>practice(cards,filter),'primary study-launch'));
    redraw();
    body.scrollTop = backTo ? offset : 0;
    if (backTo) {
      const row = list.children[rows.indexOf(backTo)];
      row.focus({preventScroll:true});
      row.scrollIntoView({block:'nearest'});
    }
  }

  function showPage(chapter) {
    selected = chapter;
    const at = rows.indexOf(chapter);
    caption.textContent = '지난 장 복습 · '+archive.label;
    controls.hidden = true;
    const page = reviewDetail(book,chapter,people);
    if (connections?.compareTime) {
      const compare = button('동시대 세계 · 다른 지역 인물 비교 ›',()=>connections.compareTime(book,book.steps[chapter.index]),'co-link');
      page.querySelector('h3').after(compare);
    }
    const event = connections && viewpointFor(book,book.steps[chapter.index]);
    if (event) {
      // 사건 연표의 복습 목록은 한 검색 결과로 좁혀져 있다. 다른 시선에서는 같은 칸의 관련 장 전체를 쓴다.
      const origin = {label:archive.label,chapters:archive.source ?? archive.chapters};
      const link = button(event.title+' · 다른 시선 보기 ›',()=>connections.open(event,book,origin),'view-link');
      page.querySelector('h3').after(link);
    }
    const single = studyCards(book,[chapter]);
    if (single.length) page.querySelector('h3').after(
      button('이 장의 문제 풀기',()=>practice(single,null),'study-one'));
    body.replaceChildren(page);
    // 목록은 최신순, 앞뒤 이동은 사건의 시간 순서를 따른다.
    const prev = button('이전 장',()=>showPage(rows[at+1]));
    const next = button('다음 장',()=>showPage(rows[at-1]));
    prev.disabled = at === rows.length-1;
    next.disabled = at === 0;
    const back = button(returnTo ?? '목록',()=>returnTo ? dialog.close() : showList(chapter),'primary');
    nav.replaceChildren(prev,back,next);
    redraw();
    body.scrollTop = 0;
    body.focus({preventScroll:true});
  }

  dialog.oncancel = event => {
    if (study) {
      event.preventDefault();
      study.back();
    } else if (selected && !returnTo) {
      event.preventDefault();
      showList(selected);
    }
  };
  dialog.onclose = () => {
    stopArt();
    dialog.remove();
  };
  showList();
  dialog.showModal();
  if (first && rows.includes(first)) showPage(first);
}
