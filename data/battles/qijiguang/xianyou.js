import { G, T, X, XIAN, come, fight, startle, weaken } from './kit.js';

// 1563년 12월, 선유성 밖의 석마. 적은 만 명, 척계광의 군사는 그 절반도 안 되었다. 구원군이 올 때까지 버텼다.
export const stoneHorse = fight('석마에서 버티기', 'wokou', `
  mm...........
  m............
  .............
  ..f......f...
  mm.....mmmmmm
  mm.ccc.mmmmmm
  m..c.c...mmmm
  m..c.c....mmm
  mm.......mmmm
  mmm....mmmmmm`, {
  me: [['qijiguang', 4, 6]], build: undefined,
  foe: [['xianyouSouth', 9, 1, 1], ['infantry', 5, 1], ['infantry', 7, 1], ['spear', 6, 2], ['archer', 8, 2], ['musket', 4, 1], ['infantry', 10, 2], ['spear', 3, 1], ['archer', 11, 1], ['infantry', 12, 2]],
  size: [6, 8], spots: [[3, 5], [4, 5], [5, 5], [3, 6], [5, 6], [4, 7], [2, 5]], choose: XIAN,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '척계광은 가벼운 군사만 거느리고 석마에 진을 쳐 적의 소굴에 바짝 붙었습니다. 사방에 거짓 깃발을 벌여 적의 기세를 늦추었습니다.'), G('이기러 온 것이 아니다. 고향에 쉬러 간 군사들이 올 때까지, 저쪽이 우리를 신경 쓰게만 하면 된다.')],
    [4, [come('archer-1', 'archer-2')], X('xianyouSouth', '산마다 깃발이구나. 도대체 몇 명이냐? 쳐 보면 알겠지!')],
    [7, [weaken(0.88, 'xianyouSouth')], T(null, '적이 성을 넘으려 할 때, 척계광의 군사가 고함을 지르고 총을 쏘자 군대가 오는 줄 알고 에워싼 것을 풀었습니다.')],
  ],
});

// 12월 26일. 여공거 여덟 채가 성벽에 두 자 앞까지 다가왔다.
export const eightTowers = fight('여공거 여덟 채', 'wokou', `
  ...cccccc....
  ...c....c....
  ...c....c....
  ...cc.ccc....
  .............
  .............
  ..f..........
  ....cccc.....
  ....c..c..f..
  .............
  mm.........mm`, {
  me: [['qijiguang', 1, 8]], build: undefined,
  foe: [['xianyouSouth', 6, 8, 1, 'hold'], ['ladderWright', 6, 5, 1], ['musket', 4, 5], ['musket', 8, 5], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 5, 6, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['archer', 4, 7, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['infantry', 9, 6], ['infantry', 4, 9]],
  size: [7, 8], spots: [[0, 8], [1, 7], [1, 9], [2, 8], [2, 9], [0, 7], [3, 9]], choose: XIAN,
  win: 'xianyouSouth ladderWright',
  turns: [
    [1, [], T(null, '적이 여공거 여덟 채를 만들었습니다. 성가퀴보다 한 길이 높고, 대나무와 젖은 솜으로 세 면을 가리고, 층마다 적 수백을 숨겼습니다. 성벽과의 거리가 두 자였습니다.'), G('수레는 뒤가 비었다. 소굴부터 불태우고, 불을 등지고 수레를 친다.')],
    [4, [come('infantry-3', 'infantry-4')], X('ladderWright', '다리만 걸치면 끝난다. 한 뼘만 더, 한 뼘만 더 밀어라!')],
    [7, [startle('wokou'), weaken(0.86, 'xianyouSouth', 'ladderWright')], T(null, '왕여룡이 곧장 남쪽 소굴로 부딪치고 호수인이 나란히 나아갔습니다. 나무 성을 찍어 열고 불을 놓았습니다.')],
  ],
});

// 동쪽 소굴을 깨뜨리고 곧장 서쪽으로 갔다.
export const threeNests = fight('동쪽 소굴과 서쪽 소굴', 'wokou', `
  .............
  .cccc...cccc.
  .c..c...c..c.
  .c.........c.
  .cc.c...c.cc.
  .............
  ....f....f...
  .............
  ..f.......f..
  mm.........mm`, {
  me: [['qijiguang', 6, 8]],
  foe: [['xianyouEast', 10, 2, 1, 'hold'], ['xianyouWest', 3, 2, 1, 'hold'], ['spear', 9, 4, 0, 'guard'], ['spear', 3, 4, 0, 'guard'], ['archer', 8, 4, 0, 'hold'], ['archer', 4, 4, 0, 'hold'], ['musket', 10, 4, 0, 'hold'], ['musket', 2, 4, 0, 'hold'], ['infantry', 6, 3], ['infantry', 5, 5], ['infantry', 8, 5], ['infantry', 6, 5]],
  size: [7, 8], spots: [[5, 8], [7, 8], [6, 7], [5, 7], [7, 7], [4, 8], [8, 8]], choose: XIAN,
  win: 'xianyouEast xianyouWest',
  turns: [
    [1, [], T(null, '진호가 군사를 몰아 동쪽 소굴을 깨뜨리고, 왕여룡이 이긴 기세로 곧장 달려들고, 이초와 장백청이 끼고 쳤습니다. 고함 소리가 하늘을 흔들었습니다.'), G('머리를 베어 챙기지 마라. 공은 모두의 것으로 셈한다. 앞만 본다.')],
    [4, [come('infantry-1', 'infantry-4')], X('xianyouEast', '남쪽이 탄다. 다음은 우리다. 서쪽과 합쳐라!')],
    [7, [startle('wokou'), weaken(0.86, 'xianyouEast', 'xianyouWest')], T(null, '잠깐 사이에 세 소굴이 모두 탔습니다. 붙잡혔던 남녀 이천 남짓을 구해 냈습니다. 우리 쪽에서는 파총 동자명 등 스물넷이 죽었습니다.')],
  ],
});

// 1564년 2월 4일, 동안의 왕창평.
export const wangcangPing = fight('왕창평의 낮밥', 'wokou', `
  mmm..mmmm..mm
  mm.........mm
  m...........m
  .............
  .............
  ..f......f...
  .............
  .............
  m....f......m
  mm.........mm`, {
  me: [['qijiguang', 6, 9]],
  foe: [['wangcangVan', 6, 4, 1], ['infantry', 4, 4], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 8, 4], ['spear', 6, 5], ['musket', 5, 3], ['musket', 7, 3], ['archer', 3, 3], ['archer', 9, 3], ['spear', 10, 2], ['spear', 2, 2]],
  size: [7, 8], spots: [[5, 9], [7, 9], [6, 8], [4, 9], [8, 9], [4, 8], [7, 8]], choose: XIAN,
  win: 'wangcangVan', bonus: 11,
  turns: [
    [1, [], T(null, '적은 낮밥을 짓다가 우리 군사가 온 것을 알고 사오천이 줄을 서서 기다렸습니다. 우리 군사는 적이 많은 것을 보고 조금 멈칫했습니다.'), G('멈추면 진다. 누구든 먼저 한 걸음만 나가라.')],
    [3, [], T(null, '왕여룡이 칼을 뽑아 앞장 못 서는 대장을 베려 하고 스스로 목을 찌르려 했습니다. 그러자 모두 죽기로 싸웠습니다.')],
    [5, [come('spear-2', 'spear-3', 'archer-1')], X('wangcangVan', '산 위에 한 무리를 남겨 두었다. 저쪽이 지치면 옆구리를 찔러라!')],
    [8, [startle('wokou'), weaken(0.86, 'wangcangVan')], T(null, '산꼭대기까지 쫓아 해가 질 때까지 싸웠습니다. 붙잡혔던 남녀 삼천 남짓을 되찾았습니다.')],
  ],
});

// 2월 16일, 장포의 채비령. 사탕수수밭 아래 솥 바닥 같은 골짜기였다.
export const caipiRidge = fight('채비령의 사탕수수밭', 'wokou', `
  mmmmm...mmmmm
  mmf.......fmm
  mf..ccccc..fm
  m...c...c...m
  m...c...c...m
  mf..cc.cc..fm
  mmf.......fmm
  mmmff...ffmmm
  ..fff.f.fff..
  .............`, {
  me: [['qijiguang', 6, 9]],
  foe: [['caipiChief', 6, 3, 1, 'hold'], ['spotInterpreter', 5, 4, 1, 'guard'], ['infantry', 4, 7], ['infantry', 8, 7], ['infantry', 2, 6], ['infantry', 10, 6], ['spear', 6, 5, 0, 'guard'], ['archer', 5, 5, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['musket', 4, 3, 0, 'hold'], ['spear', 6, 6, 0, 'guard'], ['infantry', 6, 7]],
  size: [7, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [3, 9], [9, 9], [6, 8]], choose: XIAN,
  win: 'caipiChief spotInterpreter',
  turns: [
    [1, [], T(null, '산 위에서 보니 소굴이 솥 바닥에 있는 듯했습니다. 산 아래에는 사탕수수와 가시나무가 우거져 무예를 쓸 수 없었습니다.'), G('긴 창을 놓아라. 여기서는 짧은 칼이다. 나도 벼랑으로 간다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4')], T(null, '사탕수수밭에서 숨은 적이 사방으로 일어났습니다. 장원훈이 홀로 말을 달려 앞장서자, 부하들이 잃을까 두려워 한꺼번에 뛰어들었습니다.')],
    [6, [], X('spotInterpreter', '오늘 밤 장포성 안에서 흰 두건을 쓴 사람들이 문을 열기로 했다. 하룻밤만 더 버텼으면 되었는데!')],
    [8, [startle('wokou'), weaken(0.86, 'caipiChief', 'spotInterpreter')], T(null, '적은 갑옷을 버리고 숲으로 뛰어들었습니다. 초관 이가진 등이 앞장서다 죽었습니다.')],
  ],
});
