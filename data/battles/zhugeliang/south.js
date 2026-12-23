import { S, come, fight as open, startle, weaken } from '../liubei/kit.js';
import { fiction, record } from '../../stories/lines.js';

// 225년 남쪽 정벌. 고정의 보루와 노수를 건넌 일, 맹획을 일곱 번 잡은 일은 『화양국지』와 『한진춘추』에 짧게 있고, 그 하나하나의 모습은 『삼국지연의』의 이야기다.
export const H = (by, text) => record('화양국지 남중지', by, text);
const N = (chapter) => (by, text) => fiction(`삼국지연의 제${chapter}회`, by, text);
const fight = (title, map, data) => open(title, 'nanzhong', map, { ours: '촉한', ...data });

// 월수. 고정이 모우와 정작, 비수에 보루를 많이 쌓았다.
export const yuexiForts = fight('비수의 보루', `
  mmmm....mmmmm
  mmm......cc.m
  mf.......c..m
  f...........f
  .......cc....
  .......c.....
  .......cc....
  f...........f
  mf.......c..m
  mmm......cc.m
  mmmm....mmmmm`, {
  name: '월수', me: [['zhugeliang', 1, 5]],
  foe: [['gaoding', 10, 5, 4], ['spear', 8, 5, 0, 'hold'], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 8, 0, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 7], ['spear', 9, 4]],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: 'zhaoyun weiyan wangping zhangyiBogong mazhong masu lvkai',
  win: 'gaoding', bonus: 10,
  turns: [
    [1, [], H(null, '제갈량은 물길로 안상까지 가서 월수로 들어갔다. 고정은 모우와 정작, 비수에 보루를 많이 쌓고 지켰다.')],
    [3, [come('spear-1', 'archer-1', 'archer-2')], H(null, '제갈량은 고정의 군사가 다 모이기를 기다려 한꺼번에 치려고 비수에 군사를 머물렀다.')],
    [6, [weaken(0.9, 'gaoding')], H(null, '고정의 부하가 옹개를 죽였다. 맹획이 옹개를 대신해 우두머리가 되었다.')],
  ],
});

// 연의의 첫 싸움. 고정의 장수 악환과 옹개, 주포가 세 갈래로 막았다.
export const threeRebels = fight('세 갈래의 의심', `
  ff....mmm....
  f......m.....
  .............
  ..........cc.
  ...f......c..
  .............
  ...f......c..
  ..........cc.
  .............
  f......m.....
  ff....mmm....`, {
  name: '세 군의 반란군', me: [['zhugeliang', 1, 5]],
  foe: [['ehuan', 7, 5, 4], ['yongkai', 10, 2, 3, 'guard'], ['zhubao', 10, 8, 3, 'guard'], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 9, 2], ['infantry', 9, 8], ['archer', 11, 5], ['cavalry', 9, 5]],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 3], [2, 7]], choose: 'weiyan zhaoyun wangping zhangyiBogong madai mazhong lvkai masu',
  win: 'ehuan yongkai zhubao', bonus: 12,
  turns: [
    [1, [], N(87)(null, '고정의 부하 악환은 키가 아홉 자에 방천극을 썼고, 만 명을 당해 낼 용맹이 있다고 했다.')],
    [4, [come('yongkai', 'zhubao')], N(87)('zhugeliang', '(사로잡은 군사들에게) 너희는 누구의 군사냐? 고정의 군사는 모두 살려 줄 것이다. 옹개의 군사만 벤다고 하더라.')],
    [7, [startle('nanzhong')], N(87)(null, '풀려난 군사들이 돌아가 저마다 다른 말을 하니, 세 우두머리가 서로를 의심했다.')],
  ],
});

// 첫 번째. 금대산 골짜기에서 위연이 맹획을 잡았다.
export const firstCatch = fight('첫 번째, 금대산 골짜기', `
  mmmmm...mmmmm
  mmff.....ffmm
  mf.........fm
  m...mm.mm...m
  ....m...m....
  .............
  .............
  ....m...m....
  m...mm.mm...m
  mf.........fm
  mmff.....ffmm
  mmmmm...mmmmm`, {
  name: '맹획군', me: [['zhugeliang', 1, 5]],
  foe: [['menghuo', 10, 5, 4], ['jinhuan', 7, 4, 3], ['dongtuna', 7, 2, 2], ['ahuinan', 7, 9, 2], ['infantry', 6, 5], ['infantry', 6, 6], ['cavalry', 9, 3], ['cavalry', 9, 8], ['archer', 9, 6]],
  names: { infantry: '남중 보병', cavalry: '털소를 탄 기병', archer: '남중 궁병' },
  size: [6, 7], spots: [[2, 5], [2, 6], [1, 6], [0, 5], [0, 6], [3, 5]], choose: 'zhaoyun weiyan wangping zhangyiBoqi zhangyiBogong madai lvkai masu lihui',
  win: 'menghuo', bonus: 10,
  turns: [
    [1, [], N(87)('menghuo', '모두 제갈량이 군사를 잘 부린다더니, 저 깃발이 어지러운 것을 보라. 진작 배반하지 못한 것이 한이로다!')],
    [4, [], N(87)(null, '왕평이 몇 합 싸우다 달아나자 맹획이 스무 리를 쫓았다. 갑자기 왼쪽에서 장억, 오른쪽에서 장익이 나와 돌아갈 길을 끊었다.')],
    [6, [weaken(0.9, 'menghuo')], N(87)(null, '금대산 골짜기는 좁아 말이 나아가지 못했다. 맹획은 말을 버리고 산을 넘다가 기다리던 위연에게 잡혔다.')],
  ],
});

// 두 번째. 오월의 노수를 한밤에 건넜다.
export const lushuiNight = fight('두 번째, 한밤의 노수', `
  ff..rrr...mmm
  f...rrr....mm
  ....rr......m
  ....rr.......
  ............c
  ............c
  ....rrr......
  f...rrr.....m
  ff..rrr....mm
  fff.rrr...mmm`, {
  name: '맹획군', theme: 'night', me: [['zhugeliang', 1, 4]],
  foe: [['mangya', 9, 4, 4], ['dongtuna', 10, 6, 3], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 8, 2], ['infantry', 8, 7], ['spear', 7, 4], ['spear', 7, 5], ['ahuinan', 11, 2, 2, 'guard']],
  names: { infantry: '협산곡 군량 부대', archer: '강가의 궁병', spear: '토성 창병' },
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4]], choose: 'madai weiyan zhaoyun wangping zhangyiBoqi lvkai mazhong masu',
  win: 'mangya dongtuna', bonus: 11,
  turns: [
    [1, [], S('제갈량전')(null, '(출사표에서) 그러므로 오월에 노수를 건너 풀도 나지 않는 땅에 깊이 들어갔습니다.'), N(88)(null, '사구의 물은 느리지만 한낮에는 물에서 독한 기운이 올랐다. 밤이 깊어 물이 식은 뒤에야 건널 수 있었다.')],
    [4, [startle('nanzhong')], N(88)(null, '마대가 산길로 들어가 협산곡의 양식 백여 수레를 빼앗았다.')],
    [6, [], N(88)('dongtuna', '우리는 제갈 승상께 목숨을 빚졌다. 은혜를 갚을 길이 없으니 싸울 낯이 없구나.')],
  ],
});

// 세 번째. 맹우가 보물을 바치며 거짓으로 항복했다.
export const wineCamp = fight('세 번째, 보물을 든 손님', `
  f....ccc....f
  .....c.c.....
  .............
  ..cc.....cc..
  ..c.......c..
  .............
  ..c.......c..
  ..cc.....cc..
  .............
  .....c.c.....
  f....ccc....f`, {
  name: '맹획군', theme: 'night', me: [['zhugeliang', 5, 5]],
  foe: [['menghuo', 11, 5, 4], ['mengyou', 8, 5, 2], ['infantry', 6, 2], ['infantry', 6, 8], ['cavalry', 11, 4], ['cavalry', 11, 6], ['spear', 9, 2], ['spear', 9, 8], ['archer', 12, 5]],
  names: { infantry: '보물을 멘 군사', cavalry: '맹획의 기병' },
  size: [5, 6], spots: [[4, 5], [5, 4], [5, 6], [4, 4], [4, 6]], choose: 'zhaoyun weiyan wangping madai mazhong lvkai masu zhangyiBoqi',
  win: 'menghuo', bonus: 9,
  turns: [
    [1, [], N(88)('zhugeliang', '(마속이 적어 올린 종이를 보고 손뼉을 치며) 내 생각과 똑같소. 맹우에게 술을 내어 푹 취하게 하시오.')],
    [3, [weaken(0.85, 'mengyou', 'infantry-1', 'infantry-2')], N(88)(null, '맹획이 불을 신호로 영채에 들어섰으나 사람이 없고, 맹우와 군사들은 술에 취해 쓰러져 있었다. 술에 약을 탔던 것이다.')],
    [6, [], N(88)(null, '노수로 달아난 맹획은 제 군사가 젓는 배를 보고 뛰어올랐다. 마대가 군사들을 꾸며 태운 배였다.')],
  ],
});

// 네 번째. 서이하를 건넌 수레 앞에 함정이 있었다.
export const cartPit = fight('네 번째, 수레 앞의 함정', `
  rrr.....fffff
  rr.......ffff
  r..........ff
  .............
  .............
  .............
  .............
  r..........ff
  rr.......ffff
  rrr.....fffff`, {
  name: '맹획군', me: [['zhugeliang', 2, 4]],
  foe: [['menghuo', 8, 4, 4], ['mengyou', 8, 6, 3], ['infantry', 6, 3], ['infantry', 6, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['spear', 7, 5], ['archer', 10, 4], ['archer', 10, 5]],
  names: { infantry: '방패를 든 남중 보병', cavalry: '털소를 탄 기병', spear: '표창 부대' },
  size: [6, 7], spots: [[2, 3], [2, 5], [3, 4], [1, 4], [1, 3], [1, 5]], choose: 'weiyan zhaoyun madai wangping zhangyiBoqi zhangyiBogong mazhong lvkai masu',
  win: 'menghuo mengyou', bonus: 10,
  turns: [
    [1, [], N(89)(null, '남중의 군사들이 옷을 벗고 칼춤을 추며 욕했으나, 제갈량은 며칠 동안 문을 닫고 나가지 않게 했다.'), N(89)('zhugeliang', '기세가 식기를 기다려 치면 됩니다.')],
    [4, [startle('nanzhong')], N(89)(null, '제갈량은 수레 하나에 몸을 싣고 숲 앞에 단정히 앉아 있었다. 맹획이 소리쳤다. “내가 저 사람의 꾀에 세 번이나 욕을 보았다. 사람과 수레를 함께 가루로 만들어라!”')],
    [6, [weaken(0.86, 'menghuo')], N(89)(null, '달려오던 맹획의 무리가 한꺼번에 함정에 빠졌다. 위연이 하나씩 끌어내 묶었다.')],
  ],
});

// 삼강성. 활에 독을 바르는 성을 흙주머니로 넘었다.
export const earthBags = fight('삼강성의 흙주머니', `
  ff...ccccccrr
  f....c....crr
  .....c....crr
  .....c....crr
  ..........c.r
  .....c....crr
  .....c....crr
  .....c....crr
  f....ccccccrr
  ff......rrrrr`, {
  name: '맹획군', theme: 'night', me: [['zhugeliang', 1, 4]],
  foe: [['duosi', 8, 4, 4, 'guard'], ['archer', 5, 2, 0, 'hold'], ['archer', 5, 6, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 6, 4, 1, 'hold'], ['cavalry', 9, 2], ['cavalry', 9, 6]],
  names: { archer: '독화살 궁병', infantry: '삼강성 보병', spear: '성문 창병' },
  size: [6, 7], spots: [[1, 3], [1, 5], [2, 3], [2, 5], [2, 4], [1, 2]], choose: 'weiyan zhaoyun madai wangping zhangyiBoqi mazhong mengjie lvkai masu',
  win: 'duosi', bonus: 10,
  turns: [
    [1, [], N(90)(null, '삼강성은 세 면이 강이고 한 면만 뭍이었다. 한꺼번에 화살 열 대를 쏘는데, 맞으면 살이 문드러졌다.')],
    [3, [weaken(0.9, 'archer-1', 'archer-2', 'archer-3')], N(90)('zhugeliang', '군사마다 옷자락에 흙 한 줌씩을 싸라. 첫 북이 울릴 때 모두 성 아래에 쏟아라. 먼저 오른 이에게 상을 주겠다.')],
    [5, [come('duosi', 'spear-1')], N(90)(null, '십만 군사의 흙이 한꺼번에 쌓여 산이 되니, 신호 하나에 모두 성 위로 올랐다.')],
  ],
});

// 축융부인. 등에 비도 다섯 자루를 꽂고 붉은 말을 탔다.
export const flyingKnives = fight('비도를 던지는 축융부인', `
  mmmf....fmmmm
  mmf......fmmm
  mf........fmm
  f..........fm
  ...........c.
  ...........c.
  f..........fm
  mf........fmm
  mmf......fmmm
  mmmf....fmmmm`, {
  name: '맹획군', me: [['zhugeliang', 1, 4]],
  foe: [['zhurong', 8, 4, 5], ['cavalry', 7, 3], ['cavalry', 7, 6], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 9, 3], ['spear', 9, 6], ['archer', 10, 4], ['menghuo', 11, 5, 2, 'guard']],
  names: { infantry: '은갱동 보병', spear: '긴 표창 부대', cavalry: '은갱동 기병' },
  size: [6, 7], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5], [0, 4]], choose: 'madai weiyan zhaoyun zhangyiBoqi mazhong wangping mengjie lvkai masu',
  win: 'zhurong', bonus: 9,
  turns: [
    [1, [], N(90)('zhurong', '사내로 나서 어찌 그리 꾀가 없습니까. 내가 한낱 부인이지만 나가서 싸우겠습니다.')],
    [3, [], N(90)(null, '장억이 달려들자 부인이 말을 돌려 달아났다. 하늘에서 칼 한 자루가 내려와 장억의 팔에 꽂혔다.')],
    [6, [weaken(0.88, 'zhurong')], N(90)(null, '위연이 짐짓 달아나고 조운이 욕하며 끌어내자, 길가에 숨은 마대의 올가미가 부인의 말을 걸었다. 제갈량은 술을 내어 놀란 마음을 달래고, 장억과 마충 두 장수와 바꾸었다.')],
  ],
});

// 목록대왕. 흰 코끼리를 타고 바람과 짐승을 부렸다.
export const beastKing = fight('불을 뿜는 나무 짐승', `
  ffff......fff
  fff........ff
  ff..........f
  f............
  .............
  .............
  f............
  ff..........f
  fff........ff
  ffff......fff`, {
  name: '맹획군', me: [['zhugeliang', 1, 4]],
  foe: [['mulu', 9, 4, 5], ['elephant', 7, 2], ['elephant', 7, 7], ['infantry', 6, 4], ['infantry', 6, 5], ['dailai', 8, 5, 2], ['archer', 9, 3], ['archer', 9, 6], ['menghuo', 11, 4, 3, 'guard']],
  names: { elephant: '사나운 코끼리', infantry: '팔납동 보병', archer: '팔납동 궁병' },
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4], [1, 6]], choose: 'lvkai zhaoyun weiyan madai wangping zhangyiBoqi mazhong mengjie masu',
  win: 'mulu', bonus: 9,
  turns: [
    [1, [], N(90)(null, '목록대왕은 구슬을 꿰어 몸에 걸고 큰 칼 두 자루를 찬 채 흰 코끼리에 올라탔다. 손의 종을 흔들자 모래와 돌이 날고 사나운 짐승들이 뛰쳐나왔다.')],
    [3, [], N(90)('zhugeliang', '초려에 있을 때부터 이런 법이 있다는 것을 알고 있었소. 붉은 궤짝을 실은 수레 열 대를 열어라. 검은 열 대는 남겨 두어라.')],
    [5, [startle('nanzhong'), weaken(0.86, 'mulu', 'elephant-1', 'elephant-2')], N(90)(null, '나무로 깎고 색실로 털을 입힌 큰 짐승 백 마리가 입에서 불을, 코에서 검은 연기를 뿜었다. 짐승들은 도리어 저희 편으로 달아났다.')],
  ],
});

// 일곱 번째. 기름 먹인 등나무 갑옷은 물에도 칼에도 끄떡없었지만 불에는 달랐다.
export const rattanArmor = fight('일곱 번째, 반사곡의 불', `
  mmmmmm...mmmm
  mmmm......mmm
  mmm........mm
  mm...mmm....m
  ....mmmmm....
  .............
  .............
  ....mmmmm....
  mm...mmm....m
  mmm........mm
  mmmm......mmm
  mmmmmm...mmmm`, {
  me: [['zhugeliang', 1, 5]],
  foe: [['wutugu', 8, 5, 5], ['infantry', 6, 5, 1], ['infantry', 6, 6, 1], ['infantry', 7, 6, 1], ['spear', 8, 2], ['spear', 8, 9], ['archer', 10, 4], ['menghuo', 11, 5, 3, 'guard']],
  names: { infantry: '등갑병', spear: '등갑 창병', archer: '등갑 궁병' },
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 6], [0, 5], [0, 6], [1, 4]], choose: 'weiyan madai zhaoyun mengjie wangping zhangyiBoqi zhangyiBogong mazhong lvkai masu',
  win: 'wutugu', bonus: 9,
  turns: [
    [1, [], N(90)(null, '등나무를 기름에 담갔다 말리기를 열 번 넘게 하여 만든 갑옷이라, 물에 뜨고 칼과 화살이 들어가지 않았다. 그래서 등갑군이라 불렀다.')],
    [3, [], N(90)('zhugeliang', '물에 이로운 것은 불에 이롭지 못합니다. 기름을 먹인 물건이 불을 만나면 어찌 남겠습니까. 위연은 보름 동안 열다섯 번 져 주시오.')],
    [5, [weaken(0.8, 'wutugu', 'infantry-1', 'infantry-2', 'infantry-3', 'spear-1', 'spear-2'), startle('nanzhong')], N(90)(null, '위연에게 열다섯 번 이긴 올돌골은 의심 없이 반사곡으로 들어갔다. 골짜기 입구가 막히고 검은 궤짝을 실은 수레에 불이 붙었다.')],
    [7, [], N(90)('zhugeliang', '(눈물을 흘리며) 나라에는 공이 있겠으나 내 수명은 반드시 줄겠구나.')],
  ],
});
