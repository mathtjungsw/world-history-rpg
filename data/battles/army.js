// 부대를 짧게 적는 도구. 전투마다 난이도는 level의 own(우리 편)과 foe(적) 두 숫자로 맞춘다.

// 병과의 이름만 적으면 이름 없는 부대다.
const SOLDIERS = {
  infantry: 'soldierInfantry', spear: 'soldierSpear', cavalry: 'soldierCavalry', horsearcher: 'soldierHorsearcher', archer: 'soldierArcher',
  musket: 'soldierMusket', cannon: 'soldierCannon',
  elephant: 'soldierElephant', chariot: 'soldierChariot', trireme: 'soldierTrireme', quinquereme: 'soldierQuinquereme', seki: 'soldierSeki', atake: 'soldierAtake',
  nuseon: 'soldierNuseon', kwaeseon: 'soldierKwaeseon', frigate: 'soldierFrigate', liner: 'soldierLiner', gunboat: 'soldierGunboat',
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
    if (!SOLDIERS[who]) return { ...one, ...(name && { name }) };
    seen[who] = (seen[who] ?? 0) + 1;
    return { id: `${who}-${seen[who]}`, ...one, name: name ?? names[who] };
  });
}

// 고를 수 있는 장수. 추천하는 순서로 띄어 적는다.
export const pick = (names) => names.split(' ').map((officer) => ({ officer }));

// 전투 자료의 되풀이되는 부분을 짧게 적는 도구
export const beat = (...units) => [units.length > 1 ? { type: 'defeatAll', units } : { type: 'defeat', unit: units[0] }];
export const fall = (...units) => units.map((unit) => ({ type: 'defeat', unit }));
export const alive = (side) => [{ type: 'survive', side, generals: true, text: '장수 전원 생존' }];
export const within = (turn) => [{ type: 'within', turn, text: `${turn}턴 안에 승리` }];
export const come = (...units) => ({ type: 'order', units, ai: 'advance' });
// rate는 남는 비율이다. 0.9면 공격력과 방어력이 열에 하나만큼 줄어든다.
export const weaken = (rate, ...units) => ({ type: 'weaken', units, rate });
export const startle = (side) => ({ type: 'confuse', side });

// 순서표의 전투마다 성을 짓는 방식을 정한다. 전투 자료에 build가 있으면 그것을 따른다.
export const built = (build, steps) => steps.map((step) => (step.battle ? { ...step, battle: { build, ...step.battle } } : step));

// 순서표에서 전투의 레벨을 정한다. own은 아군의 첫 합류 레벨(기존 장수는 저장 레벨 유지), more는 적 레벨에 더하는 수다.
// more의 소수는 foes()의 level처럼 4분의 1 단위로 나누어 붙는다.
// first는 추천하는 장수다. 고를 수 있는 장수 가운데 앞으로 옮기고, 전투 자료의 suggest보다 앞세운다.
export function at(data, own, more = 0, first = '') {
  const [side] = data.sides;
  const whole = Math.floor(more);
  let index = 0;
  const names = first ? first.split(' ') : [];
  const rank = ({ officer }) => (names.includes(officer) ? names.indexOf(officer) : names.length);
  const levelOf = ({ level = 1 }) => Math.max(1, level + whole + (index++ % 4 < (more - whole) * 4 ? 1 : 0));
  return {
    ...data,
    units: data.units.map((unit) => ({ ...unit, level: unit.side === side ? own : levelOf(unit) })),
    muster: { ...data.muster, ...(first && { suggest: undefined }), level: own, choose: [...data.muster.choose].sort((a, b) => rank(a) - rank(b)).map((one) => ({ ...one, level: own })) },
  };
}
