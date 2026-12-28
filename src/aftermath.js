import { aftermath, afterScenes } from '../data/history/aftermath.js';
import { stageLines } from '../data/history/staging.js';
import { adapted } from '../data/stories/lines.js';
import { backdrop } from './interlude.js';

// 새 진행 단계를 만들지 않고 방금 마친 전투의 연대·장소에서 이야기를 잇는다.
export function afterBattle(book, step, report) {
  if (book.isFree || !step?.battle || step.battle.training || book.exercises?.some(s => s.id === step.id)) return null;
  if (!Number.isSafeInteger(report?.turns) || report.turns < 1) return null;
  const key = book.id + '/' + step.id;
  const beats = aftermath[key];
  if (!beats) return null;
  const lines = beats.map(([by, text, voice]) => adapted(by, text, voice && { voice }));
  const { battle, id } = step;
  lines[0].scene = afterScenes[key] ?? backdrop(battle, battle.title + ' ' + lines[0].text, id);
  stageLines(book.id,id,lines);
  return { chapter: '전투 뒤 · ' + battle.title, lines };
}
