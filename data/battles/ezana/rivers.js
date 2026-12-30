import { D, G, K, RIVER, X, Z, but, come, fight, startle, weaken } from './kit.js';

// 360년으로 가정한 큰 원정. 타카제강을 건너 나일강까지. 비문 11번(RIÉ 189)과 그리스어로 새긴 짝(RIÉ 271)

// 케말케 여울
export const kemalke = fight('못 건넌다던 강', 'noba', `
  ....f........
  .f........f..
  .............
  ...f.....f...
  .............
  ssss.rrr.ssss
  sssssrrrsssss
  .sssrrrrsss..
  .............
  ..f.......f..
  .............
  .............`, {
  region: 'savanna',
  me: [['ezana', 6, 10], ['karmiEZ', 7, 10]],
  foe: [['fordHeadEZ', 6, 3, 1], ['boastHeadEZ', 8, 1, 1, 'hold'], ['spear', 5, 4], ['spear', 7, 4], ['archer', 4, 2], ['archer', 9, 2], ['archer', 7, 1, 0, 'guard'], ['infantry', 2, 3], ['infantry', 10, 4], ['cavalry', 11, 1]],
  size: [5, 7], spots: [[5, 10], [8, 10], [4, 10], [5, 11], [6, 11], [7, 11]], choose: but(RIVER, 'karmiEZ'),
  win: 'fordHeadEZ boastHeadEZ',
  turns: [
    [1, [], Z(null, '“저들은 타카제강을 건너지 못한다.” 노바 사람들은 이렇게 자랑했다. 왕은 타카제강의 케말케 여울에서 그들과 싸웠다.'), X('karmiEZ', '저 물빛 옅은 데가 여울입니다. 허리까지 옵니다. 키 작은 사람은 가슴까지요.'), G('활은 머리 위로 들고 건너게. 히스바, 자네는 장부도.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('fordHeadEZ', '건너오잖아! 못 건넌다며!'), X('boastHeadEZ', '그건… 작년까지 얘기였지!')],
    [6, [startle('noba'), weaken(0.84, 'fordHeadEZ', 'boastHeadEZ')], X('boastHeadEZ', '노래를 새로 지어야겠다. 일단 뛰고 나서!')],
  ],
});

// 스물사흘의 추격과 세다강(나일강) 가의 마을
export const seda = fight('스물사흘째 강가', 'noba', `
  sssssssssssss
  ssss...ssssss
  .........ssss
  .ccccc......s
  .c...c...f...
  .c...c.......
  .cc.cc....f..
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  region: 'nile',
  me: [['ezana', 6, 10], ['saizanaEZ', 7, 10]],
  foe: [['danokoEZ', 3, 4, 1, 'hold'], ['dagaleEZ', 3, 7, 1], ['anakoEZ', 6, 2, 1], ['hawariEZ', 10, 5, 1], ['karkaraEZ', 8, 3, 1], ['spear', 2, 5, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['archer', 7, 4], ['infantry', 6, 6], ['cavalry', 11, 4]],
  size: [5, 7], spots: [[5, 10], [8, 10], [4, 10], [5, 11], [6, 11], [7, 11]], choose: but(RIVER, 'saizanaEZ'),
  win: 'dagaleEZ hawariEZ karkaraEZ anakoEZ danokoEZ',
  turns: [
    [1, [], Z(null, '달아나는 사람들을 스물사흘, 23일 동안 뒤쫓았다. 벽돌로 지은 마을과 갈대로 지은 마을이 세다강 가에 있었다.'), K(null, '세다는 나일강으로 본다. 노바 사람들은 곡식과 목화를 기르고 구리와 쇠를 다루었다.'), X('saizanaEZ', '폐하, 저쪽은 배에 사람을 태우고 있습니다. 군사가 아닌 사람도 섞였습니다.'), G('…족장들부터 막게. 강 쪽으로 몰지 말고.')],
    [3, [come('infantry-1', 'cavalry-1', 'archer-2')], X('hawariEZ', '스물사흘을 걸어서 쫓아오는 군대가 어디 있나! 우리는 말을 탔단 말이다!')],
    [6, [weaken(0.84, 'danokoEZ', 'dagaleEZ', 'karkaraEZ')], X('danokoEZ', '벽돌은 우리 할아버지가 구웠다. 한 장도 그냥 못 준다.')],
  ],
});

// 세다강과 타카제강이 만나는 곳. 카수
export const kasu = fight('두 강이 만나는 곳', 'kush', `
  ss.........ss
  sss.......sss
  ss...f.....ss
  ss.........ss
  s...ccccc...s
  s...c...c...s
  ....c...c....
  .f..cc.cc..f.
  .............
  ...f.....f...
  .............
  .............`, {
  region: 'nile',
  me: [['ezana', 6, 10], ['hadefaEZ', 7, 10]],
  foe: [['kasuHeadEZ', 6, 5, 2, 'hold'], ['brickHeadEZ', 6, 8, 1], ['archer', 5, 6, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['archer', 5, 5, 0, 'guard'], ['archer', 9, 3], ['spear', 5, 8], ['spear', 8, 8], ['infantry', 2, 5], ['infantry', 10, 5]],
  size: [5, 7], spots: [[5, 10], [8, 10], [4, 10], [5, 11], [6, 11], [7, 11]], choose: but(RIVER, 'hadefaEZ'),
  win: 'brickHeadEZ kasuHeadEZ',
  turns: [
    [1, [], Z(null, '카수에 이르러 세다강과 타카제강이 만나는 곳에서 맞섰다.'), K(null, '카수는 메로에 왕국이 있던 땅이다. 메로에 왕조가 이미 끝났는지, 이 원정 뒤에도 한동안 이어졌는지는 확실하지 않다.'), X('hadefaEZ', '저 담은 아주 오래됐습니다. 그림이 있어요. 활 쏘는 왕입니다.'), G('활은 지금도 잘 쏘는군. 담 아래로 붙게.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1')], X('brickHeadEZ', '강은 둘인데 다리는 하나도 없다. 어떻게 왔나, 저 사람들은?')],
    [6, [startle('kush'), weaken(0.84, 'kasuHeadEZ', 'brickHeadEZ')], X('kasuHeadEZ', '이 담 안에 왕이 산 지 오래됐소. 그래도 비워 둘 수는 없어서 내가 지켰소.')],
  ],
});
