import { C, G, H, N, P, X, come, fight, startle, weaken } from './kit.js';

// 기원전 550년 무렵. 메디아에 맞선 페르시아의 봉기. 히르바의 싸움은 니콜라오스가, 하르파고스의 배반은 헤로도토스가 전한다.

// 처음 무기를 든 산골 마을. 뒤쫓아 온 메디아의 기병
export const hyrba = fight('히르바의 삼백 기병', 'media', `
  mmff....ffmmm
  mf........fmm
  f..........fm
  ....f........
  .............
  ......f......
  ...f.......f.
  f...........f
  mf...f....ffm
  mmff.....fmmm`, {
  me: [['cyrus', 2, 4], ['oebaras', 3, 5]],
  foe: [['mediaRider', 10, 4, 2, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['cavalry', 9, 7], ['horsearcher', 10, 3, 0, 'guard'], ['horsearcher', 10, 6, 0, 'guard']],
  size: [4, 5], spots: [[2, 3], [2, 6], [4, 4], [1, 5]], choose: 'cambysesI hystaspes spaco pharnaspes',
  win: 'mediaRider',
  turns: [
    [1, [], N(null, '아스티아게스는 떠난 키루스를 도로 데려오라며 기병 삼백을 보냈다. 키루스와 오이바라스는 히르바의 마을 사람들에게 무기를 들게 했다.'), X('oebaras', '왕자님, 우리 군대가 생겼습니다. 낫을 든 사람이 칼을 든 사람보다 좀 많긴 합니다만.'), G('적은 말을 탔다. 숲과 산기슭에 기대어 맞이하고, 앞장선 대장을 노려라.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('mediaRider', '임금의 술 시중을 들던 자가 무슨 군대냐! 묶어서 끌고 가자!')],
    [5, [come('mediaRider')], X('cyrus', '가서 할아버지께 전해라. 부르시는 것보다 빨리 찾아뵙겠다고.')],
    [7, [weaken(0.88, 'mediaRider')], N(null, '삼백 기병은 크게 지고 돌아갔다. 페르시아가 메디아에 처음으로 이긴 싸움이었다.')],
  ],
});

// 하르파고스가 이끈 메디아의 대군. 절반은 싸우고 절반은 건너온다
export const harpagosHost = fight('하르파고스의 군대', 'media', `
  ff......f...ff
  f............f
  ....f.........
  ..........f...
  ..............
  ..............
  ...f......f...
  .......f......
  f............f
  ff....f.....ff`, {
  me: [['cyrus', 1, 5], ['oebaras', 2, 4], ['cambysesI', 2, 6]],
  foe: [['artembares', 11, 4, 3, 'hold'], ['spitamas', 10, 6, 2], ['cavalry', 9, 2], ['cavalry', 9, 7], ['infantry', 8, 4], ['infantry', 8, 6], ['archer', 10, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard']],
  size: [5, 6], spots: [[3, 5], [3, 3], [3, 7], [1, 3]], choose: 'hystaspes pharnaspes spaco tabalos',
  win: 'artembares',
  turns: [
    [1, [], H(null, '아스티아게스는 신들에게 눈이 가려진 듯, 하르파고스에게 한 일을 잊고 그를 대장으로 삼았다.'), X('cyrus', '하르파고스의 깃발이 보인다. 약속을 지킬 사람인지, 이제 알게 되겠지.'), G('편지를 모르는 부대는 끝까지 싸울 것이다. 창병과 숲으로 기병을 막으며 차례로 물리쳐라.')],
    [3, [startle('media')], H(null, '싸움이 시작되자 뜻을 나누지 않은 이들만 싸웠다. 많은 부대가 페르시아 쪽으로 넘어왔고, 더 많은 부대가 일부러 등을 돌렸다.'), X('artembares', '어디로 가느냐! 돌아서라! 저자는 소몰이의 아들이다!')],
    [5, [come('artembares', 'archer-1', 'archer-2')], X('cyrus', '아르템바레스! 아드님은 잘 지내시오? 그때는 매가 좀 셌소.')],
    [7, [weaken(0.88, 'artembares', 'spitamas')], X('artembares', '그 아이의 말을 듣지 않은 것이 내 아들만은 아니었구나…….')],
  ],
});

// 파사르가다이의 산비탈. 달아나던 군사를 돌려세운 여자들
export const pasargadaeHill = fight('파사르가다이의 언덕', 'media', `
  mmmff...f....f
  mmf...........
  mf...f......f.
  f......f......
  ....f.........
  ..............
  f...f....f....
  mf..........f.
  mmf....f......
  mmmff......fff`, {
  me: [['cyrus', 2, 4], ['oebaras', 3, 5]],
  foe: [['astyages', 12, 5, 3, 'hold'], ['spitamas', 10, 3, 2], ['dreamMagus', 12, 4, 1, 'hold'], ['chariot', 10, 5], ['cavalry', 9, 2], ['cavalry', 9, 7], ['spear', 8, 5], ['archer', 11, 7, 0, 'guard']],
  size: [5, 7], spots: [[2, 5], [4, 5], [3, 3], [2, 3], [1, 5]], choose: 'harpagos hystaspes cambysesI pharnaspes spaco tabalos artabazos',
  win: 'astyages',
  turns: [
    [1, [], H(null, '아스티아게스는 성에 남은 메디아 사람을 젊은이와 늙은이까지 모두 무장시켜 몸소 이끌고 나왔다.'), X('astyages', '그래도 키루스만은 벌을 피하지 못한다!'), G('임금의 전차는 숲과 산에 들어오지 못한다. 비탈을 등지고 버티다 내려쳐라.')],
    [3, [come('chariot-1', 'archer-1')], P(null, '밀린 페르시아 군사들이 가족이 있는 파사르가다이로 달아나자, 여자들이 길을 막고 꾸짖었다. 부끄러워진 군사들이 되돌아섰다.'), X('mandane', '어디까지 달아날 셈이냐? 이 뒤에는 우리밖에 없다!')],
    [5, [come('astyages', 'dreamMagus')], X('cyrus', '할아버지, 돌아가십시오. 꿈은 벌써 이루어졌습니다.')],
    [7, [startle('media')], C(null, '크테시아스는 두 사람이 핏줄로 이어지지 않았다고 적었다. 그의 책에서 아스티아게스는 엑바타나의 궁 안에 숨었다가 스스로 나왔다.')],
    [9, [weaken(0.88, 'astyages')], X('astyages', '내 딸이 낳은 포도나무가, 정말로 온 아시아를 덮는구나.')],
  ],
});
