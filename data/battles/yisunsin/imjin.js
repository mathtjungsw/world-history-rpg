import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 임진년(1592년)의 바다 싸움. 날짜와 배의 수, 장수들의 이름은 『이충무공전서』 권2의 장계를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-yisunsin.js)에서 정한다.
const report = (by, text) => record('이순신 장계', by, text);
const WA = { seki: '왜선', atake: '큰 왜선', archer: '기슭의 조총병' };
const shore = (list) => list.map((unit) => (unit.officer === 'soldierArcher' ? { ...unit, ashore: true } : unit));

// 5월 7일 해 질 무렵, 옥포에서 이긴 그날의 두 번째 싸움
export const happo = {
  title: '합포 해전',
  goal: '목표: 큰 왜선 세 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sea: true,
  rows: [
    'mmmfmmmmfmmmm',
    'mf..c....f.mm',
    'm..........fm',
    'mf..sssss...f',
    '..sssssssss.m',
    'sssssssssss.f',
    'ssssssssssssm',
    'sssssssssssss',
    'sssssssssssss',
    'ssssssmfsssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 3, 8], ['eoyeongdam', 5, 8]),
    ...shore(foes('wa', 1, WA, [
      ['atake', 5, 4, 1, 'guard'], ['atake', 7, 4, 1, 'guard'], ['atake', 9, 5, 1, 'guard'], ['seki', 5, 6], ['seki', 8, 6], ['archer', 4, 2, 0, 'guard'], ['archer', 9, 3, 0, 'guard'],
    ])),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 7], [4, 7]], choose: pick('gimwan jeongun songhuirip nadaeyong sinho') },
  win: beat('atake-1', 'atake-2', 'atake-3'),
  lose: fall('yisunsin'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [report(null, '같은 날 오후 네 시 무렵, 물을 긷고 나무를 하며 밤을 지낼 채비를 하는데 큰 왜선 다섯 척이 멀지 않은 바다를 지나간다는 급한 소식이 왔다. 뒤쫓으니 적은 합포에 배를 버리고 뭍으로 올랐다.'), adapted('eoyeongdam', '노 젓는 군사들이 지쳤습니다. 어두워지면 저들이 몰래 돌아와 배를 띄울 텐데요.'), adapted('yisunsin', '뭍까지 쫓을 것 없다. 해가 남았을 때 저 배부터 깨뜨리자.')] },
    { turn: 4, effects: [weaken(0.85, 'atake-1', 'atake-2', 'atake-3')], talk: [report(null, '장수들이 힘을 모아 활을 쏘고 배를 들이받았다. 큰 배에 불이 옮겨붙었다.')] },
  ],
  focus: 'yisunsin',
};

// 5월 8일 아침
export const jeokjinpo = {
  title: '적진포 해전',
  goal: '목표: 큰 왜선 네 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmfmmmmfmmmmmm',
    'mf.c.f..c..fmm',
    '...cc.........',
    '..............',
    'f.sssssssssss.',
    '.ssssssssssssf',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssfmssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 3, 8], ['jeongun', 5, 8]),
    ...shore(foes('wa', 1, WA, [
      ['atake', 3, 4, 1, 'guard'], ['atake', 6, 4, 1, 'guard'], ['atake', 9, 4, 1, 'guard'], ['atake', 12, 4, 1, 'guard'],
      ['seki', 5, 6], ['seki', 8, 6], ['seki', 11, 6, 0, 'hold'], ['archer', 5, 3, 0, 'guard'], ['archer', 10, 3, 0, 'guard'],
    ])),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 7], [4, 7], [2, 8], [6, 7]], choose: pick('sinho gimwan songhuirip eoyeongdam gwonjun nadaeyong') },
  win: beat('atake-1', 'atake-2', 'atake-3', 'atake-4'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '8일 이른 아침, 진해 땅 고리량에 왜선이 머문다는 말을 듣고 곧 배를 띄웠다. 고성 땅 적진포에 크고 작은 왜선 열세 척이 바다 어귀에 늘어서 있었다.'), report(null, '적은 포구의 집들을 불태운 뒤였다. 우리 군사를 보고 겁을 먹어 산으로 올라갔다.'), adapted('jeongun', '산길에 피란 가는 백성도 섞여 있습니다. 활은 거두고 포를 낮춰 뱃전을 겨누라!')] },
    { turn: 4, effects: [come('seki-3'), weaken(0.88, 'atake-1', 'atake-2', 'atake-3', 'atake-4')], talk: [report(null, '산에서 이신동이라는 백성이 아이를 업고 울며 내려왔다. 어제 온 적이 빼앗은 재물과 소를 배에 싣고, 밤새 술을 마시며 피리를 불었다고 했다.'), adapted('jeongun', '그 피리 소리, 오늘로 그치게 해 주마!')] },
  ],
  focus: 'yisunsin',
};

// 6월 2일. 금관을 쓴 왜장의 이름은 장계에 없다.
export const dangpoBattle = {
  title: '당포 해전',
  goal: '목표: 금관을 쓴 왜장 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmmfmmmmmmmm',
    'mf..cc...f.mm',
    'm...cc......m',
    'f..........fm',
    'm.sssssssss.m',
    'fsssssssssssm',
    'sssssssssssss',
    'sssssssssssss',
    'sssssssssssss',
    'mssssssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 5, 8], ['gwonjun', 7, 8]),
    ...shore(foes('wa', 1, WA, [
      ['dangpoCaptain', 6, 4, 2, 'guard'], ['atake', 4, 4, 0, 'guard'], ['atake', 8, 4, 0, 'guard'], ['seki', 5, 6], ['seki', 8, 6], ['seki', 3, 6, 0, 'hold'], ['seki', 10, 6, 0, 'hold'], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'],
    ])),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 7], [4, 8], [8, 8], [4, 7]], choose: pick('yieonryang gimwan yimonggu jeongun eoyeongdam songhuirip nadaeyong') },
  win: beat('dangpoCaptain'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '적 삼백여 명이 절반은 성에 들어가 불을 지르고, 절반은 성 밖 험한 곳에 기대어 철환을 쏘았다. 판옥선만 한 큰 배가 아홉 척이었다.'), report(null, '그 가운데 가장 큰 배에는 서너 길 높은 누각이 있었다. 붉은 비단 휘장 안에 왜장이 앉아 조금도 두려워하지 않았다.')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'dangpoCaptain', rate: 0.15 }], talk: [report(null, '먼저 거북선이 층루선 밑으로 곧장 들이받으며 용의 입으로 현자 철환을 올려 쏘았다.'), adapted('gwonjun', '저자의 금관이 똑똑히 보입니다. 화살 한 대면 됩니다!')] },
  ],
  focus: 'yisunsin',
};

// 6월 5일. 적이 뭍으로 달아나 백성을 해칠까 염려하여 일부러 길을 열어 주었다.
export const danghangpo = {
  title: '당항포 해전',
  goal: '목표: 검은 휘장의 왜장 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmmfmmmmmmmfmm',
    'mfm...f..mmf..m',
    'f...sssss....fm',
    '..sssssssssss..',
    'ssssssssssssss.',
    'sssssssssssssss',
    'ssssssssssssss.',
    '.ssssssssssss..',
    'f..sssssss...fm',
    'mm.f.....f.mmmm',
    'mmmmmfmmmmmmmmm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 2, 5], ['yieokgi', 2, 3]),
    ...foes('wa', 1, WA, [
      ['danghangCaptain', 12, 5, 2, 'guard'], ['atake', 10, 4, 0, 'hold'], ['atake', 10, 6, 0, 'hold'], ['atake', 11, 7, 0, 'hold'], ['atake', 12, 3, 0, 'hold'],
      ['seki', 7, 4], ['seki', 8, 5], ['seki', 7, 6], ['seki', 13, 5, 0, 'hold'], ['seki', 8, 3], ['seki', 8, 7],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 5]], choose: pick('yieonryang gwonjun jeongun gimwan eoyeongdam songhuirip nadaeyong yimonggu') },
  win: beat('danghangCaptain'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '당항포 어귀에 배 네 척을 숨겨 두고 노를 재촉해 들어갔다. 양쪽 산기슭 사이로 이십 리 남짓, 큰 배 아홉 척과 작은 배들이 기슭에 매여 있었다.'), report(null, '가장 큰 배에는 삼층 누각이 있어 마치 절의 법당 같았고, 검은 물을 들인 휘장 안에 군사들이 줄지어 서 있었다.')] },
    { turn: 4, effects: [{ type: 'order', units: ['danghangCaptain', 'atake-1', 'atake-2', 'atake-3', 'atake-4', 'seki-4'], ai: 'advance' }], talk: [report('yisunsin', '적이 막다르면 배를 버리고 뭍에 오를 것이다. 물러나는 척 한쪽을 열어 주어라. 바다로 나오거든 양쪽에서 쳐라!'), report(null, '층각의 배는 과연 열린 길로 나왔다. 검은 돛을 두 개 달고, 다른 배들이 날개처럼 옆을 지켰다.')] },
    { turn: 6, effects: [weaken(0.85, 'danghangCaptain')], talk: [report(null, '거북선이 누각 아래를 들이받고, 장수들이 쏜 불화살이 휘장과 돛에 옮겨붙었다.')] },
  ],
  focus: 'yisunsin',
};

// 6월 7일. 부산으로 달아나는 왜선 일곱 척을 뒤쫓았다.
export const yulpo = {
  title: '율포 해전',
  goal: '목표: 큰 왜선 네 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssss..',
    'mssssssssss..f',
    'mfsssssss...fm',
    'mm.f..f...mmmm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 1, 4], ['yimonggu', 3, 3]),
    ...foes('wa', 1, WA, [
      ['atake', 8, 2, 1, 'hold'], ['atake', 9, 4, 1, 'hold'], ['atake', 8, 6, 1, 'hold'], ['atake', 11, 5, 1, 'hold'], ['seki', 6, 3], ['seki', 6, 5],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 5], [2, 4]], choose: pick('gimwan jeongun eoyeongdam gwonjun') },
  win: beat('atake-1', 'atake-2', 'atake-3', 'atake-4'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '정오 무렵 영등포 앞바다에 이르니, 율포에서 나온 큰 배 다섯 척과 중간 배 두 척이 부산 쪽으로 달아나고 있었다. 우리는 맞바람을 안고 노를 재촉했다.'), adapted('yimonggu', '짐을 바다에 던지고 있습니다. 가벼워지기 전에 따라붙겠습니다!')] },
    { turn: 3, effects: [startle('wa')], talk: [report(null, '적은 쫓기다 못해 배에 실었던 짐을 모두 물에 던졌다. 우후 이몽구와 사도첨사 김완, 녹도만호 정운이 바다 한가운데서 큰 배를 한 척씩 통째로 잡았다.')] },
  ],
  focus: 'yisunsin',
};

// 8월 29일
export const jangnimpo = {
  title: '장림포 해전',
  goal: '목표: 큰 왜선 네 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 6턴 안에 승리',
  sea: true,
  rows: [
    'mmmfmmssssfmm',
    'mf..mfsssss.m',
    'm.f..sssssssf',
    'f..sssssssss.',
    '..sssssssssss',
    'sssssssssssss',
    'sssssssssssss',
    'sssssssssssss',
    'ssssssfmsssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 1, 6], ['yimonggu', 3, 7]),
    ...foes('wa', 1, WA, [
      ['atake', 7, 3, 1, 'hold'], ['atake', 9, 4, 1, 'hold'], ['atake', 7, 5, 1, 'hold'], ['atake', 9, 2, 1, 'hold'], ['seki', 6, 4], ['seki', 6, 6],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 5], [2, 7]], choose: pick('wongyun jeongun gwonjun songhuirip') },
  win: beat('atake-1', 'atake-2', 'atake-3', 'atake-4'),
  lose: fall('yisunsin'),
  bonus: within(6),
  turns: [
    { turn: 1, talk: [report(null, '8월 29일 새벽닭이 울 때 배를 띄워, 날이 밝자 낙동강 두 갈래 어귀에 이르렀다. 장림포에서 적 서른 남짓이 큰 배 네 척과 작은 배 두 척에 나누어 타고 양산에서 나오고 있었다.'), adapted('yimonggu', '강어귀가 좁아 판옥선은 들어가지 못합니다. 나온 배부터 잡으시지요.')] },
    { turn: 3, effects: [startle('wa')], talk: [report(null, '적은 우리 수군을 보고 배를 버리고 뭍으로 올랐다. 이몽구가 큰 배 한 척을 들이받아 깨뜨렸다.')] },
  ],
  focus: 'yisunsin',
};

// 9월 1일 아침. 부산으로 가는 길에 화준구미, 다대포, 서평포, 절영도에서 스물네 척을 깨뜨렸다. 게임에서는 한 싸움으로 묶었다.
export const dadaepo = {
  title: '다대포 해전',
  goal: '목표: 포구마다 묶인 큰 왜선 네 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmfmmmmmfmmmmmm',
    'm...mm.f..mmf.m',
    '.....f...m....m',
    '.sss..sss..sss.',
    'ssssssssssssss.',
    'ssssssssssssssf',
    'ssssssssssssssm',
    'sssssssssssssss',
    'sssssssssssfsss',
    'ssssssssssmmmss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 1, 7], ['jeonggeol', 1, 8]),
    ...shore(foes('wa', 1, WA, [
      ['atake', 2, 3, 1, 'guard'], ['atake', 7, 3, 1, 'guard'], ['atake', 12, 3, 1, 'guard'], ['atake', 13, 7, 1, 'guard'],
      ['seki', 5, 5], ['seki', 6, 6], ['seki', 9, 5, 0, 'hold'], ['seki', 11, 6, 0, 'hold'], ['archer', 5, 2, 0, 'guard'], ['archer', 11, 2, 0, 'guard'],
    ])),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 7], [2, 6], [2, 8], [3, 7]], choose: pick('jeongun yieokgi yieonryang gwonjun wongyun songhuirip gimwan') },
  win: beat('atake-1', 'atake-2', 'atake-3', 'atake-4'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '9월 1일, 몰운대를 지나자 샛바람이 갑자기 일고 물결이 거세어 배를 부리기 어려웠다. 화준구미에서 큰 왜선 다섯 척, 다대포 앞에서 여덟 척, 서평포 앞에서 아홉 척을 만났다.'), adapted('jeonggeol', '내 나이 일흔이 넘었지만 바람 읽는 눈은 아직 밝소. 기슭에 붙어 가면 노가 덜 밀리오.')] },
    { turn: 4, effects: [come('seki-3', 'seki-4')], talk: [report(null, '절영도에서도 두 척을 만나 모두 깨뜨렸다. 배에 가득 실린 물건은 건지지 못하게 하고 함께 불태웠다.'), adapted('yisunsin', '작은 배를 부산 앞바다로 보내 살펴라. 이제 뿌리가 가깝다.')] },
  ],
  focus: 'yisunsin',
};
