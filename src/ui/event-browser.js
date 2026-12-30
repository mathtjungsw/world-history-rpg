import { battleHeadings, findEvents, fold } from '../event-index.js';
import { eventInfo } from '../history-time.js';
import { portraitName } from '../art/index.js';
import { drawWhenSeen } from './album-screen.js';
import { eventMap } from './event-map.js';
import { openReview } from './review.js';
import { viewpointFor, viewpoints } from '../viewpoints.js';

const node = (tag,cls,text='') => {
  const n = document.createElement(tag);
  n.className = cls;
  n.textContent = text;
  return n;
};
function button(label,cls,run) {
  const b = node('button',cls,label);
  b.type = 'button';
  b.onclick = run;
  return b;
}

function caseNotes(event,role) {
  const {book,steps,loc} = event;
  const part = node('div','case-notes');
  if (loc) part.append(eventMap(book,steps.find(step=>step.battle) ?? steps[0]));
  else part.append(node('p','map-note','위치가 확인된 전장만 지도에 표시해요.'));
  const sources = new Map();
  const seen = new Set();
  for (const step of steps) {
    const moment = eventInfo(book,step);
    if (!moment) continue;
    const text = moment.where+'\n'+(role || moment.who);
    if (!seen.has(text)) part.append(node('p','event-role',text));
    seen.add(text);
    sources.set(moment.source[1],moment.source[0]);
  }
  for (const [url,title] of sources) {
    const a = node('a','source-link','시기·장소 자료 · '+title+'\u00a0↗');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    part.append(a);
  }
  return part;
}

// 사건 검색은 본편의 시작 위치를 받지 않는다. 열전 상세로 가거나 이미 지나온 장을 읽기만 한다.
export function showEvents(root,books,state,open,archiveFor,people,connections) {
  const tools = node('div','event-tools');
  const query = node('input','');
  query.type = 'search';
  query.placeholder = '사건 · 전투 · 인물 · 연도 검색';
  query.setAttribute('aria-label',query.placeholder);
  query.value = state.query;
  const period = node('select','');
  period.setAttribute('aria-label','사건 시기');
  period.add(new Option('모든 시기',''));
  const groups = [...new Set(findEvents(books).filter(e=>e.year).map(e=>Math.floor(e.year/500)))];
  for (const n of groups) {
    period.add(new Option(n<0 ? '기원전 '+(-500*n)+'~'+(-500*n-499)+'년' :
      (n*500 || 1)+'~'+(n*500+499)+'년',String(n)));
  }
  period.add(new Option('연도 미확정','unknown'));
  period.value = state.period;
  const mapped = button('전장 지도만','mapped',()=>{
    state.mapped = !state.mapped;
    update();
  });
  tools.append(query,period,mapped);
  const suggestions = node('div','suggestions');
  for (const term of ['명량','노량','워털루','적벽','자마']) {
    suggestions.append(button(term,'',()=>reset(term)));
  }
  const info = node('div','catalog-info');
  const count = node('span','');
  count.setAttribute('role','status');
  info.append(count,button('초기화','reset',()=>reset('')));
  const results = node('div','event-results');
  const grid = node('div','event-grid');
  const more = button('더 보기','event-more',()=>{
    const old = grid.childElementCount;
    state.limit += 12;
    render(old);
    grid.children[old]?.querySelector('summary,button')?.focus({preventScroll:true});
  });
  const back = button('↑ 검색으로','event-top',()=>{
    query.scrollIntoView({block:'center'});
    query.focus({preventScroll:true});
  });
  const expand = button('','event-extra',()=>{
    state.expanded = !state.expanded;
    state.limit = 12;
    update(true);
  });
  results.append(info,expand,grid,more,back);
  const hint = node('p','event-hint','지난 장은 자동 저장 기준으로 복습할 수 있어요.');
  const compare = button('같은 사건, 다른 시선','view-link view-hub',()=>connections.open());
  compare.append(node('small','',viewpoints.length+'개 사건  ›'));
  root.append(tools,suggestions,compare,hint,results);
  let watch = ()=>{};
  let found = [];
  function reset(text) {
    query.value = text;
    period.value = '';
    state.mapped = false;
    update();
  }
  function update(restore = false) {
    state.query = query.value;
    state.period = period.value;
    if (restore !== true) {
      state.limit = 12;
      state.expanded = false;
      state.returnTo = null;
    }
    mapped.setAttribute('aria-pressed',String(state.mapped));
    for (const chip of suggestions.children) chip.setAttribute('aria-pressed',String(chip.textContent===fold(state.query)));
    const all = findEvents(books,state);
    const main = battleHeadings(all,state.query);
    expand.hidden = main.length===all.length;
    expand.textContent = state.expanded ? '같은 전투명만 보기' : '함께 찾은 '+(all.length-main.length)+'건도 보기';
    expand.setAttribute('aria-expanded',String(!!state.expanded));
    found = state.expanded ? all : main;
    render();
  }
  function render(from=0) {
    watch();
    count.textContent = new Set(found.map(e=>e.book.id)).size+'편 · 검색 결과 '+found.length+'건';
    if (!from) grid.replaceChildren();
    if (!found.length) grid.append(node('p','no-hits','찾은 사건이 없어요. 검색어나 시기를 바꿔 보세요.'));
    for (const event of found.slice(from,state.limit)) {
      const {book,name,steps,date,place,loc} = event;
      const passed = archiveFor(book).filter(ch=>steps.some(s=>s.id===ch.id));
      const scene = steps.map(step=>viewpointFor(book,step)).find(Boolean);
      const person = scene?.people.find(p=>p.book===book.id);
      const safeTitle = !passed.length && person?.unread?.[steps[0].id];
      const card = node('article','event-card');
      const meta = node('div','event-meta');
      const face = node('canvas','event-face');
      face.dataset.art = portraitName({officer:book.id,side:book.side});
      face.setAttribute('aria-hidden','true');
      const heading = node('div','');
      heading.append(node('small','',date ?? '시기 자료 미등록'),node('h2','',safeTitle || name));
      const who = [book.name+' 편',place,steps.length>1 && steps.length+'개 장'].filter(Boolean).join(' · ');
      heading.append(node('p','',who));
      meta.append(face,heading);
      card.append(meta);
      const key = book.id+'/'+steps[0].id;
      if (date || loc) {
        const notes = node('details','event-notes');
        notes.append(node('summary','',loc?'전장 지도와 근거':'사건 시기와 근거'));
        const expand = () => {
          if (notes.open && !notes.querySelector('.case-notes')) notes.append(caseNotes(event,safeTitle && person.role));
        };
        notes.ontoggle = expand;
        notes.open = key === state.returnTo?.key ? state.returnTo.expanded :
          (Boolean(fold(state.query)) && event===found[0] && Boolean(loc));
        expand();
        card.append(notes);
      }
      const actions = node('div','event-actions');
      const volume = button('열전 보기','',()=>{
        state.returnTo = {key,expanded:!!card.querySelector('details[open]')};
        open(book);
      });
      volume.dataset.key = key;
      const review = button(passed.length?'복습하기':'진행 후 복습','',()=>{
        if (passed.length) openReview(book,[{label:'자동 저장',chapters:passed,source:archiveFor(book)}],people,passed.length===1 ? passed[0] : null,{connections});
      });
      review.disabled = !passed.length;
      actions.append(volume,review);
      meta.after(actions);
      if (scene) actions.after(button(scene.title+' · 다른 시선 보기 ›','view-link',()=>connections.open(scene,book)));
      grid.append(card);
    }
    more.hidden = state.limit>=found.length;
    back.hidden = Math.min(found.length,state.limit)<4;
    watch = drawWhenSeen(grid,64);
  }
  query.oninput = update;
  period.onchange = update;
  const {returnTo} = state;
  if (returnTo) {
    update(true);
    const target = [...grid.querySelectorAll('[data-key]')].find(b=>b.dataset.key===returnTo.key);
    target?.scrollIntoView({block:'center'});
    target?.focus({preventScroll:true});
    state.returnTo = null;
  } else update();
  return ()=>watch();
}
