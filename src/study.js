import { inquiryText } from './inquiry.js';
import { orderCards } from './study-order.js';

// reviewArchive에서 연 저장 한 칸의 현재 목록만 받는다. 원고·결말 함수는 실행하지 않는다.
export function studyCards(book, chapters) {
  if (!book?.steps || book.isFree || !Array.isArray(chapters)) return [];
  const used = new Set(), allowed = [], cards = [];
  for (const chapter of chapters) {
    if (!chapter || chapter.bookId !== book.id || used.has(chapter.id)) continue;
    const step = book.steps[chapter.index];
    if (!step || step.id !== chapter.id) continue;
    if (step.battle) {
      const turns = chapter.report?.turns;
      if (step.battle.training || book.exercises?.some(item=>item.id===step.id) ||
          !Number.isSafeInteger(turns) || turns<1) continue;
    } else if (!step.lines || chapter.report) continue;
    allowed.push(chapter);
    used.add(chapter.id);
    const topic = inquiryText(book,step);
    if (!topic) continue;
    const { question, choices, stronger, sources } = topic;
    if (!question?.trim() || ![0,1].includes(stronger) || choices.length!==2 ||
        !choices.every(pair=>pair?.[0]?.trim() && pair[1]?.trim()) ||
        choices[0][0]===choices[1][0] || !sources.length ||
        !sources.every(s=>s?.[0]?.trim() && /^https?:\/\//.test(s[1]))) continue;
    cards.push({ kind:'inquiry', chapters:[chapter], question, choices, stronger, sources });
  }
  return cards.concat(orderCards(book,allowed));
}

function shuffle(items, random) {
  for (let i=items.length-1;i>0;i--) {
    const j = Math.floor(random()*(i+1));
    [items[i],items[j]] = [items[j],items[i]];
  }
  return items;
}

// 문항과 보기 모두 원본을 건드리지 않고 섞는다. 두 종류가 있으면 한 종류에 몰리지 않게 한다.
export function studyRound(cards, random=Math.random) {
  const topics = shuffle(cards.filter(c=>c.kind==='inquiry'),random);
  const orders = shuffle(cards.filter(c=>c.kind==='order'),random);
  const round = [];
  for (let n=0;n<5 && (topics.length || orders.length);n++) {
    const card = ((n%2 && orders.length) || !topics.length ? orders : topics).pop();
    const flip = random()<0.5;
    round.push({ ...card, choices:flip ? [...card.choices].reverse() : [...card.choices],
      stronger:flip ? 1-card.stronger : card.stronger });
  }
  return round;
}
