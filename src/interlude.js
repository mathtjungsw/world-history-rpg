import { leads, reflections } from '../data/interludes.js';

const adapted = (text, by = null) => ({ text, by, from: ['각색'] });

export function backdrop(battle, text, id) {
  if (battle.sea) return 'sea';
  if (battle.theme === 'snow' || /눈길|눈보라|눈밭/.test(text)) return 'snow';
  if (battle.theme === 'night' || /한밤|밤이|어둠|밤의/.test(text)) return 'night';
  if (/냇물|물살|강가|강을|나루|강변|강 건너/.test(text)) return 'river';
  if (battle.siege) return 'siege';
  return (id.length % 2 ? 'tent/' : 'camp/') + battle.sides[0];
}

export const needsInterlude = (progress, step) => !progress.battle && progress.introduced !== step.id;

// 진행 중인 전투는 그대로 두고 회상 한 줄에서만 이전 전투의 연표와 자료를 연다.
export function storyStepIndex(steps, index, line) {
  return line.recapOf && steps[index - 1]?.id === line.recapOf ? index - 1 : index;
}

// 열전 경로에서만 첫 대화를 출전 앞으로 옮긴다. 원본과 전투 골라 하기는 그대로 둔다.
export function interlude(book, previous, step, records = {}) {
  if (!previous?.battle || !step.battle) return null;
  const battle = step.battle;
  const key = book + '/' + step.id;
  const opening = battle.turns?.find(event => event.turn === 1);
  const talk = opening?.talk ?? [];
  const lines = leads[key] ? [adapted(leads[key])] : [];
  const guide = talk.findIndex(line => line.from?.[0] === '안내');
  const count = guide < 0 ? talk.length : guide;
  lines.push(...talk.slice(0,count));
  if (!lines.length) return null;
  const moment = reflections[key];
  if (moment) {
    const [text, ...options] = moment;
    lines.push({ ...adapted(text), choices: options.map(([text, by, reply]) =>
      ({ text, reply: [adapted(reply, by)] })) });
  }
  const first = lines[0];
  lines[0] = { ...first, scene: first.scene ?? backdrop(battle, battle.title + first.text, step.id) };
  // 목표를 일찍 달성해 지나친 마지막 사료 해설만 되짚는다. 대사나 턴 효과는 실행하지 않는다.
  const wonAt = records?.[previous.id]?.turns;
  if (Number.isInteger(wonAt) && wonAt > 0) {
    const missed = previous.battle.turns?.filter(event => event.turn > wonAt)
      .flatMap(event => event.talk ?? []).findLast(l => !l.by && l.from?.[0] === '기록');
    if (missed && !lines.some(l => l.text === missed.text)) {
      lines.unshift({
        recapOf: previous.id,
        text: missed.text, from: ['기록', '지난 전투', ...missed.from.slice(1)],
        scene: backdrop(previous.battle,previous.battle.title + missed.text,previous.id),
      });
    }
  }
  return {
    chapter: previous.battle.title + ' → ' + battle.title,
    lines,
    battle: { ...battle, turns: battle.turns?.map(event =>
      event === opening ? { ...event, talk: talk.slice(count) } : event) },
  };
}
