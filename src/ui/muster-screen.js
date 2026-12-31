import { growthButton } from './growth-guide.js';
import { unitNote, rangeText } from '../battle/discipline.js';
import { classNameOf, promotion } from '../battle/promotion.js';
import { advantage } from '../battle/combat.js';
import { musterOf, recommended } from '../battle/muster.js';
import { TYPES } from '../battle/rules.js';
import { createUnit, shipIn } from '../battle/state.js';
import { equipmentGuide } from './equipment-guide.js';
import { routeGuide } from './route-guide.js';
import { makeCard } from './officer-card.js';
import { mountedNote } from './corps-guide.js';

// 일반 공격의 병과 보정만 비교한다. 같은 병과의 적은 한 번만 표시한다.
export function matchups(unit, foes) {
  const groups = new Map();
  for (const foe of foes) {
    const factor = advantage(unit, foe);
    if (factor === 1) continue;
    if (!groups.has(factor)) groups.set(factor, new Set());
    groups.get(factor).add(TYPES[foe.type].name);
  }
  return [...groups].sort(([a],[b]) => b-a).map(([factor, names]) => ({
    factor, text: '공격 ×' + factor + ' · ' + [...names].join(', '),
  }));
}

export function candidates(units, query, order) {
  const normalize = text => text.replace(/\s/g,'').toLowerCase();
  const word = normalize(query);
  const found = units.filter(u => !word || normalize([u.name, TYPES[u.type].name, ...(promotion(u)?.names ?? [])].join(' ')).includes(word));
  if (['level','attack','defense','intellect','maxTroops'].includes(order)) {
    found.sort((a,b) => b[order] - a[order]);
  }
  return found;
}

// 양측 특수 전술로 얻은 경험치를 이월하면 추천 편성으로 오래 막힐 수 있다.
// 실제로 교체할 수 있을 때만 재도전 안내를 띄우고 선택은 그대로 둔다.
export function retryTip(data,before,officers) {
  const change = {
    'liubei/dingjun':['huangquan','zhangzhu','liufeng'],
    'wellington/sanMarcial':['longa','cole'],
  }[data.campaign+'/'+data.chapter];
  if (!change || !before.includes(change[0])) return '';
  const choices = change.slice(1).filter(id=>!before.includes(id) &&
    data.muster.choose.some(p=>!p.guest && p.officer===id));
  if (!choices.length) return '';
  return '자동 전투가 어렵다면 한 자리를 바꿔 보세요.\n'+
    officers[change[0]].name+' → '+choices.map(id=>officers[id].name).join(' / ');
}

// 전투 전에 출전 장수를 고르는 화면
export function createMusterScreen({ officers, elements, onMenu, onBiography }) {
  const { heading, rule, enemy, must, choose, chooseTitle, guests, guestTitle, foeNote, status, suggest, go, menu } = elements;
  let current = null;

  const jump = document.createElement('button');
  jump.type = 'button';
  jump.className = 'jump-choose';
  jump.textContent = '장수 선택 ↓';
  heading.before(jump);
  chooseTitle.tabIndex = -1;
  jump.onclick = () => {
    chooseTitle.scrollIntoView({ block:'start' });
    chooseTitle.focus({ preventScroll:true });
  };
  const tools = document.createElement('div');
  tools.className = 'muster-tools';
  tools.innerHTML = `
    <input type="search" placeholder="장수 이름 · 병과 검색" aria-label="출전 후보 검색">
    <select aria-label="출전 후보 정렬">
      <option value="">기본 순서</option><option value="level">레벨순</option>
      <option value="attack">공격순</option><option value="defense">방어순</option>
      <option value="intellect">지력순</option><option value="maxTroops">병력순</option>
    </select>
    <output hidden>일치하는 장수가 없어요.</output>`;
  chooseTitle.after(tools);
  const search = tools.querySelector('input');
  const order = tools.querySelector('select');
  const lineup = document.createElement('div');
  lineup.className = 'lineup';
  lineup.setAttribute('aria-label','선택 장수 · 누르면 제외');
  status.after(lineup);
  const directions = document.createElement('p');
  directions.className = 'match-note';
  directions.textContent = '초상화나 이름을 누르면 인물 소개를 볼 수 있어요. 능력치나 출전·대기 표시를 눌러 편성하세요.\n공격 배율은 해당 적 병과를 일반 공격할 때의 상성이에요. 표시가 없으면 기본 배율이에요.';
  enemy.after(directions);

  function renderList() {
    const { units, cards, visitors } = current;
    const shown = candidates(units, search.value, order.value);
    const here = [], away = [];
    for (const u of shown) (visitors.has(u.officer) ? away : here).push(cards.get(u.officer));
    choose.replaceChildren(...here);
    guests.replaceChildren(...away);
    guestTitle.hidden = guests.hidden = !away.length;
    choose.hidden = !here.length;
    tools.querySelector('output').hidden = shown.length !== 0;
  }
  search.oninput = order.onchange = renderList;

  function update() {
    const { muster, picked, cards } = current;
    const count = picked.size;
    const full = count >= muster.max;
    for (const [officer, card] of cards) {
      const on = picked.has(officer);
      const pick = card.querySelector('.pick-officer');
      pick.setAttribute('aria-pressed', String(on));
      pick.disabled = full && !on;
      card.classList.toggle('selected', on);
      card.querySelector('em').textContent = on ? '출전' : '대기';
    }
    const selected = current.units.filter(u => picked.has(u.officer));
    lineup.replaceChildren(...selected.map(unit => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = unit.name + ' ×';
      chip.setAttribute('aria-label',unit.name + ' 출전 제외');
      chip.onclick = () => toggle(unit.officer);
      return chip;
    }));
    lineup.hidden = !selected.length;
    current.route?.draw(count);
    const troops = [...current.fixed,...selected].reduce((sum,u) => sum + u.troops,0);
    const hint = count < muster.min ? `${muster.min - count}명을 더 골라야 해요.`
      : full ? '교체하려면 아래 이름 옆 ×를 누르세요.' : `${muster.max - count}명까지 더 고를 수 있어요.`;
    status.textContent = `출전 ${muster.must.length + count}명 / ${muster.least}~${muster.most}명 · 장수 병력 ${troops.toLocaleString('ko-KR')}\n${hint}`;
    go.disabled = count < muster.min;
  }

  function toggle(officer) {
    const { picked } = current;
    if (!picked.delete(officer)) picked.add(officer);
    update();
  }

  suggest.addEventListener('click', () => {
    current.picked = new Set(recommended(current.data, officers));
    search.value = '';
    renderList();
    update();
  });
  go.addEventListener('click', () => current.done([...current.picked]));
  menu.addEventListener('click', () => onMenu());

  return {
    // 고른 장수를 돌려준다. before: 처음부터 골라 둘 장수, owned: 내 장수
    pick(data, roster, owned, before = [], event = null) {
      const muster = musterOf(data, officers);
      const own = data.sides[0];
      heading.textContent = data.title;
      if (event) {
        const when = document.createElement('small');
        when.className = 'muster-when';
        when.textContent = event.where + '\n' + event.who;
        const source = document.createElement('a');
        source.href = event.source[1];
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = '시기·장소 자료 ↗';
        source.setAttribute('aria-label',source.textContent+' '+event.source[0]+' (새 창)');
        when.append(' ',source);
        heading.append(when);
      }
      const history = data.muster.legacy ? '저장 당시의 편성으로 이어갑니다.'
        : data.muster.former ? '당시 참전이 불분명하거나 어려운 자리는 가상 지휘관이 맡아요.' : '';
      const boarding = data.sea ? '승선하면 육상 전용 전술은 쓸 수 없어요. 장수의 레벨과 경험치는 유지됩니다.' : '';
      rule.textContent = [`${muster.scale} · 장수 ${muster.least}~${muster.most}명`, data.goal, history, boarding,
        retryTip(data,before,officers)].filter(Boolean).join('\n');
      rule.parentElement.querySelector('.route-guide')?.remove();
      const route = data.route ? routeGuide(data) : null;
      if (route) rule.after(route.element);
      const build = place => createUnit(place, officers, roster, shipIn(data, place), true);
      const fixed = muster.must.map(build);
      const units = muster.choose.map(build);
      const visitors = new Set(muster.choose.filter(p => p.guest).map(p => p.officer));
      const suggested = new Set(recommended(data, officers));
      const foes = data.units.filter(p => p.side !== own).map(p => createUnit(p, officers, {}, shipIn(data,p)));
      enemy.parentElement.querySelector('.equipment-guide')?.remove();
      const guide = equipmentGuide(data,[...fixed,...units.filter(u=>!visitors.has(u.officer))],foes);
      if (guide) enemy.after(guide);
      const levels = foes.map(u => u.level);
      const counts = new Map();
      for (const foe of foes) {
        const {name,type} = foe;
        const position = data.sea && !foe.afloat ? '육상 ' : '';
        const label = foe.corps ? name + '(' + classNameOf(foe) + ')' : name.includes(TYPES[type].name) ? name : name + '(' + TYPES[type].name + ')';
        counts.set(position+label,(counts.get(position+label) ?? 0)+1);
      }
      enemy.textContent = '적 ' + foes.length + '부대 · 레벨 ' + Math.min(...levels) + '~' + Math.max(...levels)
        + (data.fieldVersion ? ' · 병력 ' + foes.reduce((sum,u)=>sum+u.troops,0).toLocaleString('ko-KR') : '')
        + '\n' + [...counts].map(([name,n]) => n > 1 ? name + ' ×' + n : name).join(', ');
      function cardFor(unit, required) {
        const card = makeCard('div', unit, required ? '필수' : '');
        const info = card.querySelector('span');
        const reach = document.createElement('small');
        const station = !data.sea ? '' : unit.afloat ? '승선 · ' : '육상 잔류 · ';
        reach.textContent = station + (officers[unit.officer].fictional ? '가상 지휘관 · ' : '') + rangeText(unit);
        for (const line of [unitNote(unit),mountedNote(unit)].filter(Boolean)) {
          const note = document.createElement('small');
          note.className = 'rank-note';
          note.textContent = line;
          info.append(note);
        }
        info.insertBefore(reach, info.querySelector('.xp-meter'));
        if (unit.lesson) info.append(growthButton(unit, '출전'));
        for (const {factor,text} of matchups(unit, foes)) {
          const note = document.createElement('small');
          note.className = factor > 1 ? 'strong-hit' : 'weak-hit';
          note.textContent = (unit.corps || foes.some(foe=>foe.corps) ? '기본 상성 · ' : '') + text;
          info.append(note);
        }
        if (!required && suggested.has(unit.officer)) {
          const badge = document.createElement('b');
          badge.className = 'suggested';
          badge.textContent = '추천';
          info.querySelector('strong').after(badge);
        }
        for (const part of card.querySelectorAll('canvas, strong')) {
          const link = document.createElement('button');
          link.type = 'button';
          link.className = part.tagName === 'CANVAS' ? 'bio-portrait' : 'bio-name';
          link.setAttribute('aria-label', unit.name + ' 인물 소개');
          link.setAttribute('aria-haspopup', 'dialog');
          link.onclick = () => onBiography(unit);
          part.replaceWith(link);
          link.append(part);
        }
        return card;
      }
      chooseTitle.textContent = '선택 장수 · ' + muster.min + '~' + muster.max + '명 고르기';
      must.replaceChildren(...fixed.map(u => cardFor(u,true)));
      const cards = new Map(units.map(unit => {
        const card = cardFor(unit,false);
        const pick = document.createElement('button');
        pick.type = 'button';
        pick.className = 'pick-officer';
        pick.setAttribute('aria-label', unit.name + ' 출전 선택');
        pick.onclick = () => toggle(unit.officer);
        card.append(pick);
        return [unit.officer, card];
      }));
      search.value = order.value = '';
      const against = Object.keys(owned).filter((id) => data.units.some(({ officer, side }) => officer === id && side !== own));
      foeNote.hidden = !against.length;
      foeNote.textContent = `내 장수 가운데 이 전투에서 적으로 나와 데려갈 수 없는 장수: ${against.map((id) => officers[id].name).join(', ')}`;
      return new Promise((done) => {
        current = { data, muster, cards, units, visitors, fixed, route, picked: new Set(before), done };
        renderList();
        update();
        heading.closest('section').querySelector('.scroll').scrollTop = 0;
      });
    },
  };
}
