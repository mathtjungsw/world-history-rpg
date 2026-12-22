import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 소그디아와 야크사르테스강의 전투. 아리아노스 『알렉산드로스 원정기』 4권을 따른다. 맵과 배치, 병력, 턴은 모두 게임용 각색이다.
const byKrateros = guideBy('krateros');

// 키로폴리스. 마른 물길로 몰래 들어가 성문을 연 것, 머리와 목에 돌을 맞은 것은 4권 3장
const kyropolisLevel = { own: 71, foe: 71 };
export const kyropolis = {
  title: '키로폴리스 공성전',
  goal: '목표: 키로폴리스 성주 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '소그디아' },
  theme: 'sand',
  rows: [
    '....mmmmmmmmmm',
    '.f..mcccccccm.',
    '....mcccccccm.',
    '......ccccccm.',
    '........ccccc.',
    '....mcc.......',
    '....mcccccccm.',
    '....ccccccccm.',
    '..f.mcccccccm.',
    '....mmmmmmmmmm',
  ],
  sides: ['macedon', 'steppe'],
  units: [
    ...own('macedon', kyropolisLevel.own, ['alexander', 3, 4], ['krateros', 2, 7]),
    ...foes('steppe', kyropolisLevel.foe, { infantry: '소그디아 보병', archer: '소그디아 궁병', spear: '소그디아 창병', cavalry: '소그디아 기병' }, [
      ['sogdianChief', 10, 2, 2, 'hold'],
      ['infantry', 5, 7], ['spear', 6, 7], ['archer', 6, 6], ['archer', 6, 2, 0, 'hold'], ['infantry', 7, 2, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['spear', 9, 3, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: kyropolisLevel.own, spots: [[3, 7], [3, 3], [2, 4], [2, 6]], choose: pick('perdikkas philippos leonnatos eumenes balakros ptolemaios koinos') },
  win: [{ type: 'defeat', unit: 'sogdianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 4권', null, '왕은 성을 꿰뚫고 흐르는 물길이 바싹 마른 것을 보았다. 적이 공성 기계에 눈이 팔린 사이, 몇 사람만 데리고 그 물길로 기어 들어갔다.'),
        byKrateros('저는 앞문에서 소란을 피우겠습니다. 그 틈에 마른 물길로 들어가십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'hurt', unit: 'alexander', rate: 0.15 }, { type: 'hurt', unit: 'krateros', rate: 0.15 }, { type: 'order', units: ['archer-2', 'infantry-2', 'infantry-3', 'spear-2', 'cavalry-1'], ai: 'advance' }],
      talk: [
        record('아리아노스 4권', null, '성이 뚫린 것을 안 적은 물러서지 않고 달려들었다. 왕은 머리와 목에 돌을 세게 맞았고, 크라테로스도 화살에 다쳤다.'),
        byKrateros('이쯤은 아무것도 아닙니다. 성문이 열렸으니 끝을 봅시다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 야크사르테스강. 쇠뇌로 강 건너를 쏜 것, 궁병이 먼저 내린 것, 둘레를 도는 기병을 가둔 것은 4권 4장. 아리아노스는 이 강을 타나이스라고 적었다.
const iaxartesLevel = { own: 74, foe: 80.5 };
export const iaxartes = {
  title: '야크사르테스강 전투',
  goal: '목표: 사트라케스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { steppe: '스키타이' },
  rows: [
    'rrr...........',
    'rrr......f....',
    '.rrr..........',
    '.rrr.....f....',
    '.rrr..........',
    '..rrr.........',
    '..rrr....f....',
    '..rrr.........',
    '.rrr..........',
    '.rrr.......f..',
  ],
  sides: ['macedon', 'steppe'],
  units: [
    ...own('macedon', iaxartesLevel.own, ['alexander', 5, 4], ['krateros', 5, 6]),
    ...foes('steppe', iaxartesLevel.foe, { horsearcher: '스키타이 궁기병', cavalry: '스키타이 기병' }, [
      ['satrakes', 12, 4, 2, 'hold'],
      ['horsearcher', 8, 2], ['horsearcher', 8, 4], ['horsearcher', 8, 6], ['horsearcher', 8, 8], ['cavalry', 9, 5], ['cavalry', 10, 1], ['cavalry', 11, 7], ['horsearcher', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: iaxartesLevel.own, spots: [[5, 5], [5, 3], [4, 4], [5, 7]], choose: pick('balakros kleitos hephaistion philippos koinos ptolemaios eumenes') },
  win: [{ type: 'defeat', unit: 'satrakes' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'steppe' }],
      talk: [
        record('아리아노스 4권', null, '강가의 쇠뇌가 일제히 화살을 날렸다. 방패와 갑옷을 뚫린 사람이 말에서 떨어지자, 스키타이는 그렇게 먼 데서 날아온 화살에 놀라 강가에서 물러났다.'),
        byKrateros('궁병을 먼저 내려 적이 다가오지 못하게 했습니다. 이번 차례에 적은 움직이지 못합니다!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['satrakes', 'horsearcher-5'], ai: 'advance' }],
      talk: [
        record('아리아노스 4권', null, '스키타이는 우리 둘레를 빙빙 돌며 활을 쏘았다. 왕은 궁병과 투창병을 기병 사이에 섞어 내보내 그 고리를 끊었다.'),
        byKrateros('빙빙 도는 적을 쫓아다니지 마십시오. 한쪽으로 몰아 가두어야 합니다.'),
      ],
    },
  ],
  focus: 'alexander',
};
