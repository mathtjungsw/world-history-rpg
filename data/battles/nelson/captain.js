import { D, G, M, S, X, board, come, fight, sail, startle, weaken } from './kit.js';

// 1797년. 세인트빈센트곶에서 이름을 얻고, 카디스에서 칼로 싸우고, 테네리페에서 오른팔을 잃었다.

// 1797년 2월 14일. 세인트빈센트곶
export const stVincent = sail('세인트빈센트곶, 줄을 벗어난 배', 'spain', `
  ssssssssssssss
  ssssssssssssss
  sssswsssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssswssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 11, theme: 'fog', ships: { cockburnG: 'frigate', hardyT: 'frigate' },
  me: [['nelson', 4, 5], ['collingwoodC', 2, 7]],
  foe: [['geraldinoT', 7, 5, 3], ['winthuysenF', 8, 4, 3], ['cordovaJ', 10, 3, 4, 'guard'], ['liner', 7, 3], ['liner', 8, 6], ['liner', 10, 5, 0, 'guard'], ['liner', 11, 2, 0, 'guard'], ['frigate', 9, 7], ['frigate', 6, 2]],
  size: [5, 7], spots: [[3, 4], [2, 5], [3, 7], [1, 6], [4, 7], [3, 8]], choose: 'troubridgeT millerR saumarezJ berryE cockburnG hardyT hosteW jeffersonM',
  win: 'geraldinoT winthuysenF',
  turns: [
    [1, [], S(null, '1797년 2월 14일 아침 안개. 저비스의 열다섯 척 앞에 에스파냐의 스물일곱 척이 두 무리로 갈라져 있었다. 돌아서는 차례를 지키면 앞무리는 달아나고 만다.'), G('nelson')('줄에서 나간다. 명령은 없었다. 내가 책임진다. 밀러 함장, 배를 돌리시오! 저들의 머리를 막겠소!')],
    [3, [], S(null, '일흔네 문의 캡틴호가 백삼십 문의 산티시마 트리니다드 앞을 가로막았다. 트루브리지의 컬로든호가 곧바로 뒤따라와 거의 한 시간을 둘이 버텼다.')],
    [5, [weaken(0.88, 'geraldinoT', 'winthuysenF')], X('collingwoodC', '넬슨, 자네 돛대가 다 넘어갔구먼! 한 발짝 비켜 보게. 이 배는 내가 좀 두들겨 주지.')],
    [8, [], X(null, '두들겨 맞은 산니콜라스와 산호세가 서로 부딪쳐 엉켰다. 캡틴호는 돛도 키도 잃었다. 넬슨은 뱃머리를 산니콜라스에 들이받게 했다.')],
  ],
});

// 같은 날 오후. 산니콜라스를 건너 산호세로
export const patentBridge = board('산니콜라스를 건너서', 'spain', `
  sssssssssssssss
  cc...m...m...cs
  cc.f.....f...cs
  ss....ss.f...ss
  s.c.........ccs
  sccf..m...f.ccs
  s.c......m.....
  sss..ssssss.sss
  s...f..m...f..s
  ....m....f....s
  sssssssssssssss`, {
  bonus: 14,
  me: [['nelson', 3, 8], ['berryE', 3, 6]],
  foe: [['geraldinoT', 12, 5, 3, 'guard'], ['winthuysenF', 1, 1, 4, 'guard', '산호세호의 함장'], ['musket', 5, 4], ['musket', 8, 5], ['infantry', 6, 6, 0, undefined, '에스파냐 수병'], ['infantry', 10, 6, 0, undefined, '에스파냐 수병'], ['infantry', 8, 4, 0, undefined, '에스파냐 수병'], ['musket', 6, 2, 0, 'guard'], ['musket', 3, 1, 0, 'guard'], ['infantry', 7, 1, 0, undefined, '에스파냐 수병']],
  size: [5, 6], spots: [[2, 8], [4, 8], [5, 8], [3, 9], [6, 9]], choose: 'fearneyW piersonC sykesJ hosteW nisbetJ millerR jeffersonM',
  win: 'geraldinoT winthuysenF',
  turns: [
    [1, [], S(null, '베리가 맨 먼저 적선의 돛대 밧줄로 뛰어올랐다. 69연대의 병사가 뒤쪽 선실의 창을 깨고 들어갔고, 넬슨이 바로 그 뒤를 따랐다.'), G('nelson')('밀러 함장은 배에 남으시오. 이 영광은 내가 먼저요! 선실 문을 부수고 뒷갑판으로 올라갑시다!')],
    [4, [], S(null, '산니콜라스를 거의 빼앗았을 때, 옆에 엉킨 산호세의 뒤쪽 창에서 총알이 쏟아졌다.'), S('nelson', '웨스트민스터 사원이 아니면 승리다! 저 배로 건너가라!')],
    [7, [startle('spain')], S(null, '적의 일급함 갑판에서 넬슨은 장교들의 칼을 하나씩 받았다. 아가멤논 때부터 함께한 피어니가 그 칼들을 장작 묶듯 겨드랑이에 꼈다. 함대는 이 일을 “넬슨의 일급함 건너는 특허 다리”라 불렀다.')],
  ],
});

// 1797년 7월 3일 밤. 카디스
export const cadizBoats = sail('카디스의 밤, 보트 위의 칼', 'spain', `
  ssssssssssss.c
  sssssssssssss.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssssss.
  ssssssssssss.c`, {
  bonus: 8, theme: 'night', ship: 'gunboat', ships: { nelson: 'gunboat' },
  me: [['nelson', 3, 4], ['sykesJ', 2, 4]],
  foe: [['tyrasonM', 8, 4, 4], ['gunboat', 7, 2], ['gunboat', 7, 6], ['gunboat', 9, 3], ['gunboat', 9, 5], ['gunboat', 10, 1], ['gunboat', 10, 7], ['gunboat', 11, 4, 0, 'guard'], ['gunboat', 12, 3, 0, 'guard']],
  size: [4, 6], spots: [[2, 3], [2, 5], [3, 2], [3, 6], [1, 4]], choose: 'fremantleT millerR hosteW nisbetJ fearneyW',
  win: 'tyrasonM',
  turns: [
    [1, [], M(null, '1797년 7월 3일 밤. 카디스를 막던 영국군의 폭격배를 노리고 에스파냐 보트들이 쏟아져 나왔다. 넬슨은 이제 제독이었지만 노잡이 열 명의 보트에 몸소 올랐다.'), G('sykesJ')('제독님, 제발 제 뒤에 계십시오. 저쪽 대장 배는 스물여섯이 노를 젓습니다. 우리는 열셋이고요!')],
    [3, [], D(null, '티라손의 보트가 넬슨의 보트에 옆을 댔다. 칼과 칼이 맞부딪쳤다. 사이크스는 제독에게 떨어지는 칼을 두 번 막고, 막을 수 없게 되자 제 머리를 내밀었다.')],
    [5, [weaken(0.9, 'tyrasonM')], M('nelson', '내 용기가 가장 잘 드러난 때가 있다면, 아마 이 무렵일 것이다.')],
  ],
});

// 1797년 7월 24일 밤에서 25일 새벽. 테네리페의 산타크루스
export const tenerife = fight('산타크루스의 방파제', 'spain', `
  sssssss..ccccf
  sssssss..c..cc
  ssssssss.c...c
  sssssssss....c
  ..........c..c
  .........cc..c
  sssssssss....c
  ssssssss..c..c
  sssssss..cc.cc
  ssssss....cccf`, {
  bonus: 10, theme: 'night',
  me: [['nelson', 1, 4], ['nisbetJ', 0, 5]],
  foe: [['moleCaptain', 8, 4, 4, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['cannon', 9, 2, 0, 'guard'], ['musket', 7, 5, 0], ['musket', 6, 4, 0], ['infantry', 9, 3, 0, undefined, '에스파냐 보병'], ['infantry', 8, 7, 0, undefined, '에스파냐 보병'], ['musket', 10, 4, 0, 'guard'], ['gutierrezA', 11, 5, 3, 'guard']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [3, 5]], choose: 'fremantleT bowenR troubridgeT thompsonTB millerR hoodSam hosteW jeffersonM',
  win: 'moleCaptain',
  turns: [
    [1, [], S(null, '1797년 7월 24일 밤 열한 시. 보물선이 든 산타크루스를 치려고 칠백 명이 보트로 나아갔다. 첫 상륙은 이미 실패했고, 성은 모두 깨어 있었다.'), S('nelson', '내일이면 내 머리에 월계수가 얹히거나 사이프러스가 얹히겠지.'), G('nisbetJ')('배는 스스로 돌보라 하십시오. 오늘 밤은 저도 갑니다, 아버지. 방파제 끝의 포대만 빼앗으면 됩니다!')],
    [3, [], S(null, '종이 울리고 대포 서른 문이 한꺼번에 불을 뿜었다. 칼을 뽑아 들고 방파제에 발을 딛던 넬슨의 오른쪽 팔꿈치를 총알이 부쉈다.')],
    [5, [], X('nisbetJ', '목도리를 풀어라! 팔을 묶어야 한다! 아버지, 칼은 왼손에 드렸습니다. 놓지 마십시오.')],
    [8, [], S(null, '방파제의 대포는 못 쓰게 만들었지만, 성에서 쏟아지는 총알 때문에 아무도 더 나아갈 수 없었다. 보언이 죽었고 폭스호가 구십칠 명과 함께 가라앉았다.')],
  ],
});
