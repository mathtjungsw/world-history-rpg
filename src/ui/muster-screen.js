import { fillArt, portraitName } from '../art/index.js';
import { musterOf, recommended } from '../battle/muster.js';
import { TACTICS, TYPES } from '../battle/rules.js';
import { createUnit } from '../battle/state.js';

const ART_SIZE = 56;

// 전투 전에 출전 장수를 고르는 화면
export function createMusterScreen({ officers, elements, onMenu }) {
  const { heading, rule, enemy, must, choose, chooseTitle, status, suggest, go, menu } = elements;
  let current = null;

  function makeCard(tag, unit, badge) {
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

  // 이름이 같은 부대는 묶어서 센다.
  function listUnits(units) {
    const counts = new Map();
    for (const { officer, name = officers[officer].name } of units) {
      const type = TYPES[officers[officer].type].name;
      const label = name.startsWith(type) ? name : `${name}(${type})`;
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
    return [...counts].map(([label, count]) => (count > 1 ? `${label} ${count}` : label)).join(', ');
  }

  function update() {
    const { muster, picked, cards } = current;
    const count = picked.size;
    const full = count >= muster.max;
    for (const [officer, card] of cards) {
      const on = picked.has(officer);
      card.setAttribute('aria-pressed', String(on));
      card.disabled = full && !on;
      card.querySelector('em').textContent = on ? '출전' : '대기';
    }
    const hint = count < muster.min ? `${muster.min - count}명을 더 골라야 해요.`
      : full ? '다 골랐어요. 바꾸려면 고른 장수를 눌러 빼세요.' : `${muster.max - count}명까지 더 고를 수 있어요.`;
    status.textContent = `출전 ${muster.must.length + count}명 / ${muster.least}~${muster.most}명\n${hint}`;
    go.disabled = count < muster.min;
  }

  function toggle(officer) {
    const { picked } = current;
    if (!picked.delete(officer)) picked.add(officer);
    update();
  }

  suggest.addEventListener('click', () => {
    current.picked = new Set(recommended(current.data, officers));
    update();
  });
  go.addEventListener('click', () => current.done([...current.picked]));
  menu.addEventListener('click', () => onMenu());

  return {
    // 고른 장수를 돌려준다. before: 처음부터 골라 둘 장수
    pick(data, roster, before = []) {
      const muster = musterOf(data, officers);
      const own = data.sides[0];
      const troops = data.units.filter(({ officer, side }) => side === own && officers[officer].soldier);
      heading.textContent = data.title;
      rule.textContent = [`${muster.scale} · 장수 ${muster.least}~${muster.most}명`, data.goal].join('\n');
      enemy.textContent = [
        `적: ${listUnits(data.units.filter(({ side }) => side !== own))}`,
        ...(troops.length ? [`함께 싸우는 부대: ${listUnits(troops)}`] : []),
      ].join('\n');
      chooseTitle.textContent = `선택 장수 · ${muster.min}~${muster.max}명 고르기`;
      must.replaceChildren(...muster.must.map((place) => makeCard('div', createUnit(place, officers, roster), '필수')));
      const cards = new Map(muster.choose.map((place) => {
        const card = makeCard('button', createUnit(place, officers, roster), '');
        card.type = 'button';
        card.addEventListener('click', () => toggle(place.officer));
        return [place.officer, card];
      }));
      choose.replaceChildren(...cards.values());
      return new Promise((done) => {
        current = { data, muster, cards, picked: new Set(before), done };
        update();
        heading.closest('section').querySelector('.scroll').scrollTop = 0;
      });
    },
  };
}
