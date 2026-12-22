import { fillArt, portraitName } from '../art/index.js';
import { TACTICS, TYPES } from '../battle/rules.js';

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
  const notes = [
    `${TYPES[unit.type].name} · 레벨\u00a0${unit.level} · 병력\u00a0${unit.maxTroops}`,
    `공격\u00a0${unit.attack} · 방어\u00a0${unit.defense} · 지력\u00a0${unit.intellect}`,
    ...(tactics.length ? [`책략 ${tactics.join(', ')}`] : []),
  ];
  text.append(name, ...notes.map((note) => {
    const small = document.createElement('small');
    small.textContent = note;
    return small;
  }));
  const mark = document.createElement('em');
  mark.textContent = badge;
  card.append(canvas, text, mark);
  return card;
}
