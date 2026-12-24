import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 533년부터 536년까지. 반달 왕국과 아프리카의 반란, 시칠리아

// 533년 9월 13일. 카르타고에서 열 번째 이정표
export const decimum = fight('열 번째 이정표', 'vandal', `
  mm.....f...mm.
  m....f......m.
  ..............
  ...f....f.....
  ..............
  .........f....
  ....f.........
  ..............
  s.......f...ff
  sss..f.....fff`, {
  me: [['belisarius', 1, 5], ['johnArm', 6, 4]],
  foe: [['ammatas', 9, 4, 5, 'advance'], ['gibamundus', 7, 7, 4, 'advance'], ['gelimer', 12, 3, 6], ['cavalry', 9, 3, 0, 'advance'], ['cavalry', 9, 5, 0, 'advance'], ['cavalry', 8, 8, 0, 'advance'], ['cavalry', 11, 2], ['cavalry', 11, 4], ['cavalry', 12, 5], ['horsearcher', 10, 6]],
  size: [6, 8], spots: [[2, 5], [1, 4], [2, 6], [3, 4], [3, 7], [1, 6]], choose: 'aigan leonB antoninaB uliaris solomonB althias martinusB pharas theodorusC procopiusC',
  win: 'gelimer', bonus: 13,
  turns: [
    [1, [], P(null, '533년 9월 13일. 반달 왕 겔리메르는 세 갈래로 로마군을 에워싸려 했다. 그런데 아우 암마타스가 너무 일찍, 너무 적은 사람만 데리고 왔다.'), G('johnArm')('제가 삼백 명과 앞서가다 암마타스를 만났습니다! 왼쪽 들판에는 훈족이 있으니 걱정 마십시오. 하나씩 치면 됩니다.')],
    [3, [weaken(0.86, 'ammatas', 'gibamundus'), startle('vandal')], P(null, '소금 들판에서는 훈족 육백 명이 기바문두스의 이천 명을 만났다. 반달 사람들은 줄을 지을 생각도 못 하고 모두 쓰러졌다.')],
    [6, [come('gelimer', 'cavalry-4', 'cavalry-5', 'cavalry-6')], P(null, '언덕에서 겔리메르의 큰 부대가 나타나자, 앞서가던 로마 기병 팔백 명이 싸우지도 않고 말을 돌려 달아났다. 왕이 그대로 밀고 왔다면 이겼을 것이다.')],
    [8, [weaken(0.86, 'gelimer'), startle('vandal')], P(null, '왕은 들판에서 아우의 시신을 보았다. 그는 말을 멈추고 울며 장례를 치르려 했다. 그 사이 벨리사리우스가 달아나던 군사들을 모아 꾸짖고 되돌아왔다.'), X('gelimer', '암마타스… 네가 먼저 가면, 이 나라가 무슨 소용이냐.')],
  ],
});

// 533년 12월. 작은 개울을 사이에 둔 싸움
export const tricamarum = fight('트리카마룸의 개울', 'vandal', `
  .f....r.......
  ......r....f..
  ..f...rr......
  .......r......
  .......r......
  .......r......
  ..f...rr...f..
  ......r.......
  .f...rr.......
  .....r......ff`, {
  names: { cavalry: '반달의 칼 든 기병' },
  me: [['belisarius', 1, 4], ['johnArm', 5, 4]],
  foe: [['tzazo', 9, 4, 7, 'guard'], ['gelimer', 12, 4, 6, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 7], ['cavalry', 10, 3, 0, 'guard'], ['cavalry', 10, 5, 0, 'guard'], ['horsearcher', 12, 2], ['archer', 11, 6]],
  size: [6, 8], spots: [[4, 4], [4, 3], [4, 5], [2, 4], [3, 2], [3, 6]], choose: 'leonB martinusB valerianB uliaris aigan althias antoninaB pharas procopiusC solomonB theodorusC',
  win: 'tzazo gelimer', bonus: 13,
  turns: [
    [1, [], P(null, '12월 한가운데. 사르데냐에서 돌아온 아우 차존과 만나 왕의 형제는 한동안 말없이 껴안고 울었다. 반달군은 창도 화살도 쓰지 말고 칼로만 싸우라는 명을 받았다.'), G('johnArm')('제가 호위병을 데리고 개울을 건너 보겠습니다. 저들이 쫓아오면 돌아서고, 다시 건너고, 세 번째에는 깃발을 들고 가겠습니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '두 번 밀려난 요한이 세 번째에는 장군의 깃발을 앞세우고 건넜다. 이번에는 반달군이 창칼을 부딪치며 맞섰다.')],
    [6, [startle('vandal'), weaken(0.86, 'tzazo')], P(null, '차존이 쓰러졌다. 그제야 로마의 온 기병이 개울을 건넜다. 누가 이기는지 지켜보던 훈족도 이긴 쪽을 따라 달리기 시작했다.')],
    [9, [weaken(0.82, 'gelimer', 'cavalry-5', 'cavalry-6')], P(null, '저녁에 보병까지 다가오자 겔리메르는 한마디 명령도 없이 말에 올라 누미디아로 가는 길로 달아났다.')],
  ],
});

// 535년. 돛대 끝에 작은 배를 매단다.
export const panormus = fight('팔레르모, 돛대 위의 활', 'goth', `
  sss...........
  ssss..ccccc...
  sssss.c...cc..
  ssss..c....c..
  sss........c..
  ssss..c....c..
  sssss.c...cc..
  ssss..ccccc...
  sss.........f.
  ss.......f....`, {
  me: [['belisarius', 4, 4], ['constantinus', 5, 3]],
  foe: [['panormusG', 9, 4, 6, 'guard'], ['spear', 6, 4, 0, 'guard'], ['archer', 7, 3], ['archer', 7, 5], ['infantry', 8, 3], ['infantry', 8, 5], ['archer', 8, 1, 0, 'guard'], ['infantry', 9, 6], ['spear', 9, 2]],
  size: [6, 7], spots: [[4, 3], [4, 5], [5, 4], [5, 5], [5, 6]], choose: 'leonB bessasB valerianB peranius antoninaB magnusB ennesI photiusB procopiusC',
  win: 'panormusG', bonus: 11,
  turns: [
    [1, [], P(null, '535년. 시칠리아의 도시들은 차례로 문을 열었다. 팔레르모의 고트 수비대만 벽을 믿고 돌아가라고 했다. 그런데 항구에 닻을 내리고 보니, 배의 돛대가 성벽보다 높았다.'), G('constantinus')('작은 배에 활 쏘는 사람을 태워 돛대 끝으로 끌어 올린답니다. 화살이 위에서 떨어지면 저희는 문으로 갑시다.')],
    [3, [weaken(0.88, 'archer-1', 'archer-2', 'archer-3', 'panormusG'), startle('goth')], P(null, '하늘에 매달린 배에서 화살이 쏟아졌다. 벽 뒤에 숨은 사람들이 처음으로 머리 위를 보았다.')],
    [6, [come('infantry-1', 'infantry-2', 'infantry-3')], X('panormusG', '배가 하늘에서 싸운다는 말은 아무도 해 주지 않았다!')],
    [8, [weaken(0.84, 'panormusG')], P(null, '수비대는 곧 도시를 넘겼다. 시칠리아 전체가 황제에게 돌아왔다.')],
  ],
});

// 536년 봄. 바그라다스강에서 바람을 등진다.
export const membresa = fight('멤브레사의 바람', 'mutiny', `
  .f....rrr.....
  .......rrr..f.
  ..f......rr...
  ..........rr..
  ............r.
  ..............
  ....f.........
  .........f....
  ..f........f..
  .....f........`, {
  me: [['belisarius', 1, 4], ['solomonB', 2, 3]],
  foe: [['stotzas', 10, 5, 6, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 8, 3], ['spear', 8, 5], ['spear', 9, 7], ['cavalry', 9, 4], ['cavalry', 8, 8], ['archer', 10, 6], ['archer', 9, 3]],
  size: [6, 7], spots: [[2, 4], [2, 5], [1, 5], [1, 3], [3, 4]], choose: 'leonB martinusB ildiger theodorusC procopiusC theoctistus trajanB althias',
  win: 'stotzas', bonus: 11,
  turns: [
    [1, [], P(null, '536년 봄. 밀린 봉급과 땅 때문에 아프리카의 로마군이 반란을 일으켰다. 스토차스가 이끄는 팔천 명이 카르타고 앞에 왔을 때, 벨리사리우스가 배 한 척에 백 명을 싣고 항구로 들어왔다.'), G('solomonB')('장군의 이름만 듣고 저들이 새벽에 달아났습니다. 이천 명뿐이지만, 지금 쫓으면 됩니다.')],
    [3, [startle('mutiny')], P(null, '거센 바람이 반란군의 얼굴로 불었다. 화살이 힘을 잃을까 두려워진 그들이 자리를 옮기려고 옆으로 움직이자 줄이 흐트러졌다.')],
    [5, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('stotzas', '우리는 두 해 동안 봉급을 못 받았소! 도적은 우리가 아니라 저 뒤에 앉은 사람들이오!')],
    [8, [weaken(0.85, 'stotzas', 'spear-1', 'spear-2')], P(null, '벨리사리우스가 그 틈을 쳤다. 반란군은 누미디아까지 달아났고, 그는 어제까지 로마 군사였던 이들을 끝까지 쫓지 말라고 했다.')],
  ],
});
