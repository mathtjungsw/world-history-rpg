import { joinedRoster } from './battle/muster.js';
import { createBattle, placeDefenders } from './battle/state.js';
// 진행 상황 저장. 저장할 수 없는 환경에서도 게임은 계속된다.
const VERSION = 1;

// 직접 저장하는 칸
export const SLOTS = [1, 2, 3];

// slot을 주지 않으면 저절로 저장되는 자리를 쓴다.
export function createSave(storage, key) {
  const place = (slot) => (slot ? `${key}-slot${slot}` : key);
  return {
    // 이 브라우저에서 저장할 수 있는지
    available() {
      try {
        storage.setItem(`${key}-test`, '1');
        storage.removeItem(`${key}-test`);
        return true;
      } catch {
        return false;
      }
    },
    // { step, battle, records, roster, savedAt } 또는 null
    load(slot) {
      try {
        const saved = JSON.parse(storage.getItem(place(slot)));
        return saved?.version === VERSION && typeof saved.step === 'string' ? saved : null;
      } catch {
        return null;
      }
    },
    store(progress, slot) {
      if (typeof progress?.step !== 'string') return false;
      try {
        storage.setItem(place(slot), JSON.stringify({ ...progress, version: VERSION, savedAt: Date.now() }));
        return true;
      } catch {
        return false;
      }
    },
  };
}

// 전투 자료나 규칙이 바뀌었으면 예전 전투 상태는 쓰지 않고 처음부터 한다.
// 먼저 직접 키운 기록을 대조한다. 구버전에서 이미 시작한 전투만 종전 시작값으로 한 번 더 검사한다.
export function resumeBattle(saved, data, officers, roster, picked) {
  const restore = team => usableBattle(saved, createBattle(data, officers, team, picked));
  return restore(roster) ?? restore(joinedRoster(data, officers, roster, true));
}

export function usableBattle(saved, fresh) {
  // 장수를 늘어놓은 순서는 따지지 않는다.
  const shape = ({ rows, start }) => JSON.stringify([rows, [...start].sort((a, b) => (a.id < b.id ? -1 : 1))]);
  try {
    if (!saved?.start || saved.result) return null;
    if (shape(saved) !== shape(fresh)) {
      const oldRows = fresh.rows.map(row => row.replace(/[dbBnN]/g, 'r'));
      if (shape(saved) !== shape({ ...fresh, rows: oldRows })) return null;
    }
    const resumed = { ...fresh, ...saved };
    // 신규 공성전의 구버전 저장은 현재 전투가 끝날 때까지 원래 지형으로 진행한다.
    if (fresh.siege?.version && !saved.siege) delete resumed.siege;
    return placeDefenders(resumed);
  } catch {
    return null;
  }
}

// 예전 판에서 끝까지 본 저장이면 새로 생긴 이야기부터 잇는다.
// 아직 하지 않은 첫 전투를 찾아, 그 전투로 이어지는 이야기의 처음으로 간다.
export function catchUp(saved, steps) {
  if (saved?.step !== 'end') return saved;
  let at = steps.findIndex((step) => step.battle && !isWon(saved, step));
  if (at < 0) return saved;
  while (steps[at - 1]?.lines) at -= 1;
  return { ...saved, step: steps[at].id, battle: null };
}

// 이미 이긴 전투. 새로 생긴 이야기를 따라잡을 때는 다시 하지 않는다.
export const isWon = (saved, { id, battle }) => Boolean(battle && saved.records?.[id]);

// 전투마다 더 잘한 기록을 남긴다. 도전 목표를 이룬 쪽이 먼저고, 같으면 빨리 이긴 쪽이다.
export function bestRecords(before = {}, after = {}) {
  const goals = ({ bonus }) => bonus.filter(({ done }) => done).length;
  const better = (a, b) => (!b || (a && (goals(a) - goals(b) || b.turns - a.turns) >= 0) ? a : b);
  return Object.fromEntries([...new Set([...Object.keys(before), ...Object.keys(after)])].map((id) => [id, better(before[id], after[id])]));
}
