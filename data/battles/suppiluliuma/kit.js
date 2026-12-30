import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { beat, come, startle, weaken } from '../army.js';

// 수필룰리우마 1세 편의 전투를 짧게 적는 도구. 왕자나 왕으로서 몸소 나간 싸움만 담는다.
// 차례와 대화는 아들 무르실리 2세가 엮은 『수필룰리우마의 업적』을 따르고, 시리아 원정은 미탄니 왕과 맺은 조약의 머리말로 채운다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-suppiluliuma.js)에서 정한다.
// 토판이 깨져 이름을 알 수 없는 적의 우두머리는 맡은 자리로 부른다. 이 시대의 군대에는 말을 탄 기병이 없어 전차만 나온다.
export { come, startle, weaken };

export const Q = record.bind(null, '수필룰리우마의 업적');
export const T = record.bind(null, '미탄니 조약');
export const K = commentary.bind(null, '키친');
export const D = disputed.bind(null, '깨진 토판');
export const X = adapted;
export const G = guideBy('suppiluliuma');

// 때마다 함께 고를 수 있는 장수
export const PRINCE = 'himuiliSP hannuttiSP zitaSP kuwatnazitiSP armazitiSP hapaSP kursaSP';
export const KING = 'himuiliSP hannuttiSP zitaSP kuwatnazitiSP lupakkiSP hattusazitiSP armazitiSP hapaSP kursaSP';
export const SYRIA = 'himuiliSP hannuttiSP zitaSP lupakkiSP antaratliSP hattusazitiSP armazitiSP hapaSP kursaSP';
// 알미나에서는 히무일리와 하누티가 다른 진을 맡았고, 카르케미시에서는 루파키와 타르훈타잘마가 암카로 가 있었다.
export const CAMP = 'urawanniSP zitaSP lupakkiSP tarhuntazalmaSP hattusazitiSP armazitiSP hapaSP kursaSP';
export const SIEGE = 'himuiliSP hannuttiSP urawanniSP zitaSP kuwatnazitiSP antaratliSP armazitiSP hapaSP kursaSP';
export const LATE = 'himuiliSP hannuttiSP urawanniSP kuwatnazitiSP lupakkiSP tarhuntazalmaSP zitaSP armazitiSP hapaSP kursaSP';

const NAMES = { kaska: '카스카', hayasa: '하야사', arzawa: '아르자와', isuwa: '이수와', mitanni: '미탄니', kadesh: '킨자', canaan: '아비나' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', chariot: '전차' };
export const fight = (title, side, map, { name = NAMES[side], names, win, ...data }) => {
  // 이름이 전하지 않는 지휘관 자리에도 개별 부대 ID로 격파 목표를 걸 수 있다.
  const target = win.targets;
  // 공통 생성기는 장수 ID로 목표 문구를 만든다. 일반 병사 목표는 주인공 이름으로 임시 생성한 문구만 교체한다.
  const battle = open(title, side, map, { mine: 'hatti', build: 'levant', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data, win: target ? data.me[0][0] : win });
  return target ? { ...battle, goal: battle.goal.replace(/^[^·]+/, `목표: ${win.label} 격파 `), win: beat(...target) } : battle;
};
