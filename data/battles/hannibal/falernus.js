import { adapted, guideBy, record } from '../lines.js';

// 팔레르누스 들판에서 빠져나온 밤. 소 2천 마리의 뿔에 불을 붙인 일과 하스드루발의 이름은 폴리비오스 『역사』 3권 93~94장과
// 리비우스 『로마사』 22권 16~17장을 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('hasdrubal');
const pass = ['pass-infantry-1', 'pass-infantry-2', 'pass-infantry-3', 'pass-infantry-4', 'pass-infantry-5', 'pass-archer'];

export const falernus = {
  title: '불붙은 소 떼',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 한니발이 고갯길 끝 노란 칸으로 탈출 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'night',
  rows: [
    'mmmmmmmmmmm...m',
    'mm.f.mmmmm...mm',
    'm.....fmm....fm',
    '....f......f..m',
    '..f.........mmm',
    '......f...f.mmm',
    '.f.......f....m',
    '....f.......f..',
    'f......f.......',
    'mf..f......f..m',
    'mmm.....f...mmm',
  ],
  sides: ['carthage', 'rome'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 1, y: 8, level: 24 },
    { officer: 'hasdrubal', side: 'carthage', x: 1, y: 6, level: 24 },
    { officer: 'fabius', side: 'rome', x: 11, y: 8, level: 32, ai: 'guard' },
    { id: 'pass-infantry-1', name: '고개를 지키는 보병', officer: 'soldierInfantry', side: 'rome', x: 10, y: 3, level: 30, ai: 'hold' },
    { id: 'pass-infantry-2', name: '고개를 지키는 보병', officer: 'soldierInfantry', side: 'rome', x: 11, y: 0, level: 30, ai: 'guard' },
    { id: 'pass-archer', name: '고개를 지키는 투창병', officer: 'soldierArcher', side: 'rome', x: 12, y: 0, level: 30, ai: 'guard' },
    { id: 'pass-infantry-3', name: '고개를 지키는 보병', officer: 'soldierInfantry', side: 'rome', x: 13, y: 0, level: 30, ai: 'guard' },
    { id: 'pass-infantry-4', name: '고개를 지키는 보병', officer: 'soldierInfantry', side: 'rome', x: 12, y: 1, level: 30, ai: 'guard' },
    { id: 'pass-infantry-5', name: '고개를 지키는 보병', officer: 'soldierInfantry', side: 'rome', x: 11, y: 1, level: 30, ai: 'guard' },
    { id: 'rome-infantry-1', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 7, y: 6, level: 31, ai: 'hold' },
    { id: 'rome-infantry-2', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 9, y: 7, level: 30, ai: 'guard' },
    { id: 'rome-infantry-3', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 11, y: 7, level: 30, ai: 'guard' },
    { id: 'rome-cavalry', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 9, y: 5, level: 31, ai: 'hold' },
    { id: 'rome-archer', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 12, y: 8, level: 30, ai: 'guard' },
  ],
  muster: {
    size: [4, 5],
    level: 24,
    spots: [[2, 8], [2, 7], [3, 8]],
    choose: ['mago', 'maharbal', 'magilus', 'hanno', 'carthalo', 'himilco', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'reach', unit: 'hannibal', cells: [[11, 0], [12, 0], [13, 0]] }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'survive', side: 'carthage', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 3권', null, '한니발은 공병대장 하스드루발을 불러, 마른 나무를 되도록 많이 묶게 하고, 빼앗은 소 가운데 가장 힘센 2천 마리를 모으게 했다.'),
        guide('소의 뿔에 묶은 나뭇단에 곧 불을 붙이겠습니다. 산등성이로 몰아 올리면, 고개를 지키는 로마군이 우리가 그리로 달아나는 줄 알 겁니다.'),
      ],
    },
    {
      turn: 2,
      effects: [
        { type: 'flags', side: 'carthage', art: 'person:oxen', cells: [[5, 1], [7, 1], [9, 1]] },
        { type: 'confuse', side: 'rome' },
      ],
      talk: [
        record('리비우스 로마사 22권', null, '뿔이 뿌리까지 달아오르자 소들은 미친 듯이 내달렸다. 산과 숲에 온통 불이 난 것 같았고, 흔들리는 불꽃은 사람들이 사방으로 뛰어다니는 것처럼 보였다.'),
        guide('로마군이 불빛에 홀려 이번 차례에는 움직이지 못합니다. 고갯길로 달리십시오!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', units: pass, rate: 0.85 }],
      talk: [
        record('폴리비오스 역사 3권', null, '고개를 지키던 군사들은 불빛을 보고 길목을 떠나 산등성이로 올라갔다. 그러나 소 떼에 가까이 가서는, 그것이 무엇인지 몰라 어쩔 줄을 몰랐다.'),
        record('폴리비오스 역사 3권', null, '파비우스는 무슨 일인지 알 수 없는 데다 처음부터 큰 싸움을 피하기로 했으므로, 진영 안에 머물러 움직이지 않았다.'),
        adapted('fabius', '함정일지도 모른다. 날이 밝을 때까지 아무도 나가지 마라.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['rome-infantry-1', 'rome-infantry-2', 'rome-infantry-3', 'rome-cavalry', 'rome-archer'], ai: 'advance' }],
      talk: [guide('날이 밝아 옵니다. 정신을 차린 로마군이 쫓아오니 서두르십시오!')],
    },
  ],
  focus: 'hannibal',
};
