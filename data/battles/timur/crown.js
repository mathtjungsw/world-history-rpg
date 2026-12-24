import { G, X, Y, come, fight, startle, weaken } from './kit.js';

// 1370년부터 1386년까지. 사마르칸트의 주인이 되어 호라즘과 헤라트, 시스탄, 조지아로

// 1370년 4월. 한때의 벗 후사인의 성
export const balkhFall = fight('발흐, 벗의 성', 'steppe', `
  ..f...ccccccc.
  ......c.....c.
  ......c.....c.
  ...f..........
  ......c..cc.c.
  ......c..cc.c.
  ..............
  ..f...c.....c.
  ......c.....c.
  ......ccccccc.`, {
  name: '후사인', names: { infantry: '후사인의 보병', cavalry: '후사인의 기병', archer: '성벽의 궁수', spear: '성문의 창병' },
  me: [['timur', 2, 5], ['jakuB', 4, 3]],
  foe: [['husaynM', 10, 4, 5, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['infantry', 11, 3]],
  size: [6, 8], spots: [[3, 5], [4, 5], [3, 3], [4, 6], [2, 4], [2, 6]], choose: 'umarShaykhT tollun barakaS sayfuddinT mubashirB aqtimurB akbughaT shaykhAliB sarayMulk muayyadA',
  win: 'husaynM', bonus: 13,
  turns: [
    [1, [], Y(null, '1370년 봄. 맹세를 되풀이해 어긴 후사인이 발흐의 성에 들어앉았다. 티무르의 둘레에는 그에게 등을 돌린 제후들이 모여들었다.'), G('jakuB')('성문이 둘입니다. 화살을 피해 문으로 바짝 붙으십시오. 둘째 아드님 우마르 셰이흐께서 앞에 서겠다고 합니다.')],
    [3, [come('infantry-1', 'infantry-2')], Y(null, '열다섯 살 무렵의 우마르 셰이흐가 발에 화살을 맞았다. 불에 달군 쇠로 상처를 지지는 동안에도 소리를 내지 않았다.')],
    [6, [come('cavalry-1', 'cavalry-2'), weaken(0.88, 'husaynM')], X('husaynM', '티무르! 사막에서 우리가 일곱 명 남았을 때를 잊었는가?')],
    [9, [weaken(0.84, 'husaynM'), startle('steppe')], Y(null, '이튿날 후사인은 아들과 함께 성채에 갇혔다. 그는 왕의 자리를 버릴 테니 메카로 가게만 해 달라고 사람을 보냈다.')],
  ],
});

// 1376년 무렵. 이백 명과 사천 명
export const qamarAmbush = fight('이백 명만 남은 날', 'steppe', `
  mm...f....mmmm
  m...........mm
  ....m.....f...
  ...mm.........
  ..............
  ..............
  ...f......m...
  ..........mm..
  m....f......mm
  mm........mmmm`, {
  name: '모굴',
  me: [['timur', 5, 5], ['barakaS', 4, 5]],
  foe: [['qamarAD', 11, 4, 5], ['cavalry', 8, 3, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['horsearcher', 9, 2, 0, 'advance'], ['horsearcher', 9, 7], ['cavalry', 1, 4, 0, 'advance'], ['cavalry', 1, 6, 0, 'advance'], ['horsearcher', 10, 5], ['cavalry', 12, 5]],
  size: [6, 7], spots: [[5, 4], [6, 5], [4, 4], [5, 6], [4, 6]], choose: 'umarShaykhT aqtimurB tollun khitayB shaykhAliB sayfuddinT sarayMulk mubashirB',
  win: 'qamarAD', bonus: 12,
  turns: [
    [1, [], Y(null, '1376년 무렵. 달아나는 적을 쫓으라고 군사를 다 보내고, 티무르 곁에는 이백 명만 남았다. 그때 카마르 앗딘이 사천 명을 데리고 숨어 있던 곳에서 나왔다.'), G('barakaS')('흩어지면 끝입니다. 말머리를 한곳으로 모으고 우두머리만 보고 나아가십시오.')],
    [3, [come('horsearcher-2', 'horsearcher-3')], Y('timur', '승리는 하늘이 주는 것이지 사람 수가 주는 것이 아니다. 마음을 굳게 먹지 않으면 우리는 끝이다.')],
    [5, [weaken(0.86, 'qamarAD'), startle('steppe')], Y(null, '티무르가 창을 겨누고 스스로 뛰어들었다. 칼과 몽둥이로 길을 내자 이백 명이 사천 명을 밀어냈다.')],
    [8, [weaken(0.86, 'qamarAD')], X('qamarAD', '저 절름발이는 어디서든 살아 나오는구나!')],
  ],
});

// 1379년. 석 달 열엿새의 포위
export const urganchSiege = fight('우르겐치, 석 달 열엿새', 'khwarezm', `
  f....rcccccccc
  .....rc......c
  ..f..rc......c
  .....r...cc..c
  .........cc..c
  .........cc..c
  .....r.......c
  ..f..rc......c
  .....rc......c
  f....rcccccccc`, {
  me: [['timur', 2, 4], ['umarShaykhT', 4, 5]],
  foe: [['urganchG', 11, 4, 6, 'guard'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['infantry', 6, 3], ['infantry', 6, 6], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['spear', 8, 3], ['spear', 8, 6], ['horsearcher', 11, 6]],
  size: [6, 8], spots: [[3, 4], [3, 5], [2, 5], [2, 3], [3, 6], [1, 4]], choose: 'shaykhAliB barakaS khitayB aqtimurB mubashirB sayfuddinT tollun jakuB sarayMulk',
  win: 'urganchG', bonus: 13,
  turns: [
    [1, [], Y(null, '1379년. 우르겐치의 주인 유수프 수피가 편지를 보냈다. “백성을 괴롭히지 말고 우리 둘이 들판에서 겨루자.” 티무르는 혼자 해자 앞까지 갔으나, 유수프는 나오지 않았다.'), G('umarShaykhT')('아버지께서 약속을 지키셨으니 이제 저희 차례입니다. 다리 앞으로 나오는 기병부터 막겠습니다.')],
    [3, [come('infantry-1', 'infantry-2')], Y(null, '성안의 군사들이 문을 열고 나와 끈질기게 싸웠다. 밀고 밀리는 일이 석 달이나 이어졌다.')],
    [6, [weaken(0.88, 'archer-1', 'archer-2', 'urganchG')], Y(null, '돌을 던지는 기계가 유수프의 궁전을 무너뜨렸다. 그는 다른 궁전으로 잠자리를 옮겼다.')],
    [9, [weaken(0.84, 'urganchG'), startle('khwarezm')], Y(null, '근심에 병이 든 유수프 수피가 숨졌다. 벽이 뚫린 뒤에도 사람들은 거리마다 맞서 싸웠다.')],
  ],
});

// 1381년 봄. 헤라트
export const heratGates = fight('헤라트의 정원 담장', 'iran', `
  .f....ccccccc.
  .....fc.....c.
  ..f...c.....c.
  ...f..........
  .....f........
  ..f...........
  .....fc.....c.
  ..f...c.....c.
  .f....ccccccc.
  ..............`, {
  name: '헤라트', names: { infantry: '구르 병사', spear: '구르 창병', cavalry: '헤라트 기병' },
  me: [['timur', 1, 4], ['shaykhAliB', 4, 4]],
  foe: [['ghorC', 9, 4, 6], ['infantry', 6, 3, 0, 'advance'], ['infantry', 6, 5, 0, 'advance'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['ghiyathK', 11, 4, 5, 'guard']],
  size: [6, 7], spots: [[2, 4], [1, 3], [1, 5], [3, 4], [2, 6]], choose: 'umarShaykhT miranshahT barakaS aqtimurB mubashirB khitayB sayfuddinT tollun sarayMulk jakuB',
  win: 'ghorC', bonus: 12,
  turns: [
    [1, [], Y(null, '1381년. 헤라트의 말릭 기야스 앗딘은 오겠다고 답하고도 성벽만 높였다. 용맹한 구르 병사들이 문을 열고 나왔다.'), G('shaykhAliB')('정원 담장 사이가 좁아 말을 달리기 어렵습니다. 담장 앞에서 저들을 맞고, 우두머리를 먼저 치십시오.')],
    [3, [come('spear-1', 'cavalry-1', 'cavalry-2')], X('ghorC', '산에서 자란 우리는 물러서는 법을 배운 적이 없다!')],
    [6, [weaken(0.86, 'ghorC'), startle('iran')], Y(null, '티무르는 집에 머무는 사람의 목숨과 재산은 건드리지 않겠다고 알렸다. 도시 사람들은 벽에 오르라는 명을 듣지 않았다.')],
    [9, [weaken(0.86, 'ghorC')], Y(null, '아무도 싸우려 하지 않자 말릭은 어머니와 아들을 먼저 내보냈다. 그리고 스스로 나와 땅에 입을 맞추었다.')],
  ],
});

// 1383년 겨울. 시스탄의 수도
export const zaranjTrap = fight('자란지, 달아나는 척', 'iran', `
  .f......cccccc
  ........c....c
  ..f.....c....c
  .............c
  .............c
  .............c
  ........c....c
  ...f....c....c
  mm......cccccc
  mmm.....f.....`, {
  theme: 'sand', name: '시스탄', names: { infantry: '시스탄 보병', cavalry: '시스탄 기병', archer: '벽을 타고 내려온 활잡이', spear: '시스탄 창병' },
  me: [['timur', 2, 4], ['aqtimurB', 5, 6]],
  foe: [['qutbuddinS', 11, 4, 6, 'guard'], ['infantry', 7, 3, 0, 'advance'], ['infantry', 7, 5, 0, 'advance'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 9, 3], ['spear', 8, 3], ['spear', 8, 5], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['archer', 9, 6]],
  size: [6, 8], spots: [[3, 4], [2, 3], [2, 5], [3, 5], [1, 4], [3, 3]], choose: 'miranshahT umarShaykhT shaykhAliB barakaS mubashirB khitayB tollun sayfuddinT sarayMulk',
  win: 'qutbuddinS', bonus: 13,
  turns: [
    [1, [], Y(null, '1383년. 젊은 날 상처를 입은 땅으로 티무르가 돌아왔다. 그는 이천 기병을 숨겨 두고, 몇 사람에게 싸우다 달아나는 척하게 했다.'), G('aqtimurB')('저들이 따라 나오면 옆에서 치겠습니다. 문이 열린 틈을 놓치지 마십시오.')],
    [3, [come('spear-1', 'spear-2')], Y(null, '미르자 알리가 달아나는 적을 쫓아 성안까지 들어갔다가 갇혔다. 아크 티무르가 달려가 문을 부수고 그를 데려왔다.')],
    [6, [come('archer-1', 'archer-2', 'archer-3'), weaken(0.88, 'qutbuddinS')], Y(null, '왕이 항복하러 나온 뒤에도 성안 사람들은 활을 들고 벽을 타고 내려왔다. 이만인지 삼만인지 알 수 없었다. 티무르의 말이 화살에 쓰러졌다.')],
    [9, [weaken(0.84, 'qutbuddinS'), startle('iran')], X('timur', '이 땅의 화살은 스무 해가 지나도 나를 기억하는구나.')],
  ],
});

// 1384년. 카스피해 남쪽의 숲
export const astarabadNight = fight('아스타라바드, 숲의 밤', 'iran', `
  ff....r....fff
  f.....r.....ff
  ....f.r..f....
  ......r.......
  ..............
  ..............
  ....f.r....f..
  ......r..f....
  f.....r.....ff
  ff...rr....fff`, {
  theme: 'night', name: '에미르 왈리', names: { infantry: '마잔다란 보병', archer: '숲의 활잡이', cavalry: '마잔다란 기병' },
  me: [['timur', 1, 4], ['miranshahT', 4, 5]],
  foe: [['waliE', 11, 5, 6], ['infantry', 7, 4, 0, 'advance'], ['infantry', 7, 5, 0, 'advance'], ['cavalry', 8, 3, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 10, 4], ['infantry', 10, 6], ['cavalry', 12, 4]],
  size: [6, 8], spots: [[3, 4], [2, 5], [3, 6], [2, 3], [2, 4], [4, 4]], choose: 'mubashirB aqtimurB umarShaykhT shaykhAliB barakaS khitayB sayfuddinT sarayMulk tollun',
  win: 'waliE', bonus: 13,
  turns: [
    [1, [], Y(null, '1384년. 에미르 왈리와 스무 날을 다툰 끝에 다리를 건넜다. 해가 지기 전 티무르는 도랑을 파고 방패를 둘러 세우게 한 뒤, 서른 부대를 숲에 숨겼다.'), G('miranshahT')('아버지 말씀대로 오늘 밤에 올 것 같습니다. 방패 뒤에서 기다리다가 한꺼번에 쏘겠습니다.')],
    [3, [come('infantry-3', 'infantry-4')], Y(null, '왈리의 군대가 함성을 지르며 어둠 속에서 달려와 방패와 말뚝을 칼로 쳤다. 많은 사람이 도랑에 떨어졌다.')],
    [6, [weaken(0.86, 'waliE', 'cavalry-1', 'cavalry-2'), startle('iran')], Y(null, '숨어 있던 서른 부대가 뛰쳐나왔다. 왈리는 길에 웅덩이를 파고 말뚝을 박아 물로 덮어 두었는데, 달아나던 그의 군사들이 거기에 빠졌다.')],
    [9, [weaken(0.86, 'waliE')], X('waliE', '내가 판 구덩이가 내 사람을 삼키다니. 숲으로, 더 깊은 숲으로!')],
  ],
});

// 1386년 겨울. 트빌리시
export const tiflisWinter = fight('트빌리시의 겨울', 'georgia', `
  mm....ccccccc.
  m.....c.....c.
  ...f..c..cc.c.
  .........cc...
  ..............
  ......c.....c.
  ..f...c.....c.
  ......ccccccc.
  rrrr..........
  ...rrrrrrrrrrr`, {
  theme: 'snow', build: 'west',
  me: [['timur', 2, 4], ['sayfuddinT', 4, 5]],
  foe: [['bagratV', 10, 4, 6, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['cavalry', 8, 4], ['archer', 9, 6], ['cavalry', 11, 3]],
  size: [6, 8], spots: [[3, 4], [3, 3], [3, 5], [2, 3], [2, 5], [4, 6]], choose: 'umarShaykhT miranshahT aqtimurB mubashirB barakaS shaykhAliB khitayB tollun sarayMulk osmanAbbas',
  win: 'bagratV', bonus: 13,
  turns: [
    [1, [], Y(null, '1386년 겨울. 공기가 얼음과 서리로 가득했다. 트빌리시 사람들은 성채를 믿고 단단히 지켰다.'), G('sayfuddinT')('방패를 머리 위로 올리고 성문까지 붙으면 됩니다. 손이 얼기 전에 끝냅시다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('bagratV', '우리는 산과 겨울을 등지고 천 년을 버틴 사람들이다. 쉽게 열어 주지 않는다!')],
    [6, [weaken(0.86, 'bagratV'), startle('georgia')], Y(null, '큰 방패로 몸을 가린 군사들이 사방에서 한꺼번에 벽에 붙었다.')],
    [9, [weaken(0.86, 'bagratV', 'spear-1', 'spear-2')], Y(null, '성이 무너지고 왕 바그라트는 사슬에 묶여 끌려 나왔다.')],
  ],
});
