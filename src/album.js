// 장수 도감. 우리 편으로 함께 싸웠거나 적으로 만난 장수를 모든 열전에 걸쳐 적어 둔다.
// 한 사람은 { ally, foe, with, against } 꼴이다.
// ally, foe: 우리 편일 때와 적일 때의 가장 높은 레벨(없으면 0), with, against: 그 전투들의 id
const KEY = 'yeoljeon-album';
const VERSION = 1;

const blank = () => ({ ally: 0, foe: 0, with: [], against: [] });
const isMet = (one) => Boolean(one) && ['ally', 'foe'].every((key) => Number.isInteger(one[key]) && one[key] >= 0)
  && ['with', 'against'].every((key) => Array.isArray(one[key]));

// 저장할 수 없는 브라우저에서는 창을 닫을 때까지만 남는다.
export function createAlbum(storage) {
  let met = {};
  let stored = '';
  try {
    stored = storage.getItem(KEY);
    const saved = JSON.parse(stored);
    if (saved?.version === VERSION) met = Object.fromEntries(Object.entries(saved.officers).filter(([, one]) => isMet(one)));
  } catch {
    // 저장이 없거나 깨졌으면 빈 채로 시작한다.
  }

  function note(officer, mine, level, step) {
    const one = (met[officer] ??= blank());
    const [best, list] = mine ? ['ally', one.with] : ['foe', one.against];
    one[best] = Math.max(one[best], level);
    if (step && !list.includes(step)) list.push(step);
  }
  function keep() {
    const next = JSON.stringify({ version: VERSION, officers: met });
    if (next === stored) return;
    stored = next;
    try {
      storage.setItem(KEY, next);
    } catch {
      // 저장하지 못해도 게임은 계속한다.
    }
  }
  const grown = (roster = {}) => Object.entries(roster).forEach(([officer, { level }]) => note(officer, true, level));

  return {
    all: () => structuredClone(met),
    // 전투를 시작할 때 나온 장수를 적는다.
    meet(step, { units, sides }) {
      for (const { officer, general, side, level } of units) if (general) note(officer, side === sides[0], level, step);
      keep();
    },
    // 전투를 마친 우리 편의 레벨. roster: { 장수: { level } }
    grow(roster) {
      grown(roster);
      keep();
    },
    // 도감이 없던 때의 저장에서 만난 장수를 찾는다. 고른 장수가 어느 전투에 나갔는지는 남아 있지 않아 레벨만 적는다.
    recall({ steps }, officers, saved) {
      for (const { id, battle } of steps) {
        if (!battle || !(saved.records?.[id] || (saved.step === id && saved.battle))) continue;
        for (const { officer, side, level } of battle.units) {
          if (!officers[officer].soldier) note(officer, side === battle.sides[0], level ?? officers[officer].level ?? 1, id);
        }
      }
      grown(saved.roster);
      keep();
    },
  };
}

// 장수마다 나오는 전투. [{ book, step, title, mine, side, data }]를 열전 순서로 늘어놓는다.
export function appearances(books, officers) {
  const places = {};
  for (const book of books) {
    for (const { id: step, battle: data } of book.steps) {
      if (!data) continue;
      const [ours] = data.sides;
      for (const { officer, side } of [...data.units, ...(data.muster?.choose ?? []).map(({ officer }) => ({ officer, side: ours }))]) {
        if (!officers[officer].soldier) (places[officer] ??= []).push({ book, step, title: data.title, mine: side === ours, side, data });
      }
    }
  }
  return places;
}

// 만난 전투에서 그 사람이 한 말 가운데 책에 전하는 첫 마디
export function sayingOf(officer, places) {
  for (const { data } of places) {
    const line = (data.turns ?? []).flatMap(({ talk = [] }) => talk).find(({ by, from }) => by === officer && from[0] === '기록');
    if (line) return { text: line.text, book: line.from[1] };
  }
  return null;
}

// 도감에 실을 장수. 처음 만난 열전 순서로 늘어놓고, 가진 장수는 전투에 나오지 않았어도 싣는다.
export function listAlbum(met, owned, places) {
  const ids = [...new Set([...Object.keys(owned), ...Object.keys(met)])].filter((id) => places[id]);
  return ids.map((id) => {
    const one = met[id] ?? blank();
    const seen = places[id].filter(({ step, mine }) => (mine ? one.with : one.against).includes(step));
    const first = (owned[id] && places[id].find(({ book }) => book.id === id)) || seen[0] || places[id].find(({ mine }) => mine) || places[id][0];
    return { id, owned: Boolean(owned[id]), ally: one.ally > 0, foe: one.foe > 0, level: owned[id]?.level ?? (one.ally || one.foe || 1), allyLevel: one.ally, foeLevel: one.foe, book: first.book, side: first.side, data: first.data, seen };
  });
}
