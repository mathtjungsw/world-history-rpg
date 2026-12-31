import { skillOf, skillNote } from '../battle/signature.js';
import { growthChanges, nextGrowth } from '../battle/progression.js';
import { navalNote } from '../battle/naval.js';
import { maneuverNote } from '../battle/maneuver.js';
import { shootingNote } from '../battle/ranged.js';
import { canGuard, guardNote } from '../battle/cover.js';
import { lessonNote } from '../battle/lessons.js';
import { planLabel } from '../battle/strategy.js';
import { care, medicRate } from '../battle/medicine.js';
import { classNameOf, promotion } from '../battle/promotion.js';
import { EXP } from '../battle/growth.js';
import { fillArt, portraitName } from '../art/index.js';
import { TACTICS } from '../battle/rules.js';

const ART_SIZE = 56;

// 출전 명단에서는 인물 소개, 편성, 상세 보기를 각각 독립적으로 조작한다.
export function makeCard(unit, { onBiography, onPick, suggested, addDetails }) {
  const card = document.createElement('div');
  card.className = 'officer';

  function bioLink(kind, child) {
    const link = document.createElement('button');
    link.type = 'button';
    link.className = kind;
    link.setAttribute('aria-label', unit.name + ' 인물 소개');
    link.setAttribute('aria-haspopup', 'dialog');
    link.onclick = () => onBiography(unit);
    link.append(child);
    return link;
  }

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  fillArt(canvas, portraitName(unit), ART_SIZE);
  const portrait = bioLink('bio-portrait', canvas);
  const identity = document.createElement('div');
  identity.className = 'officer-identity';
  const name = document.createElement('strong');
  name.textContent = unit.name;
  const summary = document.createElement('small');
  summary.textContent = `${classNameOf(unit)} · 레벨\u00a0${unit.level}`;
  identity.append(bioLink('bio-name', name), summary);

  const mark = document.createElement(onPick ? 'button' : 'em');
  if (onPick) {
    mark.type = 'button';
    mark.className = 'pick-officer';
    mark.setAttribute('aria-label', unit.name + ' 출전 선택');
    mark.onclick = onPick;
    if (suggested) {
      const badge = document.createElement('b');
      badge.className = 'suggested';
      badge.textContent = '추천';
      portrait.append(badge);
    }
  } else {
    mark.textContent = '필수';
  }

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'officer-toggle';
  const details = document.createElement('div');
  details.className = 'officer-details';
  details.id = 'muster-details-' + unit.officer;
  toggle.setAttribute('aria-controls', details.id);
  function expand(open) {
    // 초빙 후보가 많아도 실제로 펼친 장수만 설명과 성장표를 한 번 만든다.
    if (open && !details.hasChildNodes()) {
      fillDetails(details, unit);
      addDetails(details);
    }
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '접기' : '펴기';
    toggle.setAttribute('aria-label', unit.name + ' 상세 정보 ' + toggle.textContent);
  }
  expand(false);
  toggle.onclick = () => expand(details.hidden);
  card.append(portrait, identity, mark, toggle, details);
  return card;
}

function fillDetails(text, unit) {
  const tactics = Object.entries(unit.tactics).map(([id, count]) => `${TACTICS[id].name} ${count}`);
  // 이름과 숫자가 다른 줄로 갈라지지 않게 줄바꿈 없는 빈칸을 쓴다.
  const path = promotion(unit);
  const notes = [
    `병력\u00a0${unit.maxTroops} · 공격\u00a0${unit.attack} · 방어\u00a0${unit.defense} · 지력\u00a0${unit.intellect}`,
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
  text.append(...notes.map((note) => {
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
    for (const step of growthChanges(unit, from)) {
      const line = document.createElement('small');
      line.className = 'rank-note';
      line.textContent = '레벨 ' + step.level + ' · ' + step.title + ' · ' + step.detail;
      item.append(line);
    }
    const next = document.createElement('small');
    next.className = 'rank-note';
    next.textContent = classNameOf(unit)+' · '+nextGrowth(unit);
    item.append(next);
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
