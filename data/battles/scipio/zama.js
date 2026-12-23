import { zama as zamaMap } from '../hannibal/zama.js';
import { A, AFRICA, G, L, P, come, fight, mirror, startle, weaken } from './kit.js';

// 기원전 203년 가을부터 190년 겨울까지. 자마와 그 뒤. 리비우스 30권과 37권, 폴리비오스 15권, 아피아노스를 따른다.

// 사절의 배를 덮친 세 척.
export const envoyShip = fight('사절의 배', 'carthage', `
  ssssssssss...
  sssssssssss..
  ssssssssssss.
  sssssssssssww
  ssssssssssww.
  sssssssssss..
  ssssssssss..f
  sssssssss....
  ssssssss...f.`, {
  me: [['baebius', 3, 4], ['digitius', 3, 5]],
  foe: [['hasdrubalFleet', 0, 4, 5], ['quinquereme', 1, 2], ['quinquereme', 1, 6], ['trireme', 5, 1], ['trireme', 5, 7], ['trireme', 7, 2]],
  names: { quinquereme: '사단노선' },
  sea: true, ship: 'quinquereme',
  size: [3, 4], spots: [[4, 4], [4, 3]], choose: 'octaviusG sergiusM trebellius archagathos',
  win: { hold: 7 },
  turns: [
    [1, [], L(30)(null, '휴전 중에 폭풍으로 흩어진 로마의 짐배를 카르타고가 끌고 갔다. 따지러 간 사절 바이비우스 일행이 돌아오는 길에, 로마 진영이 보이는 곳에서 호위하던 배가 돌아가 버렸다.'),
      G('digitius')('곶을 돌자마자 세 척이 나왔습니다. 던질 것이 떨어지면 끝입니다. 바람을 받을 때까지만 버티다가 모래톱에 그대로 올려붙이지요!')],
    [4, [], L(30)(null, '우리 배가 높아 저들은 올라타지 못했다. 바닷가에 진영의 군사들이 쏟아져 나와 손을 흔들었다.')],
  ],
});

// 자마 근처의 기병 싸움.
export const zamaScouts = fight('자마로 가는 길의 기병', 'carthage', `
  .f......f....
  ....f......f.
  .............
  ..........f..
  ..f..........
  .............
  ......f......
  ...........f.
  .f......f....`, {
  me: [['laelius', 2, 4], ['masinissa', 2, 5]],
  foe: [['tychaeus', 10, 4, 6, 'hold'], ['horsearcher', 7, 3], ['horsearcher', 7, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 6], ['cavalry', 9, 3], ['cavalry', 9, 5], ['cavalry', 11, 6, 0, 'hold']],
  theme: 'sand',
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 4], [1, 5]], choose: 'dacamas scipio thermusQ baebius catoQ trebellius archagathos philus',
  win: 'tychaeus',
  turns: [
    [1, [], A(null, '한니발이 서른여섯 해 만에 고향 땅에 돌아왔다. 자마 근처에서 두 군대의 기병이 먼저 부딪쳤다.'),
      G('masinissa')('티카이우스의 말들이군. 아프리카에서 제일 빠르다고 떠드는 자들이오. 두 번째로 빠르다는 걸 알려 줍시다.')],
    [4, [come('cavalry-3')]],
    [6, [startle('carthage')], A(null, '이번에는 스키피오의 기병이 이겼다.')],
  ],
});

// 테르무스의 밤길.
export const thermusConvoy = fight('산마루의 보급대', 'carthage', `
  mmmmmm..mmmmmm
  mmm........mmm
  mm....f.....mm
  ..............
  ..............
  mm.........f.m
  mmmm......mmmm
  mmmmm....mmmmm
  mmmmmm..mmmmmm`, {
  me: [['thermusQ', 6, 7], ['trebellius', 7, 7]],
  foe: [['convoyCaptain', 11, 3, 5, 'hold'], ['infantry', 5, 3], ['infantry', 8, 3], ['spear', 6, 3], ['spear', 9, 4], ['cavalry', 3, 4], ['cavalry', 11, 4], ['archer', 7, 2]],
  names: { infantry: '짐을 지키는 보병' },
  theme: 'night',
  size: [5, 6], spots: [[6, 6], [7, 6], [5, 7], [8, 7]], choose: AFRICA,
  win: 'convoyCaptain', bonus: 9,
  turns: [
    [1, [], A(null, '한니발의 군량이 거의 떨어졌고 보급대가 오고 있었다. 스키피오는 군사 호민관 테르무스를 밤에 보내, 좁은 고개의 산마루를 먼저 차지하게 했다.'),
      G('thermusQ')('수레가 고개 한가운데에 들어올 때까지 숨도 크게 쉬지 마시오. ……지금이오!')],
    [2, [startle('carthage')], A(null, '사천 명을 쓰러뜨리고 그만큼을 사로잡았으며, 짐은 모두 스키피오에게 가져왔다.')],
    [5, [come('convoyCaptain')]],
  ],
});

// 킬라의 언덕.
export const cillaHill = fight('물이 있는 언덕', 'carthage', `
  .f..........f.
  .....f........
  ......mmm.....
  .....mm.mm....
  .....m...m....
  .........m....
  .....mm.mm....
  ......m.m.....
  ..f........f..
  .....f........`, {
  me: [['scipio', 1, 5], ['laelius', 1, 6]],
  foe: [['hanno', 8, 4, 6, 'hold'], ['infantry', 7, 5, 0, 'hold'], ['infantry', 6, 5, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['horsearcher', 7, 1], ['horsearcher', 7, 8], ['cavalry', 11, 4], ['cavalry', 11, 6], ['spear', 8, 5, 0, 'hold']],
  theme: 'sand',
  size: [5, 7], spots: [[1, 4], [1, 7], [2, 5], [2, 6], [0, 5]], choose: 'masinissa catoQ baebius thermusQ digitius trebellius archagathos dacamas octaviusG',
  win: 'hanno', bonus: 10,
  turns: [
    [1, [], A(null, '킬라라는 마을 옆에 진을 치기 좋은 언덕이 있었다. 한니발이 먼저 군사를 보내 차지하려 했으나, 스키피오가 앞질렀다.'),
      G('scipio')('아프리카의 싸움은 물의 싸움이다. 저 언덕을 가진 쪽이 내일 아침 물을 마신다.')],
    [4, [come('infantry-1', 'infantry-2', 'archer-1', 'spear-1')]],
    [6, [], A(null, '한니발의 군대는 물 없는 들판 한가운데에 남아 밤새 모래를 파며 우물을 찾았다. 겨우 흙탕물을 조금 얻었고, 먹지도 자지도 못했다.')],
  ],
});

// 자마. 한니발 편의 들판을 그대로 쓰되 양쪽의 자리를 바꾸어 본다.
export const zama = fight('자마, 두 장군의 들판', 'carthage', mirror(zamaMap), {
  me: [['scipio', 2, 5], ['laelius', 2, 9], ['masinissa', 2, 1]],
  foe: [['hannibal', 13, 5, 7, 'hold'], ['elephant', 7, 3], ['elephant', 7, 5], ['elephant', 7, 7], ['infantry', 9, 4, 0, undefined, '용병 보병'], ['infantry', 9, 6, 0, undefined, '용병 보병'], ['spear', 11, 4, 1, 'hold', '카르타고 시민병'], ['spear', 11, 6, 1, 'hold', '카르타고 시민병'], ['carthalo', 10, 9, 4], ['tychaeus', 10, 1, 4]],
  theme: 'sand',
  size: [7, 8], spots: [[2, 4], [2, 6], [1, 5], [1, 9], [1, 1]], choose: 'dacamas baebius thermusQ digitius trebellius catoQ archagathos octaviusG sergiusM matienus',
  win: 'hannibal',
  turns: [
    [1, [], P(15)(null, '스키피오는 부대를 엇갈리지 않고 앞뒤로 나란히 세웠다. 그 사이로 곧은 길이 났고, 길 앞은 가벼운 군사로 가려 두었다.'),
      G('scipio')('코끼리가 오면 길을 내주어라. 오는 것을 막지 말고, 지나가게 하고 옆에서 던져라.')],
    [2, [startle('carthage')], P(15)(null, '나팔과 뿔피리가 한꺼번에 울리자 코끼리 몇 마리가 놀라 자기편 누미디아 기병에게 달려들었다. 마시니사가 그 틈에 왼쪽 날개를 걷어 냈다.')],
    [4, [weaken(0.84, 'elephant-1', 'elephant-2', 'elephant-3')], P(15)(null, '코끼리들은 비워 둔 길로 몰려 들어가 창을 맞으며 뒤로 빠져나갔다.')],
    [6, [come('spear-1', 'spear-2')], P(15)(null, '둘째 줄은 도우러 오지 않았다. 버림받았다고 여긴 용병들이 돌아서서 카르타고 시민병을 쳤다.')],
    [8, [come('hannibal')], P(15)(null, '한니발은 물러나는 군사를 셋째 줄에 섞지 않고 양옆으로 가게 했다. 이탈리아에서 데려온 늙은 군사들은 아직 움직이지 않았다.')],
  ],
});

// 자마의 끝. 뒤에서 돌아온 기병.
export const zamaVeterans = fight('자마, 돌아온 기병', 'carthage', `
  f....f......f..
  ...............
  ...............
  ......f........
  ...............
  ...............
  ...............
  .......f.......
  ...............
  ...............
  .f.......f....f`, {
  me: [['scipio', 3, 5], ['trebellius', 3, 6]],
  foe: [['hannibal', 9, 5, 8], ['spear', 7, 4, 1], ['spear', 7, 5, 1], ['spear', 7, 6, 1], ['infantry', 8, 3, 1], ['infantry', 8, 7, 1], ['infantry', 8, 5, 1]],
  names: { spear: '이탈리아에서 온 노병', infantry: '이탈리아에서 온 노병' },
  theme: 'sand',
  size: [6, 8], spots: [[3, 4], [3, 7], [2, 5], [14, 4], [14, 6], [2, 6]], choose: 'laelius masinissa dacamas baebius thermusQ digitius catoQ archagathos sergiusM matienus',
  win: 'hannibal',
  turns: [
    [1, [], P(15)(null, '피에 젖은 들판을 치우고, 스키피오는 둘째 줄과 셋째 줄을 양옆으로 벌려 한 줄로 세웠다. 두 군대는 수도, 마음도, 무기도 거의 같았다. 어느 쪽도 물러서지 않았다.'),
      G('trebellius')('저 늙은이들, 칸나이에서 봤던 얼굴이 있습니다. ……우리도 이제 늙은이지요. 동쪽 끝에서 기병이 올 때까지 버팁시다!')],
    [5, [startle('carthage'), weaken(0.86, 'spear-1', 'spear-2', 'spear-3', 'infantry-1', 'infantry-2', 'infantry-3')], P(15)(null, '바로 그때 하늘이 도운 듯, 라일리우스와 마시니사가 뒤쫓기를 마치고 돌아와 한니발의 뒤를 쳤다.')],
    [8, [], P(15)(null, '한니발은 할 수 있는 일을 모두 했다고 폴리비오스는 적었다. 용감한 사람이 더 뛰어난 사람을 만났을 뿐이라고.')],
  ],
});

// 사투르날리아의 첫날. 늦게 온 베르미나.
export const verminaDay = fight('축제 첫날의 기병', 'numidia', `
  mm....f....mm
  m...........m
  ....f........
  .............
  .............
  .......f.....
  .............
  m...f.......m
  mm.......f.mm`, {
  me: [['octaviusG', 1, 4], ['thermusQ', 1, 3]],
  foe: [['vermina', 11, 4, 6, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['horsearcher', 8, 3], ['horsearcher', 8, 5], ['infantry', 9, 4], ['cavalry', 11, 6, 0, 'hold']],
  theme: 'sand',
  size: [5, 7], spots: [[2, 4], [2, 3], [2, 5], [1, 5], [0, 4]], choose: 'scipio masinissa dacamas baebius digitius trebellius catoQ archagathos',
  win: 'vermina', bonus: 9,
  turns: [
    [1, [], L(30)(null, '튀네스로 옮겨 가는 길에, 시팍스의 아들 베르미나가 보병보다 많은 기병을 이끌고 카르타고를 도우러 온다는 소식이 닿았다. 로마의 큰 잔치 사투르날리아의 첫날이었다.'),
      G('thermusQ')('고향에서는 지금쯤 잔칫상을 차리고 있겠지요. 우리도 오늘 안에 끝냅시다.')],
    [4, [come('cavalry-4'), startle('numidia')], L(30)(null, '기병이 사방을 둘러싸 달아날 길을 막았다. 왕자는 몇 사람과 함께 혼란 속에서 빠져나갔다.')],
  ],
});

// 기원전 190년. 페르가몬의 디오파네스.
export const pergamonFirst = fight('페르가몬 성문 앞의 천 명', 'seleucid', `
  ccc....f......
  ..cc........f.
  ...c..........
  ...c.f......f.
  ..............
  ..............
  ...c......f...
  ...c..........
  ..cc.........f
  ccc....f......`, {
  me: [['diophanes', 3, 4], ['attalusP', 3, 5]],
  foe: [['seleucus', 12, 4, 6, 'hold'], ['cavalry', 9, 2, 0, 'hold'], ['cavalry', 9, 4, 0, 'hold'], ['infantry', 10, 5, 0, 'hold'], ['infantry', 9, 7, 0, 'hold'], ['archer', 11, 3, 0, 'hold'], ['galatianChief', 11, 6, 5, 'hold']],
  names: { cavalry: '안장을 푼 기병', infantry: '그늘에서 쉬던 보병' },
  size: [5, 6], spots: [[2, 4], [2, 5], [4, 4], [4, 5]], choose: 'eumenesKing cretanArcher aemiliusM archagathos digitius domitiusG',
  win: 'seleucus galatianChief',
  turns: [
    [1, [], L(37)(null, '안티오코스의 아들 셀레우코스가 페르가몬을 에워쌌다. 아카이아에서 온 디오파네스는 이틀 동안 성벽 위에서 적이 언제 졸고 언제 밥을 먹는지 지켜보았다.'),
      G('diophanes')('필로포이멘께 배웠지요. 적이 우리를 비웃을 때가 가장 좋은 때라고.')],
    [2, [startle('seleucid')], L(37)(null, '느닷없이 달려들자 놀란 말들이 고삐를 끊고 날뛰었다. 안장을 얹을 틈도 없었다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')]],
    [5, [come('seleucus', 'galatianChief', 'archer-1')]],
  ],
});

// 이튿날 해 질 녘.
export const pergamonDusk = fight('해 질 녘의 뒤쫓기', 'seleucid', `
  .f........f...
  ....f.........
  ............f.
  ..............
  ..f......f....
  ..............
  ..............
  .....f......f.
  .f.........f..`, {
  me: [['diophanes', 1, 4], ['attalusP', 1, 3]],
  foe: [['galatianChief', 7, 4, 6], ['cavalry', 6, 2], ['cavalry', 6, 6], ['horsearcher', 7, 3], ['seleucus', 12, 4, 5, 'hold'], ['infantry', 8, 5], ['spear', 11, 3, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  names: { cavalry: '뒤를 지키는 기병' },
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 3], [0, 4]], choose: 'eumenesKing cretanArcher aemiliusM archagathos digitius domitiusG',
  win: 'galatianChief', bonus: 9,
  turns: [
    [1, [], L(37)(null, '이튿날 적은 줄을 갖추고 나와 온종일 기다렸다. 디오파네스는 움직이지 않았다. 해 질 녘 적이 돌아서서 보이지 않게 되자, 그제야 뒤를 덮쳤다.'),
      G('attalusP')('오늘은 졸지도 않더니, 집에 갈 때는 다들 앞만 보는군요.')],
    [5, [startle('seleucid')], L(37)(null, '맨 뒤의 군사들이 쓰러지는데도 멈추어 싸우는 사람이 없었다. 셀레우코스는 페르가몬 땅에서 떠났다.')],
  ],
});

// 뮈온네소스. 불을 단 로도스의 배.
export const myonnesus = fight('불 단지를 매단 배', 'seleucid', `
  ..sssssssssss.
  .sssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  .sssssssssssss
  ..ssssssssssf.`, {
  me: [['regillus', 2, 4], ['eudamos', 2, 6]],
  foe: [['polyxenidas', 11, 4, 6, 'hold'], ['quinquereme', 9, 3], ['quinquereme', 9, 5], ['trireme', 7, 2], ['trireme', 7, 4], ['trireme', 7, 6], ['trireme', 9, 7], ['quinquereme', 11, 2, 0, 'hold']],
  names: { quinquereme: '왕의 큰 배', trireme: '왕의 삼단노선' },
  sea: true, ship: 'trireme',
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 5], [2, 5]], choose: 'massiliaCaptain digitius cretanArcher archagathos aemiliusM octaviusG',
  win: 'polyxenidas',
  turns: [
    [1, [], L(37)(null, '스키피오 형제가 아시아로 건너가려면 바다가 열려 있어야 했다. 로마와 로도스의 배 여든 척이 뮈온네소스 앞에서 폴릭세니다스의 여든아홉 척과 만났다.'),
      G('eudamos')('저희 배 앞에는 불 단지가 매달려 있습니다. 저들은 부딪치기도 싫고 비키자니 옆구리가 드러나지요.')],
    [4, [startle('seleucid'), come('quinquereme-3')], L(37)(null, '로마 배가 가운데를 뚫고 돌아서서, 로도스 배와 싸우던 적의 뒤를 쳤다.')],
    [6, [come('polyxenidas')], L(37)(null, '왕의 배 마흔두 척이 사라졌다. 폴릭세니다스가 돛을 올리고 에페소스로 달아나자 남은 배도 뒤따랐다.')],
  ],
});

// 프뤼기아강의 기병.
export const phrygiaRiver = fight('프뤼기아강의 천 기병', 'seleucid', `
  ....f.....rr..
  .f........rrr.
  ...........rr.
  .....f....rrr.
  ..........rr..
  .........rrr..
  ..f......rr...
  .........rrr..
  .....f....rr.f
  .f........rrr.`, {
  me: [['domitiusG', 2, 4], ['attalusP', 2, 5]],
  foe: [['galatianChief', 7, 4, 6], ['horsearcher', 7, 2], ['horsearcher', 7, 6], ['cavalry', 6, 3], ['cavalry', 6, 5], ['cavalry', 8, 7], ['horsearcher', 8, 1], ['zeuxis', 12, 4, 5, 'hold']],
  names: { cavalry: '갈라티아 기병', horsearcher: '다하이 궁기병' },
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 4], [1, 5]], choose: 'eumenesKing diophanes cretanArcher aemiliusM archagathos digitius regillus',
  win: 'galatianChief',
  turns: [
    [1, [], L(37)(null, '병이 난 스키피오는 엘라이아에 남고, 동생 루키우스와 부관 도미티우스가 군대를 이끌었다. 갈라티아와 다하이의 기병 천 명이 요란하게 강을 건너왔다.'),
      G('domitiusG')('놀란 부대를 앞으로 밀지 말고 진영에서 새 부대를 붙여라. 저들은 돌아갈 강을 등지고 있다.')],
    [5, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2')], L(37)(null, '지친 왕의 기병이 물러나려 했으나, 강가에 닿기 전에 많은 이가 따라잡혔다.')],
  ],
});

// 마그네시아. 안개 속의 낫 전차.
export const magnesia = fight('마그네시아의 안개', 'seleucid', `
  rrrrrrrrrrrrrrr
  ..rrrr....rrrrr
  ...............
  ...f...........
  ...............
  ...............
  ...............
  ....f..........
  ...............
  ...........f...
  .f.......f....f`, {
  me: [['scipioLucius', 2, 5], ['domitiusG', 2, 7], ['eumenesKing', 2, 9]],
  foe: [['zeuxis', 12, 5, 6, 'hold'], ['seleucus', 11, 8, 5, 'hold'], ['spear', 9, 4, 1, undefined, '왕의 창병'], ['spear', 9, 5, 1, undefined, '왕의 창병'], ['spear', 9, 6, 1, undefined, '왕의 창병'], ['elephant', 10, 3], ['elephant', 10, 7], ['cavalry', 7, 9, 0, undefined, '낫 전차'], ['cavalry', 7, 8, 0, undefined, '낫 전차'], ['cavalry', 10, 9, 1, 'hold', '쇠갑옷 기병']],
  theme: 'fog',
  size: [6, 8], spots: [[2, 6], [2, 8], [1, 5], [1, 7], [2, 4]], choose: 'attalusP diophanes aemiliusM cretanArcher archagathos digitius regillus trebellius',
  win: 'zeuxis seleucus',
  turns: [
    [1, [], L(37)(null, '아침 안개가 온 들을 덮고 물기가 활줄과 투석 끈을 늘어뜨렸다. 왕의 줄은 너무 길어, 가운데에서 양 끝이 보이지 않았다.'),
      G('eumenesKing')('낫 달린 전차는 말이 끕니다. 정면에서 막지 말고, 흩어져서 말을 놀라게 하시지요.')],
    [3, [startle('seleucid'), weaken(0.8, 'cavalry-1', 'cavalry-2')], L(37)(null, '사방에서 돌과 창이 날아들자 말들이 고삐 풀린 듯 아무 데로나 달렸다. 전차가 왕의 군사들에게 뛰어들었다.')],
    [6, [come('seleucus', 'cavalry-3')], L(37)(null, '왼쪽 날개가 무너지자 놀란 사람들이 창병 사이로 뛰어들어, 긴 창을 쓸 수 없게 되었다.')],
    [8, [come('zeuxis')], L(37)(null, '로마 군단병은 아프리카에서 코끼리를 겪어 보았다. 비켜서서 옆에서 던지고, 가까이 가면 힘줄을 베었다.')],
  ],
});

// 같은 날 진영. 왕이 이끈 오른쪽 날개.
export const magnesiaCamp = fight('진영 앞의 아이밀리우스', 'seleucid', `
  rrrrrrrrrrrrr
  .rrrrr...rrrr
  .cc..........
  .c...........
  .c..........f
  .............
  .c.....f.....
  .c...........
  .cc.........f
  ....f....f...`, {
  me: [['aemiliusM', 3, 5], ['archagathos', 2, 5]],
  foe: [['antiochus', 9, 4, 7], ['cavalry', 7, 3, 0, undefined, '쇠갑옷 기병'], ['cavalry', 7, 5, 0, undefined, '쇠갑옷 기병'], ['cavalry', 8, 6, 0, undefined, '왕의 기병'], ['horsearcher', 8, 2], ['horsearcher', 9, 7], ['archer', 10, 5]],
  names: { horsearcher: '다하이 궁기병', archer: '미시아 궁병' },
  theme: 'fog',
  size: [5, 7], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [12, 7]], choose: 'attalusP diophanes cretanArcher digitius regillus trebellius domitiusG',
  win: 'antiochus',
  turns: [
    [1, [], L(37)(null, '안티오코스는 강가에 기병이 넷밖에 없는 것을 보고 오른쪽 날개를 이끌어 로마의 왼쪽을 무너뜨렸다. 달아나던 군사가 진영까지 밀려왔다.'),
      G('aemiliusM')('여기서 더 물러나는 사람은 적이 아니라 나와 싸워야 할 것이다! 돌아서라!')],
    [4, [weaken(0.88, 'antiochus', 'cavalry-1', 'cavalry-2')], L(37)(null, '더 큰 무서움이 작은 무서움을 이겼다. 군사들은 멈추어 섰고, 돌아서서 싸웠다.')],
    [6, [startle('seleucid')], L(37)(null, '에우메네스의 동생 아탈로스가 진영 쪽의 소란을 보고 기병 이백과 함께 달려왔다. 왕은 말을 돌려 달아났다.')],
  ],
});
