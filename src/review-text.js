import { afterBattle } from './aftermath.js';
import { describeReport } from './battle/events.js';
import { missedRecords } from './history-outcome.js';
import { interlude } from './interlude.js';

const validReport = report => Number.isSafeInteger(report?.turns) && report.turns > 0;

// 함수형 결말은 앞선 전적과 도전 달성 여부에 따라 달라진다. 구버전의 빈 도전 목록도 허용한다.
function storyLines(book, step, records, index) {
  if (typeof step.lines !== 'function') return step.lines;
  const previous = {};
  const summary = [];
  for (const { id, battle } of book.steps.slice(0,index)) {
    const report = records[id];
    if (!battle || !validReport(report)) continue;
    const bonus = Array.isArray(report.bonus) ? report.bonus.filter(Boolean) : [];
    previous[id] = { ...report, bonus };
    summary.push(describeReport(battle,previous[id]));
  }
  return step.lines(previous,summary);
}

// 복습 목록에서 열린 본편 한 장의 원고만 구성한다. 선택지와 답변은 원래 줄에 두고 분기를 실행하지 않는다.
export function reviewSections(book, step, records = {}) {
  // 옛 재현 전투와 ID가 같은 본편 이야기 11곳을 살리기 위해 단계 객체로 대조한다.
  if (!step || book?.isFree || step.battle?.training) return [];
  const index = book?.steps?.indexOf(step) ?? -1;
  if (index < 0) return [];
  if (!step.battle) {
    const lines = storyLines(book,step,records,index);
    return lines?.length ? [{title:'이야기', lines}] : [];
  }

  const report = records[step.id];
  if (!validReport(report)) return [];
  const sections = [];
  // 지난 전투의 보충 기록은 해당 전투에서만 읽는다. 이미 출전 앞으로 옮긴 대사를 다시 넣지 않는다.
  const bridge = interlude(book.id,book.steps[index-1],step);
  if (bridge) sections.push({title:'출전 전',lines:bridge.lines});
  const battle = bridge?.battle ?? step.battle;
  const held = battle.win?.some(goal => goal.type === 'after' && goal.turn + 1 === report.turns);
  for (const {turn,talk} of battle.turns ?? []) {
    if (turn > report.turns || (turn === report.turns && held)) continue;
    const lines = talk?.filter(line=>line.from?.[0] !== '안내');
    if (lines?.length) sections.push({title:turn+'턴',lines});
  }
  const missed = missedRecords(step.battle,report.turns);
  if (missed.length) sections.push({
    title:'지나친 기록',
    note:'작전이 일찍 끝나 전투 중에 나오지 않은 해설이에요.',
    lines:missed.map(({turn,text,from})=>({text,from:[from[0],turn+'턴',...from.slice(1)]}))
  });
  const after = afterBattle(book,step,report);
  if (after) sections.push({title:'전투 뒤',lines:after.lines});
  return sections;
}
