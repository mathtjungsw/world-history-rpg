import { statsAt } from '../../src/battle/growth.js';

// 집필 시 정한 적 편성과 병력이다. 플레이어의 장수나 재도전 횟수는 참조하지 않는다.
// 배율은 백분율이며 세 번째 값은 선두에 기재한 적 지휘 부대만 조정할 때 쓴다.
export function fieldStrength(data, officers, [percent, offset = 0, first = percent]) {
  let leader = true;
  const units = data.units.map(u => {
    if (u.side === data.sides[0]) return u;
    const level = Math.max(1,u.level+offset);
    const base = u.troops ?? statsAt(officers[u.officer],level).troops;
    const troops = Math.max(1,Math.round(base*(leader ? first : percent)/100));
    leader=false;
    return { ...u,level,troops };
  });
  return { ...data,units };
}
