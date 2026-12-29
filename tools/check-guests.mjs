// 게임의 난수와 무관한 개발용 몬테카를로 검사. 날짜와 전투 ID가 같으면 단독 검사에서도 같은 표본이다.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createBattle } from '../src/battle/state.js';
import { guestsIn, pickedIn, recommended } from '../src/battle/muster.js';
import { usableBattle } from '../src/save.js';

export const guestSeed = process.env.GUEST_SEED?.trim() || new Date().toISOString().slice(0,10);
export const sampleSize = 4;

// 부분 Fisher–Yates 섞기. 후보 순서나 원본 배열을 바꾸지 않고 중복 없이 뽑는다.
export function sampleGuests(candidates, key, seed = guestSeed) {
  const pool = [...candidates];
  const random = createHash('sha256').update(JSON.stringify([seed,key])).digest();
  const count = Math.min(sampleSize, pool.length);
  for (let i=0; i<count; i++) {
    const j = i + Math.floor(random.readUInt32LE(i*4) / 2**32 * (pool.length-i));
    [pool[i],pool[j]] = [pool[j],pool[i]];
  }
  return pool.slice(0,count);
}

const growth = [{level:1,exp:0},{level:900,exp:30},{level:23,exp:17},{level:23,exp:17}];

// 후보 검사는 전수로 유지하고 전투 생성만 표본으로 제한한다.
export function checkGuests({key, data, extended, officers, owned, roster={}, all=false, seed=guestSeed}) {
  if (!data.muster) {
    assert.equal(extended,data);
    return 0;
  }
  let sample = [];
  try {
    const native = new Set([...data.units,...data.muster.choose].map(p=>p.officer));
    const expected = Object.keys(owned).filter(id=>!native.has(id));
    const guests = extended.muster.choose.filter(p=>p.guest).map(p=>p.officer);
    assert.deepEqual(guests,expected,'적군과 기본 장수를 뺀 영입 후보');
    assert.deepEqual(Object.keys(guestsIn(extended,owned)),expected,'초빙 가능한 보유 장수');
    const picked = recommended(data,officers);
    assert.deepEqual(recommended(extended,officers),picked,'초빙 전후의 추천 편성');
    assert.ok(picked.length && guests.length,'출전 자리와 초빙 후보');
    sample = all ? guests : sampleGuests(guests,key,seed);

    // 첫 장수는 본편 장수와 섞어 레벨 1이 유지되는지 본다. 다음 편성은 성장과 경험치도 본다.
    for (let i=0; i<sample.length;) {
      const batch = sample.slice(i,i+(i===0 ? 1 : picked.length));
      const team = [...batch,...picked.slice(batch.length)];
      const levels = Object.fromEntries(batch.map((id,j)=>[id,growth[(i+j)%growth.length]]));
      const trained = {...roster,...levels};
      const battle = createBattle(extended,officers,trained,team);
      const restored = pickedIn(extended,officers,battle);
      assert.deepEqual([...restored].sort(),[...team].sort(),'영입 장수 편성 복원');
      const fresh = createBattle(extended,officers,trained,restored);
      assert.ok(usableBattle(JSON.parse(JSON.stringify(battle)),fresh),'초빙 저장 복원');
      for (const id of batch) {
        const unit = battle.units.find(u=>u.officer===id);
        assert.ok(unit?.side===data.sides[0] && unit.level===levels[id].level && unit.exp===levels[id].exp,
          '영입 진영·레벨·경험치 '+id);
      }
      i+=batch.length;
    }
    return sample.length;
  } catch (error) {
    throw new Error(`${key} · GUEST_SEED=${seed} · ${all?'--all-guests':sample.join(',')} · ${error.message}`,{cause:error});
  }
}
