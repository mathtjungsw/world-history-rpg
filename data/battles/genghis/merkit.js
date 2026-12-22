import { adapted, guideBy, record } from '../lines.js';

// 메르키트 야습. 킬고강을 뗏목으로 건넌 일, 어부들이 먼저 알린 일, 달밤에 보르테를 되찾은 일은 『원조비사』 권3을 따른다.
// 톡토아는 기록에서 몇 사람만 데리고 달아났다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jamukha');

export const merkit = {
  title: '메르키트 야습',
  goal: '목표: 톡토아 격파 · 테무친이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '메르키트' },
  theme: 'night',
  rows: [
    '.f..r....f....',
    '....r.......f.',
    '..f.rr...f....',
    '.....r........',
    '.f...r...f..f.',
    '.....r........',
    '..f..rr.......',
    '......r..f....',
    '.f....r....f..',
    '.....rr.......',
    'f....r...f..f.',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', name: '테무친', side: 'mongol', x: 6, y: 4 },
    { officer: 'jamukha', side: 'mongol', x: 7, y: 6 },
    { officer: 'tokhtoa', side: 'steppe', x: 12, y: 5, level: 6, ai: 'hold' },
    { id: 'merkit-rider-1', name: '메르키트 기병', officer: 'soldierCavalry', side: 'steppe', x: 10, y: 4, level: 5 },
    { id: 'merkit-rider-2', name: '메르키트 기병', officer: 'soldierCavalry', side: 'steppe', x: 11, y: 8, level: 4, ai: 'hold' },
    { id: 'merkit-infantry-1', name: '메르키트 보병', officer: 'soldierInfantry', side: 'steppe', x: 10, y: 6, level: 4 },
    { id: 'merkit-infantry-2', name: '메르키트 보병', officer: 'soldierInfantry', side: 'steppe', x: 12, y: 3, level: 4, ai: 'hold' },
    { id: 'merkit-horsearcher', name: '메르키트 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 11, y: 5, level: 5 },
  ],
  muster: {
    size: [3, 4],
    level: 1,
    spots: [[7, 4], [7, 8]],
    choose: ['boorchu', 'khasar', 'belgutei', 'jelme'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'tokhtoa' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'survive', side: 'mongol', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'steppe' }],
      talk: [
        record('원조비사 3권', 'jamukha', '뗏목을 엮어 킬고강을 곧장 건너자. 톡토아의 천막 지붕으로 떨어지듯 들이쳐, 하나도 남김없이 빼앗아 오자!'),
        guide('잠에서 덜 깬 적은 이번 차례에 움직이지 못한다. 안다, 그대는 활이 좋으니 두 칸 떨어져서 쏘게. 가까이 붙으면 위험하네.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['tokhtoa', 'merkit-rider-2', 'merkit-infantry-2'], ai: 'advance' }],
      talk: [
        record('원조비사 3권', null, '강가에서 고기를 잡고 짐승을 사냥하던 사람들이 밤새 달려가 톡토아에게 적이 온다고 알렸다.'),
        adapted('tokhtoa', '테무친이 산에서 내려왔다고? 말에 올라라! 길을 뚫고 나간다!'),
      ],
    },
  ],
  focus: 'genghis',
};
