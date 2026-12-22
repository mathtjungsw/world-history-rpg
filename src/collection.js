// 내 장수. 끝까지 본 열전의 주인공을 모으고, 모든 열전에서 같은 레벨로 쓴다.
// 장수들은 { 장수: { level, exp } } 꼴이다.
const KEY = 'yeoljeon-officers';
const VERSION = 1;

const grown = (a, b) => (!b || (a && (a.level - b.level || a.exp - b.exp) >= 0) ? a : b);

// 장수마다 더 많이 키운 쪽을 고른다. 예전 저장에는 레벨 기록이 없을 수 있다.
export const strongest = (a = {}, b = {}) =>
  Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((id) => [id, grown(a[id], b[id])]));

// 열전을 끝냈을 때 주인공의 레벨 그대로다. 기록이 없는 예전 저장이면 그 열전의 전투 자료에 적힌 가장 높은 레벨로 친다.
export function finalRoster({ id, steps }, officers, roster = {}) {
  if (roster[id]) return { [id]: roster[id] };
  const places = steps.flatMap(({ battle }) => (battle
    ? [...battle.units.filter(({ side }) => side === battle.sides[0]), ...(battle.muster?.choose ?? []).map((one) => ({ level: battle.muster.level, ...one }))]
    : []));
  const least = Math.max(1, ...places.filter(({ officer }) => officer === id).map(({ level }) => level ?? officers[id].level ?? 1));
  return { [id]: { level: least, exp: 0 } };
}

// heroes: 얻을 수 있는 장수. 다른 장수가 저장되어 있으면 버린다.
// 저장할 수 없는 브라우저에서는 창을 닫을 때까지만 남는다.
export function createCollection(storage, heroes) {
  let owned = {};
  try {
    const saved = JSON.parse(storage.getItem(KEY));
    if (saved?.version === VERSION) {
      owned = Object.fromEntries(Object.entries(saved.officers).filter(([id, one]) => heroes.includes(id) && one?.level >= 1 && one.exp >= 0));
    }
  } catch {
    // 저장이 없거나 깨졌으면 빈 채로 시작한다.
  }
  function put(next) {
    owned = next;
    try {
      storage.setItem(KEY, JSON.stringify({ version: VERSION, officers: owned }));
    } catch {
      // 저장하지 못해도 게임은 계속한다.
    }
  }
  return {
    all: () => structuredClone(owned),
    add: (roster) => put(strongest(owned, roster)),
    // 이미 가진 장수만 더 키운다.
    grow: (roster) => put(strongest(owned, Object.fromEntries(Object.entries(roster).filter(([id]) => owned[id])))),
  };
}
