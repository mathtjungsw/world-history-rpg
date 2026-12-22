import { adapted, guideBy, record } from '../lines.js';

// 나쿠 절벽. 한 사람이 불을 다섯 군데씩 피운 계책, 자무카가 타양 칸을 겁준 말, 밤에 절벽에서 떨어진 군사는 『원조비사』 권8을 따른다.
// 자무카는 싸우지 않고 떠났으므로 말로만 나온다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('dodai');
const summit = ['tayang', 'naiman-infantry-3', 'naiman-archer-2', 'naiman-horsearcher-2'];

export const naqu = {
  title: '나쿠 절벽 전투',
  goal: '목표: 타양 칸 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { steppe: '나이만' },
  rows: [
    '....f.....mmmmm',
    '.........m..mmm',
    '..f.....m....mm',
    '..........f...m',
    '.....f........m',
    '..............m',
    '..........f...m',
    '.f......m.....m',
    '.....f..mm...mm',
    '.........mm..mm',
    '..f.......mmmmm',
    '......f...mmmmm',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 2, y: 5, level: 20 },
    { officer: 'khasar', side: 'mongol', x: 2, y: 6, level: 20 },
    { officer: 'dodai', side: 'mongol', x: 0, y: 5, level: 20 },
    { officer: 'khorisubechi', side: 'steppe', x: 9, y: 4, level: 25 },
    { officer: 'tayang', side: 'steppe', x: 13, y: 5, level: 26, ai: 'hold' },
    { id: 'naiman-rider-1', name: '나이만 기병', officer: 'soldierCavalry', side: 'steppe', x: 7, y: 2, level: 23 },
    { id: 'naiman-rider-2', name: '나이만 기병', officer: 'soldierCavalry', side: 'steppe', x: 7, y: 8, level: 23 },
    { id: 'naiman-rider-3', name: '나이만 기병', officer: 'soldierCavalry', side: 'steppe', x: 8, y: 6, level: 24 },
    { id: 'naiman-infantry-1', name: '나이만 보병', officer: 'soldierInfantry', side: 'steppe', x: 9, y: 3, level: 24 },
    { id: 'naiman-infantry-2', name: '나이만 보병', officer: 'soldierInfantry', side: 'steppe', x: 9, y: 5, level: 23 },
    { id: 'naiman-infantry-3', name: '나이만 보병', officer: 'soldierInfantry', side: 'steppe', x: 12, y: 4, level: 23, ai: 'hold' },
    { id: 'naiman-archer-1', name: '나이만 궁병', officer: 'soldierArcher', side: 'steppe', x: 10, y: 4, level: 24 },
    { id: 'naiman-archer-2', name: '나이만 궁병', officer: 'soldierArcher', side: 'steppe', x: 12, y: 6, level: 24, ai: 'hold' },
    { id: 'naiman-horsearcher-1', name: '나이만 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 10, y: 7, level: 23 },
    { id: 'naiman-horsearcher-2', name: '나이만 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 12, y: 2, level: 23, ai: 'hold' },
  ],
  muster: {
    size: [7, 8],
    level: 20,
    spots: [[3, 4], [3, 6], [3, 5], [2, 4], [2, 7]],
    choose: ['jebe', 'subutai', 'khubilai', 'jurchedei', 'mukhali', 'boorchu', 'jelme', 'borokhul', 'chilaun', 'belgutei'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'tayang' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'within', turn: 10, text: '10턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('원조비사 8권', 'jamukha', '저기 앞장선 넷은 테무친이 기르는 사냥개다. 이마는 구리요, 이는 끌이요, 혀는 송곳이요, 마음은 쇠다. 제베, 후빌라이, 젤메, 수부타이가 바로 그 넷이다.'),
        guide('불을 다섯 군데씩 피운 보람이 있습니다. 적은 우리가 별처럼 많은 줄 알고 산으로 물러났습니다.'),
        guide('산 위로 말이 오를 수 있는 길은 가운데뿐입니다. 길목의 적부터 몰아내십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', side: 'steppe', rate: 0.93 }],
      talk: [
        record('원조비사 8권', 'jamukha', '저 뒤의 사람은 카사르다. 세 겹 갑옷을 입고, 힘껏 당겨 쏘면 구백 걸음을 쏜다. 화가 나면 산 너머의 사람도 꿰뚫는다.'),
        record('원조비사 8권', 'tayang', '그렇다면 우리는 더 높은 데로 올라가자!'),
        guide('자무카의 말에 타양 칸이 겁을 먹었습니다. 적의 공격력과 방어력이 떨어졌습니다!'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'order', units: summit, ai: 'advance' }],
      talk: [
        record('원조비사 8권', null, '자무카는 나이만을 떠나며 사람을 보내 알렸다. “타양 칸은 내 말에 넋이 나가 산꼭대기로 올라갔소. 싸울 기운이 없으니, 안다여 조심해서 하시오.”'),
        adapted('khorisubechi', '도망칠 곳은 이제 없다! 나이만의 이름이 부끄럽지 않게 싸워라!'),
      ],
    },
  ],
  focus: 'genghis',
};
