import { skillOf, skillNote, SIGNATURE_LEVEL } from '../battle/signature.js';
import { fieldNote, FIELD_LEVEL } from '../battle/discipline.js';
import { navalNote } from '../battle/naval.js';
import { maneuverNote } from '../battle/maneuver.js';
import { shootingNote } from '../battle/ranged.js';
import { canGuard, guardNote } from '../battle/cover.js';
import { LESSON_LEVEL, learned, lessonNote, reward } from '../battle/lessons.js';
import { planLabel } from '../battle/strategy.js';
import { care, medicRate } from '../battle/medicine.js';
import { advances, classNameOf, promotion } from '../battle/promotion.js';
import { EXP } from '../battle/growth.js';
import { fillArt, portraitName } from '../art/index.js';
import { TACTICS } from '../battle/rules.js';

const ART_SIZE = 56;

// 장수의 초상화와 능력치를 보여 주는 카드. badge: 오른쪽에 적는 말
export function makeCard(tag, unit, badge) {
  const card = document.createElement(tag);
  card.className = 'officer';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  fillArt(canvas, portraitName(unit), ART_SIZE);
  const text = document.createElement('span');
  const name = document.createElement('strong');
  name.textContent = unit.name;
  const tactics = Object.entries(unit.tactics).map(([id, count]) => `${TACTICS[id].name} ${count}`);
  // 이름과 숫자가 다른 줄로 갈라지지 않게 줄바꿈 없는 빈칸을 쓴다.
  const path = promotion(unit);
  const notes = [
    `${classNameOf(unit)} · 레벨\u00a0${unit.level} · 병력\u00a0${unit.maxTroops}`,
    `공격\u00a0${unit.attack} · 방어\u00a0${unit.defense} · 지력\u00a0${unit.intellect}`,
    ...(tactics.length ? [`책략 ${tactics.join(', ')}`] : []),
    ...(unit.strategy ? [planLabel(unit)+' · 직접 지휘 전용'] : []),
    ...(canGuard(unit) ? [guardNote] : []),
    ...(shootingNote(unit) ? [shootingNote(unit)] : []),
    ...(navalNote(unit) ? [navalNote(unit)] : []),
    ...(maneuverNote(unit) ? [maneuverNote(unit)] : []),
    ...(unit.medic ? ['직접 지휘 · 회복 최대 '+medicRate(unit)+'% · 간파 · '+(unit.level<care.relief.level ? '20레벨에 ' : '')+'구호'] : []),
    ...(skillOf(unit) ? [skillNote(unit)] : []),
    ...(unit.lesson ? [lessonNote(unit)] : []),
  ];
  text.append(name, ...notes.map((note) => {
    const small = document.createElement('small');
    small.textContent = note;
    return small;
  }));
  if (unit.general && unit.growth) text.append(experienceMeter(unit));
  if (path) {
    const line = document.createElement('small');
    line.className = 'rank-note';
    line.textContent = (path.rank ? path.rank + '차' : '기본') + ' · ' + path.detail;
    text.append(line);
  }
  const mark = document.createElement('em');
  mark.textContent = badge;
  card.append(canvas, text, mark);
  return card;
}


export function experienceMeter(unit) {
  const meter = document.createElement('span');
  meter.className = 'xp-meter';
  const bar = document.createElement('progress');
  bar.max = EXP.level;
  bar.value = unit.exp;
  bar.setAttribute('aria-label', unit.name + ' 경험치');
  meter.append('경험치 ' + unit.exp + '/' + EXP.level, bar, '다음 레벨까지 ' + (EXP.level-unit.exp));
  return meter;
}

export function showGrowth(body, rows) {
  if (!rows.length) return;
  const list = document.createElement('section');
  list.className = 'growth-list';
  const heading = document.createElement('h3');
  heading.textContent = '장수 성장 · ' + rows.length + '명';
  list.append(heading);
  rows.sort((a,b) => (b.unit.level-b.from) - (a.unit.level-a.from) || b.exp-a.exp);
  for (const {unit, from, exp} of rows) {
    const item = document.createElement('article');
    const portrait = document.createElement('canvas');
    portrait.setAttribute('aria-hidden','true');
    fillArt(portrait, portraitName(unit), ART_SIZE);
    const title = document.createElement('strong');
    const levels = unit.level - from;
    title.textContent = unit.name + ' · 레벨 ' + from + (levels ? ' → ' + unit.level : '');
    const gain = document.createElement('b');
    gain.textContent = '경험치 +' + exp;
    item.append(portrait, title, gain, experienceMeter(unit));
    const path = promotion(unit);
    if (path) {
      const ranks = advances(unit, from);
      const line = document.createElement('small');
      line.className = 'rank-note';
      line.textContent = (ranks.length ? '승급! ' + ranks.join(' → ') : path.name) + ' · ' + path.note;
      item.append(line);
    }
    if (skillOf(unit) && from < SIGNATURE_LEVEL && unit.level >= SIGNATURE_LEVEL) {
      const line = document.createElement('small');
      line.className = 'rank-note';
      line.textContent = '고유 기술 습득 · ' + skillOf(unit).name;
      item.append(line);
    }
    if (unit.medic && from < care.relief.level && unit.level >= care.relief.level) {
      const line = document.createElement('small');
      line.className = 'rank-note';
      line.textContent = '구호 습득 · '+care.relief.detail;
      item.append(line);
    }
    if (fieldNote(unit) && from < FIELD_LEVEL && unit.level >= FIELD_LEVEL) {
      const note = document.createElement('small');
      note.className = 'rank-note';
      note.textContent = '레벨 ' + FIELD_LEVEL + ' · ' + fieldNote(unit);
      item.append(note);
    }
    if (learned(unit, from)) {
      const skill = document.createElement('small');
      skill.className = 'rank-note';
      skill.textContent = '레벨 ' + LESSON_LEVEL + ' · ' + reward(unit) + ' · 전투당 ' + unit.tacticMax[unit.lesson.key] + '회';
      item.append(skill);
    }
    if (levels) {
      item.className = 'promoted';
      const stats = document.createElement('small');
      const labels = { troops:'최대 병력', attack:'공격', defense:'방어', intellect:'지력' };
      stats.textContent = Object.entries(labels).filter(([key]) => unit.growth[key])
        .map(([key,label]) => label + ' +' + unit.growth[key]*levels).join(' · ');
      item.append(stats);
    }
    list.append(item);
  }
  body.append(list);
}
