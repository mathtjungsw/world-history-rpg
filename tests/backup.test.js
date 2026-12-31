import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAlbum } from '../src/album.js';
import { createVault } from '../src/backup.js';
import { createSave, ownedParty, resumeBattle, retrySnapshot } from '../src/save.js';
import { asMine, withGuests, pickedIn, joinedRoster } from '../src/battle/muster.js';
import { chronicles } from '../data/chronicles.js';
import { createBattle } from '../src/battle/state.js';
import { officers } from '../data/officers.js';

const book = chronicles.find(b => b.id === 'gyebaek');
const key = book.saveKey;
const step = book.steps.find(s => s.battle);
const before = { step: step.id, records: {}, battle: null };
const current = { ...before, battle: createBattle(step.battle, officers) };
function fixture() {
  const data = new Map([['other-game', 'untouched']]);
  const raw = {
    getItem: k => data.get(k) ?? null,
    setItem(k, v) {
      if (this.block?.(k, v)) throw Error('quota');
      data.set(k, v);
    },
    removeItem: k => data.delete(k),
  };
  const vault = createVault(raw, chronicles);
  return { raw, vault, save: createSave(vault.storage, key) };
}

test('다른 창의 진행을 덮지 않고 이 창의 미저장 전투를 파일에 보관한다', async () => {
  const { raw, vault, save } = fixture();
  const other = createSave(createVault(raw, chronicles).storage, key);
  save.store(before);
  other.store({ ...before, step: 'end' });
  vault.snapshot(); // 저장 관리와 백업 미리보기는 덮어쓰기 동의가 아니다.
  assert.equal(save.store(current), false);
  assert.ok(vault.conflict());
  vault.retry();
  assert.equal(other.load().step, 'end');
  const file = await vault.unpack(await vault.pack(vault.snapshot()));
  assert.equal(JSON.parse(file.entries[key]).battle.turn, 1);
  assert.equal(save.load(1), null);
  other.store(before, 1);
  assert.equal(save.store(current, 1), false);
  assert.equal(other.load(1).battle, null);
});

test('용량 부족 중 다른 창에서 저장하면 실패분 재시도도 다른 창의 진도를 지킨다', () => {
  const { raw, vault, save } = fixture();
  save.store(before);
  raw.block = k => k === key;
  assert.equal(save.store(current), false);
  raw.block = null;
  const other = createSave(createVault(raw, chronicles).storage, key);
  other.store({ ...before, step: 'end' });
  vault.retry();
  assert.equal(other.load().step, 'end');
  assert.equal(save.load().battle.turn, 1);
  assert.ok(vault.conflict());
});

test('다른 창에서 초기화·복원을 알리면 예전 메모리로 기록을 되살리지 않는다', () => {
  for (const event of [{key, newValue: null}, {key:'yeoljeon-backup-in-progress', newValue:'1'}]) {
    const { raw, vault, save } = fixture();
    vault.externalChange({ key:'other-game', newValue:null });
    vault.externalChange({ key:key + '-test', newValue:null });
    assert.equal(vault.conflict(), false);
    vault.externalChange(event);
    assert.equal(save.store(current), false);
    assert.equal(raw.getItem(key), null);
    assert.equal(save.store(current, 1), false);
    assert.ok(vault.conflict());
  }
});

test('구버전 재도전 명단은 시작 레벨이 일치하는 주인공과 초빙 장수만 복구한다', () => {
  const one = chronicles.find(b => b.id === 'ney');
  const battle = one.steps.find(s => s.id === 'ep165x11').battle;
  const old = { ney:{level:1,exp:0}, yisunsin:{level:1,exp:0} };
  const now = { ney:{level:4,exp:110}, yisunsin:{level:17,exp:236} };
  const data = withGuests(asMine(battle, one.id), officers, old);
  const joined = joinedRoster(data,officers,{});
  const saved = createBattle(data, officers, { ...joined, ...now }, ['neyGuard','yisunsin']);
  const picked = pickedIn(data,officers,saved);
  assert.equal(resumeBattle(saved,data,officers,{...joined,...old},picked), null);
  const progress = { mine:old, battle:saved };
  const fixed = retrySnapshot(progress, data, one.id, now);
  assert.deepEqual(fixed, now);
  const roster = { ...joined, ...ownedParty(data, one.id, fixed) };
  assert.ok(resumeBattle(saved,data,officers,roster,picked));
  assert.deepEqual(retrySnapshot(progress,data,false,now).ney,old.ney);
  assert.deepEqual(retrySnapshot(progress,data,one.id,{ ney:{level:5,exp:0} }),old);
  assert.equal(progress.mine.ney.level,1);
  saved.rows = ['x'];
  assert.equal(resumeBattle(saved,data,officers,roster,picked), null);
});

test('자동 저장 실패 후에도 최신 전투를 수동 칸과 파일에 담고 다시 저장한다', async () => {
  const { raw, vault, save } = fixture();
  save.store(before);
  raw.block = k => k === key;
  assert.equal(save.store(current), false);
  assert.ok(vault.dirty());
  assert.equal(save.store(save.load(), 1), true);
  assert.deepEqual(save.load(1).battle, current.battle);
  const file = await vault.unpack(await vault.pack(vault.snapshot()));
  assert.equal(JSON.parse(file.entries[key]).battle.turn, 1);
  raw.block = null;
  vault.retry();
  assert.ok(!vault.dirty());
  assert.deepEqual(JSON.parse(raw.getItem(key)).battle, save.load(1).battle);
});

test('수동 칸 실패는 기존 저장을 보존하고 빈 진행을 저장하지 않는다', () => {
  const { raw, save } = fixture();
  save.store(before, 2);
  raw.block = () => true;
  assert.equal(save.store(current, 2), false);
  assert.equal(save.load(2).battle, null);
  assert.equal(save.store(null, 3), false);
});

test('전체 파일 왕복, 다른 게임 제외, 직전 상태 복구', async () => {
  const { raw, vault, save } = fixture();
  save.store(current);
  for (const n of [1, 2, 3]) save.store(before, n);
  createSave(raw, key + '-free').store({ step: 'list', records: {}, roster: {} });
  raw.setItem('yeoljeon-mine', JSON.stringify({ version: 1, officers: { gyebaek: { level: 3, exp: 20 } } }));
  raw.setItem('yeoljeon-album', JSON.stringify({ version: 1, officers: {}, heard: ['gyebaek/test'] }));
  const file = await vault.unpack(await vault.pack(vault.snapshot()));
  assert.equal(Object.keys(file.entries).length, 7);
  const other = fixture();
  other.save.store(before);
  const original = other.vault.snapshot();
  other.vault.restore(file, original);
  assert.deepEqual(other.vault.snapshot().entries, file.entries);
  other.vault.restore(other.vault.previous(), other.vault.snapshot());
  assert.deepEqual(other.vault.snapshot().entries, original.entries);
  assert.equal(other.raw.getItem('other-game'), 'untouched');
});

test('손상 파일, 알 수 없는 키, 빈 파일, 미리보기 이후 변경 차단', async () => {
  const { vault, save } = fixture();
  await assert.rejects(vault.pack(vault.snapshot()));
  save.store(before);
  const original = vault.snapshot();
  const file = await vault.pack(original);
  await assert.rejects(vault.unpack(file.replace('leftCamp', 'badStep')));
  assert.throws(() => vault.inspect({ ...original, entries: { other: original.entries[key] } }));
  save.store(current);
  assert.throws(() => vault.restore(original, original), /changed/);
  assert.equal(save.load().battle.turn, 1);
});

test('저장 공간 부족과 창 종료로 복원이 중단되면 원상 복구한다', () => {
  const { raw, vault, save } = fixture();
  save.store(current);
  const file = vault.snapshot();
  save.store(before);
  const original = vault.snapshot();
  raw.block = (k, v) => k === key && v === file.entries[key];
  assert.throws(() => vault.restore(file, original), /quota/);
  assert.deepEqual(vault.snapshot().entries, original.entries);
  raw.block = null;
  raw.setItem('yeoljeon-backup-before', JSON.stringify(original));
  raw.setItem('yeoljeon-backup-in-progress', '1');
  raw.removeItem(key);
  createVault(raw, chronicles).recover();
  assert.deepEqual(vault.snapshot().entries, original.entries);
});

test('전투와 이야기 전용 열전의 진행 및 완료 기록을 한 파일로 옮긴다', async () => {
  const { vault } = fixture();
  for (const one of chronicles) {
    const first = one.steps.find(s => s.battle) ?? one.steps[0];
    const save = createSave(vault.storage, one.saveKey);
    const battle = first.battle ? createBattle(first.battle, officers) : null;
    const records = battle ? { [first.id]: { turns: 2, bonus: [{ text: '목표', done: true }] } } : {};
    assert.ok(save.store({ step: first.id, records: {}, roster: {}, battle }), one.id);
    assert.ok(save.store({ step: 'end', records }, 3), one.id);
  }
  const file = await vault.unpack(await vault.pack(vault.snapshot()));
  const other = fixture().vault;
  other.restore(file, other.snapshot());
  assert.equal(other.inspect(other.snapshot()).books.size, chronicles.length);
  assert.deepEqual(other.snapshot().entries, file.entries);
});

test('진행 중인 별도 재현과 이야기로 바뀐 옛 본편 전투도 백업하고 복원한다', async () => {
  const { vault, save } = fixture();
  save.store(current);
  for (const one of chronicles) {
    for (const exercise of one.exercises ?? []) {
      const progress = { step: exercise.id, records: {}, roster: {}, battle: createBattle(exercise.battle, officers) };
      const free = one.saveKey + '-free';
      assert.ok(createSave(vault.storage, free).store(progress));
      if (one.steps.some(s => s.id === exercise.id && s.lines)) {
        assert.ok(createSave(vault.storage, one.saveKey).store(progress, 1));
      }
      const file = await vault.unpack(await vault.pack(vault.snapshot()));
      const other = fixture().vault;
      other.restore(file, other.snapshot());
      assert.deepEqual(other.snapshot().entries, file.entries);
      const resumed = createSave(other.storage, free).load();
      assert.equal(resumed.step, exercise.id);
      assert.deepEqual(resumed.battle, progress.battle);
    }
  }
});

test('별도 재현이 있어도 다른 이야기 ID나 손상된 전투 상태는 허용하지 않는다', () => {
  const { vault } = fixture();
  const one = chronicles.find(b => b.id === 'jangbogo');
  const free = createSave(vault.storage, one.saveKey + '-free');
  const exercise = one.exercises[0];
  const battle = createBattle(exercise.battle, officers);
  for (const invalid of [
    { step: 'opening', battle },
    { step: 'gqokli', battle },
    { step: exercise.id, battle: { ...battle, turn: 0 } },
  ]) {
    assert.ok(free.store({ ...invalid, records: {} }));
    assert.throws(() => vault.inspect(vault.snapshot()), /data/);
  }
});

test('전체 초기화는 열전·슬롯·설정·복원 기록과 미저장 진행만 지우며 백업 파일은 복원 가능하다', async () => {
  const {raw, vault, save} = fixture();
  save.store(current);
  for (const n of [1,2,3]) save.store(before,n);
  const file=await vault.pack(vault.snapshot());
  const extra=['yeoljeon-album','yeoljeon-officers','yeoljeon-mine','yeoljeon-backup-before',
    'yeoljeon-story-large','yeoljeon-favorites','yeoljeon-battle-controls','world-history-sound','world-history-music',
    key+'-free',key+'-test',key+'-free-slot1',chronicles[0].saveKey];
  for (const k of extra) raw.setItem(k,'invalid');
  raw.block=k=>k===key;
  save.store(before);
  assert.ok(vault.dirty());
  raw.block=null;
  await vault.reset(vault.resetState(), async remove=>remove());
  for (const k of extra) assert.equal(raw.getItem(k),null);
  assert.deepEqual(vault.snapshot().entries,{});
  assert.equal(vault.dirty(),false);
  assert.equal(raw.getItem('other-game'),'untouched');
  vault.restore(await vault.unpack(file),vault.snapshot());
  assert.equal(save.load().battle.turn,1);
  assert.equal(save.load(3).step,before.step);
});

test('초기화 확인 후 변경, 자동 백업 삭제 실패, 저장소 오류 시 기록 보존',async()=>{
  const {raw,vault,save}=fixture();
  save.store(before);
  const old=vault.resetState();
  save.store(current,1);
  await assert.rejects(vault.reset(old,async remove=>remove()),/changed/);
  const expected=vault.resetState();
  await assert.rejects(vault.reset(expected,async remove=>{remove();throw Error('abort');}),/abort/);
  assert.equal(vault.resetState(),expected);
  const del=raw.removeItem;
  raw.removeItem=k=>{if(k===key+'-slot1')throw Error('blocked');del(k);};
  await assert.rejects(vault.reset(expected,async remove=>remove()),/blocked/);
  assert.equal(vault.resetState(),expected);
});


test('도감 백업은 옛 전투 ID와 열전별 전투 키를 모두 보존한다',async()=>{
  const from=fixture().vault;
  const to=fixture().vault;
  const album=createAlbum(from.storage);
  const state=createBattle(step.battle,officers);
  album.meet(step.id,state);
  album.meet(step.id,state,book.id);
  const data=await to.unpack(await from.pack(from.snapshot()));
  to.restore(data,to.snapshot());
  const restored=createAlbum(to.storage).all();
  assert.deepEqual(restored,album.all());
  assert.deepEqual(restored[book.id].with,[step.id,book.id+'/'+step.id]);
});
