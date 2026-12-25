import { G, HUNGARY, L, T, V, VIENNA, X, come, fight, startle, weaken } from './kit.js';

// 1683년. 카를렌베르크의 미사에서 세체니의 흰 깃발까지

// 1683년 9월 12일 아침. 포도밭을 내려가다
export const nussdorf = fight('누스도르프의 포도밭', 'osman', `
  ...f....f...rr
  .......cc...rr
  ..f....c...rrr
  ....f......rrr
  .fcc..f....rrr
  ..c.....cc..rr
  ff...f...c..rr
  mf.f....f...rr
  mm...ff....rrr
  mmf.......mmrr
  mmm.f..f.mmmrr`, {
  me: [['sobieski', 5, 9], ['lorraineSO', 8, 9]],
  foe: [['mehmedSO', 8, 2, 5], ['cavalry', 5, 5], ['cavalry', 7, 5], ['cavalry', 3, 3], ['cavalry', 10, 6], ['musket', 9, 5, 0, 'guard'], ['musket', 3, 4, 0, 'guard'], ['infantry', 6, 5], ['infantry', 9, 7], ['cannon', 8, 1, 0, 'hold'], ['horsearcher', 5, 3]],
  size: [7, 9], spots: [[4, 9], [6, 9], [7, 9], [9, 9], [3, 9], [5, 8], [3, 8], [8, 8]], choose: VIENNA,
  win: 'mehmedSO',
  turns: [
    [1, [], V(null, '1683년 9월 12일 아침, 빈의 북쪽 산. 예순 날 동안 갇힌 도시를 구하러 온 군대가 다섯 갈래로 포도밭을 내려왔다. 왼쪽은 황제군과 작센군, 가운데는 바이에른군, 오른쪽은 폴란드군이었다.'), G('백 걸음 가고 서라. 뒤를 기다려라. 포도는 먹지 마라. …한 송이만 먹어라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], V(null, '시파히들은 말에서 내려 골짜기마다 버티고, 밀리면 다시 말에 올라 다음 골짜기를 지켰다.'), X('lorraineSO', '폐하, 누스도르프의 담마다 총구멍이 있습니다. 집주인들이 돌아오면 놀라겠습니다.')],
    [6, [weaken(0.84, 'mehmedSO'), startle('osman')], V(null, '누스도르프와 하일리겐슈타트가 차례로 넘어왔다. 열한 시, 산모퉁이에서 폴란드 기병의 금빛 갑옷이 나타나자 온 줄에서 만세 소리가 터졌다.')],
  ],
});

// 1683년 9월 12일 오후 다섯 시. 붉은 천막
export const vienna = fight('빈의 붉은 천막', 'osman', `
  .......cccccc.
  ..f....c....cc
  .......cc..cc.
  ..............
  ....f.....f...
  .cc........cc.
  .c..........c.
  rrr.rr..rr.rrr
  ..............
  ..f...f...f...
  ..............`, {
  me: [['sobieski', 6, 9], ['jablonSO', 4, 9], ['katskiSO', 8, 9]],
  foe: [['karaSO', 6, 3, 5], ['budaSO', 3, 4, 4], ['mehmedSO', 10, 3, 4], ['selimSO', 1, 3, 3], ['musket', 6, 5], ['musket', 8, 5], ['musket', 4, 6], ['cavalry', 9, 6], ['cavalry', 2, 6], ['cavalry', 7, 4], ['infantry', 6, 6], ['cannon', 5, 4, 0, 'hold'], ['cannon', 9, 4, 0, 'hold']],
  size: [8, 10], spots: [[3, 9], [5, 9], [7, 9], [9, 9], [4, 10], [5, 10], [6, 10], [7, 10]], choose: VIENNA,
  win: 'karaSO',
  turns: [
    [1, [], V(null, '오후 다섯 시. 왕은 골짜기 건너 언덕에서 카라 무스타파의 붉은 천막을 보았다. 대재상은 두 아들과 함께 커피를 마시고 있었다.'), V(null, '카트스키의 대포는 두세 문뿐이고 솜도 떨어졌다. 프랑스 장교 하나가 제 장갑과 가발과 신문 뭉치를 대포에 밀어 넣었다.'), G('저 커피가 식기 전에 간다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'selimSO')], V('sobieski', '저희에게가 아니라, 주님, 저희에게가 아니라 당신의 이름에 영광을 주소서!'), V('selimSO', '알라시여, 정말 그 왕이 저기 있구나!')],
    [5, [weaken(0.86, 'karaSO', 'budaSO', 'mehmedSO'), startle('osman')], V(null, '후사르가 골짜기를 단숨에 넘어 적의 한가운데에 부딪쳤다. 창이 거의 다 부러졌다. 그날 저녁에는 달이 이지러져, 두 군대가 모두 하늘을 올려다보았다고 한다.')],
    [7, [weaken(0.84, 'karaSO')], V('karaSO', '그대는 나를 도울 수 없는가?'), V('selimSO', '나는 폴란드 왕을 압니다. 그 사람이 왔으면 우리는 떠나는 수밖에 없다고 말씀드리지 않았습니까.')],
  ],
});

// 1683년 10월 7일. 왕이 죽을 뻔한 날
export const parkanyFirst = fight('파르카니의 패배', 'osman', `
  ...cccc...rrr
  ...c..c...rrr
  ..........rrr
  .f......f..rr
  .............
  ....f...f....
  .f...........
  .............
  ......f...f..
  .f...........
  ....f.....f..`, {
  me: [['sobieski', 6, 7], ['jablonSO', 8, 7]],
  foe: [['mehmedSO', 6, 2, 5], ['cavalry', 4, 3], ['cavalry', 6, 3], ['cavalry', 9, 3], ['cavalry', 3, 4], ['cavalry', 7, 4], ['cavalry', 10, 4], ['horsearcher', 2, 3], ['musket', 5, 2], ['cavalry', 8, 2]],
  size: [6, 8], spots: [[4, 7], [5, 7], [7, 7], [5, 8], [7, 8], [8, 8], [6, 9], [7, 9]], choose: HUNGARY,
  win: { hold: 7 },
  turns: [
    [1, [], L(null, '1683년 10월 7일, 도나우강 가의 파르카니. 앞서 가던 용기병이 화승에 불도 붙이지 않은 채 오스만 기병과 마주쳤다. 왕은 기병 사천으로 급히 줄을 세웠다.'), G('말에서 내려라! …왜 안 내려! 알았다, 그럼 타고라도 서 있어라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'cavalry-5')], L(null, '오스만 기병은 세 번째 돌격에서 앞과 옆과 뒤로 한꺼번에 들어왔다. 야브워노프스키가 달려와 왕에게 물러나시라고 빌었다.'), X('jablonSO', '폐하, 나라를 보아서 물러나십시오! 저를 보아서라도요!')],
    [5, [come('mehmedSO', 'cavalry-6', 'cavalry-7'), weaken(0.9, 'mehmedSO')], L(null, '왕의 곁에는 여섯이나 일곱 명만 남았다. 오스만 기병이 칼을 치켜든 순간, 이름 모를 병사 하나가 그를 쓰러뜨렸다. 그 병사는 살아 돌아오지 못했다.')],
  ],
});

// 1683년 10월 9일. 이틀 만에 갚다
export const parkany = fight('파르카니의 다리', 'osman', `
  .ccccc..rr.rrr
  .c...c..rr.rrr
  .c......rr.rrr
  .cc.cc..rrrrrr
  ........f.rrrr
  ...f.......rrr
  .........f..rr
  .f..........rr
  ....f......f..
  ..............
  ..f.....f.....`, {
  me: [['sobieski', 8, 9], ['jablonSO', 4, 9], ['lorraineSO', 6, 9]],
  foe: [['mehmedSO', 4, 2, 5], ['cavalry', 3, 5], ['cavalry', 5, 5], ['cavalry', 7, 5], ['cavalry', 9, 5], ['cavalry', 2, 6], ['musket', 2, 3, 0, 'guard'], ['musket', 4, 3, 0, 'guard'], ['musket', 6, 4], ['infantry', 7, 3], ['cannon', 3, 1, 0, 'hold'], ['horsearcher', 8, 6]],
  size: [7, 9], spots: [[3, 9], [5, 9], [7, 9], [9, 9], [10, 9], [5, 10], [6, 10], [7, 10]], choose: HUNGARY,
  win: 'mehmedSO',
  turns: [
    [1, [], L(null, '10월 9일. 온몸이 숯처럼 까맣게 멍든 왕이 다시 말에 올랐다. 온 유럽에 왕이 죽었다는 소문이 돌았고, 오스만군도 그렇게 믿었다.'), G('죽은 사람이 왔다고 전해라. 그저께 못 한 이야기를 마저 하러 왔다고!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-5')], T(null, '오스만 기병은 야브워노프스키가 선 왼쪽 날개를 거듭 들이받았다. 왕은 오른쪽을 이끌고 천천히 성채로 다가갔다.'), X('jablonSO', '이번에는 아무도 뒤로 안 갑니다! 갈 거면 저를 밟고 가라고 했습니다!')],
    [6, [weaken(0.82, 'mehmedSO'), startle('osman')], T(null, '달아나는 사람들이 도나우강의 배다리로 몰렸고 다리가 무너졌다. 왕은 왕비에게 이 승리가 빈보다 더 크다고 썼다.'), L('sobieski', '이틀 밤을 잊지 못할 것이오. 그래도 이긴 뒤로는 스무 살은 젊어진 것 같소.')],
  ],
});

// 1683년 10월. 백사십 년 만에 열린 성
export const esztergom = fight('에스테르곰의 바위', 'osman', `
  mm.ccccc.mmmm
  m..c...c..mmm
  mm.cc.cc..mmm
  mmm.c.c..cc.m
  mf.......c..m
  ...f..f..cc..
  .............
  cc.cc.cc.cc..
  .............
  .............
  rrrr.rrr.rrrr`, {
  me: [['sobieski', 5, 9], ['lorraineSO', 7, 9], ['katskiSO', 3, 9]],
  foe: [['granSO', 5, 1, 5], ['musket', 4, 2, 0, 'guard'], ['musket', 6, 2, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['musket', 4, 7], ['musket', 7, 7], ['infantry', 5, 6], ['infantry', 8, 6], ['cavalry', 11, 6], ['cannon', 4, 1, 0, 'hold'], ['cannon', 6, 1, 0, 'hold']],
  size: [7, 9], spots: [[2, 9], [4, 9], [6, 9], [8, 9], [9, 9], [2, 8], [5, 8], [8, 8]], choose: HUNGARY,
  win: 'granSO',
  turns: [
    [1, [], V(null, '1683년 10월, 도나우강 건너의 에스테르곰. 헝가리 사람들이 거룩한 도시라 부르던 곳을 오스만 군대가 백사십 해 동안 쥐고 있었다. 예니체리 오천이 바위 위의 성을 지켰다.'), L('sobieski', '우리 사람들은 집에 가고 싶어 하오. 아름다운 궁전과 토카이 포도주보다 연기 나는 화덕과 시큼한 맥주가 좋다는군.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('lorraineSO', '폐하, 언덕 위에 대포를 올렸습니다. 말 대신 사람이 끌었습니다. 다들 허리를 펴지 못합니다.')],
    [6, [weaken(0.84, 'granSO', 'musket-1', 'musket-2'), startle('osman')], T(null, '성은 보름도 버티지 못하고 문을 열었다. 붙잡힌 파샤들은 하느님이 벌을 주려고 폴란드 왕을 보냈다고 말했다.')],
  ],
});

// 1683년 11월 10일. 세 시간 만에 든 흰 깃발
export const szecseny = fight('세체니의 흰 깃발', 'osman', `
  mmm.cccc.mmm
  mm..c..c..mm
  mm..c..c..mm
  m...cc.c...m
  .cc......cc.
  .c........c.
  .ccc.cc.ccc.
  ............
  .f...f....f.
  ............
  ...f....f...`, {
  me: [['sobieski', 5, 9], ['jakubSO', 7, 9]],
  foe: [['szecsenSO', 5, 1, 5], ['musket', 5, 3, 0, 'guard'], ['musket', 6, 2, 0, 'guard'], ['musket', 3, 6], ['musket', 8, 6], ['infantry', 4, 5], ['infantry', 7, 5], ['cannon', 5, 4, 0, 'hold'], ['cavalry', 9, 3], ['cavalry', 2, 3]],
  size: [6, 8], spots: [[3, 9], [4, 9], [6, 9], [8, 9], [4, 8], [6, 8], [7, 8], [8, 8]], choose: HUNGARY,
  theme: 'snow', win: 'szecsenSO',
  turns: [
    [1, [], L(null, '1683년 11월 10일, 눈보라 속의 세체니. 장군들은 두 사람만 빼고 모두 그냥 지나가자고 했다.'), L('sobieski', '나는 성하고는 운이 좋소. 내가 다가간다는 소문만 듣고도 문을 열더군.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], L(null, '적이 성 밖 마을에 불을 지르자, 왕의 코사크들이 불을 끄고 그대로 바깥 울타리까지 넘어 십자가 깃발을 꽂았다.'), X('jakubSO', '아버지, 저 사람들은 불을 끄러 갔는데 왜 성에 들어가 있습니까?')],
    [6, [weaken(0.84, 'szecsenSO'), startle('osman')], L(null, '세 시간 만에 흰 깃발이 올랐다. 성을 맡은 베이는 왕 앞에서 열병에 걸린 사람처럼 떨었다.'), L('sobieski', '두려워 마시오. 머리카락 하나 다치지 않을 것이오. 나는 일이 잘 풀릴 때 뽐내지 않소. 모두 하느님이 하신 일이니까.')],
  ],
});
