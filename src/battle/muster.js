// 출전 장수. 꼭 나가는 장수는 전투 자료의 units에, 고르는 장수는 muster에 적는다.
// data.muster: {
//   size: [최소, 최대],            꼭 나가는 장수까지 더한 출전 장수 수. 이름 없는 부대는 세지 않는다
//   spots: [[x, y], ...],          고른 장수가 설 자리. 앞쪽 자리부터 적는다
//   level, ai,                     고른 장수에게 함께 쓰는 값
//   choose: [{ officer, level }],  고를 수 있는 장수. 추천하는 순서로 적는다. guest는 다른 열전에서 온 장수
//   suggest: [장수],              추천하는 장수. 없으면 choose의 앞에서부터 고를 수 있는 만큼
// }

const SCALES = [[4, '작은 전투'], [6, '중간 전투'], [Infinity, '큰 전투']];

// 출전 장수 수와 꼭 나가는 장수
function sizeOf(data, officers) {
  const { size: [least, most] } = data.muster;
  const must = data.units.filter(({ officer, side }) => side === data.sides[0] && !officers[officer].soldier);
  return {
    scale: SCALES.find(([limit]) => most <= limit)[1],
    least,
    most,
    must,
    // 골라야 하는 수
    min: least - must.length,
    max: most - must.length,
  };
}

const chosenAs = (data) => (one) => ({ level: data.muster.level, ai: data.muster.ai, side: data.sides[0], ...one });

// 출전 장수를 고르는 데 필요한 것. 고를 장수가 없는 전투면 null
export function musterOf(data, officers) {
  return data.muster ? { ...sizeOf(data, officers), choose: data.muster.choose.map(chosenAs(data)) } : null;
}

// 옛 기본 후보가 새 버전에서는 초빙 대상일 수 있다. 초빙 명단을 붙이기 전에 원래 후보와 적 레벨·병력을 함께 복원한다.
export function lineupForSave(data, saved) {
  // 첫 개편 이전, 첫 개편, 재조정 뒤의 시작 병력을 각각 구분한다.
  while (data.priorField && saved?.start && (saved.fieldVersion ?? 0) < data.fieldVersion) data = data.priorField;
  // H13 전에 시작한 전투는 도중에 지도·임무·출전 조건이 바뀌지 않는다.
  if (data.priorRoute && saved?.start && !saved.route && !saved.routeLevels) data = data.priorRoute;
  if (!Array.isArray(saved?.start) || saved.formationVersion || !(data.muster?.former || data.formerUnits)) return data;
  const { formerUnits, ...rest } = data;
  const { former, ...muster } = data.muster;
  const units = formerUnits ? data.units.map((u,i) =>
    u.side === data.sides[0] ? u : { ...u, level: formerUnits[i].level, troops: formerUnits[i].troops }) : data.units;
  return { ...rest, units, muster: { ...muster, choose: former ?? muster.choose, legacy: true } };
}

// 내 장수를 고를 수 있는 장수에 더한 전투 자료. 이미 나오는 사람은 아군이든 적이든 더하지 않는다.
// 영입 장수는 내 장수 기록을 사용한다.
export function withGuests(data, officers, owned) {
  if (!data.muster) return data;
  const there = new Set([...data.units, ...data.muster.choose].map(({ officer }) => officer));
  const guests = Object.keys(owned).filter((id) => officers[id] && !there.has(id)).map((officer) => ({ officer, level: 1, guest: true }));
  return { ...data, muster: { ...data.muster, choose: [...data.muster.choose, ...guests] } };
}

// 그 전투에 내 장수로 나갈 수 있는 사람만 가려낸 roster
export const guestsIn = (data, roster) => Object.fromEntries(
  (data.muster?.choose ?? []).filter(({ officer, guest }) => guest && roster[officer]).map(({ officer }) => [officer, roster[officer]]),
);

// 끝낸 열전의 전투를 골라 다시 할 때 주인공의 최초 레벨은 1이다.
export function asMine(data, hero) {
  const lower = (place) => (place.officer === hero ? { ...place, level: 1 } : place);
  const [ours] = data.sides;
  return {
    ...data,
    units: data.units.map((place) => (place.side === ours ? lower(place) : place)),
    ...(data.muster && { muster: { ...data.muster, choose: data.muster.choose.map(lower) } }),
  };
}

// 추천하는 장수
export function recommended(data, officers) {
  const muster = musterOf(data, officers);
  if (!muster) return [];
  return [...data.muster.suggest ?? muster.choose.slice(0, muster.max).map(({ officer }) => officer)];
}

// 앞에서 맞서지 않는 병과는 뒤쪽 자리에 세운다. 가능한 출발점 검사도 이 순서를 쓴다.
export function formationOrder(chosen, officers) {
  const back = ({ officer }) => Number(['archer', 'horsearcher', 'musket', 'cannon', 'strategist', 'healer'].includes(officers[officer].type));
  return chosen.slice().sort((a,b) => back(a) - back(b));
}

// 고른 장수까지 자리를 정한 부대 목록. 누른 순서와 관계없이 같은 자리에 선다.
export function deploy(data, officers, picked) {
  if (!data.muster) return data.units;
  const muster = sizeOf(data, officers);
  // 내 장수까지 더하면 고를 장수가 아주 많으므로 고른 장수만 만든다.
  const chosen = data.muster.choose.filter(({ officer }) => picked.includes(officer)).map(chosenAs(data));
  if (chosen.length !== picked.length) throw new Error('고를 수 없는 장수가 있다');
  if (chosen.length < muster.min || chosen.length > muster.max) throw new Error('출전 장수 수가 맞지 않는다');
  const placed = formationOrder(chosen, officers)
    .map((one, index) => ({ ...one, x: data.muster.spots[index][0], y: data.muster.spots[index][1] }));
  // 장수, 이름 없는 부대, 적 순서로 둔다.
  const last = data.units.lastIndexOf(muster.must.at(-1)) + 1;
  return [...data.units.slice(0, last), ...placed, ...data.units.slice(last)];
}

// 하던 전투에 나와 있는 고른 장수. 지금 자료로 고를 수 없는 구성이면 null
export function pickedIn(data, officers, saved) {
  if (!data.muster) return [];
  if (!Array.isArray(saved?.start)) return null;
  const muster = sizeOf(data, officers);
  const started = new Set(saved.start.map((one) => one?.id));
  const picked = data.muster.choose.map(({ officer }) => officer).filter((officer) => started.has(officer));
  return picked.length >= muster.min && picked.length <= muster.max ? picked : null;
}

// 후보로만 등장해도 처음 합류한 레벨을 기억한다. 영입 장수는 별도 명단에서 관리한다.
export function joinedRoster(data, officers, roster, legacy = false) {
  const next = { ...roster };
  const allies = data.units.filter(p => p.side === data.sides[0]);
  for (const p of [...allies, ...(data.muster?.choose ?? []).map(chosenAs(data))]) {
    const officer = officers[p.officer];
    if (p.guest || officer.soldier) continue;
    const level = p.level ?? officer.level ?? 1;
    const old = next[p.officer];
    if (!old || (legacy && old.level < level)) next[p.officer] = {level, exp:0};
  }
  return next;
}
