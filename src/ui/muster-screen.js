import { musterOf, recommended } from '../battle/muster.js';
import { TYPES } from '../battle/rules.js';
import { createUnit, isAfloat } from '../battle/state.js';
import { makeCard } from './officer-card.js';

// 전투 전에 출전 장수를 고르는 화면
export function createMusterScreen({ officers, elements, onMenu }) {
  const { heading, rule, enemy, must, choose, chooseTitle, guests, guestTitle, foeNote, status, suggest, go, menu } = elements;
  let current = null;

  // 이름이 같은 부대는 묶어서 센다.
  function listUnits(data, units) {
    const counts = new Map();
    for (const place of units) {
      const { name, type: kind } = createUnit(place, officers, {}, isAfloat(data, place));
      const type = TYPES[kind].name;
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
    // 고른 장수를 돌려준다. before: 처음부터 골라 둘 장수, owned: 내 장수
    pick(data, roster, owned, before = []) {
      const muster = musterOf(data, officers);
      const own = data.sides[0];
      heading.textContent = data.title;
      rule.textContent = [`${muster.scale} · 장수 ${muster.least}~${muster.most}명`, data.goal].join('\n');
      const foes = data.units.filter(({ side }) => side !== own);
      const levels = foes.map((place) => createUnit(place, officers).level);
      enemy.textContent = `적 (레벨 ${Math.min(...levels)}~${Math.max(...levels)}): ${listUnits(data, foes)}`;
      chooseTitle.textContent = `선택 장수 · ${muster.min}~${muster.max}명 고르기`;
      must.replaceChildren(...muster.must.map((place) => makeCard('div', createUnit(place, officers, roster, isAfloat(data, place)), '필수')));
      const cards = new Map(muster.choose.map((place) => {
        const card = makeCard('button', createUnit(place, officers, roster, isAfloat(data, place)), '');
        card.type = 'button';
        card.addEventListener('click', () => toggle(place.officer));
        return [place.officer, card];
      }));
      const [here, away] = [false, true].map((guest) =>
        muster.choose.filter((place) => Boolean(place.guest) === guest).map(({ officer }) => cards.get(officer)));
      choose.replaceChildren(...here);
      guests.replaceChildren(...away);
      const against = Object.keys(owned).filter((id) => data.units.some(({ officer, side }) => officer === id && side !== own));
      guestTitle.hidden = !away.length;
      guests.hidden = !away.length;
      foeNote.hidden = !against.length;
      foeNote.textContent = `내 장수 가운데 이 전투에서 적으로 나와 데려갈 수 없는 장수: ${against.map((id) => officers[id].name).join(', ')}`;
      return new Promise((done) => {
        current = { data, muster, cards, picked: new Set(before), done };
        update();
        heading.closest('section').querySelector('.scroll').scrollTop = 0;
      });
    },
  };
}
