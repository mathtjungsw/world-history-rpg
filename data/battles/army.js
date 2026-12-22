// 부대를 짧게 적는 도구. 전투마다 난이도는 level의 own(우리 편)과 foe(적) 두 숫자로 맞춘다.

// 병과의 이름만 적으면 이름 없는 부대다.
const SOLDIERS = {
  infantry: 'soldierInfantry', spear: 'soldierSpear', cavalry: 'soldierCavalry', horsearcher: 'soldierHorsearcher', archer: 'soldierArcher',
  elephant: 'soldierElephant', trireme: 'soldierTrireme', quinquereme: 'soldierQuinquereme', seki: 'soldierSeki', atake: 'soldierAtake',
};

// 꼭 나가는 우리 장수. list: [장수, x, y]
export const own = (side, level, ...list) => list.map(([officer, x, y]) => ({ officer, side, x, y, level }));

// 적. names: { 병과: 부대 이름 }, list: [장수나 병과, x, y, 더할 레벨, ai, 다른 이름]
// 이름 없는 부대의 id는 cavalry-1, cavalry-2처럼 적은 순서대로 붙는다.
// level의 소수는 4분의 1 단위다. 0.5면 넷 가운데 앞의 둘이 레벨 1만큼 높다.
export function foes(side, level, names, list) {
  const base = Math.floor(level);
  const seen = {};
  return list.map(([who, x, y, more = 0, ai, name], index) => {
    const one = { officer: SOLDIERS[who] ?? who, side, x, y, level: Math.max(1, base + more + (index % 4 < (level - base) * 4 ? 1 : 0)), ...(ai && { ai }) };
    if (!SOLDIERS[who]) return one;
    seen[who] = (seen[who] ?? 0) + 1;
    return { id: `${who}-${seen[who]}`, ...one, name: name ?? names[who] };
  });
}

// 고를 수 있는 장수. 추천하는 순서로 띄어 적는다.
export const pick = (names) => names.split(' ').map((officer) => ({ officer }));
