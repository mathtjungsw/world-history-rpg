import { fillArt, portraitName } from '../art/index.js';
import { eventInfo } from '../history-time.js';
import { siteFor } from '../../data/history/sites.js';
import { eventMap } from './event-map.js';
import { relatedChapters, viewpoints } from '../viewpoints.js';
import { openReview } from './review.js';

function el(tag,cls,text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}

function button(cls,label,run) {
  const b = el('button',cls,label);
  b.type = 'button';
  b.onclick = run;
  return b;
}

function portrait(book) {
  const face = el('canvas');
  face.setAttribute('aria-hidden','true');
  fillArt(face,portraitName({officer:book.id,side:book.side}),80);
  return face;
}

function source([label,url]) {
  const link = el('a','source-link',label+' ↗');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

// 진행 중인 열전 자체를 바꾸지 않는다. 자동 저장은 관련 열전을 실제로 펼친 때만 읽는다.
export function createConnections(books,people,archiveFor) {
  const volumes = new Map(books.map(b=>[b.id,b]));
  function ties(book) {
    const one = volumes.get(book.id);
    if (!one) return new Map();
    return new Map(archiveFor(one).map(ch=>[ch.id,()=>{
      openReview(one,[{label:'자동 저장',chapters:[ch]}],people,ch,{returnTo:'인물 관계'});
    }]));
  }

  function open(event,origin,ownArchive) {
    const dialog = el('dialog');
    dialog.id = 'viewpoints';
    dialog.setAttribute('aria-labelledby','view-title');
    const header = el('header');
    const title = el('h2');
    title.id = 'view-title';
    const kicker = el('small');
    const head = el('div');
    head.append(kicker,title);
    header.append(head,button('view-close','닫기',()=>dialog.close()));
    const body = el('section','view-body');
    body.tabIndex = 0;
    body.setAttribute('aria-labelledby','view-title');
    const footer = el('footer');
    dialog.append(header,body,footer);
    const stack = [];
    function back() {
      if (!stack.length) return dialog.close();
      const prev = stack.pop();
      title.textContent = prev.title;
      kicker.textContent = prev.kicker;
      body.replaceChildren(...prev.nodes);
      footer.replaceChildren(...prev.actions);
      body.scrollTop = prev.offset;
      prev.trigger?.focus({preventScroll:true});
    }
    function show(label,name,backText,content) {
      if (dialog.open) {
        stack.push({title:title.textContent,kicker:kicker.textContent,offset:body.scrollTop,
          trigger:document.activeElement,nodes:[...body.children],actions:[...footer.children]});
      }
      kicker.textContent = label;
      title.textContent = name;
      body.replaceChildren(...content);
      footer.replaceChildren();
      if (stack.length) footer.append(button('view-back',backText,back));
      footer.append(button('primary','읽던 곳으로',()=>dialog.close()));
      body.scrollTop = 0;
      if (dialog.open) body.focus({preventScroll:true});
    }
    function index() {
      const list = el('div','view-index');
      for (const item of viewpoints) {
        const row = button('',null,()=>compare(item));
        row.setAttribute('aria-label',item.title+' · '+item.date+' · '+item.people.length+'명');
        row.dataset.event = item.id;
        const faces = el('span','view-faces');
        const subjects = item.people.map(p=>volumes.get(p.book));
        for (const b of subjects.slice(0,2)) faces.append(portrait(b));
        const label = el('span');
        label.append(el('small','',item.date),el('strong','',item.title),
          el('span','',subjects.map(b=>b.name).join(' · ')));
        row.append(faces,label,el('b','','›'));
        list.append(row);
      }
      show('사건 연표','같은 사건, 다른 시선','',[
        el('p','view-hint','사건을 골라 인물마다 무엇을 보고 어떤 선택을 했는지 비교해 보세요.'),list]);
    }
    function compare(item) {
      const intro = el('div','view-intro');
      intro.append(el('h3','',item.question),el('p','',item.context));
      const cards = el('div','view-cards');
      const ordered = [...item.people].sort((a,b)=>Number(b.book===origin?.id)-Number(a.book===origin?.id));
      for (const person of ordered) {
        const book = volumes.get(person.book);
        const card = el('article','view-card');
        card.dataset.book = book.id;
        const who = el('div','view-who');
        const info = el('div');
        info.append(el('small','',person.role),el('h3','',book.name));
        who.append(portrait(book),info);
        card.append(who,el('p','',person.text),source(person.source),
          button('view-volume',book.name+' 편 보기 ›',()=>volume(item,person,book)));
        cards.append(card);
      }
      const note = el('aside');
      note.append(el('strong','','함께 읽을 때'),el('p','',item.note));
      show('다른 시선 · '+item.date,item.title,'사건 목록',[intro,cards,note]);
    }
    function volume(item,person,book) {
      const archive = book.id===origin?.id && ownArchive ? ownArchive :
        {label:'자동 저장',chapters:archiveFor(book)};
      const chapters = relatedChapters(person,archive.chapters);
      const bio = el('article','view-bio');
      const who = el('div','view-who');
      const info = el('div');
      const step = book.steps.find(s=>s.id===person.scenes[0]);
      const moment = eventInfo(book,step);
      info.append(el('small','',moment.where),el('b','',[moment.role,moment.age].filter(Boolean).join(' · ')));
      who.append(portrait(book),info);
      bio.append(who,el('p','',person.text),source(person.source));
      if (siteFor(book,step)?.loc) {
        const map = el('details');
        map.append(el('summary','','전장 지도'));
        map.ontoggle = ()=>{
          if (map.open && map.childElementCount===1) map.append(eventMap(book,step));
        };
        bio.append(map);
      }
      const past = el('div','view-past');
      past.append(el('h3','','관련 장면 · '+archive.label));
      for (const ch of chapters) {
        const row = button('',null,()=>openReview(book,[{label:archive.label,chapters}],people,ch,{returnTo:'열전으로'}));
        row.dataset.step = ch.id;
        row.append(el('small','',(ch.index+1)+'장 · '+(ch.report?'전투':'이야기')),el('strong','',ch.title));
        past.append(row);
      }
      if (!chapters.length) past.append(el('p','view-locked','이 기록에서 지나온 관련 장면이 아직 없어요. 본편에서 해당 장을 마치면 여기에 열려요.'));
      show(item.title+' · 열전 살펴보기',book.name+' 편','시선 비교',[bio,past,
        el('p','view-hint','읽기 전용이에요. 진행 중인 열전과 저장 기록은 그대로예요.')]);
    }
    dialog.oncancel = e=>{
      e.preventDefault();
      back();
    };
    dialog.onclose = ()=>dialog.remove();
    document.body.append(dialog);
    if (event) compare(event);
    else index();
    dialog.showModal();
  }
  return {open,ties};
}
