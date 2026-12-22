import { L, R, X, come, fight, startle, weaken } from './kit.js';

// 1796년 4월부터 1797년 4월까지. 첫 이탈리아 원정

// 랑퐁이 몬텔레지노 보루를 지키는 사이, 밤새 산을 돌아간 마세나가 뒤에 나타났다.
export const montenotte = fight('몬테노테의 안개', 'austria', `
  mmf......fmmm
  mf........fmm
  f..........fm
  ...cc.....f..
  ..c.......f..
  ..c..........
  ..c.......f..
  ...cc.....f..
  f..........fm
  mf........fmm
  mmf......fmmm`, {
  theme: 'fog',
  me: [['napoleon', 1, 6]],
  foe: [['argenteau', 9, 5, 2], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 7, 2], ['musket', 7, 8], ['cannon', 8, 4, 0, 'guard'], ['cavalry', 10, 5], ['infantry', 8, 7], ['musket', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold']],
  size: [4, 5], spots: [[2, 5], [3, 5], [2, 4], [2, 6]], choose: 'rampon massena laharpe augereau berthier joubert',
  win: 'argenteau',
  turns: [
    [1, [], L(null, '1796년 4월, 아르장토가 몬텔레지노의 낡은 보루를 세 번이나 쳤지만 랑퐁 대령이 천오백 명으로 물리쳤다.'), X('napoleon', '안개가 걷히면 적은 우리가 앞에도 뒤에도 있는 것을 보게 될 것이다.')],
    [3, [startle('austria')], L(null, '날이 밝자 아르장토는 앞과 옆, 뒤에서 한꺼번에 공격을 받았다.')],
    [5, [come('musket-3', 'infantry-4')], X('argenteau', '산줄기를 따라 물러난다! 뒤를 막은 자들부터 뚫어라!')],
  ],
});

// 밀레시모 골짜기와 코세리아의 낡은 성. 프로베라가 물도 없이 버텼다.
export const cosseria = fight('코세리아 성', 'austria', `
  mmm...f...mmm
  mm.........mm
  m....f......m
  .......ccc...
  .f....cc..c..
  ......c...c..
  .f....cc..c..
  .......ccc...
  m....f......m
  mm.........mm
  mmm...f...mmm`, {
  names: { infantry: '연합군 척탄병' },
  me: [['napoleon', 1, 5], ['joubert', 2, 4]],
  foe: [['provera', 8, 5, 2, 'hold'], ['delcarretto', 7, 5, 2, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 7, 3], ['musket', 7, 7], ['musket', 9, 4, 0, 'hold'], ['cannon', 9, 6, 0, 'hold'], ['colli', 11, 5, 1, 'hold'], ['cavalry', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 6], [3, 5], [1, 3], [1, 7]], choose: 'augereau lannes massena rampon berthier murat marmont',
  win: 'provera delcarretto',
  turns: [
    [1, [], L(null, '오주로가 밀레시모의 좁은 길을 뚫자, 프로베라가 이천 명과 함께 코세리아의 낡은 성으로 들어갔다.'), X('joubert', '돌이 굴러 내려옵니다! 그래도 벽 밑까지만 붙으면 됩니다.')],
    [4, [come('colli', 'cavalry-1')], L(null, '이튿날 나폴레옹이 직접 와서 콜리에게 싸움을 걸고 크게 깨뜨렸다.')],
    [6, [weaken(0.85, 'provera', 'delcarretto', 'infantry-1', 'infantry-2')], L(null, '버림받은 프로베라는 아무 조건 없이 항복할 수밖에 없었다.')],
  ],
});

// 데고. 이긴 군대가 흩어져 쉬던 새벽에 부카소비치가 들이닥쳤다.
export const dego = fight('데고의 새벽', 'austria', `
  mm...fff...mmm
  m...........mm
  ....ccc......m
  ...c...c...f..
  ...c.........f
  .......c......
  ...c...c.....f
  ....ccc....f..
  ..f..........m
  m...........mm
  mm...fff...mmm`, {
  me: [['napoleon', 2, 8], ['massena', 3, 8]],
  foe: [['wukassowich', 7, 4, 3], ['infantry', 5, 3], ['musket', 4, 4], ['musket', 6, 6], ['infantry', 7, 7], ['infantry', 5, 5], ['cannon', 6, 4, 0, 'guard'], ['musket', 10, 4], ['infantry', 11, 6], ['argenteau', 12, 5, 2, 'hold'], ['infantry', 9, 1]],
  size: [5, 6], spots: [[3, 9], [2, 9], [4, 9], [1, 8]], choose: 'laharpe lannes victor marmont berthier joubert murat',
  win: 'wukassowich argenteau',
  turns: [
    [1, [], L(null, '마세나와 라아르프가 데고를 빼앗아 오스트리아군과 사르데냐군 사이를 갈라놓았다.'), X('massena', '병사들이 먹을 것을 찾아 흩어진 사이에 적이 되돌아왔소. 내 잘못이오.')],
    [3, [], X('napoleon', '저 언덕을 처음 오른 대대장은 누구인가? …란이라. 이름을 적어 두게.')],
    [5, [come('argenteau', 'infantry-5')], X('wukassowich', '아르장토는 왜 오지 않는가! 저 산만 넘으면 되는데!')],
  ],
});

// 몬도비. 사르데냐군의 마지막 싸움
export const mondovi = fight('몬도비의 사르데냐군', 'sardinia', `
  ff....r.....mm
  f.....r......m
  ......r..c....
  ..f......cc...
  ......r...c...
  ......r..ccc..
  ..f......cc...
  ......r..c....
  ......r.......
  f.....r......m
  ff....r.....mm`, {
  me: [['napoleon', 1, 5], ['serurier', 2, 4], ['murat', 2, 6]],
  foe: [['colli', 11, 5, 3, 'hold'], ['infantry', 8, 3], ['infantry', 8, 6], ['musket', 9, 4], ['musket', 9, 7], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 9, 9], ['cavalry', 9, 1], ['musket', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['delcarretto', 8, 5, 1]],
  size: [5, 6], spots: [[3, 5], [1, 4], [1, 6]], choose: 'massena augereau berthier joubert junot victor',
  win: 'colli',
  turns: [
    [1, [], L(null, '콜리는 토리노를 지키며 물러났지만 몬도비에서 다시 따라잡혔다.'), X('serurier', '내가 앞에 서겠소. 칼을 뽑고 걸어가면 병사들은 따라오는 법이오.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('murat', '저쪽 기병이 돌아서는군. 이번에는 내 차례다!')],
    [6, [weaken(0.88, 'colli', 'cannon-1', 'cannon-2')], L(null, '사르데냐군은 대포와 짐, 가장 좋은 부대를 잃었다. 군대가 없어졌다고 해도 좋을 정도였다.')],
  ],
});

// 피아첸차 도하와 폼비오. 란이 첫 배에서 뛰어내렸다.
export const fombio = fight('포강을 건넌 란', 'austria', `
  ff......ccc.f
  f.......c.c..
  .............
  ....f........
  .........f...
  ......f......
  .............
  f...........f
  rrrr.rrrr.rrr
  rrrr.rrrr.rrr
  .............`, {
  names: { cavalry: '오스트리아 후사르' },
  me: [['napoleon', 4, 10]],
  foe: [['liptay', 9, 1, 3, 'hold'], ['cavalry', 5, 5], ['cavalry', 8, 5], ['musket', 4, 4], ['infantry', 9, 4], ['infantry', 6, 3], ['cannon', 8, 2, 0, 'guard'], ['musket', 10, 2, 0, 'hold'], ['beaulieu', 2, 1, 2, 'hold'], ['cavalry', 1, 3, 0, 'hold'], ['musket', 2, 2, 0, 'hold']],
  size: [5, 6], spots: [[4, 7], [5, 7], [9, 7], [4, 9], [9, 9]], choose: 'lannes laharpe murat massena berthier marmont victor augereau',
  win: 'liptay',
  turns: [
    [1, [], L(null, '5월 7일, 나폴레옹은 발렌차로 건널 것처럼 속이고 오십 마일 아래 피아첸차에 나타났다. 란이 척탄병 몇 명과 함께 가장 먼저 강가로 뛰어내렸다.')],
    [3, [come('cavalry-3')], R(null, '강 건너에 대군이 있었다면 나룻배로는 결코 건너지 못했을 것이다.')],
    [5, [come('beaulieu', 'musket-3')], X('beaulieu', '강을 건너게 두었단 말이냐! 폼비오로 간다!')],
  ],
});

// 로디 다리. 강 건너에 대포 서른 문이 있었다.
export const lodi = fight('로디의 다리', 'austria', `
  ..cc....rr.....
  .ccc....rr..f..
  .cc.....rr.....
  ........rr.....
  .....c..rr.....
  ....cc.........
  ....cc.........
  .....c..rr.....
  ........rr.....
  .cc.....rr.....
  .ccc...f....f..
  ..cc...f.......`, {
  me: [['napoleon', 4, 5], ['lannes', 5, 5]],
  foe: [['sebottendorf', 12, 6, 3, 'hold'], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 7, 0, 'guard'], ['cannon', 12, 5, 0, 'guard'], ['infantry', 10, 5], ['infantry', 10, 6], ['musket', 10, 3], ['musket', 10, 8], ['infantry', 13, 5, 0, 'hold'], ['cavalry', 13, 9, 0, 'hold'], ['cavalry', 13, 2, 0, 'hold']],
  size: [5, 6], spots: [[5, 6], [4, 6], [3, 5], [6, 10]], choose: 'massena berthier augereau kilmaine marmont cervoni rampon',
  win: 'sebottendorf',
  turns: [
    [1, [], L(null, '1796년 5월 10일, 아다강의 나무다리 건너편에서 대포 서른 문이 다리를 겨누고 있었다. 나폴레옹은 자기 쪽 대포 두 문을 직접 겨누었다.')],
    [3, [weaken(0.86, 'cannon-1', 'cannon-2', 'cannon-3')], L(null, '기병이 위쪽 여울로 건너가 옆에 나타났다. 볼리외의 줄이 흔들리자 나폴레옹이 신호를 내렸다.'), X('lannes', '공화국 만세! 멈추면 죽는다, 달려라!')],
    [5, [come('cavalry-1', 'cavalry-2', 'infantry-3')], L(null, '란이 첫 번째로, 나폴레옹이 두 번째로 다리를 건넜다. 그날 밤 병사들은 그에게 “꼬마 하사”라는 이름을 붙였다.')],
  ],
});

// 파비아. 세금과 약탈에 성난 농민과 시민이 성문을 닫았다.
export const pavia = fight('파비아의 닫힌 문', 'royalist', `
  ff...........f
  f....f........
  ........cccccc
  ..f.....c....c
  ........c....c
  ..............
  ........c....c
  ..f.....c....c
  ........cccccc
  f....f........
  ff...........f`, {
  name: '파비아 봉기군', names: { infantry: '성난 시민', musket: '사냥꾼', cavalry: '농민 기마대', cannon: '빼앗은 대포' },
  me: [['napoleon', 1, 5]],
  foe: [['pavianLeader', 12, 5, 3, 'hold'], ['infantry', 5, 4], ['infantry', 5, 6], ['musket', 6, 2], ['musket', 6, 8], ['infantry', 8, 5, 1, 'guard'], ['musket', 8, 3], ['musket', 8, 7], ['cannon', 10, 5, 0, 'guard'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['cavalry', 9, 1]],
  size: [4, 5], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'lannes junot berthier rampon kilmaine marmont duroc',
  win: 'pavianLeader',
  turns: [
    [1, [], L(null, '밀라노에 매긴 무거운 돈과 약탈이 분노를 불렀다. 파비아에서 봉기가 일어나고 비나스코에서 병사들이 죽었다. 란이 비나스코를 불태웠다.')],
    [3, [], X('pavianLeader', '자유를 준다더니 말과 그림과 빵을 가져갔다! 문을 열지 마라!')],
    [5, [weaken(0.88, 'infantry-3', 'cannon-1')], L(null, '대포로 문을 부순 뒤, 나폴레옹은 우두머리들을 처형하고 병사들에게 도시를 약탈하게 두었다. 이탈리아 사람들은 이 일을 오래 잊지 않았다.')],
  ],
});

// 보르게토 다리. 늦게 온 적이 비어 있는 사령부로 들어올 뻔했다.
export const borghetto = fight('보르게토와 발레조', 'austria', `
  ff....rr......
  f.....rr...f..
  ......rr......
  ...f..rr..cc..
  ......rr..c...
  ..........c...
  ......rr..c...
  ...f..rr..cc..
  ......rr......
  ..............
  f.........f..f
  ff...f.......f`, {
  me: [['napoleon', 2, 5], ['murat', 3, 5]],
  foe: [['beaulieu', 12, 5, 3, 'hold'], ['liptay', 9, 4, 2], ['infantry', 8, 5], ['musket', 8, 3], ['musket', 8, 7], ['cannon', 10, 5, 0, 'guard'], ['cavalry', 11, 2], ['cavalry', 11, 8], ['infantry', 11, 6, 0, 'hold'], ['sebottendorf', 9, 11, 2, 'hold'], ['cavalry', 10, 11, 0, 'hold'], ['cavalry', 8, 11, 0, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'massena kilmaine lannes augereau serurier berthier rampon',
  win: 'beaulieu',
  turns: [
    [1, [], L(null, '5월 30일, 적이 다리 한 칸을 끊었지만 프랑스군은 널빤지로 메우고 민초강을 건넜다.')],
    [4, [come('sebottendorf', 'cavalry-3', 'cavalry-4')], L(null, '아래쪽 푸추올로에 있던 오스트리아군이 대포 소리를 듣고 올라왔다. 군대는 이미 지나갔고, 나폴레옹은 얼마 안 되는 사람들과 발레조에서 점심을 먹으려던 참이었다.')],
    [6, [], X('murat', '후사르가 마을 문 앞까지 왔습니다! 말에 오르십시오!')],
  ],
});

// 로나토. 만토바 포위를 풀고 둘로 갈라진 구원군을 따로 쳤다.
export const lonato = fight('로나토의 콰스다노비치', 'austria', `
  sss....f...mmm
  ss..........mm
  s....f.......m
  .......cc.....
  ..f...c..c....
  .........c....
  ..f...c..c....
  .......cc.....
  f....f.......m
  ff..........mm
  fff....f...mmm`, {
  me: [['napoleon', 1, 5]],
  foe: [['quasdanovich', 11, 5, 3, 'hold'], ['ott', 9, 5, 2], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 7, 3], ['musket', 7, 7], ['cannon', 8, 5, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9], ['musket', 11, 3, 0, 'hold'], ['infantry', 11, 7, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [3, 4], [3, 6], [1, 4], [1, 6]], choose: 'massena augereau victor junot rampon murat berthier marmont joubert',
  win: 'quasdanovich ott',
  turns: [
    [1, [], L(null, '늙은 부름저가 군대를 둘로 나누어 가르다호 양쪽으로 내려왔다. 나폴레옹은 하룻밤 사이에 만토바의 포위를 풀고, 두 군대가 만나기 전에 콰스다노비치에게 달려들었다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2')], X('napoleon', '포위에 쓰던 대포는 땅에 묻고 간다. 대포는 다시 얻을 수 있지만 오늘 하루는 다시 얻을 수 없다.')],
    [5, [come('musket-3', 'infantry-3')], L(null, '이레 동안 그는 장화를 한 번도 벗지 않았고, 한두 시간씩만 눈을 붙였다.')],
  ],
});

// 카스틸리오네
export const castiglione = fight('카스틸리오네 들판', 'austria', `
  mf...........fm
  f.............f
  .....f.....c...
  ............c..
  ..f.......f....
  ............c..
  ..............c
  ..f.......f....
  .....f......c..
  ...........c...
  f.............f
  ff...........ff`, {
  me: [['napoleon', 1, 5], ['augereau', 2, 6], ['marmont', 2, 4]],
  foe: [['wurmser', 13, 5, 3, 'hold'], ['davidovich', 10, 3, 2], ['liptay', 10, 8, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 9, 2], ['musket', 9, 9], ['cannon', 12, 3, 0, 'guard'], ['cannon', 12, 8, 0, 'guard'], ['cavalry', 11, 5], ['cavalry', 12, 10], ['infantry', 13, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 5], [1, 4], [1, 6], [2, 7]], choose: 'massena serurier kilmaine victor berthier joubert murat desgenettes',
  win: 'wurmser davidovich liptay',
  turns: [
    [1, [], X('augereau', '물러나자는 말은 듣기 싫소! 여기서 싸웁시다. 지면 내가 책임지겠소.'), L(null, '8월 5일, 로나토와 카스틸리오네 사이에서 나폴레옹이 부름저의 본대와 맞섰다.')],
    [3, [come('cavalry-2'), weaken(0.88, 'cannon-2')], X('marmont', '메돌라노 언덕에 대포 열여덟 문을 올렸습니다!')],
    [5, [startle('austria')], X(null, '밤새 걸어온 세뤼리에의 군사가 적의 등 뒤에서 나타났다.')],
  ],
});

// 로베레토. 협곡의 칼리아노 성
export const rovereto = fight('로베레토의 협곡', 'austria', `
  mmmm.....mmmmm
  mmm.......mmmm
  mm.........mmm
  m....f...c..mm
  .........cc...
  ....f.........
  .........cc...
  m....f...c..mm
  mm.........mmm
  rrr..rrrrrrrrr
  mmm.......mmmm`, {
  me: [['napoleon', 1, 5], ['victor', 2, 5]],
  foe: [['davidovich', 12, 5, 3, 'hold'], ['wukassowich', 7, 5, 2], ['musket', 6, 3], ['musket', 6, 7], ['infantry', 8, 4], ['infantry', 8, 6], ['cannon', 10, 5, 0, 'guard'], ['musket', 9, 2], ['musket', 9, 8], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'massena augereau rampon joubert junot berthier murat',
  win: 'davidovich',
  turns: [
    [1, [], L(null, '9월 4일, 티롤로 올라간 나폴레옹은 로베레토 앞에서 다비도비치를 만났다.')],
    [3, [], L(null, '적은 칼리아노 성과 강 사이의 좁은 길에 들어앉았다. 양쪽으로 절벽이 솟아 있었다.')],
    [5, [weaken(0.86, 'cannon-1', 'infantry-3', 'infantry-4'), come('cavalry-1')], X('victor', '절벽 위로 올라간 저격병들이 위에서 쏘고 있습니다. 지금입니다!')],
  ],
});

// 바사노. 이틀에 육십 마일을 걸어 부름저의 뒤를 쳤다.
export const bassano = fight('바사노의 추격', 'austria', `
  mmm......mmmmm
  mm........mmmm
  m....f.....ccc
  ...........c..
  ..f...........
  .......rr.....
  .......rr.....
  ..f...........
  ...........c..
  m....f.....ccc
  mm........mmmm
  mmm......mmmmm`, {
  me: [['napoleon', 1, 5]],
  foe: [['wurmser', 13, 6, 3, 'hold'], ['quasdanovich', 10, 4, 2], ['sebottendorf', 10, 7, 2], ['infantry', 7, 3], ['musket', 8, 2], ['infantry', 7, 8], ['musket', 8, 9], ['cannon', 12, 4, 0, 'guard'], ['cannon', 12, 7, 0, 'guard'], ['cavalry', 9, 5], ['cavalry', 12, 5, 0, 'hold'], ['meszaros', 13, 4, 1, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 6], [1, 4], [1, 6], [2, 3]], choose: 'lannes massena augereau murat junot berthier victor marmont desgenettes',
  win: 'quasdanovich sebottendorf wurmser',
  turns: [
    [1, [], L(null, '나폴레옹은 브렌타 골짜기를 따라 부름저를 뒤쫓았다. 프리몰라노에서 쉰 밤, 한 병사가 자기 빵을 반으로 나누어 장군에게 주었다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'musket-1')], L(null, '9월 8일 바사노에서 육천 명이 무기를 내려놓았다.')],
    [5, [come('meszaros', 'cavalry-2')], L('napoleon', '부름저를 산 채로 잡아 오너라!')],
  ],
});

// 만토바 성 밖의 산조르조
export const sangiorgio = fight('산조르조 성문', 'austria', `
  sssss.....fff
  sss........ff
  ss..........f
  ..cc.........
  .ccc....f....
  ..........f..
  .ccc....f....
  ..cc.........
  ss..........f
  sss........ff
  sssss.....fff`, {
  me: [['napoleon', 11, 5], ['victor', 10, 6]],
  foe: [['wurmser', 0, 5, 3, 'hold'], ['ott', 4, 5, 2], ['infantry', 5, 4], ['infantry', 5, 6], ['cavalry', 6, 2], ['cavalry', 6, 8], ['musket', 4, 3], ['musket', 4, 7], ['cannon', 3, 4, 0, 'guard'], ['cannon', 3, 6, 0, 'guard'], ['cavalry', 1, 5, 0, 'hold'], ['meszaros', 5, 1, 1]],
  size: [5, 6], spots: [[10, 4], [11, 4], [11, 6], [12, 5]], choose: 'massena bon kilmaine augereau murat lannes berthier marmont',
  win: 'ott meszaros',
  turns: [
    [1, [], L(null, '부름저는 추격을 뚫고 만토바에 들어갔지만 성 밖에 진을 쳤다. 9월 중순, 나폴레옹이 산조르조를 쳤다.')],
    [3, [come('cavalry-3')], X('wurmser', '늙었다고 얕보지 마라. 후사르는 나를 따르라!')],
    [6, [weaken(0.88, 'cannon-1', 'cannon-2', 'ott')], X('victor', '성문 앞 다리를 빼앗았습니다. 이제 저들은 나올 수 없습니다.')],
  ],
});

// 칼디에로. 진눈깨비 속의 패전. 물러날 곳까지 버틴다.
export const caldiero = fight('칼디에로의 진눈깨비', 'austria', `
  mm.....f...mmm
  m.........c.mm
  .....f....c..m
  ..........cc..
  .cc.........c.
  .c.....f....c.
  .c..........c.
  .cc.........c.
  ..........cc..
  ....f.....c...
  f.........c..f
  rrrr...rrrrrrr`, {
  theme: 'snow',
  me: [['napoleon', 2, 5], ['massena', 4, 5]],
  foe: [['alvinczi', 13, 5, 3, 'hold'], ['provera', 9, 3, 2], ['hohenzollern', 9, 7, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['cannon', 10, 2, 0, 'guard'], ['cannon', 10, 9, 0, 'guard'], ['musket', 8, 1], ['musket', 8, 9], ['cavalry', 11, 5], ['infantry', 13, 3, 0, 'hold'], ['infantry', 13, 7, 0, 'hold']],
  size: [5, 6], spots: [[4, 4], [4, 6], [3, 5], [2, 6]], choose: 'augereau joubert victor marmont muiron berthier kilmaine bon',
  win: { hold: 7 },
  turns: [
    [1, [], R(null, '1796년 11월 12일, 알빈치가 베로나 동쪽 칼디에로 언덕에 대포를 늘어놓았다. 비와 진눈깨비가 몰아쳐 프랑스군의 대포는 길에 빠지고 총은 젖었다.')],
    [3, [come('infantry-3')], X('massena', '언덕 위에서 새 부대가 계속 내려오고 있소. 오늘은 저 언덕을 얻지 못하오.')],
    [5, [come('infantry-4')], R(null, '프랑스군은 사상자 이천과 포로 칠백오십을 남기고 베로나로 물러났다. 이것을 그저 막혔다고만 할 수는 없다. 패배였다.')],
  ],
});

// 아르콜레 첫날. 늪 사이의 둑길과 다리
export const arcole = fight('아르콜레의 둑길', 'austria', `
  rrr.rrrrrrrrr
  rrr.rrr.....r
  rr..rr..ccc..
  rr.rrr..c.c..
  r..rrr.......
  r.rrrrrrr.rrr
  ............r
  r..rrrrrr.rrr
  rr.rrrrr..rrr
  rr..rrr..rrrr
  rrr......rrrr
  rrrr.rrrrrrrr`, {
  me: [['napoleon', 4, 10], ['muiron', 5, 10]],
  foe: [['alvinczi', 9, 3, 3, 'hold'], ['infantry', 9, 5], ['infantry', 9, 4], ['cannon', 8, 4, 0, 'guard'], ['cannon', 10, 4, 0, 'guard'], ['musket', 9, 6], ['musket', 10, 6], ['provera', 1, 5, 2], ['infantry', 2, 4], ['musket', 3, 2], ['infantry', 11, 3, 0, 'hold'], ['musket', 7, 4]],
  size: [6, 7], spots: [[6, 10], [7, 10], [3, 10], [7, 9], [3, 9]], choose: 'augereau lannes massena bon berthier marmont joubert victor',
  win: 'alvinczi provera',
  turns: [
    [1, [], L(null, '11월 15일, 나폴레옹은 베로나를 버리는 척하고 밤에 아디제강을 건너 적의 뒤쪽 늪으로 들어갔다. 늪에는 좁은 둑길 셋뿐이어서 수가 많아도 소용이 없었다.')],
    [3, [], L(null, '오주로의 군사가 다리 앞에서 쓰러졌다. 나폴레옹이 깃발을 움켜쥐고 앞장섰다가 병사들에게 떠밀려 늪에 빠졌다.'), X('muiron', '장군, 제 뒤에 서십시오!')],
    [5, [come('infantry-4')], L(null, '“앞으로! 장군을 구하라!” 하는 외침에 척탄병들이 되돌아와 그를 늪에서 끌어냈다. 뮈롱은 자기 몸으로 장군을 가리고 죽었다.')],
  ],
});

// 아르콜레 사흘째. 나팔수 스물다섯이 적을 속였다.
export const arcoleThird = fight('아르콜레의 나팔수', 'austria', `
  ff.....rr....ff
  f......rr.....f
  .......rr..ccc.
  ..f...........c
  .......rr..f...
  .......rr......
  .......rr..f...
  ..f...........c
  .......rr..ccc.
  f......rr.....f
  rrrr..rrrr..rrr`, {
  me: [['napoleon', 2, 5], ['augereau', 3, 4]],
  foe: [['alvinczi', 13, 5, 3, 'hold'], ['hohenzollern', 10, 5, 2], ['infantry', 9, 3], ['infantry', 9, 7], ['musket', 10, 2], ['musket', 10, 8], ['cannon', 12, 4, 0, 'guard'], ['cannon', 12, 6, 0, 'guard'], ['cavalry', 11, 9], ['infantry', 8, 3], ['infantry', 13, 3, 0, 'hold'], ['provera', 13, 7, 1, 'hold']],
  size: [5, 6], spots: [[3, 6], [3, 5], [2, 4], [2, 6]], choose: 'massena rampon joubert berthier marmont bon kilmaine desgenettes',
  win: 'alvinczi hohenzollern',
  turns: [
    [1, [], L(null, '사흘째 되는 날, 알빈치의 군대는 이미 많이 줄어 있었다. 양쪽 모두 지쳐 있었다.')],
    [4, [startle('austria'), come('provera')], L(null, '나폴레옹이 기병 스물다섯과 나팔수들을 적의 뒤로 보냈다. 갑자기 울린 돌격 나팔에 오스트리아군은 큰 기병대가 온 줄 알고 흔들렸다.')],
    [6, [], X('augereau', '다리다! 이번에는 아무도 밀려나지 마라!')],
  ],
});

// 리볼리. 달빛 아래 산비탈에 다섯 진영의 불빛이 보였다.
export const rivoli = fight('리볼리의 다섯 불빛', 'austria', `
  mmmmm...mmmmm
  mmm.......mmm
  mm....f....mm
  m....ccc....m
  ....c...c....
  .............
  ..f.......f..
  .............
  m....f......r
  mm........rrr
  mmm......rrrr
  mmmm...rrrrrr`, {
  theme: 'night',
  me: [['napoleon', 5, 7], ['joubert', 6, 5], ['massena', 6, 6]],
  foe: [['alvinczi', 6, 0, 3, 'hold'], ['lusignan', 1, 6, 2], ['bayalitsch', 11, 5, 2], ['quasdanovich', 11, 7, 2], ['infantry', 4, 2], ['infantry', 8, 2], ['musket', 5, 1], ['musket', 7, 1], ['cannon', 9, 3, 0, 'guard'], ['cavalry', 12, 6], ['infantry', 1, 4], ['musket', 2, 5]],
  size: [6, 7], spots: [[5, 6], [7, 6], [6, 7], [5, 5]], choose: 'berthier lasalle marmont murat victor junot larrey rampon',
  win: 'lusignan quasdanovich bayalitsch',
  turns: [
    [1, [], L(null, '1797년 1월 14일 새벽 두 시, 나폴레옹이 리볼리 고원에 올랐다. 밝은 달빛 아래 산비탈에 흩어진 다섯 진영의 불빛이 보였다.')],
    [3, [come('cannon-1'), startle('austria')], X('joubert', '말이 쓰러졌습니다. 총을 주십시오, 걸어서 싸우겠습니다!')],
    [5, [weaken(0.88, 'lusignan', 'infantry-3', 'musket-3')], L(null, '뤼지냥이 뒤로 돌아와 길을 막았지만, 산 아래의 싸움이 끝나자 오히려 자기가 갇힌 것을 알게 되었다.'), X('massena', '저들은 이제 우리 것이다.')],
  ],
});

// 라 파보리타. 리볼리에서 밤새 달려와 프로베라를 막았다.
export const favorita = fight('라 파보리타의 프로베라', 'austria', `
  sssss.....fff
  ssss.......ff
  sss...f......
  ..c.......f..
  .cc..........
  .c....cc.....
  .cc..........
  ..c.......f..
  sss...f......
  ssss.......ff
  sssss.....fff`, {
  me: [['napoleon', 6, 5], ['victor', 7, 5]],
  foe: [['provera', 11, 5, 3], ['wurmser', 0, 5, 3, 'hold'], ['ott', 3, 5, 2], ['infantry', 10, 4], ['infantry', 10, 6], ['cavalry', 11, 2], ['cavalry', 11, 8], ['musket', 9, 3], ['musket', 3, 4], ['infantry', 3, 6], ['cannon', 12, 5, 0, 'hold'], ['cavalry', 0, 4, 0, 'hold']],
  size: [5, 6], spots: [[5, 5], [6, 4], [6, 6], [7, 4]], choose: 'serurier massena lannes murat berthier larrey marmont kilmaine',
  win: 'provera ott',
  turns: [
    [1, [], L(null, '리볼리에서 이긴 그날, 나폴레옹은 마세나의 부대를 이끌고 밤새 만토바로 달렸다. 프로베라가 만토바에 양식을 넣으려 하고 있었다.')],
    [3, [come('wurmser', 'cavalry-3')], X('wurmser', '구원군이다! 문을 열어라! 양식을 들여와야 한다!')],
    [5, [weaken(0.88, 'provera', 'infantry-1', 'infantry-2')], X('victor', '57연대가 총검으로 한가운데를 뚫었습니다. 병사들이 벌써 “무서운 57연대”라고 부릅니다.')],
  ],
});

// 탈리아멘토. 점심을 먹는 척하던 군대가 강을 건넜다.
export const tagliamento = fight('탈리아멘토강', 'austria', `
  ff....rr....f..
  f.....rr.......
  ......rr...c...
  ..f.......cc...
  ......rr..c..f.
  ......rr.......
  ......rr..c..f.
  ..f.......cc...
  ......rr...c...
  f.....rr.......
  ff....rr....f..`, {
  me: [['napoleon', 1, 5], ['bernadotte', 2, 5]],
  foe: [['charles', 13, 5, 4, 'hold'], ['hohenzollern', 10, 5, 2], ['cavalry', 8, 3], ['cavalry', 8, 7], ['infantry', 9, 3], ['infantry', 9, 7], ['cannon', 10, 2, 0, 'guard'], ['cannon', 10, 8, 0, 'guard'], ['musket', 9, 1], ['musket', 9, 9], ['reuss', 12, 3, 1, 'hold'], ['infantry', 12, 7, 0, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'murat duroc serurier massena berthier kellermann larrey marmont',
  win: 'charles',
  turns: [
    [1, [], L(null, '1797년 3월, 만토바를 얻은 나폴레옹이 카를 대공과 탈리아멘토강을 사이에 두고 마주 섰다.'), L(null, '프랑스군이 물러나 밥을 짓는 것처럼 보이자 대공도 진영으로 돌아갔다. 두 시간 뒤 프랑스군이 갑자기 강으로 뛰어들었다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2'), startle('austria')], X('bernadotte', '라인의 병사들이여! 이탈리아의 군대가 우리를 보고 있다!')],
    [5, [come('reuss', 'infantry-3')], X('charles', '이 군대로는 넓은 들에서 이길 수 없다. 산으로 물러나 빈을 지킨다.')],
  ],
});

// 노이마르크트의 고갯길. 빈까지 며칠 거리에서 휴전했다.
export const neumarkt = fight('노이마르크트 고개', 'austria', `
  mmmmm...mmmmmm
  mmm......mmmmm
  mm..f......mmm
  m......c....mm
  ......cc......
  ..f...........
  ......cc......
  m......c....mm
  mm..f......mmm
  mmm......mmmmm
  mmmmm...mmmmmm`, {
  theme: 'snow',
  me: [['napoleon', 1, 5], ['massena', 2, 5]],
  foe: [['charles', 13, 5, 4, 'hold'], ['lusignan', 8, 5, 2], ['musket', 6, 3], ['musket', 6, 7], ['infantry', 7, 4], ['infantry', 7, 6], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['musket', 7, 2], ['musket', 7, 8], ['infantry', 10, 5, 0, 'guard'], ['musket', 12, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'joubert bernadotte murat duroc berthier larrey serurier lasalle',
  win: 'charles',
  turns: [
    [1, [], L(null, '카를 대공은 산길마다 막아섰지만 새로 모은 군대는 거듭 밀려났다.')],
    [3, [], X('massena', '돌격대, 앞으로! 이 고개를 넘으면 빈까지 막는 것이 없다!')],
    [5, [weaken(0.88, 'cannon-1', 'cannon-2'), come('infantry-3', 'infantry-4')], L(null, '빈 궁정은 겁에 질려 어린 공주까지 멀리 보냈다. 그 가운데 뒷날 나폴레옹의 황후가 될 마리루이즈가 있었다.')],
  ],
});
