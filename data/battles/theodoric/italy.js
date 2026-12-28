import { A, ALLIES, D, E, G, J, MARCH, PINE, S, X, come, fight, startle, weaken } from './kit.js';

// 489~491년. 오도아케르와 네 번 맞선 이탈리아의 싸움

// 489년 8월 28일. 이손초강의 다리 너머에 진을 친 오도아케르
export const isonzo = fight('이손초강의 다리', 'odoacer', `
  mm.......f.mm
  m...........m
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..ccc...ccc..
  .............
  rrrrr.rrrrrrr
  sssss.sssssss
  .............
  ..f.......f..
  .............`, {
  me: [['theodoric', 5, 11], ['soasTH', 6, 10]],
  foe: [['odoacerTH', 6, 3, 2, 'hold'], ['bridgeTH', 5, 6, 1], ['kingletTH', 9, 6, 1], ['spear', 4, 6, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 4, 4], ['infantry', 8, 4], ['cavalry', 1, 6], ['cavalry', 11, 6]],
  size: [6, 8], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [4, 11], [6, 11], [7, 11]], choose: MARCH,
  win: 'odoacerTH bridgeTH',
  turns: [
    [1, [], A(null, '이탈리아로 오는 테오도리크를 오도아케르가 손티우스강에서 막아섰다.'), E(null, '저편에는 온갖 겨레가 모였다. 왕이라는 사람만 해도 군사만큼 많았다.'), X('soasTH', '왕이 저렇게 많으면 명령은 누가 합니까?'), G('그게 우리가 기댈 데다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'kingletTH')], X('kingletTH', '내가 먼저 나간다! 아니, 저 왕이 먼저 나가야지. 저 왕은 왜 안 나가?')],
    [7, [weaken(0.84, 'odoacerTH', 'bridgeTH')], E(null, '벽을 쌓을 틈은 주어졌으나 지킬 틈은 주어지지 않았다.'), X('odoacerTH', '베로나로 간다. 거기는 강이 더 깊다.')],
  ],
});

// 489년 9월 30일. 아디제강을 등진 베로나의 작은 들판
export const verona = fight('베로나의 작은 들', 'odoacer', `
  ssssss.sssssss
  .sssss.ssssss.
  ..............
  ..f........f..
  ..............
  ....f.....f...
  ..............
  .f............
  ........f.....
  ..............
  ...f..........
  ..............`, {
  me: [['theodoric', 6, 11], ['soasTH', 5, 9], ['wambaTH', 7, 10]],
  foe: [['odoacerTH', 6, 2, 2, 'hold'], ['tufaTH', 9, 4, 2], ['onoulfTH', 4, 4, 1], ['spear', 6, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 5, 5], ['infantry', 8, 5], ['cavalry', 2, 5], ['cavalry', 11, 5], ['infantry', 7, 6]],
  size: [6, 8], spots: [[4, 10], [5, 10], [6, 10], [8, 10], [4, 9], [8, 9]], choose: MARCH,
  win: 'tufaTH onoulfTH',
  turns: [
    [1, [], A(null, '오도아케르는 베로나 앞 작은 들판에 진을 쳤다. 테오도리크가 뒤쫓아 와 싸움이 벌어졌다.'), E(null, '그가 어머니와 누이에게 인사하는 동안 고트의 줄은 벌써 밀리고 있었다.'), X('soasTH', '드디어 오셨군! 옷이 왜 그렇게 번쩍입니까?'), G('적이 나를 못 알아볼까 봐.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2', 'infantry-3')], X('tufaTH', '다리를 끊었다고? 우리 등 뒤의 다리를? …왕께서는 정말 용감하시군.')],
    [7, [weaken(0.84, 'tufaTH', 'onoulfTH')], A(null, '양쪽에서 많은 사람이 쓰러졌다.'), X('onoulfTH', '물이 깊다! 갑옷을 벗어라. 벗을 틈이 있으면!')],
  ],
});

// 490년 8월 11일. 서고트 사람들이 도우러 온 아다강의 싸움
export const adda = fight('아다강의 친척들', 'odoacer', `
  ..f.....r....
  .......rr..f.
  .......r.....
  ......rr.....
  .............
  ......r......
  .f....rr.....
  .......r..f..
  ......rr.....
  ......r......
  ..f...r......
  .....rr......`, {
  me: [['theodoric', 1, 5], ['visigothTH', 1, 7]],
  foe: [['odoacerTH', 12, 5, 2, 'hold'], ['pieriusTH', 9, 4, 2], ['guardTH', 9, 6, 1], ['spear', 8, 4, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['archer', 9, 3], ['archer', 9, 8], ['infantry', 8, 5], ['infantry', 10, 6], ['cavalry', 10, 2], ['cavalry', 10, 9]],
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [1, 6], [3, 5], [2, 7]], choose: ALLIES,
  win: 'pieriusTH guardTH',
  turns: [
    [1, [], A(null, '오도아케르가 크레모나를 나와 밀라노로 갔다. 그때 서고트 사람들이 테오도리크를 도우러 왔다.'), X('visigothTH', '백 년 넘게 못 만난 친척이라 얼굴은 몰라도, 욕하는 말은 똑같더군. 그래서 알아봤다.'), G('밥은 이긴 다음에 먹이겠다. 지금은 우리도 없다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'pieriusTH')], X('pieriusTH', '왕을 뒤로 모셔라. 이 여울은 근위대가 맡는다.')],
    [7, [weaken(0.84, 'pieriusTH', 'guardTH')], A(null, '근위대장 피에리우스가 쓰러졌다. 팔월 열하루의 일이다.'), X('guardTH', '대장님이 돌아서지 않으셨다. 그러니 우리도 못 돌아선다!')],
  ],
});

// 491년 7월. 라벤나 동쪽 소나무 숲의 참호를 덮친 밤의 싸움
export const pineta = fight('소나무 숲의 밤', 'odoacer', `
  ssr........ss
  srr........ss
  .r...........
  rr...f...f...
  r............
  ...f..f.f..f.
  ..cccc.cccc..
  ..c.......c..
  f.c.......c.f
  ..c.......c..
  f.cccc.cccc.f
  .f...f...f...`, {
  me: [['theodoric', 6, 9], ['pitziaTH', 6, 7], ['ragnarisTH', 5, 8]],
  foe: [['odoacerTH', 6, 1, 3, 'hold'], ['levilaTH', 5, 4, 2], ['herulTH', 8, 4, 2], ['infantry', 4, 4], ['infantry', 7, 4], ['infantry', 9, 4], ['spear', 6, 3], ['spear', 7, 3], ['archer', 5, 2], ['archer', 8, 2], ['cavalry', 1, 5], ['cavalry', 12, 5]],
  size: [6, 7], spots: [[4, 8], [6, 8], [7, 8], [8, 8], [5, 7], [7, 7]], choose: PINE,
  win: 'levilaTH herulTH',
  turns: [
    [1, [], A(null, '오도아케르왕이 밤에 라벤나를 나와 헤룰리 사람들을 데리고 소나무 숲의 참호로 들어왔다.'), X('ragnarisTH', '솔방울 밟는 소리가 납니다. 사슴은 솔방울을 안 밟습니다.'), G('불을 켜지 마라. 우리 자리는 우리가 안다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], X('herulTH', '갑옷은 벗고 왔다. 소리가 나니까! …그런데 저쪽은 왜 안 자고 있지?')],
    [7, [weaken(0.84, 'levilaTH', 'herulTH')], A(null, '양쪽 군대에서 많은 사람이 쓰러졌다. 장군 레빌라는 달아나다 베덴스강에서 죽었다.'), D(null, '싸운 날은 기록에 따라 칠월 열흘 무렵과 열닷새로 갈린다.')],
  ],
});
