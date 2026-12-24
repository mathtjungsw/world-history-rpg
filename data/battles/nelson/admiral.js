import { B, D, G, M, S, X, board, come, sail, startle, weaken } from './kit.js';

// 1798년부터 1805년까지. 나일강 어귀에서 트라팔가르까지.

// 1798년 8월 1일 해 질 녘. 아부키르만
export const nileVan = sail('아부키르만, 해 질 녘의 닻', 'france', `
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssssmmm
  ssssssssssssm.
  sssssssssssss.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 11, ships: { thompsonTB: 'frigate' },
  me: [['nelson', 3, 4], ['foleyT', 4, 3]],
  foe: [['blanquetA', 11, 8, 4, 'guard'], ['liner', 8, 3, 0, 'guard', '게리에호'], ['liner', 9, 4, 0, 'guard', '콩케랑호'], ['liner', 9, 5, 0, 'guard', '스파르시아트호'], ['liner', 10, 6, 0, 'guard', '아킬롱호'], ['liner', 11, 7, 0, 'guard', '푀플수브랭호'], ['frigate', 11, 5, 0, 'guard'], ['gunboat', 7, 5], ['gunboat', 7, 2]],
  size: [6, 7], spots: [[2, 4], [3, 3], [3, 5], [2, 5], [4, 5], [2, 3]], choose: 'hoodSam saumarezJ millerR berryE louisT ballA troubridgeT thompsonTB jeffersonM',
  win: 'blanquetA',
  turns: [
    [1, [], S(null, '1798년 8월 1일 저녁. 두 달을 찾아 헤맨 프랑스 함대가 아부키르만에 닻을 내리고 한 줄로 늘어서 있었다. 곧 해가 진다. 이 바다를 그린 제대로 된 해도도 없다.'), S('nelson', '성공한다면? “만일”은 없소. 반드시 이깁니다. 살아남아 이야기를 전할 사람이 누구인지는 다른 문제요.'), G('foleyT')('닻 하나로 선 배는 빙글 돌 자리가 있어야 합니다. 저들이 돌 수 있다면, 뭍과 저 배들 사이로 우리도 지나갈 수 있습니다!')],
    [3, [weaken(0.88, 'liner-1', 'liner-2')], X(null, '골리앗호가 줄의 머리를 돌아 뭍 쪽으로 들어갔다. 프랑스군은 그쪽 대포를 쏠 준비를 하지 않았다. 포문 앞에 짐짝이 쌓여 있었다.')],
    [6, [weaken(0.88, 'liner-3', 'liner-4', 'liner-5')], S(null, '앞의 두 척은 십오 분 만에 돛대를 잃었다. 뱅가드호의 넬슨은 바다 쪽에 닻을 내렸다. 프랑스의 배들은 양쪽에서 한꺼번에 맞았다.')],
  ],
});

// 같은 날 밤. 오리앙
export const orientFire = sail('불타는 오리앙', 'france', `
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssssmss
  ssssssssssmmms
  sssssssssmm..m
  ssssssssmm...m`, {
  bonus: 11, theme: 'night', ships: { thompsonTB: 'frigate' },
  me: [['nelson', 3, 2], ['hallowellB', 3, 5]],
  foe: [['brueysF', 8, 3, 5, 'guard'], ['casabiancaL', 9, 4, 3, 'guard'], ['petitThouars', 10, 5, 4, 'guard'], ['liner', 7, 2, 0, 'guard', '프랑클랭호'], ['liner', 11, 4, 0, 'guard', '외뢰호'], ['liner', 12, 5, 0, 'guard', '메르퀴르호'], ['frigate', 10, 2], ['gunboat', 7, 5], ['gunboat', 8, 6]],
  size: [6, 7], spots: [[2, 2], [2, 3], [4, 4], [2, 5], [4, 1], [3, 6]], choose: 'ballA hoodSam louisT saumarezJ millerR berryE foleyT thompsonTB jeffersonM',
  win: 'brueysF casabiancaL',
  turns: [
    [1, [], S(null, '밤 여덟 시가 넘어, 쇳조각이 넬슨의 이마를 찢었다. 살가죽이 성한 눈을 덮어 아무것도 보이지 않았다. 의사가 달려오자 그가 말했다.'), S('nelson', '아니오. 용감한 내 부하들과 함께 차례를 기다리겠소.'), G('hallowellB')('가운데의 큰 배가 오리앙입니다. 대포가 백스무 문이지요. 뱃머리와 꼬리에 나누어 붙어야 합니다.')],
    [4, [weaken(0.88, 'brueysF')], S(null, '브뤼에스 제독은 세 군데를 다치고도 자리를 뜨지 않았다. “프랑스 제독은 제 갑판 위에서 죽는다.” 네 번째 포탄이 그를 쓰러뜨렸다.')],
    [6, [startle('france'), weaken(0.88, 'casabiancaL')], S(null, '아홉 시가 지나 오리앙의 뒷갑판에 불이 붙었다. 바다가 대낮처럼 밝아졌다. 넬슨은 홀로 더듬어 갑판에 올라와, 보트를 내려 적의 군사를 건지라고 명했다.')],
    [9, [], X('petitThouars', '두 팔과 한 다리가 없어도 명령은 할 수 있다. 깃발을 돛대에 못 박아라! 토낭은 항복하지 않는다!')],
  ],
});

// 1800년 2월 18일. 몰타로 가던 제네뢰
export const genereux = sail('제네뢰를 뒤쫓아', 'france', `
  ssssssssssssss
  ssssssssssssss
  sssssswsssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssswssss
  ssssssssssssss
  mmssssssssssss`, {
  bonus: 9, ships: { peardS: 'frigate', perreeJB: 'liner' },
  me: [['nelson', 2, 4], ['peardS', 5, 3]],
  foe: [['perreeJB', 9, 4, 5], ['liner', 11, 5, 1, 'guard', '무장 수송선'], ['frigate', 9, 2, 0, undefined, '프랑스 코르벳'], ['frigate', 9, 6, 0, undefined, '프랑스 코르벳'], ['frigate', 10, 3, 0, undefined, '프랑스 코르벳'], ['liner', 12, 3, 0, 'guard']],
  size: [5, 6], spots: [[1, 4], [2, 3], [2, 5], [3, 6], [3, 2]], choose: 'berryE ballA parkerET louisT hallowellB foleyT jeffersonM',
  win: 'perreeJB',
  turns: [
    [1, [], M(null, '1800년 2월 18일. 에워싸인 몰타로 가던 프랑스 배들이 안개 끝에서 나타났다. 나일강에서 빠져나간 제네뢰호였다. 이끄는 이는 일곱 해 전 사르데냐 앞바다의 그 페레였다.'), M('nelson', '제네뢰는 내 배에만 항복할 수 있소. 에드 경, 노섬벌랜드에 져서는 안 됩니다. 포드로이언트를 날게 하시오!'), G('peardS')('제 프리깃이 먼저 앞을 가로막겠습니다. 큰 배의 옆 대포를 한 번은 맞아야겠지요.')],
    [3, [], M(null, '포탄이 돛을 뚫자 넬슨은 놀란 소년의 머리를 쓰다듬었다. “카를 12세도 처음 총소리를 듣고는 달아났단다. 그런데 뒤에는 위대한 왕이 되었지. 너에게도 기대가 크다.”')],
    [6, [weaken(0.88, 'perreeJB')], X(null, '페레는 한쪽 눈을 다치고도 “아무것도 아니다. 하던 일을 하자”고 했다. 잠시 뒤 두 다리를 잃고 숨졌다. 제네뢰가 깃발을 내렸다.')],
  ],
});

// 1801년 4월 2일. 코펜하겐
export const copenhagen = sail('코펜하겐, 왕의 물길', 'denmark', `
  .c...c..c....c
  .............f
  sssssssssss..c
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssss..sssssss
  sss......sssss
  ssss....ssssss`, {
  bonus: 12, ships: { riouE: 'frigate' }, ashore: 'cannon-1 cannon-2', names: { liner: '덴마크 포대선' },
  me: [['nelson', 3, 6], ['foleyT', 2, 5]],
  foe: [['fischerO', 7, 3, 4, 'guard'], ['thuraA', 5, 3, 3, 'guard'], ['liner', 3, 3, 0, 'guard'], ['liner', 9, 3, 0, 'guard'], ['liner', 11, 4, 0, 'guard'], ['gunboat', 6, 4], ['gunboat', 8, 4], ['gunboat', 10, 4], ['cannon', 6, 1, 0, 'guard', '뭍의 포대'], ['cannon', 10, 1, 0, 'guard', '뭍의 포대']],
  size: [6, 7], spots: [[1, 5], [1, 6], [2, 6], [3, 5], [4, 6], [1, 4]], choose: 'murrayNav blighW fremantleT thompsonTB riouE gravesR hardyT stewartCol jeffersonM',
  win: 'fischerO thuraA',
  turns: [
    [1, [], S(null, '1801년 4월 2일. 영국은 북쪽 나라들의 동맹을 깨려고 코펜하겐으로 함대를 보냈다. 물길은 얕고 부표는 치워졌다. 열두 척 가운데 세 척이 싸우기도 전에 모래에 얹혔다.'), S('nelson', '물길잡이들은 배를 걱정하는 게 아니라 제 머리를 걱정하더군. 좋소, 얹힌 배의 안쪽으로 돌아 들어갑시다.'), X('foleyT', '덴마크 사람들은 돛대도 없는 배를 묶어 놓고 버팁니다. 쓰러지면 뭍에서 새 사람이 올라와요. 쉽지 않은 상대입니다.')],
    [4, [come('gunboat-3')], S(null, '덴마크의 투라 함장이 일찍 쓰러지고 장교들도 거의 다 다쳤다. 그래도 인드푀츠레텐호의 대포는 멎지 않았다. 시민들까지 배에 올라 싸웠다.')],
    [7, [weaken(0.88, 'fischerO', 'thuraA')], S('nelson', '더운 일이로군. 오늘이 우리 가운데 누구에게든 마지막 날이 될 수 있소. 하지만 잘 들으시오. 수천 파운드를 준대도 나는 다른 데 있고 싶지 않소.')],
  ],
});

// 같은 날 오후 한 시. 보이지 않는 신호
export const blindEye = sail('보이지 않는 신호', 'denmark', `
  c...c...ssssss
  ........ssssss
  sssssssssscccs
  ssssssssssc..c
  ssssssssssscc.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sss....sssssss
  ssss..ssssssss`, {
  ships: { riouE: 'frigate', willemoesP: 'gunboat' }, ashore: 'strickerH cannon-1 cannon-2', names: { liner: '덴마크 포대선' },
  me: [['nelson', 4, 5], ['foleyT', 3, 4]],
  foe: [['strickerH', 10, 3, 3, 'guard'], ['braunF', 6, 3, 4], ['willemoesP', 7, 5, 3], ['cannon', 10, 2, 0, 'guard', '트레크로네르 포대'], ['cannon', 11, 4, 0, 'guard', '트레크로네르 포대'], ['liner', 8, 2], ['gunboat', 8, 4], ['gunboat', 9, 6], ['gunboat', 7, 7], ['liner', 9, 5]],
  size: [6, 7], spots: [[3, 5], [2, 4], [3, 6], [4, 6], [2, 5], [2, 6]], choose: 'riouE murrayNav blighW fremantleT thompsonTB gravesR hardyT stewartCol jeffersonM',
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '오후 한 시. 멀리 있던 총사령관 파커가 서른아홉 번 신호를 올렸다. “싸움을 멈추라.” 이대로 물러나면 배들은 적의 포대 앞에서 모래에 얹힌다.'), S('nelson', '폴리, 나는 눈이 하나뿐이니 가끔은 못 볼 권리가 있소. …정말로 신호가 안 보이는군! 내 신호는 “더 가까이 싸우라”요. 돛대에 못 박아 두시오!'), G('foleyT')('여덟 번만 더 버티면 덴마크 쪽도 지칩니다. 트레크로네르의 큰 포대에는 다가가지 마십시오!')],
    [3, [], S(null, '신호를 본 리우의 프리깃들은 물러섰다. “넬슨이 우리를 어떻게 생각하겠나.” 그 말 뒤에 날아온 포탄이 리우를 쓰러뜨렸다.')],
    [5, [weaken(0.9, 'braunF')], X(null, '열일곱 살의 빌레모에스는 뗏목 같은 포대에 스물네 문을 싣고 넬슨의 배 바로 밑에서 네 시간을 쏘았다. 뒷날 넬슨은 왕세자에게 저 소년은 제독이 되어야 한다고 말했다.')],
    [7, [startle('denmark')], S('nelson', '덴마크의 용감한 형제들에게. 더 버티지 않는다면 덴마크를 해치지 않겠소. 그러나 계속 쏜다면, 빼앗은 배에 불을 놓을 수밖에 없소. 거기 탄 용감한 이들을 구할 힘도 없이.')],
  ],
});

// 1801년 8월 4일. 불로뉴 앞바다
export const boulogneBoats = sail('불로뉴 앞의 떠 있는 포대', 'france', `
  ...c..c...c...
  .f...........f
  sssss.cc.sssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 9, ship: 'frigate', ships: { nelson: 'frigate', parkerET: 'gunboat', somervilleP: 'gunboat', cotgraveI: 'gunboat' }, ashore: 'latoucheT cannon-1 cannon-2',
  me: [['nelson', 6, 7], ['goreJ', 7, 7]],
  foe: [['latoucheT', 7, 1, 4, 'guard'], ['liner', 4, 4, 2, 'guard', '떠 있는 포대'], ['liner', 9, 4, 2, 'guard', '떠 있는 포대'], ['cannon', 6, 2, 0, 'guard'], ['cannon', 7, 2, 0, 'guard'], ['gunboat', 3, 4], ['gunboat', 6, 4], ['gunboat', 7, 4], ['gunboat', 11, 4], ['gunboat', 1, 4, 0, 'guard']],
  size: [4, 6], spots: [[5, 7], [8, 7], [4, 7], [9, 7], [6, 8]], choose: 'fyersW parkerET somervilleP cotgraveI hosteW',
  win: 'liner-1 liner-2', aim: '떠 있는 포대 둘 격침',
  turns: [
    [1, [], S(null, '1801년 여름. 보나파르트의 군대가 바다를 건너온다는 소문에 온 영국이 떨었다. 나라는 넬슨에게 해협을 맡겼다. 불로뉴 앞에는 바닥 납작한 배들이 사슬처럼 묶여 있었다.'), G('goreJ')('폭격배가 자리를 잡도록 지켜 주십시오. 떠 있는 포대 둘만 가라앉히면 오늘 일은 끝입니다.')],
    [4, [weaken(0.9, 'liner-1', 'liner-2')], D('nelson', '불로뉴는 오늘 아침 그리 즐거운 곳이 아닙니다. 그러나 가엾은 주민들을 다치게 하는 것은 내 뜻이 아니니, 마을은 되도록 쏘지 않게 했습니다.')],
    [7, [], D('nelson', '저들이 제 항구 밖으로 마음 놓고 나올 수 없다는 것을 보여 준 것, 이 일의 뜻은 그뿐입니다.')],
  ],
});

// 1805년 10월 21일 정오. 트라팔가르
export const trafalgar = sail('트라팔가르, 두 줄의 기둥', 'france', `
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss
  sssssssssssssss`, {
  bonus: 12, name: '연합 함대', names: { liner: '연합 함대 전열함', frigate: '연합 함대 프리깃' }, ships: { blackwoodH: 'frigate' },
  me: [['nelson', 3, 3], ['collingwoodC', 3, 8]],
  foe: [['villeneuveP', 9, 3, 5, 'guard'], ['cisnerosB', 9, 2, 3, 'guard'], ['lucasJJ', 9, 4, 3], ['gravina', 10, 9, 4, 'guard'], ['liner', 8, 6], ['liner', 9, 7], ['liner', 9, 8], ['liner', 9, 5, 0, 'guard'], ['liner', 10, 0, 0, 'guard'], ['liner', 10, 1, 0, 'guard'], ['frigate', 12, 5, 0, 'guard']],
  size: [7, 8], spots: [[2, 3], [1, 3], [2, 2], [2, 8], [1, 8], [2, 7], [1, 4]], choose: 'harveyE fremantleT pellewI hardyT berryE blackwoodH pascoJ scottA beattyW',
  win: 'villeneuveP',
  turns: [
    [1, [], M(null, '1805년 10월 21일 정오. 약한 바람. 프랑스와 에스파냐의 서른세 척이 활처럼 휜 줄을 이루고, 영국의 스물일곱 척은 두 줄로 나뉘어 그 옆구리로 곧장 들어갔다.'), B(null, '빅토리호에 신호가 올랐다. “영국은 모든 이가 제 의무를 다하리라 기대한다.” 함대마다 함성이 일었다.'), G('collingwoodC')('넬슨은 신호를 그만 올렸으면 좋겠군. 무엇을 할지는 다들 알고 있네. 뒤쪽은 내가 끊을 테니, 가운데 대장선을 잡게!')],
    [3, [], S('nelson', '보시오, 저 고귀한 콜링우드가 배를 끌고 싸움으로 들어가는 모습을!')],
    [5, [], B('nelson', '하디, 이건 너무 더운 일이라 오래가지는 못하겠네.'), M(null, '사십 분 동안 빅토리호는 한 발도 쏘지 못하고 맞기만 했다. 키가 부서져, 아래에서 사람들이 힘으로 돌렸다.')],
    [7, [weaken(0.86, 'villeneuveP')], X(null, '빅토리호가 뷔상토르호의 꼬리를 스치며 지나갔다. 두 겹 세 겹으로 재어 둔 대포가 차례로 불을 뿜자, 단 한 번에 수백 명이 쓰러졌다.')],
  ],
});

// 같은 날 오후 한 시. 빅토리와 르두타블
export const redoutable = board('르두타블의 돛대 위', 'france', `
  sssssssssssssss
  cc...m..f..m..c
  c..f......f...c
  ccc...m....f.cc
  ss....ss....ss.
  ss....ss....ss.
  cc..f......f...
  c.....m...f...c
  c.f......m....c
  cc...m......ccc
  sssssssssssssss`, {
  me: [['nelson', 7, 8], ['hardyT', 7, 7]],
  foe: [['lucasJJ', 7, 2, 4, 'guard'], ['dupotetJ', 9, 3, 2], ['yonF', 4, 3, 2], ['musket', 3, 1, 0, 'guard', '돛대 위의 저격병'], ['musket', 10, 1, 0, 'guard', '돛대 위의 저격병'], ['musket', 7, 3, 0, undefined, '르두타블 총병'], ['infantry', 3, 2, 0, undefined, '르두타블 수병'], ['infantry', 8, 3, 0, undefined, '르두타블 수병'], ['infantry', 9, 2, 0, undefined, '르두타블 수병']],
  size: [5, 6], spots: [[5, 7], [9, 7], [8, 7], [8, 8], [5, 8]], choose: 'adairC pollardJ pascoJ beattyW fearneyW yuleJ',
  win: 'yonF dupotetJ', bonus: 12,
  turns: [
    [1, [], M(null, '오후 한 시 십 분, 빅토리호가 르두타블호에 옆구리를 붙였다. 뤼카 함장은 대포 싸움으로는 이길 수 없음을 알고, 오래전부터 부하들에게 총과 수류탄과 칼을 익히게 했다.'), G('hardyT')('돛대 위의 총수들이 우리 갑판을 내려다보고 있습니다. 건너오는 무리의 우두머리는 둘입니다. 그 둘만 막으면 나머지는 돌아갑니다!')],
    [3, [come('dupotetJ')], X('yonF', '닻을 타고 넘어왔다! 이 배에 우리가 맨 먼저 올랐다! 모두 건너와라!')],
    [5, [], X('hardyT', '제독님, 가슴의 별 넷이 돛대 위에서도 보일 겁니다. 외투를 갈아입으시지요.'), X('nelson', '이제 갈아입을 때는 지났네.')],
    [6, [startle('france')], X(null, '테메레르호의 대포가 르두타블의 갑판을 쓸었다. 건너오려던 이들이 한꺼번에 쓰러졌다. 그때, 돛대 위에 남은 총구 하나가 네 개의 별을 찾아냈다.')],
  ],
});
