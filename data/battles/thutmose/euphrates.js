import { A, G, H, M, X, come, fight, startle, weaken } from './kit.js';

// 재위 33년, 여덟 번째 원정과 35년의 싸움. 오론테스강에서 유프라테스강까지

// 33년. 오론테스강 가 절벽의 성
export const senzar = fight('절벽 위의 센자르', 'canaan', `
  ..f...rr......
  .....rr..f....
  ....rr..mmmm..
  ..f.r..mcccm..
  ....r...c.cm..
  ........c.....
  ....r...c.cm..
  .f..rr.mcccm..
  .....rr.mmmm.f
  ..f...rr......`, {
  theme: undefined,
  me: [['thutmose', 1, 5], ['amenemheb', 3, 5]],
  foe: [['senzarChief', 9, 5, 6, 'guard'], ['infantry', 7, 5, 0, 'advance'], ['spear', 6, 4, 0, 'advance'], ['spear', 6, 6, 0, 'advance'], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 8, 5], ['chariot', 13, 5, 0, 'advance'], ['chariot', 13, 4]],
  name: '센자르',
  size: [5, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 4]], choose: 'pekhsukher nehiK thutyG yamunedjeh minmoseB amenmoseC nebamunD montuiywy dediM intefH',
  win: 'senzarChief', bonus: 12,
  turns: [
    [1, [], M('amenemheb', '센자르 땅에서 왕의 승리를 보았습니다. 나는 왕의 앞에서 맞붙어 싸웠습니다.'), G('amenemheb')('강을 건널 곳은 가운데 얕은 자리 하나입니다. 거기만 지나면 절벽 사이로 문이 보입니다.')],
    [4, [come('infantry-2', 'chariot-1', 'chariot-2')], X('senzarChief', '카데시가 무너졌다고 우리까지 문을 열 줄 아느냐!')],
    [7, [startle('canaan'), weaken(0.86, 'senzarChief')], H(null, '카데시의 북쪽, 오론테스강을 따라 올라가는 길이 열렸다. 이제 나하린까지 막을 성이 없었다.')],
  ],
});

// 알레포 서쪽의 언덕
export const hillOfWan = fight('완의 언덕', 'mitanni', `
  ...f......f...
  ........mm....
  ..f....m..m...
  ......m....m.f
  .....m......m.
  .............f
  ..f..m......m.
  ......m....m..
  .......m..m...
  .f......mm..f.`, {
  me: [['thutmose', 1, 5], ['amenemheb', 3, 5]],
  foe: [['aleppoKing', 10, 5, 6, 'guard'], ['wanCaptain', 7, 5, 4, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['spear', 6, 4], ['spear', 6, 6], ['chariot', 9, 4], ['chariot', 9, 6], ['infantry', 8, 5], ['chariot', 5, 1, 0, 'advance'], ['infantry', 5, 8, 0, 'advance']],
  name: '알레포',
  size: [5, 7], spots: [[2, 5], [2, 4], [2, 7], [3, 4], [3, 6], [1, 4]], choose: 'yamunedjeh pekhsukher nehiK thutyG minmoseB amenmoseC nebamunD dediM tjaneni',
  win: 'aleppoKing',
  turns: [
    [1, [], M('amenemheb', '알레포 땅 서쪽, 완의 언덕 위 땅에서 다시 싸웠습니다. 아시아인 열셋을 산 채로 붙잡고, 금을 박은 청동 창 열세 자루를 얻었습니다.'), G('amenemheb')('언덕이 둥근 벽처럼 둘러섰습니다. 전차가 오를 길은 서쪽과 동쪽 두 곳뿐입니다.')],
    [3, [come('chariot-3', 'infantry-2')], X('wanCaptain', '올라올 테면 와 보아라. 내려갈 때는 굴러서 갈 것이다!')],
    [6, [weaken(0.86, 'wanCaptain', 'spear-1', 'spear-2')], X('amenemheb', '왕께서 보고 계신다! 앞으로!')],
    [9, [startle('mitanni'), weaken(0.84, 'aleppoKing')], H(null, '나하린의 군대는 왕이 나아갈 때마다 물러섰다. 큰 싸움은 강가에서 기다리고 있었다.')],
  ],
});

// 유프라테스강 가. 미탄니 왕과 마주친 날
export const carchemish = fight('카르케미시, 산염소 떼처럼', 'mitanni', `
  ..f........rr.
  ....f...f...rr
  .............r
  ..f......ccc.r
  .........c.c.r
  ...........c.r
  .........c.c.r
  ..f......ccc.r
  .............r
  ....f...f...rr
  ..f........rr.`, {
  me: [['thutmose', 1, 5], ['amenemheb', 2, 4], ['yamunedjeh', 2, 6]],
  foe: [['mitanniKing', 8, 5, 7, 'guard'], ['carchemishKing', 10, 5, 4, 'guard'], ['mitanniCharioteer', 7, 3, 4, 'advance'], ['chariot', 6, 4, 0, 'advance'], ['chariot', 6, 6, 0, 'advance'], ['chariot', 7, 8, 0, 'advance'], ['spear', 7, 5], ['archer', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 7], ['chariot', 7, 1]],
  size: [6, 8], spots: [[2, 5], [1, 4], [1, 6], [3, 4], [3, 6], [1, 3]], choose: 'pekhsukher nehiK thutyG minmoseB nebamunC amenmoseC nebamunD dediM tjaneni montuiywy',
  win: 'mitanniKing', bonus: 14,
  turns: [
    [1, [], A(null, '재위 33년. 왕은 나하린 땅에 이르러 저 비참한 적을 쫓았다. 적은 뒤를 돌아보지 못하고 산염소 떼처럼 달아났다.'), G('amenemheb')('저 보랏빛 깃이 미탄니의 왕입니다. 전차가 많으니 창병을 앞에 세워 막고, 옆에서 치십시오.')],
    [4, [come('chariot-4', 'infantry-1', 'infantry-2')], X('mitanniKing', '강 하나를 사이에 두고 너의 할아비가 돌을 세우고 갔다. 너도 돌이나 세우고 돌아가라.')],
    [7, [weaken(0.86, 'mitanniCharioteer', 'chariot-1', 'chariot-2')], M('amenemheb', '나는 카르케미시에서 싸워 산 사람 몇을 붙잡았습니다. 그들을 손에 붙든 채 나하린의 강물을 건너, 나의 주인 앞에 세웠습니다.')],
    [10, [startle('mitanni'), weaken(0.82, 'mitanniKing')], H(null, '왕은 그토록 오래 별러 온 적의 왕과 마침내 마주쳤고, 그의 군대를 흩어 버렸다.')],
  ],
});

// 돌아오는 길의 늪. 코끼리 백스무 마리
export const niy = fight('니이의 코끼리', 'herd', `
  rrr...f.....rr
  .rrr.......rrr
  ..f..........r
  .......f......
  .........f..f.
  ..............
  .f....f....f..
  ...........r..
  rr...f....rrr.
  rrrr.....rrrrr`, {
  theme: undefined,
  names: { elephant: '들코끼리' },
  me: [['thutmose', 1, 5], ['amenemheb', 3, 6]],
  foe: [['niyElephant', 10, 5, 7, 'guard'], ['elephant', 8, 3, 0, 'advance'], ['elephant', 8, 6, 0, 'advance'], ['elephant', 9, 2], ['elephant', 11, 3], ['elephant', 9, 7], ['elephant', 11, 5], ['elephant', 12, 5], ['elephant', 7, 1]],
  size: [5, 7], spots: [[2, 4], [2, 5], [2, 6], [3, 4], [3, 5], [1, 4]], choose: 'nehiK dediM nebamunC pekhsukher intefH thutyG yamunedjeh minmoseB nebamunD',
  win: 'niyElephant', bonus: 12,
  turns: [
    [1, [], M('amenemheb', '두 땅의 주인께서 니이에서 하신 놀라운 일을 또 보았습니다. 왕은 엄니를 얻으려고 코끼리 백스무 마리를 사냥하셨습니다.'), G('amenemheb')('코끼리는 화살에 약하지만 돌진하면 창도 부러집니다. 활 든 사람을 앞세우고 흩어져 서십시오.')],
    [4, [come('elephant-3', 'elephant-4', 'elephant-5')], X(null, '무리에서 가장 큰 것이 귀를 펴고 울었다. 늪의 새들이 한꺼번에 날아올랐다.')],
    [6, [{ type: 'order', units: ['niyElephant'], ai: 'advance' }], M('amenemheb', '그 가운데 가장 큰 것이 왕에게 덤벼들었습니다. 나는 왕의 앞에서, 살아 있는 그것의 손을 베었습니다. 두 바위 사이 물속에 선 채로.')],
    [8, [weaken(0.8, 'niyElephant'), startle('herd')], X('amenemheb', '이집트에는 이런 짐승의 코를 이르는 말이 없어, 무덤 벽에 그저 “손”이라 적게 하였소.')],
  ],
});

// 35년, 열 번째 원정. 땅끝에서 모인 사람들
export const arayna = fight('서로 엎어지며, 아라이나', 'mitanni', `
  .f......f...f.
  ....f.........
  .........ccc..
  ..f......c.c..
  ..............
  .........c.c.f
  ..f......ccc..
  .....f........
  ..........f...
  .f....f......f`, {
  me: [['thutmose', 1, 4], ['amenemheb', 2, 5]],
  foe: [['naharinChief', 8, 4, 6, 'guard'], ['tikhsiChief', 6, 7, 4, 'advance'], ['aleppoKing', 7, 1, 4, 'advance'], ['chariot', 6, 3, 0, 'advance'], ['chariot', 6, 5, 0, 'advance'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 7, 3], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['chariot', 11, 4], ['infantry', 8, 7]],
  names: { infantry: '나하린 보병', spear: '나하린 창병', archer: '나하린 궁병', chariot: '나하린 전차' }, name: '나하린 연합',
  size: [6, 8], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [3, 4], [3, 5], [2, 1]], choose: 'pekhsukher nehiK thutyG yamunedjeh intefH minmoseB amenmoseC nebamunD dediM montuiywy',
  win: 'naharinChief', bonus: 13,
  turns: [
    [1, [], A(null, '재위 35년. 왕이 아라이나에 이르자, 나하린의 저 적은 말과 사람을 땅끝에서부터 모아 두었다. 그들은 셀 수 없이 많았고, 왕과 싸우려 하였다.'), G('amenemheb')('두 해 전과 다릅니다. 이번에는 먼저 덤벼 옵니다. 자리를 지키다가 앞이 무너질 때 나가십시오.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], X('naharinChief', '비석을 뽑아 강에 던져라! 이집트 사람은 다시는 이곳에 서지 못한다!')],
    [6, [weaken(0.86, 'tikhsiChief', 'aleppoKing')], M('amenemheb', '티크시 땅 메리우의 도시에서 다시 왕의 승리를 보았습니다. 왕의 앞에서 맞붙어 세 사람을 산 채로 붙잡았습니다.')],
    [9, [startle('mitanni'), weaken(0.82, 'naharinChief')], A(null, '그들은 왕 앞에서 서로의 몸 위로 엎어지며 달아났다. 말 백여든 마리와 전차 예순 대가 남았다.')],
  ],
});
