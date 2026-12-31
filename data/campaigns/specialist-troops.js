import { recommended } from '../../src/battle/muster.js';
import { officers } from '../officers.js';

// 본편에만 적용한다. 인물·병력의 기록과 게임에서 각색한 역할은 docs/balance/b8.md 참조.
const thermopylae = ['leGate', 'leImmortals', 'leChange', 'leWide', 'leLast'];
const replacements = {
  leImmortals: ['infantry-2', 'soldierShield', '페르시아 방패병'],
  sagalassos: ['infantry-4', 'soldierMountain', '피시디아 산악병'],
  kossaioi: ['infantry-4', 'soldierMountain', '코사이오이 산악병'],
};

export function installSpecialistTroops(book) {
  if (!['leonidas', 'alexander'].includes(book.id)) return;
  book.steps = book.steps.map(step => {
    const { id, battle: previous } = step;
    const sparta = book.id === 'leonidas' && thermopylae.includes(id);
    const agrianes = book.id === 'alexander' && ['issos', 'gaugamela'].includes(id);
    const replacement = replacements[id];
    if (!sparta && !agrianes && !replacement) return step;

    const battle = { ...previous, fieldVersion: (previous.fieldVersion ?? 0) + 1 };
    if (sparta || agrianes) {
      const recruit = sparta ? { officer: 'dienekes', level: 1 } : { officer: 'attalosAg', level: 27 };
      // 후보 순서가 실제 배치 순서다. 이소스에서는 창병을 대체하면 같은 자리에 서게 한다.
      const choose = previous.muster.choose.slice();
      const index = id === 'issos' ? choose.findIndex(u => u.officer === 'perdikkas') : -1;
      choose.splice(index < 0 ? choose.length : index, 0, recruit);
      const suggest = recommended(previous, officers).map(o =>
        sparta && o === 'leonidasScout' ? 'dienekes' : o);
      battle.muster = { ...previous.muster, choose, suggest };
    }
    if (replacement) {
      const [unitId, officer, name] = replacement;
      battle.units = previous.units.map(u =>
        u.id === unitId && u.officer === 'soldierInfantry' ? { ...u, officer, name } : u);
    }
    // 테르모필레의 이 전투에서만 페르시아 지휘대에 불사부대 전술을 준다.
    // 일반 병사인 채로 두며 옆의 방패병과 다른 편의 같은 ID에는 적용하지 않는다.
    if (sparta && id === 'leImmortals') {
      battle.units = battle.units.map(u => u.id === 'infantry-1' &&
        u.officer === 'soldierInfantry' && u.side === 'persia' ? { ...u, corps:'immortal' } : u);
    }

    // 진행 중인 저장에는 당시의 적 병종과 출전 후보를 함께 돌려준다.
    Object.defineProperty(battle, 'priorField', { value: previous });
    if (previous.priorRoute) Object.defineProperty(battle, 'priorRoute', { value: previous.priorRoute });
    return { ...step, battle };
  });
}
