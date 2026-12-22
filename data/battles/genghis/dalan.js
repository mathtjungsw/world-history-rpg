import { adapted, guideBy, record } from '../lines.js';

// 달란 발주트. 두 편 모두 삼만 명이었다는 것과 테무친이 밀려 제레네의 좁은 골짜기로 물러난 것은 『원조비사』 권4를 따른다.
// 『원사』와 『성무친정록』은 거꾸로 칭기즈 칸이 이겼다고 적었다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('boorchu');
const pursuers = ['jamukha', 'jadaran-rider-3', 'jadaran-horsearcher-2', 'jadaran-infantry-2'];

export const dalan = {
  title: '달란 발주트 전투',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 칭기즈 칸이 북서쪽 골짜기의 노란 칸으로 탈출 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '자무카 연합' },
  rows: [
    'mmm..mmmmmmmmmm',
    'mmm...mmmf..mmm',
    'mm.f....f.....m',
    'm...........f..',
    '..f....f.......',
    '...............',
    '.....f....f....',
    'f..............',
    '....f....f...f.',
    '.r.............',
    'rrr.....f....f.',
    '.rrr...........',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 9, y: 6, level: 3 },
    { officer: 'boorchu', side: 'mongol', x: 10, y: 5, level: 3 },
    { officer: 'jamukha', side: 'steppe', x: 14, y: 6, level: 7, ai: 'hold' },
    { id: 'jadaran-rider-1', name: '자다란 기병', officer: 'soldierCavalry', side: 'steppe', x: 12, y: 5, level: 5 },
    { id: 'jadaran-rider-2', name: '타이치우드 기병', officer: 'soldierCavalry', side: 'steppe', x: 11, y: 9, level: 5 },
    { id: 'jadaran-rider-3', name: '자다란 기병', officer: 'soldierCavalry', side: 'steppe', x: 14, y: 4, level: 5, ai: 'hold' },
    { id: 'jadaran-horsearcher-1', name: '타이치우드 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 12, y: 7, level: 5 },
    { id: 'jadaran-horsearcher-2', name: '자다란 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 14, y: 8, level: 5, ai: 'hold' },
    { id: 'jadaran-infantry-2', name: '자다란 보병', officer: 'soldierInfantry', side: 'steppe', x: 13, y: 6, level: 5, ai: 'hold' },
    { id: 'pass-rider', name: '앞질러 온 기병', officer: 'soldierCavalry', side: 'steppe', x: 5, y: 2, level: 5, ai: 'guard' },
    { id: 'pass-infantry-1', name: '골짜기를 막은 보병', officer: 'soldierInfantry', side: 'steppe', x: 3, y: 1, level: 5, ai: 'guard' },
    { id: 'pass-infantry-2', name: '골짜기를 막은 보병', officer: 'soldierInfantry', side: 'steppe', x: 4, y: 1, level: 5, ai: 'guard' },
  ],
  muster: {
    size: [5, 6],
    level: 3,
    spots: [[10, 7], [8, 5], [9, 8], [8, 7]],
    choose: ['khasar', 'belgutei', 'subutai', 'jelme', 'khubilai', 'dodai'].map((officer) => ({ officer })),
  },
  win: [{ type: 'reach', unit: 'genghis', cells: [[3, 0], [4, 0]] }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'survive', side: 'mongol', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('원조비사 4권', null, '자무카는 열세 부족의 삼만 명을 이끌고 고개를 넘어왔다. 칭기즈 칸도 자기 편 열세 무리에서 삼만 명을 일으켜 달란 발주트에서 맞섰다.'),
        guide('자무카의 기세가 너무 셉니다! 저 북서쪽 골짜기는 좁아서 큰 군대가 따라 들어오지 못합니다. 노란 칸까지 달리십시오.'),
        guide('산에는 말이 들어가지 못합니다. 앞질러 와서 길을 막은 자들부터 쓰러뜨려야 합니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: pursuers, ai: 'advance' }],
      talk: [
        adapted('jamukha', '안다를 놓치지 마라! 내 아우의 목숨값을 오늘 받아 내겠다!'),
        guide('자무카가 직접 쫓아옵니다. 제가 뒤를 맡을 테니 어서 가십시오!'),
      ],
    },
  ],
  focus: 'genghis',
};
