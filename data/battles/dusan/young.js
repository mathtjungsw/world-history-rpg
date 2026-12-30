import { CROWN, FIRST, G, J, K, SOUTH, X, come, fight, startle, weaken } from './kit.js';
// 1329~1334년. 아버지와 함께, 아버지에게 맞서, 그리고 혼자
export const banja = fight('짓밟힌 성 니콜라오스 교회', 'bosnia', `
  mm...........mm
  mf...........fm
  ...............
  ....f.....f....
  ...............
  wwww.wwwww.wwww
  ...............
  ...............
  .f...........f.
  ...............
  m.............m`, {
  region: 'highland',
  me: [['dusan', 7, 8], ['mishaDU', 5, 8]],
  foe: [['raidDU', 5, 4, 1], ['bosDU', 7, 1, 2, 'guard'], ['cavalry', 9, 4], ['infantry', 4, 6], ['spear', 10, 3], ['archer', 6, 2], ['infantry', 11, 6]],
  size: [4, 5], spots: [[6, 8], [8, 8], [6, 9], [7, 9], [8, 9]], choose: FIRST,
  win: 'raidDU bosDU',
  turns: [
    [1, [], J(null, '1329년 무렵, 림강 가의 바냐. 보스니아 군대가 주교의 교회인 성 니콜라오스 교회를 짓밟았다. 스물을 갓 넘긴 젊은 왕이 달려왔다. 이 싸움은 연대기가 아니라 그 교회 복음서의 맨 뒤에 적혀 있다.'), X('mishaDU', '도련님, 저 사람들 종까지 떼어 갑니다! 저 무거운 걸 왜요?'), G('팔려고. 무거우면 느리겠군. 가자.')],
    [3, [come('infantry-1', 'infantry-2', 'raidDU')], X('raidDU', '종 든 사람은 빼 주십시오! 저 사람은 지금 싸울 손이 없습니다!')],
    [5, [startle('bosnia'), weaken(0.84, 'raidDU', 'bosDU')], J(null, '젊은 왕은 이 싸움에서 이겼다. 그래도 보스니아의 반은 남쪽 골짜기를 하나씩 차지해 갔다.'), G('종부터 다시 달아라. 우는 사람들이 들을 수 있게.')],
  ],
});
export const velbuzd = fight('정오의 나팔', 'asenid', `
  m.............m
  .f...........f.
  ...............
  ....f.....f....
  ...............
  wwwww.....wwwww
  ...............
  f.............f
  ...............
  .f...........f.
  ...............`, {
  region: 'highland',
  me: [['dusan', 7, 8], ['decanDU', 7, 10], ['palmanDU', 5, 8]],
  foe: [['mihailDU', 7, 1, 3], ['bannerDU', 6, 3, 1], ['cavalry', 12, 3], ['cavalry', 2, 3], ['horsearcher', 11, 6], ['spear', 8, 2], ['infantry', 5, 2], ['archer', 9, 1]],
  size: [5, 6], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: FIRST,
  win: 'mihailDU bannerDU',
  turns: [
    [1, [], K(null, '1330년 7월 28일, 벨부즈드 앞 들판. 칸타쿠제노스가 전하기로는, 싸움을 쉬자는 약속이 있었다. 먹을 것이 떨어진 불가리아군은 들판으로 흩어졌다. 세르비아의 왕은 그것을 보고 군대를 움직였다.'), X('decanDU', '…약속한 날은 내일이었는데.'), G('아버지, 저쪽도 약속한 날에 마을을 털고 있습니다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'bannerDU')], J(null, '정오에 나팔이 울렸다. 번쩍이는 갑옷을 입은 키 큰 용병 기병이 차르의 깃발을 향해 곧장 달렸다.'), X('palmanDU', '젊은 왕께서 우리보다 앞에 계십니다! 품삯은 우리가 받았는데요!')],
    [5, [weaken(0.8, 'mihailDU', 'bannerDU')], J(null, '불가리아군은 줄을 서 보지도 못하고 무너졌다. 차르 미하일은 달아나다 말에서 떨어져 죽었다.'), X('mihailDU', '깃발을 내려라! 깃발이 나를 가리키고 있지 않으냐!')],
  ],
});
export const nerodim = fight('아버지의 집으로 가는 길', 'raska', `
  f...c.....c...f
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ...............
  ...............`, {
  region: 'highland', build: 'timber',
  me: [['dusan', 7, 8], ['bogojeDU', 5, 7]],
  foe: [['nerodDU', 7, 4, 1], ['petricDU', 7, 1, 1, 'guard'], ['cavalry', 11, 4], ['cavalry', 3, 5], ['spear', 6, 3], ['infantry', 8, 3], ['archer', 5, 1]],
  size: [4, 5], spots: [[6, 8], [8, 8], [6, 9], [7, 9], [8, 9]], choose: CROWN,
  win: 'nerodDU petricDU',
  turns: [
    [1, [], J(null, '1331년 8월, 두샨은 작은 군대로 스쿠타리를 떠나 아버지가 머물던 네로디믈랴를 불시에 덮쳤다. 아버지는 겨우 말에 올라 가까운 페트리치성으로 달아났다.'), X('bogojeDU', '문이 열려 있습니다! 저녁상이 그대로입니다! 수프에서 아직 김이 납니다!'), G('…그럼 두 사람 몫이 놓여 있던가?')],
    [3, [come('cavalry-1', 'cavalry-2', 'nerodDU')], X('nerodDU', '젊은 왕님, 어릴 때 제 말에 태워 드렸잖습니까! 이 창으로 어쩌라고요!')],
    [5, [startle('raska'), weaken(0.84, 'nerodDU', 'petricDU')], J(null, '성은 에워싸였고 늙은 왕은 항복했다. 신하들은 두 사람이 화해할 때까지만 가두어 두자고 했다.'), G('화해할 때까지다. 다들 들었지? 화해할 때까지다.')],
  ],
});
export const axios = fight('열쇠를 아는 손님', 'palaiologos', `
  mm..c.....c..mm
  m.............m
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ...............
  ...............`, {
  me: [['dusan', 7, 8], ['syrgiDU', 5, 7]],
  foe: [['gateDU', 7, 1, 2, 'guard'], ['roadDU', 9, 4, 1], ['cavalry', 12, 4], ['cavalry', 3, 5], ['spear', 6, 3], ['infantry', 8, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: SOUTH,
  win: 'gateDU roadDU',
  turns: [
    [1, [], J(null, '1334년, 두샨은 동로마에서 도망 온 장군 시르기안네스와 함께 남쪽으로 내려갔다. 오흐리드, 스트루미차, 카스토리아 같은 성들이 하나씩 넘어왔다.'), X('syrgiDU', '저 성은 동쪽 문 빗장이 헐겁습니다. 제가 고치라고 세 번 편지했는데 아직도 안 고쳤군요.'), G('편지를 안 읽는 나라군. 고맙네, 정말.')],
    [3, [come('cavalry-1', 'cavalry-2', 'roadDU')], X('roadDU', '장군님? 시르기안네스 장군님 아니십니까? …왜 그쪽에 계십니까?')],
    [5, [startle('palaiologos'), weaken(0.84, 'gateDU', 'roadDU')], K(null, '도시들은 황제가 도우러 올 희망이 없다고 여겼다. 두 사람은 모든 군대를 데리고 바르다르강까지 내려가 천막을 쳤다.'), X('syrgiDU', '이제 테살로니키입니다. 거기 빗장은… 튼튼합니다. 제가 고쳤거든요.')],
  ],
});
