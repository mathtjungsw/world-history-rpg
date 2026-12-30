import { activityDate } from './contemporaries.js';
import { lifespan } from './history-time.js';

// 연도 하나와 그 안의 계절·월·일만 받는다. 다른 연호, 이듬해, 기간과 해석이 붙은 날짜는 보류한다.
const calendar = /^(기원전\s*|서기\s*)?(\d+)년(?:\s+(?:음력|윤?\d+월|정월|\d+일|초|말|상순|중순|하순|(?:초|늦)?(?:봄|여름|가을|겨울)|새벽|아침|낮|오후|밤))*$/;
const unclear = /사후|유해|후대|회상|회고|전승|설화|소설|전설|각색|가상|추정|가정|게임상|미상|이설/;
const titleKey = title=>title.replace(/\s/g,'');

function dated(book,chapter,time) {
  const step = book.steps[chapter.index];
  if (!step || chapter.bookId!==book.id || chapter.id!==step.id || chapter.title!==step.name ||
      chapter.backgroundOf || !chapter.title?.trim() || /\d+\s*(?:년|월|일|세기)|기원전|서기\s*\d|· 배경/.test(chapter.title)) return null;
  if (step.battle) {
    const turns = chapter.report?.turns;
    if (!Number.isSafeInteger(turns) || turns<1 || step.battle.training || book.exercises?.some(e=>e.id===step.id)) return null;
  } else {
    // 이야기에서 기록과 섞인 전승이나 유동적인 결말을 확정 사건으로 묻지 않는다.
    if (!Array.isArray(step.lines) || !step.lines.some(line=>line.from?.[0]==='기록') ||
        step.lines.some(line=>['이설','소설','전승'].includes(line.from?.[0]))) return null;
  }

  const date = activityDate(step);
  if (!date || date.approximate) return null;
  const [year,when,place,role,source] = step.history;
  const match = calendar.exec(when);
  if (!match || Number(match[2])*(match[1]?.startsWith('기원전')?-1:1)!==year) return null;
  if ((!time.open && year>time.end) || (['known','estimated'].includes(time.kind) && year<time.start)) return null;
  if (!place?.trim() || [chapter.title,place,role].some(text=>unclear.test(text)) ||
      !source[0]?.trim() || !/^https:\/\/[^\s/]+/.test(source[1])) return null;
  return {chapter,year,when,place,source};
}

// reviewArchive에서 사용자가 고른 범위만 받는다. 원고 순서나 기원전 숫자의 크기로 선후를 정하지 않는다.
export function orderCards(book,chapters) {
  if (book?.isFree || !book?.steps || !chapters?.length) return [];
  const time = lifespan(book);
  const titles = new Map();
  const entries = [];
  for (const chapter of chapters) {
    const item = dated(book,chapter,time);
    if (!item) continue;
    const key = titleKey(chapter.title);
    titles.set(key,(titles.get(key) ?? 0)+1);
    entries.push(item);
  }
  // 같은 해에는 전투, 그다음 앞 장을 우선해 목록 정렬 방향과 무관하게 한 장만 고른다.
  entries.sort((a,b)=>a.year-b.year || Number(!!b.chapter.report)-Number(!!a.chapter.report) ||
    a.chapter.index-b.chapter.index);
  const cards = [];
  let prior;
  for (const item of entries) {
    if (titles.get(titleKey(item.chapter.title))>1 || item.year===prior?.year) continue;
    if (prior) {
      const sources = [prior.source];
      if (prior.source[1]!==item.source[1]) sources.push(item.source);
      cards.push({
        kind:'order',chapters:[prior.chapter,item.chapter],question:'두 장면 중 시기가 더 이른 쪽은?',
        choices:[
          [prior.chapter.title,'먼저 일어난 일이에요. '+prior.when+' · '+prior.place],
          [item.chapter.title,'그 뒤에 일어난 일이에요. '+item.when+' · '+item.place]
        ],
        stronger:0,sources
      });
    }
    prior = item;
  }
  return cards;
}
