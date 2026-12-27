// 내 장수. 끝까지 본 열전의 주인공을 레벨 1로 모은다. 다른 열전에 데려가거나 끝낸 열전을 다시 하면 자란다.
// 처음 끝낼 때까지 그 열전에서 키운 레벨은 가져오지 않는다. 장수들은 { 장수: { level, exp } } 꼴이다.
const KEY = 'yeoljeon-mine';
const VERSION = 1;
const OLD_KEY = 'yeoljeon-officers'; // 끝냈을 때의 레벨로 얻던 때의 저장. 누구를 얻었는지만 읽고 고치지 않는다.

const valid = one => Number.isSafeInteger(one?.level) && one.level >= 1 && Number.isSafeInteger(one.exp) && one.exp >= 0;
const higher = (a, b) => !b || a.level > b.level || (a.level === b.level && a.exp > b.exp);

// 다른 버전에서 영입한 장수는 현재 명단에 표시하지 않아도 저장에서 지우지 않는다.
// 저장할 수 없는 브라우저에서는 창을 닫을 때까지만 남는다.
export function createCollection(storage, heroes) {
  const known = new Set(heroes);
  let saved = {};
  let pending = {};
  let lastText;
  const read = (key) => {
    try {
      const text = storage.getItem(key) ?? null;
      // 처음 열 때 여러 저장 칸에서 영입을 확인한다. 내용이 같으면 명단을 다시 해석하지 않는다.
      if (key === KEY && text === lastText) return saved;
      const data = text == null ? { version: VERSION, officers: {} } : JSON.parse(text);
      if (data?.version !== VERSION || !data.officers || Array.isArray(data.officers) || typeof data.officers !== 'object') return null;
      const officers = Object.fromEntries(Object.entries(data.officers).filter(([, one]) => valid(one)));
      if (key === KEY) lastText = text;
      return officers;
    } catch {
      return null; // 읽지 못한 기존 명단을 빈 명단으로 덮지 않는다.
    }
  };
  function refresh() {
    const latest = read(KEY);
    if (!latest) return 'unreadable';
    if (latest === saved) return 'ready';
    // 장수가 사라지거나 성장이 낮아졌다면 다른 창에서 초기화·복원한 명단을 우선한다.
    const replaced = Object.entries(saved).some(([id, one]) => higher(one, latest[id]));
    saved = latest;
    if (replaced) pending = {};
    for (const [id, one] of Object.entries(pending)) {
      if (!higher(one, saved[id])) delete pending[id];
    }
    return replaced ? 'replaced' : 'ready';
  }
  function update(recruits, roster) {
    const status = refresh();
    if (status === 'replaced') return;
    for (const id of recruits) {
      if (known.has(id) && !saved[id] && !pending[id]) pending[id] = { level: 1, exp: 0 };
    }
    for (const [id, one] of Object.entries(roster)) {
      const current = pending[id] ?? saved[id];
      if (known.has(id) && current && valid(one) && higher(one, current)) pending[id] = { level: one.level, exp: one.exp };
    }
    if (status !== 'ready' || !Object.keys(pending).length) return;
    const officers = { ...saved, ...pending };
    try {
      const text = JSON.stringify({ version: VERSION, officers });
      storage.setItem(KEY, text);
      lastText = text;
      saved = officers;
      pending = {};
    } catch {
      // 다음에 다시 읽을 때 이 창에서 저장하지 못한 변경분만 합친다.
    }
  }
  update(Object.keys(read(OLD_KEY) ?? {}), {});
  return {
    all() {
      refresh();
      return structuredClone(Object.fromEntries(Object.entries({ ...saved, ...pending }).filter(([id]) => known.has(id))));
    },
    add: id => update([id], {}),
    grow: roster => update([], roster),
  };
}
