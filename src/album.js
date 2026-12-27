import { everyStep } from './shelf.js';

// 장수 도감. 우리 편으로 함께 싸웠거나 적으로 만난 장수를 모든 열전에 걸쳐 적어 둔다.
// 한 사람은 { ally, foe, with, against } 꼴이다.
// ally, foe: 우리 편일 때와 적일 때의 가장 높은 레벨(없으면 0), with, against: 열전/전투 키(구버전은 전투 id)
// 이야기에만 나오는 사람은 읽은 이야기(heard)에서 찾는다. 이야기 하나는 '열전/이야기' 꼴로 적는다.
const KEY = 'yeoljeon-album';
const VERSION = 1;

const blank = () => ({ ally: 0, foe: 0, with: [], against: [] });
const isMet = (one) => Boolean(one) && ['ally', 'foe'].every((key) => Number.isInteger(one[key]) && one[key] >= 0)
  && ['with', 'against'].every((key) => Array.isArray(one[key]));

// 저장할 수 없는 브라우저에서는 창을 닫을 때까지만 남는다.
export function createAlbum(storage) {
  let met = {};
  let heard = new Set();
  let stored = '';
  try {
    stored = storage.getItem(KEY);
    const saved = JSON.parse(stored);
    if (saved?.version === VERSION) {
      met = Object.fromEntries(Object.entries(saved.officers).filter(([, one]) => isMet(one)));
      heard = new Set([saved.heard ?? []].flat().filter((id) => typeof id === 'string'));
    }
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
    const next = JSON.stringify({ version: VERSION, officers: met, heard: [...heard] });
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
    heard: () => new Set(heard),
    // 이야기를 읽었다. steps: 그 열전에서 읽은 차례들
    hear(book, steps) {
      for (const { id, battle } of steps) if (!battle) heard.add(`${book.id}/${id}`);
      keep();
    },
    // 전투를 시작할 때 나온 장수를 적는다.
    meet(step, { units, sides }, bookId) {
      for (const { officer, general, side, level } of units) if (general) note(officer, side === sides[0], level, bookId ? bookId + '/' + step : step);
      keep();
    },
    // 전투를 마친 우리 편의 레벨. roster: { 장수: { level } }
    grow(roster) {
      grown(roster);
      keep();
    },
    // 도감이 없던 때의 저장에서 만난 장수를 찾는다. 고른 장수가 어느 전투에 나갔는지는 남아 있지 않아 레벨만 적는다.
    recall(book, officers, saved) {
      const { steps } = book;
      const at = steps.findIndex(({ id }) => id === saved.step);
      this.hear(book, saved.step === 'end' ? steps : steps.slice(0, at + 1));
      for (const { id, battle } of everyStep(book)) {
        if (!battle || !(saved.records?.[id] || (saved.step === id && saved.battle))) continue;
        for (const { officer, side, level } of battle.units) {
          if (!officers[officer].soldier) note(officer, side === battle.sides[0], level ?? officers[officer].level ?? 1, book.id + '/' + id);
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
    for (const { id: step, battle: data } of everyStep(book)) {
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
    const seen = places[id].filter(({ book, step, mine }) => {
      const history = mine ? one.with : one.against;
      if (history.includes(book.id + '/' + step)) return true;
      // 구버전은 같은 장수·진영·전투 ID가 여러 열전에 있을 수 있다.
      // 원본은 두고, 출처가 모호한 항목은 저장에서 복원된 만남만 보여 준다.
      return history.includes(step) && !places[id].some(other =>
        other.mine === mine && other.step === step && other.book.id !== book.id);
    });
    const first = (owned[id] && places[id].find(({ book }) => book.id === id)) || seen[0] || places[id].find(({ mine }) => mine) || places[id][0];
    return { id, owned: Boolean(owned[id]), ally: one.ally > 0, foe: one.foe > 0, level: owned[id]?.level ?? (one.ally || one.foe || 1), allyLevel: one.ally, foeLevel: one.foe, book: first.book, side: first.side, data: first.data, seen };
  });
}

// 이야기에만 나오는 사람마다 말한 이야기. { 사람: [{ book, step, name, lines }] }. ids: 도감에 실을 사람
export function tales(books, ids) {
  const places = {};
  for (const book of books) {
    for (const { id: step, name, battle, lines } of everyStep(book)) {
      if (battle) continue;
      const said = {};
      const listen = (line) => {
        if (ids.has(line.by)) (said[line.by] ??= []).push(line);
        for (const { reply = [] } of line.choices ?? []) reply.forEach(listen);
      };
      (typeof lines === 'function' ? lines({}, []) : lines).forEach(listen);
      for (const [who, own] of Object.entries(said)) (places[who] ??= []).push({ book, step, name, lines: own });
    }
  }
  return places;
}

// 읽은 이야기에서 만난 사람. listAlbum의 장수와 함께 늘어놓는다.
export function listTold(heard, places, people) {
  return Object.entries(places).flatMap(([id, all]) => {
    const seen = all.filter(({ book, step }) => heard.has(`${book.id}/${step}`));
    return seen.length ? [{ id, told: true, name: people[id].name, side: people[id].side, book: seen[0].book, seen }] : [];
  });
}
