import { G, J, K, O, TSAR, X, come, fight, startle, weaken } from './kit.js';
// 1350~1354년. 서쪽 끝과 남쪽 끝과 북쪽 끝
export const novi = fight('강어귀의 새 성', 'bosnia', `
  mm..c.....c..mm
  m.............m
  cccc.ccccc.cccc
  ...............
  ...............
  f.............f
  ...............
  wwww.......wwww
  wwwww.....wwwww
  ...............
  ...............`, {
  build: 'west', region: 'highland',
  me: [['dusan', 7, 9], ['vojihnaDU', 5, 9]],
  foe: [['kotroDU', 7, 4, 3], ['noviDU', 7, 1, 2, 'guard'], ['cavalry', 3, 4], ['cavalry', 11, 4], ['spear', 6, 3], ['infantry', 8, 3], ['infantry', 10, 6], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[6, 9], [8, 9], [9, 9], [6, 10], [7, 10], [8, 10], [5, 10]], choose: TSAR,
  win: 'kotroDU noviDU',
  turns: [
    [1, [], J(null, '1350년 10월, 차르는 큰 군대를 이끌고 보스니아로 갔다. 할아버지 때 잃은 훔 땅을 되찾으려 했다. 네레트바강 어귀에는 반 스테판이 새로 지은 성 노비가 있었다.'), X('vojihnaDU', '이름이 “새 성”이랍니다. 우리가 얻으면 뭐라고 부릅니까?'), G('…헌 새 성.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1')], O(null, '반은 큰 나무를 베어 길을 막고 산을 옮겨 다녔다. 제 신하들이 차르와 몰래 통하는 줄 알고 한곳에서 자지 않았다.'), X('kotroDU', '오늘 밤 내가 어디서 자는지는 아무한테도 말하지 마라. 너한테도 말하지 않겠다.')],
    [5, [startle('bosnia'), weaken(0.82, 'kotroDU', 'noviDU')], J(null, '노비가 떨어졌다. 차르의 군대는 바닷가를 따라 체티나강 쪽으로 나아갔다. 그때 남쪽에서 급한 소식이 왔다.'), G('칸타쿠제노스가? …보덴을? 말을 돌려라. 전부!')],
  ],
});
export const edessa = fight('한겨울의 사다리', 'palaiologos', `
  ff..c.....c..ff
  ...............
  .....ccccc.....
  cccc.ccccc.cccc
  ...............
  ...............
  ww...........ww
  www.........www
  ...............
  .f...........f.
  ...............`, {
  me: [['dusan', 7, 8], ['sasDU', 5, 8]],
  foe: [['lyzikDU', 7, 4, 3], ['makroDU', 7, 1, 2, 'guard'], ['cavalry', 3, 5], ['cavalry', 11, 5], ['spear', 5, 4], ['spear', 9, 4], ['archer', 5, 1], ['infantry', 9, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [5, 9]], choose: TSAR,
  names: { infantry: '콘스탄티노폴리스에서 온 보병' },
  win: 'lyzikDU makroDU',
  turns: [
    [1, [], K(null, '1351년 1월. 테살로니키 앞에서 칼을 뽑지 않고 돌아선 차르는 바르다르강을 건너 보덴으로 갔다. 석 달 전에 잃은 도시였다. 성안의 몇 사람이 신호를 보내기로 되어 있었다.'), X('sasDU', '사다리를 넉넉히 짰습니다, 폐하. 광부는 내려가는 사다리만 만들어 봐서, 거꾸로 세웠습니다.'), G('…올라가 보고 말하지.')],
    [3, [come('spear-1', 'spear-2', 'lyzikDU')], K(null, '장군 리지코스는 넘어온 군대를 보고 막으러 달려 나왔다. 성벽은 벌써 말이 지나갈 만큼 헐려 있었다.'), X('lyzikDU', '성벽이 왜 없지? 아침에는 있었는데!')],
    [5, [startle('palaiologos'), weaken(0.82, 'lyzikDU', 'makroDU')], K(null, '리지코스는 허벅지를 다쳐 안쪽 성으로 물러났고, 지키던 사람들은 목숨을 약속받고 무기를 내려놓았다.'), G('약속은 지킨다. 무기만 두고 가게 해라. …리지코스는 남겨.')],
  ],
});
export const rudnik = fight('나무로 막은 길', 'anjou', `
  ff.f..f.f..f.ff
  f.............f
  ...f.......f...
  .f.....f.....f.
  ...............
  ff...........ff
  ...f.......f...
  ...............
  .f...........f.
  f.............f
  ff...........ff`, {
  region: 'forest',
  me: [['dusan', 7, 8], ['gjurasDU', 5, 7]],
  foe: [['lajosDU', 7, 0, 4], ['baitDU', 9, 3, 1], ['cavalry', 4, 3], ['cavalry', 10, 4], ['cavalry', 5, 1], ['horsearcher', 2, 4], ['horsearcher', 12, 4], ['infantry', 8, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[6, 7], [8, 7], [9, 7], [6, 8], [8, 8], [9, 8], [7, 9]], choose: TSAR,
  win: { hold: 7 },
  turns: [
    [1, [], J(null, '1354년 여름, 헝가리 왕 러요시 1세가 베오그라드로 군대를 이끌고 왔다. 차르는 루드니크산 아래에 진을 쳤다.'), O(null, '차르는 숲의 아주 큰 나무들을 베어 길마다 가로놓고 지키게 했다.'), X('gjurasDU', '길을 다 막았습니다, 폐하! …그런데 우리 밥 수레도 못 들어옵니다.'), G('…한 군데만 열어라. 냄새나는 쪽으로.')],
    [3, [come('cavalry-1', 'cavalry-2', 'baitDU')], O(null, '세르비아군이 흩어진 헝가리군을 덮쳐 말 오백 마리를 빼앗았다. 그러자 헝가리군은 목동에게 말을 맡겨 풀어 놓고 숲에 숨었다.'), X('baitDU', '저쪽은 말을 보면 못 참는다! 제일 예쁜 말을 앞에 세워라!')],
    [5, [come('lajosDU', 'horsearcher-1', 'horsearcher-2')], O(null, '두 번째로 말을 끌러 간 사람들은 숨은 군대를 만났다. 이름난 귀족이 여럿 쓰러졌다. 그 뒤로 세르비아군은 숲에서 나오지 않았다.'), G('쫓지 마라! 말은 됐다! 사람이나 데려와!')],
  ],
});
