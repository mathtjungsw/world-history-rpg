import { A, FLIGHT, G, L, NIGHT, P, X, come, fight, startle, weaken } from './kit.js';
// 기원전 66~65년. 달을 등진 군대, 돌팔매가 막은 길, 겨울을 난 뒤의 바닷가
// 라이나흐 384쪽. 기병을 따라 로마군이 진영에 닿기 직전 왕이 보병을 이끌었다.
export const rescue = fight('안장 위에는 아무도 없었다', 'rome', `
  mm...ffff....mm
  .ff...ff....ff.
  .ff............
  ....ff.....ff..
  m....f......ffm
  mm...........mm
  ...............
  ff...........ff
  f.............f
  ......f.f......
  mm...........mm`, {
  build: 'timber', name: '폼페이우스',
  me: [['eupator',7,8]],
  foe: [['pompeiusEU',7,1,2,'guard'],['cavalry',7,4,1],['cavalry',9,4],['infantry',3,3],['infantry',11,2],['spear',5,2],['archer',4,1],['archer',10,2]],
  size:[5,7], spots:[[5,8],[6,8],[8,8],[9,8],[5,9],[7,9],[9,9]], choose:NIGHT,
  win:{hold:6},
  turns:[
    [1,[],L(null,'기원전 66년. 로마의 새 지휘관 폼페이우스는 기병을 피해 숲으로 진을 옮겼다. 그가 보낸 작은 부대를 쫓아 들어간 폰토스 기병이 매복에 걸렸다.'),X(null,'파수꾼  “말이 돌아옵니다! 그런데 안장이 다 비었습니다.”'),G('저 말들이 가는 길로 로마군도 올 거다. 보병은 나를 따라 진 앞을 막아라.')],
    [3,[come('infantry-1','infantry-2')],X(null,'보병  “숲에 사람이 남았습니다. 이쪽에선 손짓도 안 보일 텐데요.”'),G('방패를 울려라. 우리 진이 아직 여기 있다고.')],
    [5,[come('spear-1','archer-1')],X(null,'파수꾼  “이번엔 우리 기수입니다. 둘이 한 말에 올라탔습니다!”'),G('두 사람 지나갈 틈을 내라. 그 뒤는 다시 닫아!')],
  ],
});

export const dasteira = fight('그림자에 던진 창', 'rome', `
  mm...........mm
  m...f.....f...m
  ...............
  .f...........f.
  mmm.........mmm
  m.............m
  ...............
  mmm.........mmm
  .f...........f.
  ...............
  mm...........mm`, {
  build: 'timber', name: '폼페이우스',
  me: [['eupator', 7, 6], ['hypsikrateiaEU', 6, 6]],
  foe: [['pompeiusEU', 7, 1, 2, 'guard'], ['tribuneEU', 4, 3, 1], ['infantry', 6, 2], ['infantry', 9, 3], ['spear', 10, 2], ['cavalry', 3, 9], ['cavalry', 11, 9], ['archer', 8, 2]],
  size: [5, 7], spots: [[5, 6], [8, 6], [9, 6], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5]], choose: NIGHT,
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '기원전 66년, 새 장군 폼페이우스는 왕의 언덕을 빙 둘러 막았다. 왕은 마흔닷새를 버틴 뒤 밤에 빠져나왔지만 다시 골짜기에서 따라잡혔다.'), X('hypsikrateiaEU', '일어나십시오. 달이 저쪽 등 뒤에 있습니다. 그림자가 깁니다.'), G('좋은 꿈을 꾸고 있었는데. 순풍에, 바다에, 보스포로스가 보이고…')],
    [3, [come('tribuneEU', 'cavalry-1')], X('tribuneEU', '소리를 질러라! 쇠를 두드려라! 그림자로 이기는 싸움이다!')],
    [5, [come('cavalry-2', 'infantry-1')], P(null, '왕의 병사들은 길게 늘어난 그림자를 사람으로 알고 그쪽으로 창을 던졌다. 왕은 말 탄 팔백 명과 함께 로마군을 뚫고 나갔다.'), G('그림자 말고 사람을 봐! …안 되겠다. 내 등만 보고 따라와. 달려!')],
  ],
});
export const chotene = fight('돌멩이 인사', 'chotene', `
  mmm...fff...mmm
  mm...........mm
  m....m...m....m
  ...............
  mm...........mm
  m.............m
  ....f.....f....
  ...............
  m.............m
  mm...........mm
  mmm.........mmm`, {
  build: 'timber',
  me: [['eupator', 7, 7], ['hypsikrateiaEU', 6, 8]],
  foe: [['choteEU', 7, 1, 2, 'guard'], ['slingEU', 3, 3, 1], ['infantry', 10, 3], ['infantry', 1, 3], ['archer', 6, 2], ['archer', 8, 2], ['spear', 7, 4], ['infantry', 11, 4]],
  size: [5, 7], spots: [[5, 7], [8, 7], [9, 7], [5, 8], [7, 8], [8, 8], [9, 8]], choose: FLIGHT,
  names: { archer: '코테네 돌팔매꾼', infantry: '이베리아 보병', spear: '이베리아 창병' },
  win: 'choteEU slingEU',
  turns: [
    [1, [], A(null, '사위 티그라네스는 장인의 목에 상금을 걸었다. 왕은 유프라테스강의 시작을 지나 북쪽 산길로 들어섰다. 코테네와 이베리아 사람들이 화살과 돌로 길을 막았다.'), X('hypsikrateiaEU', '저 돌은 환영입니까, 거절입니까?'), G('내가 저 말을 좀 아는데, 거절이야. 아주 예의 바른 거절. …또 온다!')],
    [3, [come('slingEU', 'infantry-1')], X('slingEU', '백 탈란톤짜리 할아버지다! 살살 맞혀라! 흠집 나면 값 떨어진다!')],
    [5, [startle('chotene'), weaken(0.82, 'choteEU', 'slingEU')], A(null, '왕은 그들을 물리치고 압사로스강으로 나아갔다. 그리고 디오스쿠리아스에서 겨울을 났다.'), G('나는 상금보다 비싸. 다들 잘 따라왔지? 세어 봐. 한 명씩.')],
  ],
});
export const korax = fight('두 번째 겨울 바닷가', 'achaioi', `
  mmmmffmmmffmmmm
  mm...........mm
  m...f.....f...m
  ...............
  mmm.........mmm
  mm...........mm
  ...............
  ....f.....f....
  ...............
  s.............s
  sss.........sss`, {
  build: 'timber',
  me: [['eupator', 7, 7], ['bituitosEU', 5, 7]],
  foe: [['kerkeEU', 7, 1, 2, 'guard'], ['boatEU', 4, 3, 1], ['infantry', 6, 3], ['infantry', 9, 3], ['infantry', 3, 2], ['infantry', 11, 2], ['archer', 6, 2], ['archer', 8, 2]],
  size: [5, 7], spots: [[6, 7], [8, 7], [9, 7], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8]], choose: FLIGHT,
  win: 'kerkeEU boatEU',
  turns: [
    [1, [], A(null, '기원전 65년, 왕은 캅카스와 바다 사이의 길을 걸어 보스포로스로 갔다. 헤니오코이는 그를 반겼지만, 열다섯 해 전의 아카이아이가 또 길을 막았다.'), X('bituitosEU', '지난번에는 여기서 셋 가운데 둘이 못 돌아왔다고 들었습니다.'), G('그래서 이번엔 눈이 녹고 왔어. 사람은 배운다. 느려서 그렇지.')],
    [3, [come('boatEU', 'infantry-1')], X('boatEU', '작은 배를 숲에 숨겨 놨지! 어디 숨겼는지는… 어, 어디였지?')],
    [5, [startle('achaioi'), weaken(0.82, 'kerkeEU', 'boatEU')], A(null, '왕은 아카이아이를 쫓아 보내고 마이오티스 호숫가에 닿았다. 아무도 지나간 적 없는 길이라고들 했다.'), G('다 왔다. 진짜로 다 왔어. …누가 좀 물어봐 줘. 밥 먹었냐고.')],
  ],
});
