import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 48년부터 47년까지. 『내전기』 3권 끝과, 지은이를 모르는 『알렉산드리아 전쟁기』를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const three = (by, text) => record('내전기 3권', by, text);
const war = (by, text) => record('알렉산드리아 전쟁기', by, text);

// 왕궁 둘레의 거리 싸움. 항구의 배를 불태운 것은 111장. 도서관이 이때 탔다는 말은 플루타르코스 49장에 있으나 『내전기』에는 없다.
export const alexandria = {
  title: '알렉산드리아 시가전',
  goal: '목표: 아킬라스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { egypt: '알렉산드리아' },
  theme: 'sand',
  rows: [
    'sssssssssssss',
    'ssss..sssssss',
    'ccc...mm.m..m',
    'cccc..mm.m..m',
    'cccc.........',
    'cccc..mm.m..m',
    'ccc...mm.m..m',
    '.............',
    'mm.m..mm.m..m',
    'mm.m..mm.m..m',
  ],
  sides: ['rome', 'egypt'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['neroTiberius', 2, 5]),
    ...foes('egypt', 1, { infantry: '아킬라스의 용병', archer: '알렉산드리아 궁병', cavalry: '이집트 기병' }, [
      ['achillas', 11, 4, 2, 'hold'], ['infantry', 5, 4], ['infantry', 5, 7], ['archer', 6, 4], ['infantry', 8, 4], ['cavalry', 9, 7], ['archer', 8, 6, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['archer', 11, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 3], [2, 4], [3, 5]], choose: pick('euphranor carfulenus antistius rufio apollodorus scaeva') },
  win: beat('achillas'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [three(null, '아킬라스는 우리의 적은 수를 얕보고 온 도시를 차지했다. 왕궁만 남았다. 그러나 싸움이 가장 거센 곳은 항구였다.'), guideBy('neroTiberius')('골목이 좁아 한꺼번에 오지 못합니다. 길목마다 보병을 세우면 많은 수도 소용없습니다.')] },
    { turn: 4, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [three(null, '넓은 항구를 적은 군사로 지킬 수 없었던 카이사르는 그곳의 배를 모두 불태우고, 곧바로 파로스 등대에 군사를 내렸다.')] },
    { turn: 6, effects: [come('achillas', 'infantry-4', 'archer-3')], talk: [adapted('achillas', '왕궁에 갇힌 한 줌이다! 불길에 겁먹지 말고 밀어붙여라!')] },
  ],
  focus: 'caesar',
};

// 에우노스토스 항구. 얕은 바다 앞에서 망설일 때 로도스의 에우프라노르가 먼저 들어간 것은 14~16장
export const eunostos = {
  title: '에우노스토스 해전',
  goal: '목표: 가니메데스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { egypt: '알렉산드리아' },
  sea: true,
  ship: 'trireme',
  rows: [
    'ssssssssssssss',
    'ssssssssssssss',
    'sssssswwssssss',
    'ssssssswssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssssssssss',
    'ssssssswssssss',
    'sssssswwssssss',
    'ssssssssssssss',
    '..ssssssssss..',
  ],
  sides: ['rome', 'egypt'],
  units: [
    ...own('rome', 1, ['caesar', 1, 5], ['euphranor', 3, 5]),
    ...foes('egypt', 1, { trireme: '알렉산드리아 배', quinquereme: '알렉산드리아 큰 배' }, [
      ['ganymedes', 12, 5, 2, 'hold'], ['trireme', 7, 4], ['trireme', 7, 6], ['quinquereme', 9, 5], ['trireme', 9, 2], ['trireme', 9, 8], ['quinquereme', 11, 4, 0, 'hold'], ['quinquereme', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [2, 3], [2, 7]], choose: pick('neroTiberius carfulenus antistius rufio apollodorus scaeva') },
  win: beat('ganymedes'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [war('euphranor', '카이사르여, 먼저 들어간 배가 나머지가 올 때까지 버티지 못할까 걱정하시는군요. 우리에게 맡기십시오. 우리가 싸움을 견디겠습니다.'), guideBy('euphranor')('가운데의 얕은 물목은 배를 떠밉니다. 그 앞에서 기다렸다가 나오는 적을 치십시오.')] },
    { turn: 4, effects: [weaken(0.88, 'trireme-1', 'trireme-2', 'quinquereme-1')], talk: [war(null, '알렉산드리아 사람들은 지붕마다 올라가 이 싸움을 지켜보았다. 로도스 배들은 좁은 곳에서도 옆구리를 내주지 않았다.')] },
    { turn: 6, effects: [come('ganymedes', 'quinquereme-2', 'quinquereme-3')], talk: [adapted('ganymedes', '배는 또 만들면 된다. 남은 배를 모두 내보내라!')] },
  ],
  focus: 'caesar',
};

// 파로스 둑길. 무너지는 배에서 뛰어내려 헤엄친 것은 21장. 한 손에 문서를 쳐들었다는 말은 플루타르코스 49장
export const heptastadion = {
  title: '파로스 둑길',
  goal: '목표: 카이사르가 서쪽 끝의 배에 도착 · 카이사르가 퇴각하거나 10턴이 끝나면 패배 · 도전: 장수 전원 생존',
  victory: { title: '헤엄쳐 살았다', verb: '빠져나감', report: '둑길에서 밀려나 헤엄쳐 배로 돌아옴' },
  sideNames: { egypt: '알렉산드리아' },
  rows: [
    'ssssss..ssssss',
    'sssss....sssss',
    'rrrrr....rrsss',
    'rrrrrr..rrrsss',
    '.rrrrr..rrrsss',
    '..rrrr..rrrsss',
    '..rrrr..rrrsss',
    '.rrrrr..rrrsss',
    'rrrrrr..rrrsss',
    'rrrrr....rrsss',
    'ssss......ssss',
    'sss...cc...sss',
  ],
  sides: ['rome', 'egypt'],
  units: [
    ...own('rome', 1, ['caesar', 7, 5], ['carfulenus', 7, 7]),
    ...foes('egypt', 1, { infantry: '알렉산드리아 보병', archer: '배 위의 궁병' }, [
      ['ganymedes', 6, 11, 2], ['infantry', 6, 9], ['infantry', 7, 9], ['archer', 6, 10], ['infantry', 8, 9], ['archer', 9, 9], ['infantry', 6, 1], ['archer', 7, 0], ['infantry', 3, 7, 0, 'guard'], ['infantry', 3, 3, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 4], [6, 6], [7, 6], [7, 4]], choose: pick('euphranor neroTiberius antistius rufio apollodorus scaeva') },
  win: [{ type: 'reach', unit: 'caesar', cells: [[0, 4], [0, 5], [0, 6]] }],
  lose: [...fall('caesar'), { type: 'after', turn: 10 }],
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [war(null, '다리와 둑길을 거의 다 차지했을 때, 구경하던 노잡이들까지 둑에 내려와 뒤엉켰다. 적이 뒤쪽에 상륙하자 모두가 배로 달아나기 시작했다.'), guideBy('carfulenus')('둑길이 앞뒤로 막혔습니다. 서쪽 얕은 물로 뛰어내려 배까지 헤엄치십시오!')] },
    { turn: 3, talk: [record('플루타르코스 카이사르', null, '카이사르는 여러 장의 문서를 쥐고 있었는데, 날아오는 창 속에서도 놓지 않았다. 한 손으로 그것을 물 위에 쳐들고 다른 손으로 헤엄쳤다.')] },
    { turn: 5, talk: [war(null, '사람이 너무 많이 올라탄 배는 그대로 가라앉았다. 헤엄쳐 닿은 카이사르가 작은 배들을 돌려보내, 물에 빠진 군사들을 건졌다.')] },
  ],
  focus: 'caesar',
};

// 나일강. 나무를 베어 강둑에 걸고 건넌 것, 카르풀레누스가 비어 있는 높은 쪽을 친 것, 왕이 물에 빠진 것은 28~31장
export const nile = {
  title: '나일강 전투',
  goal: '목표: 프톨레마이오스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { egypt: '왕의 군대' },
  theme: 'sand',
  rows: [
    'rrrrrrrrrrrrrrr',
    '.....rr..mccccm',
    '..f..rr...cccc.',
    '......rr..cccc.',
    '......rr.......',
    '..f...rr..cc...',
    '......rr..cc...',
    '.....rr........',
    '..f..rr..rrrrrr',
    '.....rr.rrrrrrr',
    'f.....rr..f..rr',
  ],
  sides: ['rome', 'egypt'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['mithridatesPergamon', 2, 6]),
    ...foes('egypt', 1, { infantry: '왕의 보병', archer: '강둑의 궁병', cavalry: '왕의 기병', spear: '왕의 창병' }, [
      ['ptolemyYoung', 12, 2, 2, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['archer', 8, 4], ['archer', 9, 7], ['infantry', 8, 5], ['spear', 10, 5, 0, 'guard'], ['infantry', 11, 6, 0, 'guard'], ['spear', 11, 3, 0, 'hold'], ['archer', 13, 3, 0, 'hold'], ['infantry', 10, 2, 0, 'hold'], ['infantry', 12, 3, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 3], [3, 4], [3, 5], [2, 3], [3, 7], [2, 5]], choose: pick('carfulenus antipatrosIdumaea neroTiberius antistius rufio apollodorus scaeva') },
  win: beat('ptolemyYoung'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [war(null, '강둑이 높아 건너기 어려웠다. 군사들은 큰 나무를 베어 양쪽 둑에 걸치고, 서둘러 흙을 메워 건넜다.'), guideBy('mithridatesPergamon')('시리아에서 모아 온 군대가 이제 하나가 되었소. 작은 보루를 먼저 빼앗고 왕의 진영으로 갑시다.')] },
    { turn: 4, effects: [weaken(0.88, 'cavalry-1', 'cavalry-2', 'archer-1', 'archer-2')], talk: [war(null, '게르만 기병이 흩어져 얕은 곳을 찾아 헤엄쳐 건넜다. 적의 기병은 둘러싸이자 왕의 진영으로 달아났다.')] },
    { turn: 7, effects: [startle('egypt'), come('ptolemyYoung', 'spear-2', 'infantry-3', 'infantry-4')], talk: [war(null, '싸움을 구경하느라 진영의 가장 높은 곳이 비어 있었다. 카르풀레누스의 대대가 그곳을 돌아 들이치자 적은 사방에서 무너졌다.')] },
  ],
  focus: 'caesar',
};

// 젤라. 가파른 골짜기를 스스로 내려와 올라온 파르나케스의 군대, 낫을 단 전차, 6군단은 72~76장
export const zela = {
  title: '젤라 전투',
  goal: '목표: 파르나케스 격파 · 카이사르가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { persia: '폰토스' },
  rows: [
    'mm........mccm',
    'mcc......mcccm',
    'mccc....f.cccc',
    '.ccc.....mcccc',
    '.ccc......cccc',
    '.ccc....f.cccc',
    'mccc.....mcccm',
    'mcc.......mccm',
    'mm..f......mmm',
    'mmm....f..mmmm',
  ],
  sides: ['rome', 'persia'],
  units: [
    ...own('rome', 1, ['caesar', 2, 4], ['calvinus', 3, 3]),
    ...foes('persia', 1, { infantry: '폰토스 보병', cavalry: '낫을 단 전차', archer: '폰토스 궁병', spear: '폰토스 창병' }, [
      ['pharnaces', 11, 4, 2, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['spear', 6, 4], ['infantry', 6, 2], ['infantry', 6, 6], ['archer', 7, 3], ['archer', 7, 5], ['infantry', 8, 4], ['spear', 10, 3, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 5], [2, 3], [2, 5]], choose: pick('deiotarus mithridatesPergamon antistius carfulenus neroTiberius scaeva') },
  win: beat('pharnaces'),
  lose: fall('caesar'),
  bonus: within(7),
  turns: [
    { turn: 1, talk: [war(null, '카이사르는 처음에 적의 허세를 비웃었다. 제정신이라면 저 험한 비탈을 올라올 까닭이 없었다. 그런데 적은 정말로 올라왔다.'), guideBy('calvinus')('전차가 먼저 옵니다! 언덕에서 기다렸다가 투창으로 맞이하십시오. 비탈은 우리 편입니다.')] },
    { turn: 3, effects: [weaken(0.82, 'cavalry-1', 'cavalry-2', 'spear-1', 'infantry-1', 'infantry-2')], talk: [war(null, '쏟아지는 창에 전차는 금세 멈췄다. 오른쪽의 6군단이 먼저 적을 비탈 아래로 밀어냈고, 올라올 때 쉬웠던 길은 내려갈 때 그만큼 빨랐다.')] },
    { turn: 5, effects: [come('pharnaces', 'spear-2', 'infantry-4')], talk: [adapted('pharnaces', '이 언덕은 아버지께서 로마군을 꺾으신 곳이다! 여기서 질 수는 없다!')] },
  ],
  focus: 'caesar',
};
