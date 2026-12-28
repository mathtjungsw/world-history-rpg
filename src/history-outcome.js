import { outcomes } from '../data/history/outcomes.js';

// 연출과 보상을 재생하지 않도록 대화의 표시용 값만 복사한다.
// 버티기는 다음 아군 턴의 사건이 시작되기 전에 승리 판정이 난다.
export function missedRecords(battle, turns) {
  if (!Number.isSafeInteger(turns) || turns < 1) return [];
  const held = battle.win?.some(goal => goal.type === 'after' && turns === goal.turn + 1);
  const seen = new Set();
  const notes = [];
  for (const event of battle.turns ?? []) {
    for (const { by, text, from, choices } of event.talk ?? []) {
      if (by || choices || !text || !['기록','해설','이설'].includes(from?.[0])) continue;
      if (!seen.has(text) && (event.turn > turns || (held && event.turn === turns))) {
        notes.push({ turn:event.turn, text, from:[...from] });
      }
      seen.add(text);
    }
  }
  return notes;
}

// 전투 골라 하기도 방금 끝낸 시도의 턴을 쓴다. 과거 최고 기록이나 패배 횟수로 판단하지 않는다.
export function victoryHistory(book, step, report) {
  if (!step?.battle || !Number.isSafeInteger(report?.turns) || report.turns < 1 || step.battle.training) return null;
  if (book.exercises?.some(s=>s.id===step.id)) return { reenactment:true };
  const outcome = outcomes[book.id+'/'+step.id];
  const missed = missedRecords(step.battle,report.turns);
  return outcome || missed.length ? { outcome, missed } : null;
}
