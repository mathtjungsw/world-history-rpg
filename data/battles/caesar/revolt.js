import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 52년과 51년. 『갈리아 원정기』 7권과, 히르티우스가 이어 쓴 8권을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const seven = (by, text) => record('갈리아 원정기 7권', by, text);
const eight = (by, text) => record('갈리아 원정기 8권(히르티우스)', by, text);

// 노비오두눔. 항복하던 성이 베르킨게토릭스의 기병을 보고 다시 무기를 든 것, 게르만 기병 사백이 뒤집은 것은 12~13장
export const noviodunum = {
  title: '노비오두눔 기병전',
  goal: '목표: 적 전멸 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '갈리아 연합군' },
  rows: [
    'ff.........ff',
    'f...........f',
    '......f......',
    'cc...........',
    'ccc.......f..',
    'cc...........',
    '.....f.......',
    '..........f..',
    'f...........f',
    'ff....f....ff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 3, 5], ['basilus', 4, 4]),
    ...foes('gaul', 1, { cavalry: '갈리아 기병', archer: '기병을 따르는 궁병' }, [
      ['cavalry', 8, 2], ['cavalry', 8, 4], ['cavalry', 8, 6], ['archer', 9, 3], ['archer', 9, 5], ['cavalry', 11, 4, 0, 'guard'], ['cavalry', 10, 6],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[4, 6], [3, 3]], choose: pick('fabiusGaius antonius antistius volusenus') },
  win: [{ type: 'rout', side: 'gaul' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '성은 무기와 말, 볼모를 내놓던 참이었다. 그때 멀리 베르킨게토릭스의 기병이 보이자, 성 사람들은 소리를 지르며 다시 문을 닫으려 했다.'), guideBy('basilus')('적은 거의 기병입니다. 보병으로 앞을 막고 제가 옆을 치겠습니다.')] },
    { turn: 4, effects: [weaken(0.85, 'cavalry-1', 'cavalry-2', 'cavalry-3')], talk: [seven(null, '우리 기병이 밀리자 카이사르는 처음부터 곁에 두었던 게르만 기병 사백 명을 보냈다. 갈리아 기병은 그 돌격을 견디지 못했다.')] },
  ],
  focus: 'caesar',
};

// 아바리쿰. 스무닷새 동안 쌓은 둑, 불덩이를 넘겨받으며 차례로 쓰러진 갈리아 사람들, 폭풍우 속의 공격은 24~28장
export const avaricum = {
  title: '아바리쿰 공성전',
  goal: '목표: 아바리쿰 수장 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '비투리게스' },
  rows: [
    'rrr..fmmmmmmmr',
    'rr....mccccccr',
    'r..f..cccccccr',
    '......cccccccr',
    '......cccccccr',
    '......cccccccr',
    '...f..cccccccr',
    'r.....cccccccr',
    'rr....mccccccr',
    'rrr...mmmmmmmr',
    'rrrr..rrrrrrrr',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['trebonius', 2, 5]),
    ...foes('gaul', 1, { infantry: '비투리게스 전사', archer: '성벽의 투창병', cavalry: '비투리게스 기병' }, [
      ['biturigesLord', 11, 4, 2, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 5, 4], ['archer', 6, 2, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['infantry', 5, 7], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 10, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 3], [3, 4], [3, 5], [2, 3], [2, 6], [1, 5]], choose: pick('fabiusGaius labienus antistius sextius caninius antonius mamurra hirtius') },
  win: beat('biturigesLord'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '진흙과 추위, 그치지 않는 비 속에서 군사들은 스무닷새 만에 너비 삼백삼십 자, 높이 여든 자의 흙 둑을 쌓았다.'), guideBy('trebonius')('성벽 위의 적은 단단합니다. 한곳을 무너뜨리고 그리로 몰아넣으시지요.')] },
    { turn: 3, talk: [seven(null, '성문 앞에서 한 갈리아 사람이 기름 덩어리를 불에 던지다 화살에 쓰러졌다. 옆 사람이 그 몸을 넘어 자리를 이었고, 다음 사람이 또 이었다. 그 자리는 끝내 비지 않았다.')] },
    { turn: 5, effects: [weaken(0.85, 'archer-1', 'archer-2', 'archer-3'), come('infantry-5', 'infantry-6', 'infantry-7', 'archer-4')], talk: [seven(null, '폭풍우가 몰아치자 성벽의 파수가 느슨해졌다. 카이사르는 숨겨 둔 군사들에게 신호를 보냈고, 그들은 순식간에 성벽을 메웠다.')] },
  ],
  focus: 'caesar',
};

// 게르고비아. 물러나라는 나팔을 못 듣고 성벽까지 쫓아간 군단이 밀려 내려온 것, 10군단이 막아 선 것은 47~51장. 이날 약 칠백 명을 잃었다.
export const gergovia = {
  title: '게르고비아 전투',
  goal: '목표: 7턴이 끝날 때까지 버티거나 베르킨게토릭스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '군단을 거두었다', verb: '버팀', report: '게르고비아에서 물러나는 군단을 지킴' },
  sideNames: { gaul: '아르베르니' },
  rows: [
    'mmmccccccccmmm',
    'mm.cccccccc.mm',
    'm...c....c...m',
    'm..f......f..m',
    'mmm..mmmm..mmm',
    'm............m',
    '...f......f...',
    '..............',
    '....cccccc....',
    'f...cccccc...f',
    'ff..........ff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 6, 8], ['sextius', 8, 8]),
    ...foes('gaul', 1, { infantry: '아르베르니 전사', archer: '아르베르니 투창병', cavalry: '갈리아 기병' }, [
      ['vercingetorix', 6, 1, 2, 'hold'], ['teutomatus', 9, 5], ['infantry', 4, 4], ['infantry', 9, 4], ['infantry', 5, 5], ['archer', 4, 3], ['archer', 10, 4], ['cavalry', 2, 5], ['cavalry', 11, 5], ['infantry', 3, 3], ['infantry', 10, 2], ['archer', 7, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[5, 8], [7, 8], [4, 8], [9, 8], [6, 9], [8, 9]], choose: pick('fabiusGaius antistius caninius trebonius antonius mamurra hirtius') },
  win: [{ type: 'after', turn: 7 }, ...beat('vercingetorix')],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '카이사르가 물러나라는 나팔을 불게 했으나, 골짜기 건너의 군단들은 듣지 못했다. 그들은 달아나는 적을 쫓아 성문까지 올라갔다.'), guideBy('sextius')('밀려 내려오는 군사들을 이 언덕에서 받아야 합니다. 흙벽에 붙어 버티면 됩니다!')] },
    { turn: 3, talk: [seven(null, '성문 앞에 갇힌 백인대장 페트로니우스가 부하들에게 외쳤다. “나는 살아 돌아갈 수 없다. 너희라도 살아라!” 그는 적 한가운데로 뛰어들어 길을 열었다.')] },
    { turn: 5, effects: [come('vercingetorix', 'archer-3')], talk: [adapted('vercingetorix', '카이사르가 물러난다! 온 갈리아에 이 소식을 전하라!')] },
  ],
  focus: 'caesar',
};

// 빈게안네강. 세 갈래로 덮친 기병, 언덕을 빼앗은 게르만 기병, 사로잡힌 코투스·카바릴루스·에포레도릭스는 66~67장. 카이사르가 칼을 잃은 일은 플루타르코스 26장
export const vingeanne = {
  title: '세 갈래의 기병',
  goal: '목표: 코투스와 에포레도릭스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '갈리아 연합군' },
  rows: [
    'ffm.........mm',
    'f.........mmmm',
    '...........f..',
    '....f.........',
    '..............',
    '..............',
    '.........f....',
    '....f.........',
    '...........rrr',
    'f......rrrrr..',
    'fff.rrrr......',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 4, 5], ['antonius', 5, 4]),
    ...foes('gaul', 1, { cavalry: '갈리아 기병', infantry: '아이두이 보병', archer: '기병을 따르는 궁병' }, [
      ['cotus', 12, 5, 2, 'hold'], ['eporedorix', 11, 7, 2, 'hold'], ['cavarillus', 10, 5, 1], ['cavalry', 9, 1], ['cavalry', 8, 2], ['cavalry', 9, 4], ['cavalry', 9, 7], ['cavalry', 8, 8], ['archer', 10, 3], ['cavalry', 12, 3, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[5, 5], [5, 6], [4, 4], [3, 5]], choose: pick('labienus basilus fabiusGaius antistius volusenus caninius decimus') },
  win: beat('cotus', 'eporedorix'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '갈리아 기병들은 맹세했다. “적의 행렬을 두 번 뚫고 지나가지 못한 자는 지붕 아래 들지도, 아내와 아이를 보지도 못하리라.”'), guideBy('antonius')('셋으로 나뉘어 옵니다! 한데 모여 등을 맞대고, 한 갈래씩 꺾읍시다.')] },
    { turn: 4, effects: [weaken(0.87, 'cavalry-1', 'cavalry-2', 'archer-1')], talk: [seven(null, '오른쪽에서 게르만 기병이 언덕 꼭대기를 차지하고 적을 몰아냈다. 나머지 적은 에워싸일까 두려워 흩어지기 시작했다.')] },
    { turn: 6, effects: [come('cotus', 'eporedorix', 'cavalry-6', 'infantry-1')], talk: [adapted('eporedorix', '맹세를 잊었느냐! 한 번 더 달려라!')] },
  ],
  focus: 'caesar',
};

// 알레시아의 밤. 구원군이 한밤에 들판 쪽 보루를 치고 안에서도 나온 것, 안토니우스와 트레보니우스가 막은 것은 81~82장
export const alesiaNight = {
  title: '알레시아의 밤',
  goal: '목표: 7턴이 끝날 때까지 버티거나 적을 모두 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '새벽이 왔다', verb: '버팀', report: '알레시아의 보루를 밤새 지킴' },
  sideNames: { gaul: '갈리아 연합군' },
  theme: 'night',
  rows: [
    'mmmf......fmmm',
    'mm..........mm',
    '..............',
    '...f......f...',
    '..............',
    '.cccccccccccc.',
    '.cccccccccccc.',
    '..............',
    '..f........f..',
    '.....mmmm.....',
    'mm.mmccccmm.mm',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 6, 6], ['antonius', 5, 5], ['trebonius', 8, 5]),
    ...foes('gaul', 1, { infantry: '갈리아 전사', archer: '갈리아 궁병', cavalry: '갈리아 기병' }, [
      ['commius', 7, 1, 2, 'hold'], ['infantry', 4, 2], ['infantry', 6, 2], ['infantry', 9, 2], ['archer', 5, 1], ['archer', 9, 1], ['infantry', 11, 3], ['infantry', 2, 3], ['infantry', 4, 9], ['infantry', 9, 9], ['archer', 3, 9],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 6], [7, 6], [9, 6]], choose: pick('fabiusGaius labienus antistius caninius mamurra decimus hirtius') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'gaul' }],
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '한밤에 구원군이 소리 없이 다가와 갑자기 함성을 질렀다. 성안에서도 베르킨게토릭스가 나팔을 울렸다.'), guideBy('antonius')('앞에도 뒤에도 적입니다! 보루에서 내려가지 말고 빈틈을 메우십시오.')] },
    { turn: 3, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [seven(null, '어둠 속에서 다가오던 적은 숨겨 둔 쇠갈고리를 밟고, 구덩이의 말뚝에 떨어졌다. 군사들은 이 함정을 ‘백합’이라 불렀다.')] },
    { turn: 5, effects: [come('commius')], talk: [adapted('commius', '날이 밝기 전에 뚫어야 한다! 성안의 형제들이 우리를 기다린다!')] },
  ],
  focus: 'caesar',
};

// 알레시아의 마지막 날. 북쪽 언덕의 진영을 친 베르카시벨라우누스, 붉은 망토를 보고 오른 함성은 83~88장
export const alesia = {
  title: '알레시아 결전',
  goal: '목표: 베르카시벨라우누스와 세둘리우스 격파 · 카이사르나 라비에누스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '갈리아 연합군' },
  rows: [
    'mm..f.....f..mm',
    'm............mm',
    '..f.......f....',
    '...............',
    '..cccccccccc...',
    '..cccccccccc...',
    '...............',
    '...f......f....',
    '...............',
    '...mmcccccmm...',
    'm.mmcccccccmm.m',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 5, 5], ['labienus', 7, 4]),
    ...foes('gaul', 1, { infantry: '갈리아 전사', archer: '갈리아 궁병', cavalry: '갈리아 기병', spear: '거북등 방패대' }, [
      ['vercassivellaunus', 11, 0, 2, 'hold'], ['sedulius', 3, 0, 1, 'hold'], ['vercingetorix', 7, 9, 2, 'hold'], ['spear', 5, 2], ['spear', 8, 2], ['infantry', 3, 2], ['infantry', 11, 2], ['archer', 6, 1], ['archer', 9, 1], ['cavalry', 13, 4],
      ['infantry', 5, 8], ['infantry', 9, 8], ['archer', 7, 8], ['infantry', 6, 9, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[4, 4], [5, 4], [9, 4], [6, 5], [8, 5], [4, 5]], choose: pick('decimus fabiusGaius antistius antonius trebonius caninius basilus hirtius') },
  win: beat('vercassivellaunus', 'sedulius'),
  lose: fall('caesar', 'labienus'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [seven(null, '갈리아 사람들은 이 줄을 뚫지 못하면 살길이 없었고, 로마 사람들은 오늘만 이기면 모든 고생이 끝나는 줄 알았다.'), guideBy('labienus')('북쪽 언덕은 제가 막겠습니다. 버티지 못하게 되면 뛰쳐나가 싸울 테니 그때 오십시오.')] },
    { turn: 4, effects: [come('vercingetorix', 'infantry-5')], talk: [seven(null, '성안에서도 갈고리와 사다리를 들고 쏟아져 나왔다. 등 뒤의 함성이 군사들을 두렵게 했다. 내 목숨이 남의 용기에 달려 있었기 때문이다.')] },
    { turn: 6, effects: [startle('gaul'), weaken(0.88, 'spear-1', 'spear-2', 'infantry-1', 'infantry-2'), come('vercassivellaunus', 'sedulius')], talk: [seven(null, '멀리서도 옷의 빛깔로 카이사르가 온 것을 알아보았다. 양쪽에서 함성이 올랐다. 그때 갈리아군의 등 뒤에 갑자기 우리 기병이 나타났다.')] },
  ],
  focus: 'caesar',
};

// 벨로바키. 풀을 베러 나올 곳에 숨어 기다리던 코레우스와, 그것을 미리 알고 나선 카이사르는 8권 17~19장. 코레우스는 끝까지 항복하지 않았다.
export const bellovaci = {
  title: '코레우스의 매복',
  goal: '목표: 코레우스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '벨로바키' },
  rows: [
    'ffffffffffrrr',
    'fff....fff.rr',
    'ff.......ffrr',
    'f.........ffr',
    '..........ffr',
    '...........fr',
    '..........ffr',
    'f........fffr',
    'fff...f.ffrrr',
    'ffffffffffrrr',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 5], ['fabiusGaius', 1, 4]),
    ...foes('gaul', 1, { cavalry: '벨로바키 기병', infantry: '숲 속의 전사', archer: '숲 속의 투창병' }, [
      ['correus', 9, 5, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['infantry', 9, 2, 0, 'hold'], ['infantry', 9, 7, 0, 'hold'], ['archer', 7, 1, 0, 'guard'], ['archer', 7, 8, 0, 'guard'], ['infantry', 10, 4, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [2, 6], [2, 3]], choose: pick('caninius basilus antistius trebonius hirtius antonius mamurra') },
  win: beat('correus'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [eight(null, '숲과 깊은 강이 올가미처럼 둘러싼 들판이었다. 적의 꾀를 미리 안 우리 군사는 몸과 마음을 다잡고 그 안으로 들어섰다.'), guideBy('fabiusGaius')('숲마다 적이 숨어 있습니다. 한꺼번에 깊이 들어가지 말고 하나씩 꾀어내시지요.')] },
    { turn: 3, effects: [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4')], talk: [eight(null, '코레우스가 싸우는 사이 나머지 적이 숲에서 쏟아져 나왔다. 싸움은 여러 곳에서 오래도록 팽팽했다.')] },
    { turn: 6, talk: [eight(null, '코레우스는 싸움터를 떠나려고도, 항복하려고도 하지 않았다. 끝까지 용감하게 싸워 많은 사람을 쓰러뜨렸다.')] },
  ],
  focus: 'caesar',
};

// 욱셀로두눔. 샘을 두고 벌인 싸움, 굴러 내려온 불붙은 통, 땅굴로 끊은 물길은 8권 40~43장. 두 우두머리 드라페스와 룩테리우스는 이미 성 밖에서 패했다.
export const uxellodunum = {
  title: '욱셀로두눔의 샘',
  goal: '목표: 욱셀로두눔 수장 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '카두르키' },
  rows: [
    'rrrmmmmmmmrrr',
    'rrmmccccmmmrr',
    'r.mcccccccmmr',
    '....cccccccmr',
    '..f..cccccmmr',
    '......cccmmrr',
    '...f...c.mrrr',
    '..........rrr',
    'r..f.....rrrr',
    'rr......rrrrr',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 3, 7], ['caninius', 2, 5]),
    ...foes('gaul', 1, { infantry: '카두르키 전사', archer: '바위 위의 투창병' }, [
      ['uxellodunumLord', 6, 2, 2, 'hold'], ['infantry', 5, 5], ['infantry', 7, 6], ['infantry', 4, 4], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['infantry', 7, 3, 0, 'hold'], ['infantry', 5, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[4, 7], [2, 6], [3, 6], [1, 4]], choose: pick('fabiusGaius trebonius antistius mamurra hirtius basilus antonius') },
  win: beat('uxellodunumLord'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [eight(null, '성벽 바로 아래에 큰 샘이 솟았다. 모두가 저 샘만 막으면 하고 바랄 때, 그 방법을 찾아낸 것은 카이사르뿐이었다.'), guideBy('caninius')('샘을 치는 척하는 사이 땅굴이 물길에 닿을 겁니다. 비탈 위의 투창병을 조심하십시오.')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'caninius', rate: 0.15 }], talk: [eight(null, '성 사람들은 통에 기름과 송진과 마른 장작을 채우고 불을 붙여 굴려 내렸다. 비탈이 온통 불길에 휩싸였다.')] },
    { turn: 5, effects: [weaken(0.85, 'uxellodunumLord', 'infantry-4', 'infantry-5'), come('uxellodunumLord', 'infantry-4', 'infantry-5')], talk: [eight(null, '땅굴이 마침내 물길을 끊었다. 한 번도 마른 적 없던 샘이 갑자기 말라붙자, 성 사람들은 그것을 신의 뜻으로 여겼다.')] },
  ],
  focus: 'caesar',
};
