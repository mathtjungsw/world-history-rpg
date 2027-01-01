import { growthButton } from './growth-guide.js';
import {kits} from '../../docs/c9/kits.js';
import {pilots,field} from '../../docs/c95/faces.js';
import { skillOf, skillNote } from '../battle/signature.js';
import { assignment, corps } from '../battle/corps.js';
import { unitNote, rangeText } from '../battle/discipline.js';
import { maneuverNote } from '../battle/maneuver.js';
import { shootingNote } from '../battle/ranged.js';
import { canGuard, guardNote } from '../battle/cover.js';
import { lessonNote } from '../battle/lessons.js';
import { strategyNote } from '../battle/strategy.js';
import { medicNote } from '../battle/medicine.js';
import { classNameOf, promotion } from '../battle/promotion.js';
import { lifeRecord } from './life-record.js';
import { mountedNote } from './corps-guide.js';
import { experienceMeter } from './officer-card.js';
import { fillArt, portraitName } from '../art/index.js';
import { EXP } from '../battle/growth.js';
import { SIDES, TACTICS, TYPES } from '../battle/rules.js';
import { createUnit } from '../battle/state.js';
import { sayingOf } from '../album.js';

// 도감을 추려 보는 방법
export const FILTERS = [
  ['all', '모두', () => true],
  ['owned', '내 장수', ({ owned }) => owned],
  ['ally', '우리 편', ({ owned, ally }) => ally && !owned],
  ['foe', '적', ({ foe }) => foe],
  ['told', '이야기', ({ told }) => told],
];

const marksOf = ({ owned, ally, foe, told }) => [told && '이야기에서 만남', owned && '내 장수', ally && !owned && '우리 편 해 봄', foe && '적으로 만남'].filter(Boolean);
const unitOf = ({ id, side, level, owned, ally }, officers, roster) => createUnit({ officer: id, side, level }, officers, roster, null, owned || ally);

// 보이는 카드의 초상화만, 화면이 멈추지 않게 조금씩 나눠 그린다.
export function drawWhenSeen(root, size = 48) {
  const waiting = new Set();
  let timer = 0;
  function drawSome() {
    timer = 0;
    const until = performance.now() + 24;
    // 화면 안의 카드부터 그린다.
    const seen = [...waiting].filter((canvas) => { const { top, bottom } = canvas.getBoundingClientRect(); return bottom > 0 && top < innerHeight; });
    for (const canvas of seen.length ? seen : [...waiting]) {
      waiting.delete(canvas);
      fillArt(canvas, canvas.dataset.art, size);
      if (performance.now() > until) break;
    }
    if (waiting.size) timer = setTimeout(drawSome);
  }
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) waiting.add(target);
      else {
        waiting.delete(target);
        target.width = 1;
      }
    }
    if (waiting.size && !timer) timer = setTimeout(drawSome);
  }, { rootMargin: '300px' });
  for (const canvas of root.querySelectorAll('canvas[data-art]')) watcher.observe(canvas);
  return () => {
    watcher.disconnect();
    clearTimeout(timer);
    waiting.clear();
  };
}

const albumClass = (one, type) => classNameOf({ general:true, officer:one.id, corps:assignment[one.id], level:one.level, type });

function makeTile(one, { name, type } = one) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = one.owned ? 'tile' : 'tile met';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.dataset.art = portraitName({ officer: one.id, side: one.side });
  const text = document.createElement('span');
  const heading = document.createElement('strong');
  heading.textContent = name;
  if (!one.pending) text.append(heading, ...[...(one.told ? [] : [`${albumClass(one, type)} 레벨\u00a0${one.level}`]), ...marksOf(one).map((mark) => mark.replaceAll(' ', '\u00a0'))].map((line) => {
    const small = document.createElement('small');
    small.textContent = line;
    return small;
  }));
  if (one.pending) {
    const link = document.createElement('small');
    link.textContent = '열전 보기 ›';
    text.replaceChildren(heading, link);
  }
  tile.append(canvas, text);
  return tile;
}

export function findPeople(list, officers, query, order) {
  const norm = text => text.toLowerCase().replace(/\s/g, '');
  const term = norm(query);
  const name = one => one.name ?? officers[one.id].name;
  const found = list.filter(one => {
    const type = officers[one.id]?.type;
    const known = type && !one.pending && !one.told;
    return !term || [name(one), pilots[one.id], TYPES[type]?.name, known && albumClass(one, type),
      ...(known ? corps[assignment[one.id]]?.names ?? [] : []), one.book.name,
      ...one.seen.map(place => place.book.name)].some(text => text && norm(text).includes(term));
  });
  const byName = (a,b) => name(a).localeCompare(name(b),'ko');
  if (order === 'name') found.sort(byName);
  if (order === 'level') found.sort((a,b) => (b.level ?? 0)-(a.level ?? 0) || byName(a,b));
  return found;
}

export function albumCards(list, { officers, books, open, grouped = true }) {
  function tile(one) {
    const card = makeTile(one, officers[one.id]);
    card.onclick = () => open(one);
    return card;
  }
  if (!grouped) return list.map(tile);
  return books.flatMap((book) => {
    const here = list.filter((one) => one.book === book);
    if (!here.length) return [];
    const heading = document.createElement('h2');
    heading.textContent = `${book.name} 편 · ${here.length}명`;
    return [heading, ...here.map(tile)];
  });
}
const named = (types) => types.map((id) => TYPES[id].name).join(', ');
// 전투 이름을 열전마다 묶는다.
function battlesOf(places) {
  const books = new Map();
  for (const one of places) books.set(one.book, [...(books.get(one.book) ?? []), one]);
  return [...books].map(([book, ones]) => {
    const titles = [...new Set(ones.map(({ title }) => title))];
    return `${book.name} 편: ${titles.slice(0, 12).join(', ')}${titles.length > 12 ? ` 외 ${titles.length - 12}개` : ''}`;
  });
}

// 이야기에만 나오는 사람의 상세 정보
function taleOf({ id, seen }, bios) {
  const line = seen.flatMap(({ lines }) => lines).find(({ from }) => from[0] === '기록');
  const books = [...new Set(seen.map(({ book }) => book))];
  return [
    ['인물', [bios[id]]],
    ['남긴 말', line ? [line.text, `『${line.from[1]}』에서`] : []],
    ['만난 이야기', books.map((book) => `${book.name} 편: ${seen.filter((one) => one.book === book).map(({ name }) => name).join(', ')}`)],
  ].filter(([, lines]) => lines.length);
}

// 상세 정보. [제목, 줄들]의 목록
export function profileOf(one, officers, owned, bios) {
  if (one.told) return taleOf(one, bios);
  const unit = unitOf(one, officers, owned);
  const type = TYPES[unit.type];
  const path = promotion(unit);
  const weak = Object.keys(TYPES).filter((id) => TYPES[id].strong?.includes(unit.type) && !['panok', 'turtle', 'seki', 'atake', 'trireme', 'quinquereme', 'nuseon', 'kwaeseon', 'tekko', 'frigate', 'liner', 'gunboat'].includes(id));
  const tactics = Object.entries(unit.tactics).map(([id, count]) => `${TACTICS[id].name} ${count}번`);
  const saying = sayingOf(one.id, one.seen);
  // 편 이름이 바뀌는 열전이 있어 만난 전투 가운데 가장 나중 것을 따른다. 주인공은 자기 열전을 먼저 본다.
  const latest = one.seen.findLast(({ book, mine }) => book.id === one.id && mine) ?? one.seen.findLast(({ book, side }) => book === one.book && side === one.side) ?? one;
  const [together, against] = [true, false].map((mine) => battlesOf(one.seen.filter((place) => place.mine === mine)));
  return [
    ['인물', [bios[one.id]].filter(Boolean)],
    ['소속', [latest.data?.sideNames?.[latest.side] ?? SIDES[latest.side].name]],
    ['능력', [
      `레벨 ${unit.level}${one.owned ? ` · 경험치 ${unit.exp}/${EXP.level}` : ` (${one.ally ? '우리 편일 때' : '적일 때'} 가장 높던 레벨)`}`,
      `병력\u00a0${unit.maxTroops} · 공격\u00a0${unit.attack} · 방어\u00a0${unit.defense} · 지력\u00a0${unit.intellect}`,
      `책략: ${tactics.join(', ') || '없음'}`,
      ...(unit.lesson ? [lessonNote(unit)] : []),
      ...(unit.strategy ? strategyNote(unit).split('\n') : []),
      ...(unit.medic ? medicNote(unit,false).split('\n') : []),
      ...(canGuard(unit) ? [guardNote] : []),
      ...(shootingNote(unit) ? [shootingNote(unit)] : []),
      ...(maneuverNote(unit) ? [maneuverNote(unit)] : []),
    ]],
    ...(skillOf(unit) ? [['고유 기술 · 각색', [skillNote(unit)], unit.officer]] : []),
    ...(path ? [['승급', [
      path.name + ' · ' + path.note,
      path.route,
      '승급은 외형과 명칭이 바뀝니다. 능력치는 레벨에 따라 오릅니다.',
    ]]] : []),
    ['병과', [
      `${type.name} · ${rangeText(unit)}`,
      ...[unitNote(unit),mountedNote(unit)].filter(Boolean),
      ...(type.strong?.length ? [`강한 상대: ${named(type.strong)}`] : []),
      ...(weak.length ? [`약한 상대: ${named(weak)}`] : []),
    ]],
    ['남긴 말', saying ? [saying.text, `『${saying.book}』에서`] : []],
    ['함께 싸운 전투', together.length ? together : one.ally ? ['우리 편으로 싸웠어요. 도감이 생기기 전이라 전투 이름은 남아 있지 않아요.'] : []],
    ['적으로 만난 전투', against.length ? [...(one.ally || one.owned ? [`적일 때 가장 높던 레벨 ${one.foeLevel}`] : []), ...against] : []],
  ].filter(([, lines]) => lines.length);
}

// 편성 화면에서는 도감 기록을 바꾸지 않고 해당 인물의 소개만 읽는다.
export function showBiography({ dialog, art, name, marks, facts }, unit, bios,settings) {
  dialog.classList.remove('met');
  portraitControls(dialog,art,unit,settings);
  name.textContent = unit.name;
  marks.replaceChildren();
  dialog.querySelector('.xp-meter')?.remove();
  dialog.querySelector('.open-growth')?.remove();
  const term = document.createElement('dt');
  term.textContent = '인물';
  const text = document.createElement('dd');
  text.textContent = bios[unit.officer] || '아직 등록된 인물 소개가 없어요.';
  facts.replaceChildren(term, text);
  if(!dialog.open)dialog.showModal();
  facts.parentElement.scrollTop = 0;
}

export function showProfile({ dialog, art, name, marks, facts }, one, officers, owned, bios, connections) {
  dialog.classList.toggle('met', !one.owned);
  portraitControls(dialog,art,{officer:one.id,side:one.side});
  name.textContent = one.name ?? officers[one.id].name;
  marks.replaceChildren(...marksOf(one).map((text) => {
    const mark = document.createElement('li');
    mark.textContent = text;
    return mark;
  }));
  facts.replaceChildren(...profileOf(one, officers, owned, bios).flatMap(([title, lines, skillId]) => {
    const term = document.createElement('dt');
    term.textContent = title;
    return [term, ...lines.map((line) => {
      const text = document.createElement('dd');
      text.textContent = line;
      if (skillId) {
        const demo = document.createElement('a');
        demo.className = 'skill-demo';
        demo.href = 'docs/c11/#'+encodeURIComponent(skillId);
        demo.target = '_blank';
        demo.rel = 'noopener noreferrer';
        demo.textContent = '기술 시연 보기 · 레벨 50 예시 ↗';
        demo.setAttribute('aria-label',name.textContent+' 기술 시연 보기 · 레벨 50 예시 (새 창)');
        text.append(demo);
      }
      return text;
    })];
  }));
  dialog.querySelector('.xp-meter')?.remove();
  dialog.querySelector('.open-growth')?.remove();
  if (one.owned || one.ally) {
    const unit = unitOf(one, officers, owned);
    if (unit.lesson) marks.after(growthButton(unit, one.owned ? '내 장수' : '아군 최고 기록', !one.owned));
    if (one.owned) marks.after(experienceMeter(unit));
  }
  const record=lifeRecord(one.book,one.owned && one.book?.id===one.id && owned[one.id],connections);
  if(record) {
    const term=document.createElement('dt'), value=document.createElement('dd');
    term.textContent=record.label;
    const open=document.createElement('button');
    open.type='button';
    open.textContent=record.detail[0];
    open.className='life-open';
    open.onclick=record.run;
    value.append(open);
    facts.prepend(term,value);
  }
  if (!dialog.open) dialog.showModal();
  facts.parentElement.scrollTop = 0;
}


function portraitControls(dialog,art,unit,settings={}){
  art.setAttribute('aria-label',(unit.name??kits.get(unit.officer)?.name??'인물')+' 초상화');
  art.removeAttribute('aria-hidden');
  dialog.querySelector('.portrait-tools')?.remove();
  dialog.querySelector('.hero-nav')?.remove();
  const base=portraitName(unit);
  if(!base.startsWith('portrait:')){fillArt(art,base,112);return}
  const tools=document.createElement('div');
  tools.className='portrait-tools';
  let {age='adult',expression='normal'}=settings;
  const paint=()=>fillArt(art,age==='adult'&&expression==='normal'?base:base+':'+age+':'+expression,144);
  function group(title,values,selected,change){
    const row=document.createElement('div');
    row.setAttribute('role','group');row.setAttribute('aria-label',title);
    for(const [value,label] of Object.entries(values)){
      const button=document.createElement('button');
      button.type='button';button.textContent=label;
      button.setAttribute('aria-pressed',value===selected);
      button.onclick=()=>{
        for(const other of row.children)other.setAttribute('aria-pressed',other===button);
        change(value);Object.assign(settings,{age,expression});paint();
      };
      row.append(button);
    }
    tools.append(row);
  }
  group('나이',{young:'청년',adult:'중년',elder:'노년'},age,v=>age=v);
  group('표정',{normal:'기본',resolve:'결의',smile:'미소'},expression,v=>expression=v);
  const note=document.createElement('small');
  note.textContent='나이와 표정은 게임용 상상도예요.';
  tools.append(note);
  if(kits.has(unit.officer)){
    const row=document.createElement('aside');
    const sprite=field({officer:unit.officer},2);
    sprite.setAttribute('aria-label','전장 모습');
    const text=document.createElement('span');
    text.textContent=pilots[unit.officer];
    row.append(sprite,text);tools.append(row);
  }
  dialog.querySelector('#profile-marks').after(tools);
  paint();
}

export function openPortraits(profile,books,bios,start){
  const settings={};
  const heroes=books.filter(b=>kits.has(b.id)).sort((a,b)=>a.name.localeCompare(b.name,'ko'));
  const nav=document.createElement('div');
  nav.className='hero-nav';
  nav.innerHTML='<button type="button" aria-label="이전 인물">‹</button><select aria-label="주인공 선택" id="hero-pick"></select><button type="button" aria-label="다음 인물" id="next-hero">›</button>';
  const [prev,pick,next]=nav.children;
  for(const h of heroes)pick.add(new Option(h.name,h.id));
  function show(){
    const h=heroes[pick.selectedIndex];
    showBiography(profile,{officer:h.id,name:h.name,side:h.side},bios,settings);
    profile.art.before(nav);
    profile.art.setAttribute("aria-label",h.name+" 초상화");
    profile.facts.parentElement.scrollTop=0;
  }
  const move=step=>{pick.selectedIndex=(pick.selectedIndex+heroes.length+step)%heroes.length;show()};
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);pick.onchange=show;
  pick.value=heroes.find(h=>h.id===start)?.id??heroes[0].id;
  show();
}
