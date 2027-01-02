import { eastViews } from '../data/history/viewpoints-east.js';
import { westViews } from '../data/history/viewpoints-west.js';

// 제목이나 연도가 같다는 이유만으로 같은 사건에 넣지 않는다.
const order = ['chaeroneia338','zama','jiangxia208','chibi','yilingRelief','wan214','shallows215','hefei215','ford215','gate1107','stone1107','gahan1108','yeong1108','mohi','ankara1402','rocca1496','garigliano1503','tenochtitlan','tunis1535','preveza1538','mima1569','mikata1572','naga1575','matsu1590','wood1590','noryang','ueda1600','waterloo'];
export const viewpoints = [...westViews,...eastViews].sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const byBook = new Map();
for (const event of viewpoints) {
  for (const person of event.people) {
    if (!byBook.has(person.book)) byBook.set(person.book,new Map());
    const scenes = byBook.get(person.book);
    for (const id of person.scenes) scenes.set(id,event);
  }
}

export function viewsForBook(book) {
  return book?.isFree ? [] : [...new Set(byBook.get(book?.id)?.values())];
}

export function viewpointFor(book,step) {
  const scenes = byBook.get(book?.id);
  // 한 열전에서도 본편 장과 별도 재현이 ID를 공유할 수 있다.
  if (!scenes || book.isFree || !step || step.battle?.training || !book.steps?.includes(step)) return null;
  return scenes.get(step.id) ?? scenes.get(backgroundOf(book,step)) ?? null;
}

export function backgroundOf(book,step) {
  if (!step.battle && step.id.endsWith('Story')) {
    const id = step.id.slice(0,-5);
    if (book.steps.some(s=>s.id===id && s.battle)) return id;
  }
  return null;
}

// 원래의 저장 한 칸에서 H9가 공개한 장만, 본편 순서대로 돌려준다.
export function relatedChapters(person,chapters) {
  return chapters.filter(c=>c.bookId===person.book &&
    (person.scenes.includes(c.id) || (c.backgroundOf && person.scenes.includes(c.backgroundOf))));
}
