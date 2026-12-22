import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 계사년(1593년)부터 무술년(1598년)까지의 바다 싸움. 『이충무공전서』의 장계, 난중일기, 행록을 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-yisunsin.js)에서 정한다.
const report = (by, text) => record('이순신 장계', by, text);
const diary = (by, text) => record('난중일기', by, text);
const life = (by, text) => record('이충무공전서 행록', by, text);
const WA = { seki: '왜선', atake: '큰 왜선', archer: '언덕의 조총병', infantry: '왜군' };
// 뭍에 있는 부대
const land = (list, ...names) => list.map((unit) => (['soldierArcher', 'soldierInfantry', ...names].includes(unit.officer) ? { ...unit, ashore: true } : unit));

// 1593년 2월~3월. 여러 날 꾀어내고 쳐들어간 것을 한 싸움으로 묶었다. 금투구를 쓴 왜장은 18일 싸움에서 화살을 맞았다.
export const ungpo = {
  title: '웅포 해전',
  goal: '목표: 금투구의 왜장 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmmfmmmmmmfmmm',
    'mfc.....cc...fm',
    'm....sssss....m',
    'mc..sssssss..cm',
    'mm.fsssssss.fmm',
    'mf..sssssss..mm',
    'f..sssssssss..f',
    '.sssssssssssss.',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 7, 9], ['yieonryang', 7, 8]),
    ...land(foes('wa', 1, WA, [
      ['ungpoCaptain', 7, 3, 2, 'hold'], ['atake', 5, 3, 0, 'hold'], ['atake', 9, 3, 0, 'hold'], ['atake', 7, 2, 0, 'hold'], ['seki', 6, 6], ['seki', 8, 6], ['seki', 7, 5],
      ['archer', 3, 3, 0, 'guard'], ['archer', 11, 3, 0, 'guard'], ['archer', 3, 5, 0, 'guard'], ['archer', 11, 5, 0, 'guard'],
    ])),
  ],
  muster: { size: [7, 8], level: 1, spots: [[6, 9], [8, 9], [6, 8], [8, 8], [5, 9], [9, 9]], choose: pick('yieokgi gwonjun gimwan uineung eoyeongdam songhuirip nadaeyong wongyun') },
  win: beat('ungpoCaptain'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '웅천의 적은 포구 깊숙이 배를 감추고 동쪽과 서쪽 산기슭에 진을 쌓았다. 날마다 꾀어내도 겁을 먹고 나오지 않고, 가벼운 배로 어귀를 엿보다가 쫓으면 도로 들어갔다.'), adapted('yieonryang', '그러면 저희가 들어가지요. 거북 등은 이럴 때 쓰라고 있는 것 아닙니까!')] },
    { turn: 4, effects: [weaken(0.25, 'archer-1', 'archer-2', 'archer-3', 'archer-4')], talk: [report(null, '이순신은 의승병과 용맹한 활잡이들을 배 열 척 남짓에 태워 동쪽 안골포와 서쪽 제포에 내리게 했다. 적은 물과 뭍에서 함께 치는 줄 알고 동서로 허둥댔다.')] },
    { turn: 6, effects: [come('ungpoCaptain')], talk: [report(null, '금투구를 쓰고 붉은 갑옷을 입은 자가 크게 외치며 노를 재촉했다. 그도 끝내 화살에 맞아 배 안에 쓰러졌다.')] },
  ],
  focus: 'yisunsin',
};

// 1593년 여름. 견내량을 막고 있을 때 적이 강가까지 와서 위세를 보였다.
export const gyeonnaeryang = {
  title: '견내량 방어전',
  goal: '목표: 적 전멸 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mfmmmfmmmmmmfm',
    'm..c...f...c.m',
    '....f.........',
    '.............f',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    '..f.sssssss.f.',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 6, 8], ['yieokgi', 8, 8]),
    ...land(foes('wa', 1, WA, [
      ['waCaptain', 12, 4, 2, 'hold', '견내량의 왜장'], ['seki', 10, 5], ['seki', 11, 6], ['seki', 13, 5], ['archer', 4, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 8, 3, 0, 'guard'],
    ])),
  ],
  muster: { size: [5, 6], level: 1, spots: [[7, 7], [5, 7], [7, 8], [9, 7]], choose: pick('gwonjun gimwan yieonryang songhuirip nadaeyong eoyeongdam yiunryong') },
  win: [{ type: 'rout', side: 'wa' }],
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '6월 23일 밤, 웅포의 적선이 셀 수 없이 거제로 옮겨 왔다. 우리 수군은 한산도와 견내량을 굳게 지켰다. 적은 감히 배로 덤비지 못하고 뭍길로 견내량 물가까지 와서 진을 치고 위세를 보였다.'), guideBy('yieokgi')('뭍에 있는 적은 우리 배에 오르지 못하지만 조총은 닿습니다. 대포로 먼저 잠재우시지요.')] },
    { turn: 3, effects: [weaken(0.15, 'archer-1', 'archer-2', 'archer-3', 'infantry-1', 'infantry-2'), come('waCaptain')], talk: [report(null, '배들이 그 앞으로 바싹 다가가 비처럼 화살을 쏘고 우박처럼 포를 쏘았다. 적은 흩어져 달아났다.')] },
  ],
  focus: 'yisunsin',
};

// 1594년 3월 4일. 조방장 어영담에게 장수 서른한 명을 주어 치게 하고, 큰 군대는 바다를 가로막았다.
export const danghangAgain = {
  title: '두 번째 당항포 해전',
  goal: '목표: 큰 왜선 다섯 척을 모두 격파 · 이순신이나 어영담이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmfmmmmmmfmmmm',
    'mf....mm.....fm',
    '..sss....sss..m',
    'ssssss.fsssss..',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'ssssssssssssss.',
    'sssssssfsssss.f',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 12, 7], ['eoyeongdam', 10, 7]),
    ...foes('wa', 1, WA, [
      ['atake', 10, 2, 1, 'guard'], ['atake', 11, 3, 1, 'hold'], ['atake', 3, 2, 1, 'guard'], ['atake', 2, 3, 1, 'hold'], ['atake', 4, 4, 1, 'hold'],
      ['seki', 8, 4], ['seki', 9, 5], ['seki', 6, 5], ['seki', 5, 6], ['seki', 1, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[11, 7], [11, 8], [10, 8], [9, 7], [9, 8], [12, 8]], choose: pick('gimwan yieonryang songyeojong yieokgi yiunryong gwonjun songhuirip nadaeyong') },
  win: beat('atake-1', 'atake-2', 'atake-3', 'atake-4', 'atake-5'),
  lose: fall('yisunsin', 'eoyeongdam'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [report(null, '3월 3일, 벽방산의 망군 제한국이 왜선 서른한 척이 당항포와 오리량, 저도로 간다고 알려 왔다. 그날 밤 삼도의 수군이 몰래 한산도를 떠났다.'), report(null, '이순신은 큰 군대로 학익진을 펴 바다를 가로막고, 조방장 어영담에게 가볍고 빠른 배를 이끌고 들어가게 했다.'), adapted('eoyeongdam', '두 해 전에 드나든 물길입니다. 눈을 감고도 갈 수 있지요.')] },
    { turn: 4, effects: [startle('wa'), come('seki-5')], talk: [report(null, '진해에서 나온 열 척이 먼저 불탔다. 당항포에 있던 스물한 척은 그 연기를 바라보고 싸울 뜻을 잃었다.')] },
  ],
  focus: 'yisunsin',
};

// 1594년 9월 29일~10월 4일. 곽재우와 김덕령이 뭍에 올라 함께 쳤으나 적이 나오지 않아 성을 빼앗지는 못했다.
export const jangmunpo = {
  title: '장문포 해전',
  goal: '목표: 망루의 조총병 셋을 모두 격파 · 이순신이 퇴각하거나 곽재우와 김덕령이 모두 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmfmmmmmmmfmmm',
    'mccc..f..cccmm',
    'mc..f......cm.',
    '..f......f....',
    'f....f......f.',
    '..............',
    'sssss..sssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 7, 8]),
    ...own('joseon', 1, ['gwakjaeu', 5, 5], ['gimdeongnyeong', 6, 5]).map((unit) => ({ ...unit, ashore: true })),
    ...land(foes('wa', 1, WA, [
      ['waCaptain', 7, 1, 2, 'hold', '장문포의 왜장'], ['archer', 3, 1, 1, 'guard', '망루의 조총병'], ['archer', 9, 1, 1, 'guard', '망루의 조총병'], ['archer', 11, 2, 1, 'guard', '망루의 조총병'],
      ['infantry', 5, 2, 0, 'hold'], ['infantry', 8, 2, 0, 'hold'], ['infantry', 10, 4, 0, 'hold'], ['seki', 2, 7], ['seki', 11, 7],
    ]), 'waCaptain'),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 7], [8, 7], [5, 8]], choose: pick('gwonjun songyeojong gimwan songhuirip yieokgi nadaeyong') },
  win: beat('archer-1', 'archer-2', 'archer-3'),
  lose: [...fall('yisunsin'), { type: 'defeatAll', units: ['gwakjaeu', 'gimdeongnyeong'] }],
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [diary(null, '9월 29일. 맑음. 배를 띄워 장문포 앞바다로 쳐들어갔다. 적은 험한 곳에 기대어 나오지 않았다. 누각을 높이 세우고 봉우리 두 곳에 진을 쌓아 놓았다.'), adapted('gwakjaeu', '붉은 옷이 눈에 잘 띌 거요. 저들이 나를 쏘는 동안 통제사께서는 포를 쏘시오.')] },
    { turn: 3, effects: [weaken(0.25, 'archer-1', 'archer-2', 'archer-3'), come('waCaptain', 'infantry-3')], talk: [diary(null, '10월 4일. 맑음. 곽재우, 김덕령과 약속하고 군사 수백 명을 뽑아 뭍에 올라 산으로 오르게 했다. 물과 뭍에서 서로 호응하자 적은 놀라 기세를 잃고 동서로 뛰어다녔다.'), adapted('gimdeongnyeong', '성문을 열 배짱이 없다면 우리가 두드려 주지!')] },
  ],
  focus: 'yisunsin',
};

// 1597년 8월 28일. 다시 통제사가 되어 처음 만난 적이다.
export const eoran = {
  title: '어란포 해전',
  goal: '목표: 어란의 왜장 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmfmmmmmsssss',
    'mf....fssssss',
    'm...ssssssssm',
    '..ssssssssssf',
    'sssssssssssss',
    'sssssssssssss',
    'sssssssssssss',
    'f.sssssssssss',
    'mm.fsssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 3, 5], ['songhuirip', 2, 4]),
    ...foes('wa', 1, WA, [
      ['waCaptain', 10, 3, 2, 'hold', '어란의 왜장'], ['seki', 7, 4], ['seki', 7, 5], ['seki', 8, 3], ['seki', 8, 6], ['seki', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[3, 4], [3, 6]], choose: pick('anwi gimeungham songyeojong') },
  win: beat('waCaptain'),
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [diary(null, '8월 28일. 맑음. 적선 여덟 척이 뜻밖에 들어왔다. 배들이 겁을 먹고, 경상우수사 배설은 피해 달아나려 했다.'), adapted('songhuirip', '장군, 군사들의 눈이 모두 대장선에 쏠려 있습니다.'), adapted('yisunsin', '그러니 움직이지 않는 것이다. 가까이 올 때까지 두어라.')] },
    { turn: 3, effects: [startle('wa'), come('waCaptain', 'seki-5')], talk: [diary(null, '나는 꼼짝하지 않다가, 호각을 불고 깃발을 휘둘러 뒤쫓게 했다. 적선이 물러갔다. 갈두까지 쫓아갔다가 돌아왔다.')] },
  ],
  focus: 'yisunsin',
};

// 1597년 9월 7일. 낮의 싸움과 밤의 싸움을 하나로 묶었다.
export const byeokpajin = {
  title: '벽파진 해전',
  goal: '목표: 7턴까지 버티거나 적 전멸 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  theme: 'night',
  rows: [
    'mmmfmmssssssmm',
    'mf...ssssssssm',
    'm..sssssssssss',
    'f.ssssssssssss',
    '.sssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    '.sssssssssssss',
    'f..sssssssssfm',
    'mmf..ssssss.mm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 3, 5], ['anwi', 3, 3]),
    ...foes('wa', 1, WA, [
      ['waCaptain', 11, 5, 2, 'hold', '밤에 온 왜장'], ['seki', 7, 3], ['seki', 8, 4], ['seki', 7, 5], ['seki', 8, 6], ['seki', 7, 7], ['seki', 10, 3], ['seki', 10, 7], ['atake', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 6], [2, 5], [2, 4]], choose: pick('songyeojong gimeungham songhuirip nadaeyong yuhyeong') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'wa' }],
  lose: fall('yisunsin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [diary(null, '9월 7일. 적선 열세 척이 곧장 우리 배로 달려왔다. 맞아 싸우자 뱃머리를 돌려 달아났다. 바람과 물살이 모두 거슬러 멀리 쫓지 못했다.'), diary('yisunsin', '오늘 밤에는 반드시 적이 밤을 틈타 놀라게 할 것이다. 배마다 준비하고 기다려라.')] },
    { turn: 3, effects: [come('waCaptain', 'atake-1')], talk: [diary(null, '밤 열 시 무렵 적선이 포를 쏘며 덤볐다. 여러 배가 겁을 먹은 듯하여 다시 엄하게 명령하고, 내가 탄 배가 곧장 적 앞으로 나아가 포를 쏘았다.'), life(null, '적이 밤에 놀라게 하여 재미를 본 것은 한산도에서였다. 이번에도 그러려 했으나 우리 배는 움직이지 않았다.')] },
  ],
  focus: 'yisunsin',
};

// 1598년 7월 24일 새벽. 송여종이 여덟 척을 이끌고 숨어 있다가 적을 잡았다. 게임에서는 이순신도 함께 싸운다.
export const jeorido = {
  title: '절이도 해전',
  goal: '목표: 왜선 여섯 척을 모두 격파 · 이순신이나 송여종이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sea: true,
  theme: 'fog',
  rows: [
    'sssssssssssss',
    'ssssssfmsssss',
    'sssssffmmssss',
    'ssssssfmsssss',
    'sssssssssssss',
    'sssssssssssss',
    'ssmfsssssssss',
    'smm.fssssssss',
    'ssmfsssssssss',
    'sssssssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 1, 5], ['songyeojong', 3, 5]),
    ...foes('wa', 1, WA, [
      ['seki', 8, 4, 1], ['seki', 7, 5, 1], ['seki', 8, 6, 1], ['seki', 10, 5, 1, 'hold'], ['atake', 11, 4, 1, 'hold'], ['atake', 11, 6, 1, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 4], [4, 5]], choose: pick('songhuirip yuhyeong gimeungham hwangsedeuk') },
  win: [{ type: 'rout', side: 'wa' }],
  lose: fall('yisunsin', 'songyeojong'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [life(null, '적선이 녹도를 친다는 소식에 나가 보았으나 두 척만 보이고 달아났다. 이순신은 녹도만호 송여종에게 여덟 척을 주어 절이도에 숨어 있게 했다. 진린도 서른 척을 남겨 두었다.'), adapted('songyeojong', '새벽안개가 걷히면 저들이 먼저 지나갈 겁니다.')] },
    { turn: 3, effects: [come('seki-4', 'atake-1', 'atake-2')], talk: [life(null, '새벽에 적을 만났다. 바람이 맞지 않아 명나라 배들은 싸우지 못했고, 조선 수군이 모두 잡았다.')] },
  ],
  focus: 'yisunsin',
};

// 1598년 10월 2일~3일. 땅에서 치기로 한 명나라 유정의 군대는 움직이지 않았다. 밀물이 올 때까지 갇힌 명나라 배를 지킨다.
export const yegyo = {
  title: '순천 왜교성 전투',
  goal: '목표: 8턴까지 버티거나 고니시 격파 · 이순신이나 진린이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { joseon: '조선·명' },
  sea: true,
  rows: [
    'mmfmmmmmmmmfmm',
    'mcccc..f..cccm',
    'mc.ccc...cc.cm',
    '..........c...',
    'f...f.......f.',
    '.ssss....ssss.',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssmfssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    ...own('joseon', 1, ['yisunsin', 6, 9], ['jinrin', 7, 6]),
    ...land(foes('wa', 1, WA, [
      ['konishi', 7, 3, 2, 'guard'], ['seki', 4, 6], ['seki', 10, 6], ['seki', 3, 7], ['seki', 11, 7], ['atake', 2, 5, 0, 'hold'], ['atake', 11, 5, 0, 'hold'],
      ['archer', 5, 4, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['infantry', 6, 5, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'],
    ]), 'konishi'),
  ],
  muster: { size: [7, 8], level: 1, spots: [[7, 8], [5, 8], [8, 8], [6, 8], [8, 9], [5, 9]], choose: pick('yuhyeong songhuirip deungjaryong songyeojong anwi uineung gimeungham nadaeyong') },
  win: [{ type: 'after', turn: 8 }, ...beat('konishi')],
  lose: fall('yisunsin', 'jinrin'),
  bonus: alive('joseon'),
  turns: [
    { turn: 1, talk: [life(null, '이순신이 썰물을 보고 진린에게 배를 돌리라고 했으나 진린은 듣지 않았다. 명나라 배 열아홉 척이 얕은 물에 얹혀 적에게 에워싸였다.'), life('yisunsin', '앉아서 볼 수는 없다. 적은 얹힌 배를 보고 반드시 욕심을 내어 덤빌 것이다. 너희는 힘껏 싸워 지키다가, 밀물이 들거든 곧 돌아오너라.')] },
    { turn: 4, effects: [come('atake-1', 'atake-2')], talk: [life(null, '앞서 이순신의 처사촌 형인 사도첨사 황세득이 탄환에 맞아 숨졌다. 장수들이 조문하자 이순신이 말했다.'), life('yisunsin', '세득은 나랏일로 죽었으니, 그 죽음이 영광스럽소.')] },
    { turn: 6, talk: [adapted('jinrin', '물이 든다! 배가 떠오른다! 조금만 더 버텨라!')] },
  ],
  focus: 'yisunsin',
};
