// 내 장수. 끝까지 본 열전의 주인공을 레벨 1로 모은다. 다른 열전에 데려가거나 끝낸 열전을 다시 하면 자란다.
// 처음 끝낼 때까지 그 열전에서 키운 레벨은 가져오지 않는다. 장수들은 { 장수: { level, exp } } 꼴이다.
const KEY = 'yeoljeon-mine';
const VERSION = 1;
const OLD_KEY = 'yeoljeon-officers'; // 끝냈을 때의 레벨로 얻던 때의 저장. 누구를 얻었는지만 읽고 고치지 않는다.

const grown = (a, b) => (!b || (a && (a.level - b.level || a.exp - b.exp) >= 0) ? a : b);

// heroes: 얻을 수 있는 장수. 다른 장수가 저장되어 있으면 버린다.
// 저장할 수 없는 브라우저에서는 창을 닫을 때까지만 남는다.
export function createCollection(storage, heroes) {
  const read = (key) => {
    try {
      const saved = JSON.parse(storage.getItem(key));
      if (saved?.version !== VERSION) return {};
      return Object.fromEntries(Object.entries(saved.officers).filter(([id, one]) => heroes.includes(id) && one?.level >= 1 && one.exp >= 0));
    } catch {
      return {}; // 저장이 없거나 깨졌으면 빈 채로 시작한다.
    }
  };
  let owned = read(KEY);
  function put(next) {
    owned = next;
    try {
      storage.setItem(KEY, JSON.stringify({ version: VERSION, officers: owned }));
    } catch {
      // 저장하지 못해도 게임은 계속한다.
    }
  }
  // 새로 얻은 장수는 레벨 1이다. 이미 가진 장수는 그대로 둔다.
  const add = (id) => {
    if (heroes.includes(id) && !owned[id]) put({ ...owned, [id]: { level: 1, exp: 0 } });
  };
  Object.keys(read(OLD_KEY)).forEach(add);
  return {
    all: () => structuredClone(owned),
    add,
    // 이미 가진 장수만 더 키운다. 레벨은 내려가지 않는다.
    grow: (roster) => put(Object.fromEntries(Object.entries(owned).map(([id, one]) => [id, grown(one, roster[id])]))),
  };
}
