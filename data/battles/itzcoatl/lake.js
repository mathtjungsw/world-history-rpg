import { ALLIED, CROWNED, D, G, I, X, come, fight, startle, weaken } from './kit.js';

// 1428~1430년. 아스카포찰코 뒤에 남은 테파넥 도시들, 네사우알코요틀의 나라 되찾기, 코요아칸, 소치밀코

// 테나유카의 신전은 지금도 돌뱀이 둘러싸고 있다.
export const snakeWall = fight('뱀 담의 테나유칸', 'tepanec', `
  mmf.......fmm
  mf.ccccccc.fm
  f..c.....c..f
  ...c..c..c...
  ...c.....c...
  ...ccc.ccc...
  .............
  .f...f.f...f.
  .............
  ff.........ff`, {
  me: [['itzcoatl', 6, 8], ['nezahualIz', 5, 8]],
  foe: [['snakeTenIz', 6, 3, 4, 'hold'], ['tolTenIz', 6, 5, 2], ['spear', 5, 6], ['spear', 7, 6], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 2, 5], ['infantry', 10, 5], ['archer', 6, 2, 0, 'guard'], ['infantry', 5, 4]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [3, 8], [9, 8], [6, 7], [4, 7]], choose: ALLIED,
  win: 'snakeTenIz tolTenIz',
  turns: [
    [1, [], I(null, '아스카포찰코의 패잔병들이 이웃 도시로 흩어졌다. 두 왕은 군대를 이끌고 테나유칸으로 나아갔다.'), X('nezahualIz', '제 조상들이 처음 자리 잡은 곳이 여기입니다. 돌뱀들이 저를 알아보면 좋겠는데요.'), G('나는 이름부터 뱀이다. 뱀 담의 대장과 톨티틀란에서 온 창잡이를 함께 몰아내자.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('tolTenIz', '아스카포찰코가 무너졌다고 우리까지 무너지란 법은 없다!')],
    [7, [weaken(0.86, 'snakeTenIz', 'tolTenIz'), startle('tepanec')], X(null, '담 위의 돌뱀 사이로 멕시카의 깃발이 올라갔다.')],
  ],
});

// 텟스코코로 돌아가는 길. 저녁까지 이어진 다리의 큰 싸움
export const acolhuaBridge = fight('아콜우아칸의 다리', 'acolhua', `
  mf...f.f...fm
  f....ccc....f
  ...f.....f...
  .............
  rrrrr...rrrrr
  rrrrr...rrrrr
  rrr.......rrr
  .............
  ..f.......f..
  .............`, {
  me: [['itzcoatl', 6, 8], ['nezahualIz', 5, 8]],
  foe: [['iztlacauhIz', 6, 1, 5, 'hold'], ['nonoalcaIz', 8, 2, 3], ['motoliniaIz', 4, 2, 2], ['spear', 5, 3], ['spear', 7, 3], ['archer', 6, 2, 0, 'guard'], ['archer', 4, 3], ['infantry', 6, 4], ['infantry', 9, 3], ['infantry', 3, 3]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [4, 9], [5, 9], [6, 9], [7, 9]], choose: ALLIED,
  win: 'iztlacauhIz',
  turns: [
    [1, [], I(null, '이츠코아틀과 모테쿠소마는 네사우알코요틀이 제 나라를 되찾는 데 함께 갔다. 아콜우아칸의 다리에서 큰 싸움이 벌어졌다.'), G('다리는 셋이 나란히 서면 꽉 찬다. 먼저 건넌 쪽이 길을 넓히고 이스틀라카우친을 쳐라.')],
    [3, [come('infantry-1', 'spear-1')], X('iztlacauhIz', '나는 네사우알코요틀의 적이 아니다. 저 멕시카를 끌고 온 네사우알코요틀의 적이다!'), X('nezahualIz', '이스틀라카우친, 배에 오를 때 등을 돌리더니 아직도 등만 보이는군요.')],
    [7, [weaken(0.86, 'iztlacauhIz', 'nonoalcaIz')], X(null, '강 건너가 어슴푸레하다. 물 위로 스쳐 가는 화살은 이제 소리로만 짐작할 수 있다.')],
    [9, [startle('acolhua')], X('itzcoatl', '해가 진다. 오늘 안에 끝내고 물소리 들으며 자자!')],
  ],
});

// 1429년. 코요아칸의 쿠에쿠엑스가 혼자 와서 칼춤을 추었다.
export const swordDance = fight('쿠에쿠엑스의 칼춤', 'tepanec', `
  rrrr.....ffmm
  rrr.......fmm
  rr..f...f..fm
  r............
  r...f..f...cc
  r..........c.
  r...f..f...cc
  r............
  rr..f...f..fm
  rrr.......fmm
  rrrr.....ffmm`, {
  name: '코요아칸',
  me: [['itzcoatl', 2, 5], ['tlacaelelIz', 3, 6]],
  foe: [['cuecuexIz', 10, 5, 5], ['towerCoyIz', 12, 5, 2, 'hold'], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 5], ['spear', 8, 3], ['archer', 10, 3], ['archer', 10, 7], ['infantry', 9, 8], ['archer', 11, 3, 0, 'guard']],
  size: [6, 8], spots: [[2, 4], [2, 6], [3, 4], [3, 5], [1, 5], [3, 3], [3, 7]], choose: ALLIED,
  win: 'cuecuexIz',
  turns: [
    [1, [], D(null, '코요아칸의 쿠에쿠엑스가 혼자 모미스티틀란까지 와서 방패와 칼을 들고 춤을 추며 싸움을 걸었다.'), X('cuecuexIz', '물고기 굽는 냄새만 보내지 말고 구운 놈이 직접 오너라!'), G('춤을 잘 추는군. 발이 멈추는 자리가 있을 것이다. 갈대밭을 끼고 천천히 좁혀라.')],
    [3, [come('infantry-1', 'infantry-2')], D(null, '왕은 높은 망루를 세우게 했고, 틀라카엘렐은 갈대밭에서 오르는 연기를 보고 길을 살피러 갔다.')],
    [6, [startle('tepanec'), weaken(0.86, 'cuecuexIz')], X('tlacaelelIz', '갈대밭에서 콜우아칸 젊은이 셋을 만났습니다. 옆길을 압니다. 옆구리는 제가 맡지요!')],
  ],
});

// 틀라카엘렐이 옆에서 치고 신전에 불이 붙었다. 테파넥은 아호스코 산까지 물러났다.
export const coyoacanTemple = fight('코요아칸의 신전', 'tepanec', `
  mmmf.....fmmm
  mmf..ccc..fmm
  mf..cc.cc..fm
  f...c...c...f
  .............
  .cc..f.f..cc.
  .c.........c.
  .............
  ..f.......f..
  .............
  rrr.......rrr`, {
  name: '코요아칸',
  me: [['itzcoatl', 6, 9], ['tlacaelelIz', 9, 9]],
  foe: [['maxtlaIz', 6, 2, 5, 'hold'], ['cuecuexIz', 6, 4, 4], ['towerCoyIz', 5, 1, 2, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 3, 4], ['infantry', 9, 4], ['archer', 7, 1, 0, 'guard'], ['archer', 2, 5], ['infantry', 6, 6], ['spear', 10, 5]],
  size: [6, 8], spots: [[5, 9], [7, 9], [8, 9], [5, 8], [6, 8], [7, 8], [4, 9]], choose: ALLIED,
  win: 'maxtlaIz cuecuexIz',
  turns: [
    [1, [], D(null, '망루의 파수꾼이 코요아칸 본대가 다가온다고 외쳤다. 틀라카엘렐은 왕에게 정면을 맡아 달라고 청했다.'), G('막스틀라와 쿠에쿠엑스가 여기를 보게 해라. 옆으로 돌아간 이들이 나설 때 두 사람을 친다.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1')], X('maxtlaIz', '이웃들은 다 어디 갔느냐! 이가 아픈 사람이 제 이를 뽑으라니, 그게 이웃이 할 말이냐!')],
    [7, [startle('tepanec'), weaken(0.84, 'maxtlaIz', 'cuecuexIz')], X(null, '신전 위로 연기가 번지자 정면을 지키던 전사들이 산 쪽을 돌아본다.')],
  ],
});

// 1430년. 꽃밭의 땅 소치밀코와 맞선 오콜코 들판
export const ocolcoField = fight('오콜코 들판', 'xochimilca', `
  f...f...f...f
  ...........f.
  .f.........mm
  ..........fmm
  ....f....f...
  .............
  ..f....f.....
  rr.........rr
  rr..rr.....rr
  rr..rr.rr..rr
  .............`, {
  me: [['itzcoatl', 3, 10], ['tlacaelelIz', 6, 8]],
  foe: [['yacaxaIz', 6, 1, 5], ['flowerArchIz', 9, 1, 3], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 3, 2], ['infantry', 8, 3], ['archer', 4, 1], ['archer', 7, 1], ['infantry', 2, 3], ['archer', 10, 1], ['spear', 6, 4]],
  size: [6, 8], spots: [[2, 10], [4, 10], [5, 10], [6, 10], [6, 9], [2, 9], [7, 8]], choose: CROWNED,
  win: 'yacaxaIz',
  turns: [
    [1, [], D(null, '두 군대가 오콜코 들판에서 만났다. 틀라카엘렐은 소치테펙 언덕에 올라 군사들에게 소리쳤다.'), X('tlacaelelIz', '저 사람들은 꽃을 가꾸던 손으로 창을 들었다! 얕보지 마라. 꽃 가꾸는 손이 얼마나 억센지 아느냐?'), G('가운데로 몰려오면 길을 열어 주고, 언덕을 낀 쪽에서 되돌려 쳐라.')],
    [4, [come('infantry-1', 'infantry-3', 'spear-1', 'spear-2')], X('yacaxaIz', '물 위에 뜬 밭을 만드는 데 몇 해가 걸리는지 아느냐? 하루아침에 밟으러 오다니!')],
    [7, [weaken(0.86, 'yacaxaIz'), startle('xochimilca')], D(null, '소치밀코 사람들은 도시를 두른 담까지 밀려났다.')],
  ],
});

// 구멍을 낸 담 뒤에서 화살이 나왔다. 멕시카는 막대와 괭이로 담을 무너뜨렸다.
export const piercedWall = fight('구멍 뚫린 담', 'xochimilca', `
  rrr..ccc..rrr
  rr...c.c...rr
  r...........r
  r..f.....f..r
  cccccc.cccccc
  .............
  ..f.......f..
  .............
  r....f.f....r
  rr.........rr`, {
  me: [['itzcoatl', 6, 9], ['tlacaelelIz', 6, 8]],
  foe: [['pachimalIz', 6, 1, 5, 'hold'], ['yacaxaIz', 6, 3, 4], ['wallXoIz', 6, 5, 3], ['omenXoIz', 5, 2, 1], ['archer', 2, 4, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['archer', 10, 4, 0, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 9, 5], ['infantry', 3, 5]],
  size: [7, 9], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [4, 8], [8, 8], [3, 9], [9, 9]], choose: CROWNED,
  win: 'pachimalIz',
  turns: [
    [1, [], D(null, '소치밀코는 도시 앞에 담을 쌓고 구멍을 내어 그 사이로 화살을 쏘았다. 멕시카는 막대와 괭이를 들고 담에 붙었다.'), G('구멍마다 활이 하나씩이다. 바로 앞에 서지 말고 비스듬히 다가가라. 붙으면 활은 막대기일 뿐이다.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('wallXoIz', '밭에서 쓰는 괭이로 담을 판다고? …잠깐, 진짜로 파고 있잖아!')],
    [7, [startle('xochimilca'), weaken(0.84, 'pachimalIz', 'yacaxaIz')], D(null, '담이 무너지자 영주들이 나와 두 손을 모았다. “우리를 더 많이 다치게 할수록 당신들을 섬길 사람이 줄어듭니다.”')],
  ],
});
