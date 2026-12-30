import { FIELD, G, LAST, P, R, X, come, fight, startle, weaken } from './kit.js';
// 1278년. 드로젠도르프와 모라바강
export const drosen = fight('열엿새', 'rudolf', `
  ff...c...c...ff
  f.............f
  cccc.ccccc.cccc
  ...............
  .f...........f.
  drrddddBddddrrd
  ...............
  ...............
  .f...........f.
  ...............
  ff...........ff`, {
  region: 'highland',
  me: [['ottokar', 7, 8], ['mikulOT', 6, 8]],
  foe: [['maisOT', 7, 1, 2, 'guard'], ['drosOT', 4, 3, 1], ['cavalry', 10, 4], ['spear', 6, 3], ['spear', 10, 3], ['infantry', 8, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [3, 5], spots: [[5, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: LAST,
  names: { cavalry: '마이사우의 기병', infantry: '드로젠도르프의 시민', horsearcher: '쿠만 궁기병' },
  win: 'drosOT maisOT',
  turns: [
    [1, [], R(null, '1278년 7월. 왕은 북쪽에서 올 군대를 기다리며 작은 도시 드로젠도르프를 에워쌌다. 힘들이지 않고 얻을 줄 알았다.'), X('mikulOT', '아버지, 저쪽 대장은 원래 우리 대장의 아들뻘입니다. 서로 이름을 압니다.'), G('그래서 어렵다. 이름을 아는 사람은 등을 안 보여.')],
    [3, [come('cavalry-1', 'drosOT')], X('maisOT', '여기는 작습니다, 폐하! 그런데 하루면 될 줄 아셨지요? 오늘이 며칠째입니까!')],
    [5, [startle('rudolf'), weaken(0.82, 'drosOT', 'maisOT')], R(null, '마이사우의 슈테판은 열엿새를 버티고 8월 4일 무렵에야 도시를 내주었다. 왕은 다시 라에서 열이틀을 썼다. 그사이 루돌프는 헝가리군과 만날 시간을 얻었다.'), G('열엿새라. …성은 얻었는데, 그 열엿새는 누가 가져갔지?')],
  ],
});
export const durnkrut = fight('프라하, 프라하', 'rudolf', `
  ff...........rd
  .............dd
  ...............
  f.............d
  ..............d
  ............rrd
  ..............d
  ..............d
  f............dd
  .............rd
  ff...........dd`, {
  me: [['ottokar', 7, 2], ['mikulOT', 6, 2]],
  foe: [['rudoOT', 7, 10, 2, 'guard'], ['csakOT', 4, 7, 1], ['haslOT', 8, 8, 1], ['hohenOT', 9, 10, 1, 'guard'], ['kapeOT', 1, 9, 2, 'guard'], ['horsearcher', 3, 6], ['horsearcher', 10, 6], ['horsearcher', 12, 7], ['cavalry', 6, 8], ['cavalry', 10, 8], ['infantry', 7, 9]],
  size: [4, 6], spots: [[5, 2], [8, 2], [9, 2], [6, 1], [7, 1], [8, 1], [5, 1]], choose: FIELD,
  names: { horsearcher: '쿠만 궁기병', cavalry: '오스트리아 기사' },
  win: { hold: 8 },
  turns: [
    [1, [], R(null, '1278년 8월 26일 금요일, 맑고 더운 날. 아홉 시쯤 헝가리의 활기병이 먼저 달려왔다. 보헤미아군은 초록 십자를 달고 “프라하, 프라하”를 외쳤다. 맞은편의 말은 “로마”와 “그리스도”였다.'), X('mikulOT', '아버지, 해가 높습니다. 투구 안이 솥 같습니다.'), G('물은 마셨나? 말은? …그럼 됐다. 같이 가자.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'csakOT', 'haslOT')], R(null, '왕은 철갑 기병으로 오스트리아 사람들을 밀어냈다. 한 기사가 루돌프의 말을 쓰러뜨렸다. 루돌프는 개울가에 떨어졌다가 겨우 구해졌다.'), X('haslOT', '이 늙은이가 깃발을 든다! 백 살이라도 든다!')],
    [5, [come('kapeOT', 'cavalry-1', 'cavalry-2')], R(null, '숨어 있던 무거운 기병 쉰에서 예순 명이 옆에서 들이쳤다. 카펠렌의 울리히는 기사답지 않은 일이라며 미리 여러 사람에게 사과하고 다녔다고 한다.'), X('kapeOT', '미안하오! 정말 미안하오! 명령이라서 옆으로 왔소!')],
    [7, [come('rudoOT', 'hohenOT')], P(null, '뒤를 맡은 밀로타의 부대가 떠났다. 달아나자는 말에도 왕은 남은 몇 사람과 앞으로 나아갔다.'), G('갈 사람은 가라. 나무라지 않는다. …나는 저 앞에 볼일이 있다.')],
  ],
});
