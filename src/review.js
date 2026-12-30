import { skipShelf } from './shelf.js';
import { catchUp } from './save.js';
import { eventInfo } from './history-time.js';
import { inquiryText } from './inquiry.js';
import { outcomes } from '../data/history/outcomes.js';
import { backgroundOf } from './viewpoints.js';
import { reviewSections } from './review-text.js';

const valid = record => Number.isSafeInteger(record?.turns) && record.turns > 0;

function reportOf(record) {
  if (!valid(record)) return null;
  const bonus = Array.isArray(record.bonus) ? record.bonus.filter(goal =>
    typeof goal?.text === 'string' && typeof goal.done === 'boolean'
  ).map(({text,done}) => ({text,done})) : [];
  return { turns:record.turns, bonus };
}

// 저장 하나의 본편 진행만 본다. 도감은 장면 시작 때 이미 기록되며, 자유 전투에는 다른 회차의 기록도 있다.
export function reviewArchive(book, saved) {
  if (!book?.steps || book.isFree || !saved || (saved.step === 'end' && saved.battle)) return [];
  const current = skipShelf(saved,book);
  // 복습에서는 손상된 승리 보고서가 완독의 증거가 되지 않게 한다.
  const progress = current.step === 'end' ? catchUp({
    ...current, records:Object.fromEntries(Object.entries(current.records ?? {}).filter(([,r])=>valid(r)))
  },book.steps) : current;
  const limit = progress.step === 'end' ? book.steps.length : book.steps.findIndex(s=>s.id === progress.step);
  if (limit <= 0) return [];

  // 현재 장은 전투 결과창이나 첫 대사에서 멈춘 상태일 수 있다. 지난 장의 원고만 공개한다.
  const chapters = [];
  for (let index=0; index<limit; index++) {
    const step = book.steps[index];
    const report = step.battle ? reportOf(progress.records?.[step.id]) : null;
    if (step.battle) {
      if (!report || step.battle.training || book.exercises?.some(s=>s.id === step.id)) continue;
    } else if (!step.lines) continue;
    const moment = eventInfo(book,step);
    chapters.push({
      bookId:book.id, index, id:step.id, backgroundOf:backgroundOf(book,step), title:step.name, moment, report,
      // 결말처럼 기록에 따라 달라지는 장은 그 시점까지의 전적만 건넨다.
      read() {
        const records = {};
        for (const chapter of chapters) {
          if (chapter.index > index) break;
          if (chapter.report) records[chapter.id] = chapter.report;
        }
        return {
          sections:reviewSections(book,step,records),
          outcome:step.battle && outcomes[book.id+'/'+step.id],
          inquiry:inquiryText(book,step),
          battle:step.battle && { title:step.battle.title, goal:step.battle.goal }
        };
      }
    });
  }
  return chapters;
}
