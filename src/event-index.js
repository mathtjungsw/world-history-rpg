import { sites } from '../data/history/sites.js';
import { yearLabel } from './history-time.js';

// 연고지와 생년은 인물 목록에서만 찾는다. 사건에는 본편 전투와 시점 자료가 있는 장면만 넣는다.
export const fold = text => text.normalize('NFKC').toLowerCase().replace(/[\s·,.:()「」『』’‘“”⁃-]/g,'');
const cache = new WeakMap();
export function eventsFor(book) {
  if (book.isFree || !book.steps) return [];
  if (cache.has(book)) return cache.get(book);
  const groups = new Map();
  const shared = new Map();
  for (const step of book.steps) {
    const site = sites[book.id+'/'+step.id];
    if (site && step.history) shared.set(step.history,site);
  }
  for (const step of book.steps) {
    if (step.battle?.training || (!step.battle && !step.history)) continue;
    if (!step.battle && step.id.endsWith('Story') && book.steps.some(s=>s.id+'Story'===step.id && s.battle)) continue;
    const site = sites[book.id+'/'+step.id] ?? (!step.battle && shared.get(step.history));
    const name = site?.name ?? step.battle?.title ?? step.name;
    const [year,date,place] = step.history ?? [];
    // 명시적으로 같은 사건으로 검토한 여러 국면만 묶는다. 제목만 같아도 해가 다르면 별개다.
    const key = site ? name+'/'+year : step.id;
    if (!groups.has(key)) groups.set(key,{
      book,name,year:year ?? null,date,place,loc:site?.loc,steps:[],terms:new Set()
    });
    const group = groups.get(key);
    group.steps.push(step);
    if (site && year && date !== group.date) group.date = yearLabel(year);
    for (const term of [name,step.name,step.battle?.title,date,place,site?.loc?.label,...(site?.aliases ?? [])]) {
      if (term) group.terms.add(fold(term));
    }
  }
  const events = [...groups.values()];
  cache.set(book,events);
  return events;
}

export function matchesEvent(event,q) {
  if (!q) return true;
  for (const term of event.terms) {
    // 같은 글자로 끝나는 일본 지명·기병 명칭이 북아프리카의 자마 전투 검색에 섞이지 않도록 한다.
    if (q === '자마' && /오케하자마|괘자마/.test(term)) continue;
    if (term.includes(q)) return true;
  }
  return false;
}

// 여러 편에 같은 전투명이 있으면 해당 표제를 먼저 보여 준다.
// 더 넓은 지명·별칭 검색 결과도 버리지 않고 따로 펼칠 수 있다.
export function battleHeadings(results,query) {
  const q = fold(query);
  if (!q) return results;
  const main = results.filter(e=>{
    const name = fold(e.name.replace(/\([^()]*\)$/,''));
    return /(?:전투|대전|해전|포위전)$/.test(name) &&
      (name===q || name.replace(/(?:전투|대전|해전|포위전)$/,'')===q);
  });
  return new Set(main.map(e=>e.book.id)).size>=2 ? main : results;
}

// 시기가 불명확한 전투를 인물의 생년·나이 계산용 연도로 정렬하지 않는다.
export function findEvents(books,{query='',period='',mapped=false}={}) {
  const q = fold(query);
  const found = [];
  for (const book of books) {
    const hero = q && fold(book.name).includes(q);
    for (const event of eventsFor(book)) {
      if (mapped && !event.loc) continue;
      const year = event.year;
      if (period === 'unknown' ? year !== null : period && (year === null || Math.floor(year/500) !== Number(period))) continue;
      if (hero || matchesEvent(event,q)) found.push(event);
    }
  }
  return found.sort((a,b) => (a.year ?? Infinity) - (b.year ?? Infinity));
}
