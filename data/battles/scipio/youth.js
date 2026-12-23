import { cannae as cannaeMap } from '../hannibal/cannae.js';
import { trebia as trebiaMap } from '../hannibal/trebia.js';
import { ticinusRiver } from '../hannibal/young.js';
import { G, L, P, X, YOUTH, come, fight, mirror, startle, weaken } from './kit.js';

// 기원전 218년부터 216년까지. 지는 싸움에서 배운 소년. 폴리비오스 3권과 10권, 리비우스 21권과 22권을 따른다.

// 론강 가의 정찰. 폴리비오스는 기병 삼백을 보냈다고만 적었고, 스키피오가 그 가운데 있었다는 것은 각색이다.
export const rhoneScouts = fight('론강의 기병 삼백', 'carthage', `
  rr....f....f
  .rr......f..
  .rr..f......
  ..rr......f.
  ..rr........
  .rr...f.....
  .rr.......f.
  rr...f......
  r.......f...`, {
  me: [['scipio', 5, 4], ['laelius', 5, 3]],
  foe: [['carthalo', 10, 4, 3, 'hold'], ['cavalry', 8, 2], ['cavalry', 8, 6], ['horsearcher', 9, 3], ['horsearcher', 9, 5]],
  size: [3, 4], spots: [[5, 5], [4, 4], [6, 4]], choose: 'scipioLucius bibulus philus archagathos',
  win: 'carthalo',
  turns: [
    [1, [], P(3)(null, '기원전 218년, 한니발이 론강에 이르렀다는 말을 들은 집정관 스키피오는 가장 용감한 기병 삼백을 보내 살피게 했다. 저쪽에서도 누미디아 기병 오백이 나와 있었다.'),
      G('laelius')('부대를 누르고 파란 칸으로 옮긴 뒤, 붉게 보이는 적을 눌러 공격해. 져도 겪은 만큼 강해지니까 겁먹지 마.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('scipio', '저들은 던지고 달아났다가 다시 온다. 쫓지 말고, 돌아설 때를 노리자.')],
    [6, [startle('carthage')], P(3)(null, '짧지만 모진 싸움 끝에 누미디아 기병이 달아났다. 로마 기병은 한니발의 진영 앞까지 쫓아가 보고는 말을 돌려 소식을 전했다.')],
  ],
});

// 티키누스강. 한니발 편의 맵을 뒤집었다. 다친 아버지를 서쪽 강가로 데려온다.
export const ticinusSon = fight('아버지를 구한 소년', 'carthage', mirror(ticinusRiver), {
  me: [['scipio', 5, 5], ['scipioElder', 8, 4]],
  foe: [['hannibal', 13, 5, 6, 'hold'], ['maharbal', 11, 4, 3, 'hold'], ['cavalry', 11, 2], ['cavalry', 11, 7], ['horsearcher', 10, 1], ['horsearcher', 10, 8], ['cavalry', 12, 3, 0, 'hold']],
  guard: 'scipioElder',
  size: [4, 5], spots: [[5, 4], [6, 6], [5, 3]], choose: YOUTH,
  win: { hold: 8 },
  turns: [
    [1, [], P(10)(null, '아버지는 아들을 지키려고 골라 뽑은 기병 한 부대를 붙여 뒤쪽 언덕에 두었다. 열여덟 살쯤 된 아들의 첫 싸움터였다.'),
      G('scipio')('아버지가 에워싸이셨다! 다리로 물러날 길이 열릴 때까지, 여덟 턴만 아버지 곁을 지키자.')],
    [2, [come('cavalry-3')], P(10)(null, '아들은 부하들에게 아버지를 도우러 가자고 외쳤다. 적의 수에 눌려 아무도 움직이지 않자, 그는 혼자 말을 몰아 적 한가운데로 뛰어들었다.')],
    [4, [come('maharbal')], X('scipioElder', '네가 왜 여기 있느냐! ……아니다. 곁에 바짝 붙어라.')],
  ],
});

// 플라켄티아를 떠나 트레비아로. 누미디아 기병이 버려진 진영을 뒤지느라 늦었다.
export const trebiaRear = fight('트레비아로 옮긴 밤', 'carthage', `
  mm.f......f...
  m...f.........
  .rr......f....
  .rr...........
  ..rr....f.....
  ..rr..........
  .rr......f....
  .rr...f.......
  m....f......f.
  mm.........f..`, {
  me: [['scipio', 5, 4], ['bibulus', 5, 5]],
  foe: [['maharbal', 12, 4, 4, 'hold'], ['horsearcher', 9, 3], ['horsearcher', 9, 5], ['horsearcher', 10, 1], ['horsearcher', 10, 8], ['cavalry', 12, 3, 0, 'hold'], ['cavalry', 12, 5, 0, 'hold']],
  size: [4, 5], spots: [[4, 3], [6, 4], [4, 6], [6, 5]], choose: YOUTH,
  win: { hold: 8 },
  turns: [
    [1, [], L(21)(null, '갈리아 보조병 이천이 밤중에 문지기를 죽이고 한니발에게 넘어갔다. 상처가 아물지 않은 집정관은 다음 날 새벽 네 번째 경비 시간에 소리 없이 진영을 옮겼다.'),
      G('scipio')('다친 아버지와 짐이 강을 건널 때까지만 버티면 된다. 흩어지지 말고 서로 옆을 지켜 줘.')],
    [4, [come('cavalry-1', 'cavalry-2')], L(21)(null, '한니발은 누미디아 기병을 먼저 보내고 뒤이어 기병을 모두 내보냈다. 그러나 누미디아 기병은 빈 진영에서 주울 것을 찾느라 길을 벗어났다.')],
    [6, [], X('bibulus', '빈 막사를 뒤지느라 아직도 못 왔군. 욕심이 우리를 살렸어.')],
  ],
});

// 트레비아. 한니발 편의 맵을 뒤집었다. 이기지는 못했지만 만 명이 가운데를 뚫었다.
export const trebiaBreak = fight('눈보라 속의 만 명', 'carthage', mirror(trebiaMap), {
  me: [['sempronius', 5, 4], ['fabiusYoung', 5, 5]],
  foe: [['hannibal', 12, 1, 6, 'guard'], ['hanno', 9, 4, 3], ['mago', 3, 9, 3, 'hold'], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 8, 6], ['elephant', 9, 2, 0, 'hold'], ['elephant', 9, 8, 0, 'hold'], ['horsearcher', 7, 8]],
  names: { infantry: '갈리아 전사' },
  size: [5, 6], spots: [[6, 5], [5, 3], [5, 6], [6, 4]], choose: 'laelius scipioLucius bibulus philus archagathos trebellius',
  win: { reach: [[14, 3], [14, 4], [14, 5], [14, 6], [14, 7]], to: '플라켄티아로 가는 길' },
  turns: [
    [1, [], L(21)(null, '셈프로니우스는 눈 섞인 비를 맞으며 얼어붙은 강을 건너, 아침도 먹지 못한 군사로 싸움을 시작했다. 앞에는 코끼리가, 뒤에는 냇둑에 숨은 마고가 있었다.'),
      G('sempronius')('내 잘못이다. 하지만 여기서 죽을 수는 없다. 가운데를 뚫고 동쪽 끝으로 나가자!')],
    [3, [come('mago', 'elephant-1', 'elephant-2')], X('mago', '형님 말씀대로 지나갈 때까지 기다렸다. 지금이다, 뒤를 쳐라!')],
    [6, [startle('carthage')], L(21)(null, '둥글게 뭉친 만 명이 아프리카 사람들의 줄 한가운데를 뚫었다. 비가 심해 어디를 도와야 할지 알 수 없었으므로, 그들은 곧은길로 플라켄티아까지 갔다.')],
  ],
});

// 칸나이. 한니발 편의 맵을 뒤집었다. 스키피오는 제2군단의 군사 호민관이었다.
export const cannaeRiver = fight('칸나이를 빠져나온 저녁', 'carthage', mirror(cannaeMap), {
  me: [['scipio', 7, 5], ['bibulus', 7, 6]],
  foe: [['maharbal', 2, 4, 4], ['hasdrubal', 12, 9, 4, 'hold'], ['infantry', 10, 4], ['infantry', 10, 6], ['infantry', 4, 7], ['horsearcher', 11, 3], ['cavalry', 12, 7, 0, 'hold'], ['cavalry', 12, 5, 0, 'hold'], ['infantry', 5, 9]],
  names: { infantry: '아프리카 보병' },
  size: [5, 6], spots: [[6, 5], [6, 6], [8, 5], [8, 6]], choose: 'laelius fabiusYoung philus appius tuditanus archagathos',
  win: { reach: [[0, 9], [0, 10], [1, 10], [2, 10], [1, 9]], to: '카누시움으로 가는 길' },
  turns: [
    [1, [], L(22)(null, '기원전 216년 8월 2일. 가장 많은 군사를 모은 날이 가장 많은 군사를 잃은 날이 되었다. 스무 살의 스키피오는 제2군단의 군사 호민관으로 그 들판에 있었다.'),
      G('scipio')('이 싸움은 끝났다. 하지만 살아 있는 사람은 아직 군대다. 남서쪽 노란 칸으로, 함께!')],
    [3, [come('cavalry-1', 'cavalry-2')], X('bibulus', '뒤에서도 옵니다! 우리가 이긴 줄 알고 가운데로 몰려 들어온 것이, 저들이 바라던 일이었어요.')],
    [6, [weaken(0.85, 'infantry-1', 'infantry-2', 'infantry-3')], L(22)(null, '힘과 뜻이 남은 사람 사천여 명이 떼를 짓거나 흩어져 카누시움에 이르렀다.')],
  ],
});

// 같은 날 밤. 작은 진영에 남은 육백 명이 쐐기꼴로 뚫고 나왔다.
export const cannaeWedge = fight('쐐기꼴의 육백', 'carthage', `
  rrrrrr....f...
  ..rrrrrr......
  cc....rrrr....
  .c.......rrrr.
  .c...f......rr
  .c.........f..
  cc...f........
  ...........f..
  ..f.....f.....
  f......f....ff`, {
  me: [['tuditanus', 3, 4], ['fabiusYoung', 3, 5]],
  foe: [['carthalo', 8, 5, 5], ['horsearcher', 7, 3], ['horsearcher', 7, 8], ['infantry', 6, 4], ['infantry', 6, 6], ['horsearcher', 10, 6], ['cavalry', 11, 7, 0, 'hold'], ['infantry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [4, 4], [4, 5]], choose: 'laelius philus appius trebellius digitius archagathos',
  win: { reach: [[13, 5], [13, 6], [13, 7], [13, 8], [12, 6]], to: '큰 진영 앞' },
  turns: [
    [1, [], L(22)('tuditanus', '날이 밝기 전에, 적이 길을 막기 전에, 문 앞에서 떠들고 있는 저 어수선한 무리를 뚫고 나갑시다. 칼과 용기만 있으면 아무리 빽빽한 적 사이에도 길이 납니다.'),
      G('tuditanus')('한 덩어리로 뭉쳐 동쪽 끝의 노란 칸까지. 옆구리는 방패로 가린다.')],
    [3, [come('cavalry-1', 'infantry-3')], L(22)(null, '누미디아 기병이 드러난 오른쪽에 창을 던지자, 그들은 방패를 오른손으로 옮겨 들었다.')],
    [6, [startle('carthage')], L(22)(null, '육백 명이 큰 진영에 이르렀고, 거기서 또 다른 무리와 함께 카누시움까지 무사히 갔다.')],
  ],
});
