import { earlyPairs } from '../../data/history/contemporaries-early.js';
import { latePairs } from '../../data/history/contemporaries-late.js';
import { references } from '../../data/history/refs.js';
import { lives } from '../../data/history/lives.js';
import { ageAt, yearIndex, yearLabel } from '../history-time.js';
import { comparisonProfile, comparisonFor, peers, sharedYears, periodLabel, isEstimate } from '../contemporaries.js';
import { fold } from '../event-index.js';
import { fillArt, portraitName } from '../art/index.js';

const pairs = [...earlyPairs,...latePairs].sort((a,b)=>a.year-b.year);
const el = (tag,cls='',text='')=>{
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
};
function button(cls,label,run) {
  const b = el('button',cls,label);
  b.type = 'button';
  b.onclick = run;
  return b;
}
function face({book}) {
  const canvas = el('canvas');
  canvas.setAttribute('aria-hidden','true');
  fillArt(canvas,portraitName({officer:book.id,side:book.side}),80);
  return canvas;
}
function source([name,url],label=name) {
  const a = el('a','co-source',label+' ↗');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function scope(p) {
  if (p.kind==='undated') return '연도 비교 보류';
  const text = p.kind==='activity' ? '활동 기록' : '생애';
  return text+(isEstimate(p)?' · 추정 포함':'');
}
function profileCard(p) {
  const card = el('div','co-person');
  const name = el('div');
  name.append(el('small','',p.book.era),el('strong','',p.book.name),
    el('span','',p.kind==='undated'?p.book.home.name:periodLabel(p)+' · '+scope(p)));
  card.append(face(p),name);
  card.dataset.book = p.book.id;
  return card;
}
const hint = text=>el('p','co-hint',text);
const refFor = p=>references[p.book.id] ?? lives[p.book.id]?.sources[0];

function timeline(first,second,range,year) {
  const panel = el('div','co-chart');
  const min = Math.min(first.start,second.start);
  const max = Math.max(first.end,second.end);
  const width = yearIndex(max)-yearIndex(min)+1;
  const at = n=>100*(yearIndex(n)-yearIndex(min))/width;
  for (const p of [first,second]) {
    const lane = el('div','co-lane');
    const title = el('div');
    title.append(el('b','',p.book.name),el('span','',scope(p)+' · '+periodLabel(p)));
    const track = el('div','co-track');
    track.setAttribute('aria-hidden','true');
    const bar = el('i',isEstimate(p)?'approx':'');
    bar.style.left = at(p.start)+'%';
    bar.style.width = 100*(yearIndex(p.end)-yearIndex(p.start)+1)/width+'%';
    const overlap = el('i','co-overlap');
    overlap.style.left = at(range.start)+'%';
    overlap.style.width = 100*(yearIndex(range.end)-yearIndex(range.start)+1)/width+'%';
    track.append(bar,overlap);
    if (year!=null) {
      const mark = el('i','co-mark');
      mark.style.left = (at(year)+50/width)+'%';
      track.append(mark);
    }
    lane.append(title,track);
    panel.append(lane);
  }
  const label = range.activity?'구간이 겹치는 시기':'생애가 겹치는 시기';
  panel.append(el('strong','',label+' · '+periodLabel(range)+(range.estimated?' (추정 포함)':'')));
  if (range.activity) panel.append(hint('생년 미상인 인물은 자료가 있는 활동 시점만 이었어요. 그 사이 매년 활동했다는 뜻은 아니에요.'));
  return panel;
}

// 비교는 읽기 전용이다. 진행 중인 창과 대사를 아래에 두고 검색·스크롤도 그대로 복구한다.
export function createContemporaries(books) {
  let profiles,byId;
  return function open(book,step) {
    if (book?.isFree) return;
    if (!profiles) {
      profiles = books.map(comparisonProfile).filter(Boolean);
      byId = new Map(profiles.map(p=>[p.book.id,p]));
    }
    const dialog = el('dialog');
    dialog.id = 'contemporaries';
    dialog.setAttribute('aria-labelledby','co-title');
    const title = el('h2');
    title.id = 'co-title';
    const head = el('header'), caption = el('div');
    caption.append(el('small','','동시대 세계'),title);
    head.append(caption,button('','닫기',()=>dialog.close()));
    const body = el('section','co-body');
    body.tabIndex = 0;
    const footer = el('footer');
    dialog.append(head,body,footer);
    const stack = [];
    function back() {
      const last = stack.pop();
      if (!last) return dialog.close();
      title.textContent = last.title;
      body.replaceChildren(...last.nodes);
      footer.replaceChildren(...last.buttons);
      body.scrollTop = last.offset;
      last.focus?.focus({preventScroll:true});
    }
    function show(label,...nodes) {
      if (dialog.open) {
        stack.push({title:title.textContent, nodes:[...body.children],buttons:[...footer.children],
          focus:document.activeElement,offset:body.scrollTop});
      }
      title.textContent = label;
      body.replaceChildren(...nodes);
      body.scrollTop = 0;
      footer.replaceChildren();
      if (stack.length) footer.append(button('co-back','이전',back));
      footer.append(button('primary','읽던 곳으로',()=>dialog.close()));
      if (dialog.open) body.focus({preventScroll:true});
    }
    function examples() {
      const grid = el('div','co-examples');
      for (const pair of pairs) {
        const [a,b] = pair.people.map(person=>byId.get(person.book));
        if (!a || !b) continue;
        const row = button('co-pair','',()=>compare(a,b,pair.year,pair));
        row.dataset.year = pair.year;
        const portraits = el('span','co-faces');
        portraits.append(face(a),face(b));
        const label = el('span');
        label.append(el('small','',yearLabel(pair.year)),el('b','',a.book.name+' · '+b.book.name),el('span','',pair.question));
        row.append(portraits,label);
        grid.append(row);
      }
      show('같은 해, 다른 지역',
        button('co-action','인물로 직접 비교 · '+profiles.length+'명  ›',choose),
        hint('서로 다른 곳에서 벌어진 두 사건을 골라 읽어 보세요. 같은 해의 기록만으로 두 인물이 만났다고 볼 수는 없어요.'),grid);
    }
    function choose() {
      const search = el('input');
      search.type = 'search';
      search.placeholder = '인물 · 시대 · 연고지 검색';
      search.setAttribute('aria-label',search.placeholder);
      const list = el('div','co-rows');
      const total = el('p','co-hint');
      total.setAttribute('role','status');
      const ordered = [...profiles].sort((a,b)=>(a.start??Infinity)-(b.start??Infinity));
      function update() {
        const q = fold(search.value);
        list.replaceChildren();
        for (const p of ordered) {
          const {book:b} = p;
          if (q && ![b.name,b.home.name,b.era,b.place,b.years].some(v=>v && fold(v).includes(q))) continue;
          const row = button('co-row','',()=>browse(p));
          row.dataset.book = b.id;
          row.append(el('b','',b.name),el('span','',b.home.name+' · '+periodLabel(p)),el('small','',scope(p)));
          list.append(row);
        }
        total.textContent = list.childElementCount ? '기준 인물 선택 · '+list.childElementCount+'명' : '다른 이름이나 지명으로 찾아보세요.';
        body.scrollTop = 0;
      }
      search.oninput = update;
      show('기준 인물 선택',search,total,list);
      update();
      search.focus({preventScroll:true});
    }
    function browse(anchor,current) {
      const main = profileCard(anchor);
      const found = el('div','co-rows');
      const tools = el('div','co-tools');
      const notice = hint('');
      const control = button('co-action','인물 변경',()=>stack.at(-1)?.title==='기준 인물 선택'?back():choose());
      const more = button('co-action','비교 사례 보기',()=>{
        const index = stack.findIndex(t=>t.title==='같은 해, 다른 지역');
        if (index<0) return examples();
        stack.length = index+1;
        back();
      });
      const links = el('div','co-tools');
      links.append(control,more);
      const top = el('div');
      top.append(main,links);
      const ref = refFor(anchor);
      if (anchor.kind==='undated') {
        const why = {
          gangisik:'598년 원정의 전승만으로 강이식 본인의 활동을 확정하기 어려워요.',
          hodong:'설화가 놓인 해만으로 호동의 활동 시기를 확정하기 어려워요.',
          daejo:'천문령 전투는 7세기 말로 보지만 정확한 해에는 이견이 있어요.',
          piye:'재위 21년이라는 기록을 하나의 기원전 연도로 고정하기 어려워요.',
          ahmoseI:'기원전 16세기 이집트의 왕이에요. 재위 연대에 이견이 있어 개별 작전을 특정 해로 고정하지 않았어요.',
          samudragupta:'4세기 인도의 왕이에요. 원정 연도는 게임에서 가정한 값이에요.',
          ezana:'4세기 악숨의 왕이에요. 원정 연도는 게임에서 가정한 값이에요.'
        };
        const note = el('article','co-note');
        note.append(el('b','','연도 비교 보류'),el('p','',why[anchor.book.id] ?? '비교할 활동 연도 자료가 부족해요.'),
          hint('게임에서 가정한 생년과 사건 연도는 비교에 쓰지 않아요.'));
        if (ref) note.append(source(ref,'인물 자료'));
        return show('인물로 직접 비교',top,note);
      }
      const year = el('select');
      year.setAttribute('aria-label','비교 연도');
      year.add(new Option('전체 기간',''));
      const years = new Set(anchor.activity.filter(a=>!a.approximate).map(a=>a.year));
      for (const y of years) year.add(new Option(yearLabel(y),y));
      const at = anchor.activity.find(a=>!a.approximate && (a.step===current ||
        (a.step.battle && current?.id===a.step.id+'Story' && current.history===a.step.history)));
      if (at) year.value = at.year;
      year.disabled = !years.size;
      let allRegions = false;
      const expand = button('','같은 지역 포함',()=>{
        allRegions = !allRegions;
        update();
      });
      tools.append(year,expand);
      const count = el('h3');
      count.setAttribute('role','status');
      function update() {
        const y = year.value ? Number(year.value) : null;
        const others = peers(profiles,anchor,{allRegions,year:y});
        expand.setAttribute('aria-pressed',String(allRegions));
        count.textContent = (allRegions?'모든 지역':'다른 지역')+' · '+others.length+'명';
        notice.textContent = y ? yearLabel(y)+'이 생애나 활동 구간에 들어가는 인물이에요.' :
          '연고지의 지도 구역으로 나눴어요. 두 사람의 활동 자료에 같은 해가 있는 경우를 먼저 보여 줘요.';
        if (current && !at && !y) notice.textContent = '현재 장으로는 활동 연도를 특정하기 어려워 전체 기간을 보여 줘요.';
        found.replaceChildren();
        if (!others.length) {
          const same = !allRegions && peers(profiles,anchor,{allRegions:true,year:y}).length;
          const tip = same ? '‘같은 지역 포함’을 누르면 '+same+'명을 볼 수 있어요.' :
            y ? '비교 연도를 ‘전체 기간’으로 바꿔 살펴보세요.' : '현재 수록한 인물 중 비교할 시기가 겹치는 사람이 없어요.';
          const missing = el('article','co-note',tip);
          if (ref) missing.append(source(ref,'인물 자료'));
          found.append(missing);
        }
        const featured = pairs.filter(p=>p.people.some(x=>x.book===anchor.book.id) && (y===null || y===p.year));
        function exampleFor(other) {
          return featured.find(pair=>pair.people.some(p=>p.book===other.book.id));
        }
        others.sort((x,z)=>Number(!!exampleFor(z))-Number(!!exampleFor(x)));
        for (const other of others) {
          const common = sharedYears(anchor,other);
          const range = comparisonFor(anchor,other);
          const focus = y ?? common[0];
          const pair = exampleFor(other);
          const row = button('co-row','',()=>compare(anchor,other,pair?.year ?? focus,pair,at));
          row.dataset.book = other.book.id;
          row.append(el('b','',other.book.name+' · '+other.book.home.name),
            el('span','',scope(other)+' · '+periodLabel(other)));
          if (pair) row.append(el('small','feature',yearLabel(pair.year)+' 비교 해설 ›'));
          else if (common.includes(focus)) row.append(el('small','',yearLabel(focus)+' 양쪽 활동 자료 ›'));
          else row.append(el('small','',y?'이 해의 양쪽 활동은 미확인 ›':periodLabel(range)+(range.estimated?' 무렵':'')+' 겹침 ›'));
          found.append(row);
        }
      }
      year.onchange = update;
      update();
      show('인물로 직접 비교',top,tools,count,notice,found);
    }

    function compare(a,b,year,pair,current) {
      const range = comparisonFor(a,b);
      const chart = timeline(a,b,range,year);
      const cards = el('div','co-sides');
      for (const p of [a,b]) {
        const entry = pair?.people.find(e=>e.book===p.book.id);
        const named = entry && p.book.steps.find(s=>s.id===entry.step);
        const item = year==null ? p.activity.find(e=>e.year>=range.start && e.year<=range.end)
          : (p===a && current?.year===year ? current : p.activity.find(e=>e.year===year && !e.approximate));
        const step = named || item?.step;
        const card = el('article','co-side');
        card.append(profileCard(p));
        if (step) {
          const [when,date,place,role,ref] = step.history;
          card.append(el('strong','co-place',date+' · '+place));
          if (entry) card.append(el('p','',entry.text));
          else {
            const age = item.approximate ? '시점 추정' : ageAt(p.book,when);
            card.append(el('small','',[step.battle?'본편 전투':'본편 이야기',age].filter(Boolean).join(' · ')));
            const detail = el('details');
            detail.append(el('summary','','당시 역할 보기 · 전황 포함'),el('p','',role));
            card.append(detail);
          }
          card.append(source(entry?.source ?? ref,entry?undefined:'시기와 장소 자료'));
        } else {
          card.append(el('p','',year ? '이 해의 활동을 특정할 자료는 없어요.' : '겹치는 기간에 표시할 개별 활동 자료가 없어요.'));
          const ref = refFor(p);
          if (ref) card.append(source(ref,'인물 자료'));
        }
        cards.append(card);
      }
      const note = el('article','co-note');
      note.append(el('b','',pair?'함께 읽을 때':'비교 범위'),
        el('p','',pair?.note ?? '막대의 밝은 부분은 겹치는 기간이에요. 같은 시대에 살았다고 해서 서로 만나거나 영향을 주고받았다고 단정할 수는 없어요.'));
      const title = year!=null ? yearLabel(year)+'의 두 인물' : '두 인물의 시간';
      const content = pair ? [el('h3','co-question',pair.question),cards,note,chart] : [chart,cards,note];
      show(title,...content);
    }
    dialog.oncancel = e=>{
      e.preventDefault();
      back();
    };
    dialog.onclose = ()=>dialog.remove();
    document.body.append(dialog);
    const anchor = byId.get(book?.id);
    if (anchor) browse(anchor,step);
    else examples();
    dialog.showModal();
  };
}
