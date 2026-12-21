// 진행 상황 저장. 저장할 수 없는 환경에서도 게임은 계속된다.
const KEY = 'yeoljeon-liubang';
const VERSION = 1;

export function createSave(storage) {
  return {
    // 이 브라우저에서 저장할 수 있는지
    available() {
      try {
        storage.setItem(`${KEY}-test`, '1');
        storage.removeItem(`${KEY}-test`);
        return true;
      } catch {
        return false;
      }
    },
    // { step, battle, records } 또는 null
    load() {
      try {
        const saved = JSON.parse(storage.getItem(KEY));
        return saved?.version === VERSION && typeof saved.step === 'string' ? saved : null;
      } catch {
        return null;
      }
    },
    store(progress) {
      try {
        storage.setItem(KEY, JSON.stringify({ ...progress, version: VERSION }));
        return true;
      } catch {
        return false;
      }
    },
  };
}

// 전투 자료가 바뀌었으면 예전 전투 상태는 쓰지 않고 처음부터 한다.
export function usableBattle(saved, fresh) {
  const shape = ({ rows, units }) => JSON.stringify([rows, units.map(({ id, type, maxTroops }) => [id, type, maxTroops])]);
  try {
    return saved && !saved.result && shape(saved) === shape(fresh) ? { ...fresh, ...saved } : null;
  } catch {
    return null;
  }
}

// 예전 판에서 끝까지 본 저장이면 새로 생긴 이야기부터 잇는다.
export function catchUp(saved, steps) {
  if (saved?.step !== 'end') return saved;
  const at = steps.findIndex(({ id, battle }) => battle && !saved.records?.[id]);
  if (at < 0) return saved;
  return { ...saved, step: steps[steps[at - 1]?.lines ? at - 1 : at].id, battle: null };
}
