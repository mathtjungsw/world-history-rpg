import { SLOTS } from './save.js';

const ALBUM = 'yeoljeon-album';
const MINE = 'yeoljeon-mine';
const LEGACY = 'yeoljeon-officers';
const BEFORE = 'yeoljeon-backup-before';
const RESTORING = 'yeoljeon-backup-in-progress';
const DB = 'world-history-rpg-backups';
const SETTINGS = ['yeoljeon-favorites', 'yeoljeon-story-large', 'yeoljeon-battle-controls', 'world-history-sound', 'world-history-music'];
const FORMAT = 'world-history-rpg/1';
const object = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const strings = (a) => Array.isArray(a) && a.every(v => typeof v === 'string');
const natural = (n) => Number.isSafeInteger(n) && n >= 0;
const roster = (o) => object(o) && Object.values(o).every(v => natural(v?.level) && v.level > 0 && natural(v.exp));
const validDate = (n) => natural(n) && n <= 8640000000000000;
const report = (r) => natural(r?.turns) && Array.isArray(r.bonus)
  && r.bonus.every(b => typeof b?.text === 'string' && typeof b.done === 'boolean');

function validBattle(b) {
  return object(b) && natural(b.turn) && b.turn > 0 && !b.result && strings(b.rows)
    && strings(b.sides) && b.side === b.sides[0] && Array.isArray(b.start)
    && ['units', 'flags', 'pickups', 'win', 'lose'].every(k => Array.isArray(b[k]))
    && b.units.length > 0 && b.units.length === b.start.length
    && b.units.every(u => typeof u?.id === 'string' && b.start.some(s => s?.id === u.id)
      && natural(u.troops) && natural(u.x) && natural(u.y) && u.x < (b.rows[u.y]?.length ?? 0)
      && b.sides.includes(u.side) && object(u.tactics));
}

function valid(key, v, book) {
  if (v?.version !== 1) return false;
  if (key === MINE || key === LEGACY) return roster(v.officers);
  if (key === ALBUM) return object(v.officers) && strings(v.heard ?? [])
    && Object.values(v.officers).every(o => natural(o?.ally) && natural(o.foe) && strings(o.with) && strings(o.against));
  if (!book || !validDate(v.savedAt) || !object(v.records) || !Object.values(v.records).every(report)
      || !roster(v.roster ?? {}) || !roster(v.mine ?? {})) return false;
  const free = key === book.saveKey + '-free';
  const step = book.steps.find(s => s.id === v.step);
  const archived = book.shelf?.some(s => s.id === v.step);
  // 별도 재현은 자유 전투에 있다. 예전에 본편에서 하던 같은 ID의 전투는 지금 이야기로 이어진다.
  const exercise = (free || step?.lines) && book.exercises?.some(s => s.id === v.step && s.battle);
  if (v.battle != null) return Boolean(step?.battle || archived || exercise) && validBattle(v.battle);
  return Boolean(step || archived || exercise || v.step === (free ? 'list' : 'end'));
}

const encode = (data) => new TextEncoder().encode(JSON.stringify(data));
async function checksum(data) {
  const digest = await crypto.subtle.digest('SHA-256', encode(data));
  return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, '0')).join('');
}

// 브라우저의 다른 게임, 설정, 임시 검사 값은 복사하지 않는다.
export function createVault(raw, books, notify = () => {}) {
  const keys = new Map([[ALBUM, null], [MINE, null], [LEGACY, null]]);
  for (const book of books) {
    for (const suffix of ['', '-free', ...SLOTS.map(n => '-slot' + n)]) keys.set(book.saveKey + suffix, book);
  }
  const pending = new Map();
  // 한 창이 마지막으로 열거나 저장한 원본과 비교한다. 파일 미리보기는 기준을 바꾸지 않는다.
  const observed = new Map();
  const conflicts = new Set();
  let replaced = false;
  const conflict = () => replaced || conflicts.size > 0;
  const signal = () => notify(pending.size, conflict());
  function externalChange({ key, newValue }) {
    // 다른 창이 전체 복원·초기화를 시작하면 구버전 메모리로 다시 쓰지 않는다.
    if (key === RESTORING || key === null || (keys.has(key) && newValue === null)) {
      replaced = true;
      signal();
    }
  }
  const storage = {
    getItem(key) {
      if (pending.has(key)) return pending.get(key);
      const text = raw?.getItem(key) ?? null;
      if (keys.has(key)) observed.set(key, text);
      return text;
    },
    removeItem: key => raw.removeItem(key),
    setItem(key, text) {
      const tracked = keys.has(key);
      const slot = /-slot[123]$/.test(key);
      try {
        if (tracked && raw) {
          const current = raw.getItem(key);
          if (!observed.has(key)) observed.set(key, current);
          if (replaced || raw.getItem(RESTORING) || current !== observed.get(key)) {
            if (!slot) conflicts.add(key);
            throw Error('changed');
          }
        }
        raw.setItem(key, text);
        if (tracked) observed.set(key, text);
        conflicts.delete(key);
        if (pending.delete(key)) signal();
      } catch (e) {
        // 수동 칸은 실패하면 직전 파일을 그대로 둔다. 자동 기록만 현재 창에 보관한다.
        if (tracked && !slot) {
          pending.set(key, text);
          signal();
        }
        throw e;
      }
    },
  };
  function inspect(data) {
    if (data?.format !== FORMAT || !validDate(data.time) || !object(data.entries)) throw Error('format');
    const summary = { books: new Set(), slots: 0, heroes: 0, time: data.time };
    for (const [key, text] of Object.entries(data.entries)) {
      if (!keys.has(key) || typeof text !== 'string') throw Error('key');
      const value = JSON.parse(text, (name, v) => {
        if (['__proto__', 'prototype', 'constructor'].includes(name)) throw Error('field');
        return v;
      });
      const book = keys.get(key);
      if (!valid(key, value, book)) throw Error('data');
      if (book) summary.books.add(book.id);
      if (/-slot[123]$/.test(key)) summary.slots++;
      if (key === MINE) summary.heroes = Object.keys(value.officers).length;
    }
    return summary;
  }
  function snapshot() {
    const entries = {};
    for (const key of keys.keys()) {
      const text = pending.get(key) ?? raw?.getItem(key);
      if (text != null) entries[key] = text;
    }
    return { format: FORMAT, time: Date.now(), entries };
  }
  async function pack(data) {
    inspect(data);
    if (!Object.keys(data.entries).length) throw Error('empty');
    return JSON.stringify({ data, checksum: await checksum(data) });
  }
  async function unpack(text) {
    const { data, checksum: sum } = JSON.parse(text);
    if (typeof sum !== 'string' || await checksum(data) !== sum) throw Error('checksum');
    inspect(data);
    if (!Object.keys(data.entries).length) throw Error('empty');
    return data;
  }
  function apply(entries) {
    for (const key of keys.keys()) {
      if (raw.getItem(key) !== (entries[key] ?? null)) raw.removeItem(key);
    }
    for (const [key, value] of Object.entries(entries)) {
      if (raw.getItem(key) !== value) raw.setItem(key, value);
    }
  }
  function previous() {
    const text = raw?.getItem(BEFORE);
    if (!text) return null;
    const data = JSON.parse(text);
    inspect(data);
    return data;
  }
  // 복원 도중 창이 닫히면 게임이 저장을 읽기 전에 직전 상태로 돌린다.
  function recover() {
    if (!raw?.getItem(RESTORING)) return;
    const old = previous();
    if (!old) throw Error('missing');
    apply(old.entries);
    raw.removeItem(RESTORING);
  }
  function restore(data, expected) {
    inspect(data);
    if (conflict() || pending.size || !Object.keys(data.entries).length) throw Error('unsafe');
    const old = snapshot();
    inspect(old);
    if (JSON.stringify(expected.entries) !== JSON.stringify(old.entries)) throw Error('changed');
    if (raw.getItem(RESTORING)) throw Error('busy');
    const prior = raw.getItem(BEFORE);
    raw.setItem(BEFORE, JSON.stringify(old));
    try {
      raw.setItem(RESTORING, '1');
    } catch (e) {
      if (prior == null) raw.removeItem(BEFORE);
      else raw.setItem(BEFORE, prior);
      throw e;
    }
    try {
      apply(data.entries);
      raw.removeItem(RESTORING);
      observed.clear();
    } catch (e) {
      recover();
      if (prior == null) raw.removeItem(BEFORE);
      else raw.setItem(BEFORE, prior);
      throw e;
    }
  }
  // 삭제 대상은 이 게임이 소유한 키만 지정한다. 손상된 기록도 초기화할 수 있다.
  const resetKeys = [...keys.keys(), BEFORE, RESTORING, ...SETTINGS];
  for (const { saveKey } of books) {
    resetKeys.push(saveKey + '-test', saveKey + '-free-test', ...SLOTS.map(n => saveKey + '-free-slot' + n));
  }
  function resetState() {
    if (!raw) throw Error('storage');
    return JSON.stringify([resetKeys.map(k => raw.getItem(k)), [...pending]]);
  }
  let resetting = false;
  async function reset(expected, clearCopy = clearDaily) {
    if (conflict() || resetting || raw?.getItem(RESTORING)) throw Error('busy');
    resetting = true;
    const removed = [];
    try {
      await clearCopy(() => {
        if (resetState() !== expected) throw Error('changed');
        for (const k of resetKeys) {
          const value = raw.getItem(k);
          if (value === null) continue;
          raw.removeItem(k);
          removed.push([k, value]);
        }
      });
      pending.clear();
      observed.clear();
      signal();
    } catch (e) {
      for (const [k, value] of removed) if (raw.getItem(k) === null) raw.setItem(k, value);
      throw e;
    } finally {
      resetting = false;
    }
  }
  return { storage, snapshot, inspect, pack, unpack, previous, restore, recover, resetState, reset,
    dirty: () => pending.size > 0, conflict, externalChange,
    retry() {
      for (const [key, value] of pending) {
        try { storage.setItem(key, value); } catch { /* 경고 유지 */ }
      }
    },
  };
}

// 하루 첫 실행 때 정상 기록 한 벌만 별도 보관한다. 진행 저장 공간을 더 쓰지 않도록
// localStorage와 분리하고, 보조 저장소를 쓸 수 없어도 게임 실행을 막지 않는다.
export function dailyBackup(vault) {
  return new Promise((resolve, reject) => {
    const data = vault.snapshot();
    vault.inspect(data);
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('copies');
    request.onerror = request.onblocked = reject;
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('copies', 'readwrite');
      const store = tx.objectStore('copies');
      const read = store.get('daily');
      let copy;
      read.onsuccess = () => {
        copy = read.result;
        if (Object.keys(data.entries).length && (!copy || new Date(copy.time).toDateString() !== new Date(data.time).toDateString())) {
          copy = data;
          store.put(copy, 'daily');
        }
      };
      tx.oncomplete = () => resolve(copy);
      tx.onabort = reject;
      db.close();
    };
  }).catch(() => null);
}

// 자동 백업 삭제 요청이 성공한 뒤에만 본 기록을 지운다.
// 다른 창이 저장했다면 같은 트랜잭션에서 백업 삭제도 취소한다.
function clearDaily(removeLocal) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    let blocked = false;
    request.onblocked = () => { blocked = true; reject(Error('busy')); };
    request.onerror = () => reject(request.error);
    request.onupgradeneeded = () => request.result.createObjectStore('copies');
    request.onsuccess = () => {
      const db = request.result;
      if (blocked) { db.close(); return; }
      try {
        const tx = db.transaction('copies', 'readwrite');
        let failure;
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(failure ?? tx.error);
        const clear = tx.objectStore('copies').clear();
        clear.onsuccess = () => {
          try { removeLocal(); }
          catch (e) { failure = e; tx.abort(); }
        };
      } catch (e) { reject(e); }
      finally { db.close(); }
    };
  });
}
