import { foes, own, pick } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 그리스와 북쪽의 전투. 플루타르코스 「알렉산드로스」와 아리아노스 『알렉산드로스 원정기』 1권을 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 마이도이. 열여섯 살에 섭정으로 반란을 누르고 성을 빼앗았다는 것만 전한다. 싸움의 모습은 각색이다.
const maidoiLevel = { own: 1, foe: 1.5 };
const byHephaistion = guideBy('hephaistion');
export const maidoi = {
  title: '마이도이 토벌',
  goal: '목표: 마이도이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '마이도이' },
  rows: [
    'mmmm..fmmmmm',
    'mmf.....fmmm',
    'mf....f...cc',
    '.....f....cc',
    '..........cc',
    'rr....f...cc',
    '.rrr......mm',
    '...rrf...fmm',
    'f....rr..mmm',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', maidoiLevel.own, ['alexander', 1, 4], ['hephaistion', 0, 3]),
    ...foes('tribe', maidoiLevel.foe, { infantry: '마이도이 보병', archer: '마이도이 투창병', cavalry: '마이도이 기병' }, [
      ['maidoiChief', 10, 3, 2, 'hold'],
      ['infantry', 7, 4], ['cavalry', 8, 7, 0, 'guard'], ['archer', 8, 4, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: maidoiLevel.own, spots: [[2, 3], [1, 2]], choose: pick('ptolemaios eumenes krateros leonnatos') },
  win: [{ type: 'defeat', unit: 'maidoiChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('플루타르코스 알렉산드로스 9장', null, '필리포스가 비잔티온으로 떠난 사이, 열여섯 살의 알렉산드로스가 왕의 인장을 맡아 나라를 지켰다. 그때 북쪽의 마이도이 부족이 들고일어났다.'),
        byHephaistion('처음으로 맡은 군대야. 서두르지 말고 함께 움직이자. 족장은 동쪽 성 안에 있어.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['archer-1', 'infantry-2'], ai: 'advance' }],
      talk: [adapted('maidoiChief', '늙은 여우가 없는 틈에 새끼가 나왔구나. 쫓아 버려라!'), byHephaistion('성에 있던 군사까지 나온다. 성 앞이 비었어!')],
    },
  ],
  focus: 'alexander',
};

// 카이로네이아. 알렉산드로스가 신성대를 처음 깨뜨렸다는 것은 플루타르코스, 필리포스가 물러나며 기다렸다는 것은 폴리아이노스를 따른다.
const chaeroneiaLevel = { own: 3, foe: 3 };
const byPhilip = guideBy('philip');
const sacredBand = ['theagenes', 'spear-1', 'spear-2', 'spear-3'];
export const chaeroneia = {
  title: '카이로네이아 전투',
  goal: '목표: 신성대를 이끄는 테아게네스 격파 · 알렉산드로스나 필리포스가 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { greek: '그리스 연합' },
  rows: [
    'mmmff......rr.',
    'mmf.........r.',
    'mm..........rr',
    'mf...........r',
    '....f.....f..r',
    '.............r',
    '......f......r',
    '..f..........r',
    'mm.........f.r',
    'mmmf.......mmr',
  ],
  sides: ['macedon', 'greek'],
  units: [
    ...own('macedon', chaeroneiaLevel.own, ['alexander', 3, 2], ['philip', 3, 7]),
    ...foes('greek', chaeroneiaLevel.foe, { spear: '신성대', infantry: '아테네 보병', archer: '그리스 투창병', cavalry: '보이오티아 기병' }, [
      ['theagenes', 11, 2, 2, 'hold'],
      ['spear', 10, 1, 1, 'hold'], ['spear', 10, 2, 1, 'hold'], ['spear', 10, 3, 0, 'hold'],
      ['infantry', 9, 5], ['infantry', 9, 7], ['infantry', 10, 8], ['cavalry', 8, 4], ['archer', 11, 6],
    ]),
  ],
  muster: { size: [5, 6], level: chaeroneiaLevel.own, spots: [[4, 3], [4, 6], [4, 8], [2, 4]], choose: pick('kleitos krateros perdikkas antipatros parmenion eumenes ptolemaios') },
  win: [{ type: 'defeat', unit: 'theagenes' }],
  lose: [{ type: 'defeat', unit: 'alexander' }, { type: 'defeat', unit: 'philip' }],
  bonus: [{ type: 'within', turn: 10, text: '10턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('플루타르코스 펠로피다스', null, '신성대는 테바이가 고르고 고른 삼백 명이었다. 카이로네이아에서 싸울 때까지 한 번도 진 적이 없다고 한다.'),
        byPhilip('나는 오른쪽에서 아테네를 맡겠다. 왼쪽의 신성대는 네 몫이다, 아들아. 창병은 느리니 활과 투창으로 먼저 흔들어라.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', units: ['infantry-1', 'infantry-2', 'infantry-3'], rate: 0.85 }, { type: 'order', units: sacredBand, ai: 'advance' }],
      talk: [
        record('폴리아이노스 전략 4권', 'philip', '아테네 사람들은 이길 줄을 모르는구나.'),
        byPhilip('천천히 물러나 주었더니 아테네군이 정신없이 쫓아오다 지쳤다. 적의 줄이 벌어졌다. 지금이다!'),
      ],
    },
  ],
  focus: 'alexander',
};

// 하이모스 고개. 수레를 굴린 것, 줄을 벌리거나 엎드려 방패를 맞댄 것, 수레에 죽은 사람이 없었던 것은 아리아노스 1권 1장
const haimosLevel = { own: 5, foe: 6 };
const byNikanor = guideBy('nikanor');
export const haimos = {
  title: '하이모스 고개 전투',
  goal: '목표: 트라케 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '트라케' },
  rows: [
    'mmmmf.....fmmmm',
    'mmmf.......fmmm',
    'mmf...m.m...fmm',
    'mm....f.f....mm',
    'mf...........fm',
    'mm....f......mm',
    'mmf.......f.mmm',
    'mmm..f......mmm',
    'mmmf.......mmmm',
    'mmmmf.....mmmmm',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', haimosLevel.own, ['alexander', 6, 8], ['nikanor', 7, 8]),
    ...foes('tribe', haimosLevel.foe, { infantry: '트라케 보병', archer: '트라케 투창병' }, [
      ['thracianChief', 7, 1, 2, 'hold'],
      ['infantry', 5, 3, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 7, 4], ['archer', 6, 1, 0, 'hold'], ['archer', 8, 1, 0, 'hold'], ['infantry', 11, 4],
    ]),
  ],
  muster: { size: [3, 4], level: haimosLevel.own, spots: [[5, 7], [8, 7]], choose: pick('langaros krateros kleitos philippos') },
  win: [{ type: 'defeat', unit: 'thracianChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '트라케 사람들은 고갯마루에 수레를 늘어놓았다. 마케도니아군이 가장 가파른 곳을 오를 때 굴려 내려 줄을 무너뜨릴 생각이었다.'),
        byNikanor('수레가 내려오면 줄을 벌려 그 사이로 흘려보내십시오. 비킬 곳이 없는 병사는 엎드려 방패를 맞대면 됩니다.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'confuse', side: 'tribe' }],
      talk: [
        record('아리아노스 1권', null, '수레는 벌어진 줄 사이로 지나가거나 맞댄 방패 위로 넘어갔다. 수레에 깔려 죽은 사람은 하나도 없었다.'),
        byNikanor('적이 넋을 잃었습니다. 이번 차례에 적은 움직이지 못합니다. 함성을 지르며 올라가십시오!'),
      ],
    },
    { turn: 4, effects: [{ type: 'order', units: ['infantry-1', 'infantry-2', 'archer-1', 'archer-2'], ai: 'advance' }], talk: [adapted('thracianChief', '수레가 안 되면 우리 발로 내려간다. 고개를 지켜라!')] },
  ],
  focus: 'alexander',
};

// 리기노스강. 궁병과 투석병으로 숲에서 꾀어낸 것, 좌우 기병과 가운데 밀집대는 아리아노스 1권 2장
const lyginosLevel = { own: 8, foe: 12.25 };
const byPhilotas = guideBy('philotas');
const inWoods = ['syrmos', 'infantry-1', 'infantry-2', 'infantry-3', 'infantry-4', 'archer-1', 'archer-2', 'cavalry-1'];
export const lyginos = {
  title: '리기노스강 전투',
  goal: '목표: 적 전멸 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '트리발로이' },
  rows: [
    '.........fffff.',
    '....f...ffffffr',
    '........fffffrr',
    '..f....fffffrr.',
    '........ffffr..',
    '.......ffffrr..',
    '...f....fffr...',
    '........ffrr...',
    '..f....fffr....',
    '.........rr....',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', lyginosLevel.own, ['alexander', 3, 4], ['philotas', 3, 1]),
    ...foes('tribe', lyginosLevel.foe, { infantry: '트리발로이 보병', archer: '트리발로이 투창병', cavalry: '트리발로이 기병' }, [
      ['syrmos', 11, 4, 2, 'hold'],
      ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['infantry', 10, 2, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'],
      ['archer', 10, 4, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['cavalry', 9, 1, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: lyginosLevel.own, spots: [[4, 3], [4, 5], [3, 6], [2, 5]], choose: pick('langaros kleandros eumenes philippos krateros perdikkas nikanor') },
  win: [{ type: 'rout', side: 'tribe' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '트리발로이는 강가의 숲에 줄지어 섰다. 알렉산드로스는 궁병과 투석병을 앞으로 내보내 쏘게 했다. 그들을 숲 밖으로 끌어내려는 것이었다.'),
        byPhilotas('숲 안으로 들어가면 우리가 불리합니다. 나올 때까지 들판에서 기다리십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'order', units: inWoods, ai: 'advance' }],
      talk: [
        record('아리아노스 1권', null, '화살에 맞은 트리발로이는 갑옷도 없는 궁병들과 맞붙으려고 숲에서 뛰쳐나왔다.'),
        byPhilotas('나왔습니다! 제 기병은 날개에서 치겠습니다. 가운데는 창병에게 맡기십시오.'),
      ],
    },
  ],
  focus: 'alexander',
};

// 다뉴브강 건너 게타이. 천막 가죽에 짚을 채워 건넌 것, 보리밭을 긴 창으로 눕힌 것은 아리아노스 1권 3~4장
const istrosLevel = { own: 13, foe: 14.75 };
export const istros = {
  title: '다뉴브강 도하',
  goal: '목표: 게타이 족장 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { tribe: '게타이' },
  rows: [
    'rrff......ccc',
    'rrrf......ccc',
    'rrrff......cc',
    '.rrrff.......',
    '..rrfff......',
    '..rrrff..f...',
    '...rrf.......',
    '...rr.....f..',
    '....rr.......',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', istrosLevel.own, ['alexander', 5, 4], ['nikanor', 5, 5]),
    ...foes('tribe', istrosLevel.foe, { infantry: '게타이 보병', cavalry: '게타이 기병', horsearcher: '게타이 궁기병', archer: '게타이 궁병' }, [
      ['getaiChief', 10, 2, 2, 'hold'],
      ['cavalry', 9, 4], ['horsearcher', 10, 5], ['infantry', 9, 1], ['infantry', 11, 3, 0, 'hold'], ['archer', 11, 1, 0, 'hold'], ['horsearcher', 11, 7],
    ]),
  ],
  muster: { size: [3, 4], level: istrosLevel.own, spots: [[5, 3], [6, 5]], choose: pick('krateros kleitos langaros philippos') },
  win: [{ type: 'defeat', unit: 'getaiChief' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'tribe' }],
      talk: [
        record('아리아노스 1권', null, '병사들은 하룻밤 사이에 가장 큰 강을 건넜다. 새벽에 키 큰 보리밭 속을, 긴 창을 비스듬히 눕혀 보리를 헤치며 나아갔다.'),
        byNikanor('다리도 놓지 않고 강을 건널 줄은 몰랐을 겁니다. 이번 차례에 적은 움직이지 못합니다!'),
      ],
    },
    { turn: 3, effects: [{ type: 'order', units: ['getaiChief', 'infantry-2', 'archer-1'], ai: 'advance' }], talk: [adapted('getaiChief', '여자와 아이를 말에 태워라. 그동안 우리가 막는다!')] },
  ],
  focus: 'alexander',
};

// 펠리온 야습. 적이 보초도 울타리도 두지 않은 것, 다 모이기를 기다리지 않고 친 것은 아리아노스 1권 6장
const pelionLevel = { own: 17, foe: 21 };
const byPerdikkas = guideBy('perdikkas');
export const pelion = {
  title: '펠리온 야습',
  goal: '목표: 클레이토스와 글라우키아스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '이리리아' },
  theme: 'night',
  rows: [
    'mmmmmmf...mmmmm',
    'mmmf.......cccm',
    'mmf.........ccm',
    'mf....f.....ccm',
    'm...........mmm',
    'rr.......f..fmm',
    '.rrr.........mm',
    '...rrr..f....fm',
    '.....rrr.....mm',
    'f......rrr..fmm',
  ],
  sides: ['macedon', 'tribe'],
  units: [
    ...own('macedon', pelionLevel.own, ['alexander', 5, 5], ['perdikkas', 6, 6]),
    ...foes('tribe', pelionLevel.foe, { infantry: '이리리아 보병', cavalry: '타울란티오이 기병', archer: '이리리아 투창병' }, [
      ['kleitosIllyrian', 12, 2, 2, 'hold'], ['glaukias', 10, 6, 2, 'hold'],
      ['infantry', 8, 3], ['infantry', 9, 4], ['cavalry', 11, 5], ['archer', 9, 2], ['infantry', 11, 3, 0, 'hold'], ['archer', 11, 7], ['cavalry', 11, 8],
    ]),
  ],
  muster: { size: [5, 6], level: pelionLevel.own, spots: [[7, 5], [6, 5], [5, 6], [4, 5]], choose: pick('langaros koinos kleandros nikanor eumenes philippos philotas') },
  win: [{ type: 'defeatAll', units: ['kleitosIllyrian', 'glaukias'] }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'tribe' }],
      talk: [
        record('아리아노스 1권', null, '적은 알렉산드로스가 겁을 먹고 떠난 줄 알았다. 보초도 세우지 않고, 울타리나 도랑도 없이 길게 늘어져 자고 있었다.'),
        byPerdikkas('뒤따르는 부대를 기다릴 것 없습니다. 적은 아직 잠자리에 있습니다. 이번 차례에는 움직이지 못합니다!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['kleitosIllyrian', 'glaukias', 'infantry-3'], ai: 'advance' }],
      talk: [adapted('glaukias', '불을 밝혀라! 말을 끌어와라! 어서!'), adapted('kleitosIllyrian', '성으로 물러나며 싸워라!')],
    },
  ],
  focus: 'alexander',
};

// 테바이. 페르디카스가 명령을 기다리지 않고 먼저 뛰어든 것, 쫓아 나온 테바이군을 되받아친 것은 아리아노스 1권 8장
const thebaiLevel = { own: 23, foe: 24 };
export const thebai = {
  title: '테바이 공성전',
  goal: '목표: 포이닉스 격파 · 알렉산드로스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { greek: '테바이' },
  rows: [
    'mmmm.cccccccmmm',
    'f....mcccccm...',
    '.....m..ccccm..',
    '..f.....ccccm..',
    '........cccccm.',
    '.....m..ccccm..',
    '..f..m.cccccm..',
    '.....mcccccm...',
    'f....mcccccm.f.',
    '.....mmmmmmm...',
  ],
  sides: ['macedon', 'greek'],
  units: [
    ...own('macedon', thebaiLevel.own, ['alexander', 1, 4], ['perdikkas', 4, 4]),
    ...foes('greek', thebaiLevel.foe, { spear: '테바이 창병', infantry: '테바이 보병', cavalry: '테바이 기병', archer: '테바이 투창병' }, [
      ['phoinix', 10, 3, 2, 'hold'],
      ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 4], ['archer', 8, 2, 0, 'hold'], ['cavalry', 9, 5], ['spear', 9, 3, 0, 'hold'], ['infantry', 9, 6, 0, 'hold'], ['archer', 10, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: thebaiLevel.own, spots: [[3, 3], [3, 5], [2, 4], [2, 5]], choose: pick('nikanor kleandros langaros eumenes krateros koinos philippos') },
  win: [{ type: 'defeat', unit: 'phoinix' }],
  lose: [{ type: 'defeat', unit: 'alexander' }],
  bonus: [{ type: 'survive', side: 'macedon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('아리아노스 1권', null, '페르디카스는 왕의 신호를 기다리지 않았다. 적의 울타리에 맨 먼저 달려들어 그것을 뜯어내고 뛰어들었다.'),
        byPerdikkas('죄송합니다, 폐하. 틈이 보이기에 참을 수 없었습니다. 저 무너진 데로 뒤따라오십시오!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', units: ['spear-1', 'spear-2', 'infantry-1'], rate: 0.85 }],
      talk: [
        record('아리아노스 1권', null, '쫓아 나온 테바이군의 줄이 흐트러진 것을 보고, 알렉산드로스가 빈틈없이 늘어선 밀집대로 들이쳤다.'),
        byPerdikkas('앞에 나온 적의 줄이 무너졌습니다. 문을 닫을 틈을 주지 마십시오!'),
      ],
    },
    { turn: 5, effects: [{ type: 'order', units: ['phoinix', 'spear-3', 'infantry-2', 'archer-1', 'archer-2'], ai: 'advance' }], talk: [adapted('phoinix', '암페이온 앞으로 모여라! 노예로 사느니 여기서 싸우다 죽자!')] },
  ],
  focus: 'alexander',
};
