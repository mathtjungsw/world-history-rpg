import { ALPS, B, G, ITALY, P, X, come, fight, startle, weaken } from './kit.js';

// 이탈리아와 알프스(1799년)

// 1799년 4월. 아다강. 밤사이 놓은 다리로 트레초에 올라 바프리오에서 모로와 맞섰다.
export const addaBridge = fight('아다강의 밤 다리', 'france', `
  ...r.....f...cc
  ...rr........cc
  ....r...f......
  ....r..........
  ...............
  ....r.....c....
  ....r.....c....
  ...rr...f......
  ...r.........cc
  ...r.....f...cc`, {
  us: '연합군', name: '이탈리아의 프랑스군',
  me: [['suvorov', 2, 4], ['denisovCossack', 5, 3]],
  foe: [['moreau', 13, 4, 4, 'hold'], ['serurier', 12, 1, 3, 'hold'], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 9, 4], ['musket', 8, 1], ['musket', 8, 8], ['cannon', 10, 5, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 11, 3], ['cavalry', 11, 7], ['infantry', 12, 5, 0, 'hold'], ['musket', 12, 4, 0, 'hold']],
  size: [6, 8], spots: [[3, 4], [2, 3], [2, 5], [1, 4], [5, 5], [1, 5]], choose: ITALY,
  win: 'moreau', bonus: 12,
  turns: [
    [1, [], B(null, '여기에 다리는 못 놓는다고 공병이 말했다. 샤스텔러는 새벽 다섯 시까지 놓고야 말았다.'), X('denisovCossack', '프랑스군은 강이 지켜 주는 줄 알고 자더군요. 깨워 주고 왔습니다.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'infantry-3')], B(null, '전날 밤에야 지휘를 맡은 모로가 말을 달려왔으나, 군대는 백 리에 흩어져 있었다. 하마터면 코사크에게 잡힐 뻔했다.')],
    [7, [startle('france'), come('serurier')], B(null, '홀로 남은 세뤼리에의 삼천 명은 이튿날 무기를 내려놓았다. 이틀 뒤 부활절, 수보로프는 밀라노에 들어갔다.')],
  ],
});

// 1799년 6월 17일. 서른여섯 시간에 이백십 리를 걸어 티도네강에 닿았다.
export const tidoneMarch = fight('서른여섯 시간의 끝', 'france', `
  f......r....f..
  .......r.......
  ....f..rr......
  ........r...f..
  ...............
  ........r......
  ....f..rr......
  .......r....f..
  .......r.......
  f......rr...f..`, {
  us: '연합군', name: '나폴리에서 온 프랑스군', names: { cavalry: '폴란드 창기병', infantry: '폴란드 군단' },
  me: [['suvorov', 1, 4], ['bagration', 2, 4]],
  foe: [['dombrowski', 9, 2, 3], ['victor', 12, 4, 4, 'hold'], ['cavalry', 6, 1], ['cavalry', 6, 3], ['infantry', 6, 5], ['infantry', 9, 4], ['musket', 6, 7], ['musket', 9, 6], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 5, 0, 'guard'], ['infantry', 11, 3], ['musket', 11, 6], ['cavalry', 12, 8, 0, 'hold']],
  size: [6, 8], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [0, 4], [0, 5]], choose: ITALY,
  win: 'dombrowski victor',
  turns: [
    [1, [], B(null, '6월의 뙤약볕 아래 서른여섯 시간에 이백십 리. 길가에 쓰러진 병사가 줄보다 길었다.'), B('bagration', '잠깐만 숨을 돌리게 해 주십시오. 백 명이던 중대에 마흔 명도 남지 않았습니다.')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'infantry-1')], B('suvorov', '마흔 명? 막도날에게는 스무 명도 없을 것이다. 앞으로! 만세!')],
    [6, [startle('france'), come('cavalry-3')], B(null, '군악대가 연주하고 합창대가 노래했다. 총을 들 힘도 없던 병사들이 총검을 겨누고 걸어 나갔다.')],
  ],
});

// 6월 18일. 트레비아 이틀째
export const trebbiaSecond = fight('트레비아의 이튿날', 'france', `
  ..f...rrrr...f.
  .....rr..rr....
  ......r..r.....
  ...f..rr.......
  ...............
  ...............
  ......rr.......
  ...f..r..r.....
  .....rr..rr....
  ..f...rrrr...f.`, {
  us: '연합군', name: '막도날의 군대', names: { infantry: '프랑스 반여단' },
  me: [['suvorov', 1, 5], ['bagration', 3, 2]],
  foe: [['dombrowski', 6, 4, 3], ['victor', 10, 3, 4], ['salme', 10, 6, 3], ['infantry', 7, 5], ['infantry', 8, 3], ['infantry', 8, 7], ['musket', 7, 1], ['musket', 7, 8], ['cavalry', 9, 5], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 5, 0, 'guard'], ['cavalry', 12, 2, 0, 'hold'], ['musket', 12, 6, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [3, 3], [1, 6]], choose: ITALY,
  win: 'dombrowski victor salme',
  turns: [
    [1, [], B(null, '이날의 암호는 ‘테레사와 콜린’. 마흔두 해 전 오스트리아가 이긴 날이었다. 옛날 한니발이 이긴 그 강이기도 했다.'), G('한니발은 여기서 추운 겨울에 이겼다. 우리는 더운 여름이니 발은 덜 시리겠군.')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2', 'infantry-3')], B(null, '멜라스는 보내라는 예비대를 끝내 보내지 않았다. 러시아군만으로 마른 강바닥까지 밀어붙였다.')],
    [7, [startle('france'), come('cavalry-2')], B(null, '밤 아홉 시, 프랑스 대대가 달빛 속에 강바닥으로 내려와 물속에서 다시 어지럽게 싸웠다.')],
  ],
});

// 6월 19일. 트레비아 사흘째. 커다란 돌에 누워 있던 수보로프가 말에 올랐다.
export const trebbiaStone = fight('움직이지 않는 돌', 'france', `
  f....f...rrrr..
  .........r..rr.
  ..........r..r.
  ...f.....rr....
  ...............
  ...............
  .........rr....
  ...f......r..r.
  .........r..rr.
  f....f...rrrr..`, {
  us: '연합군', name: '막도날의 군대', names: { infantry: '프랑스 반여단' },
  me: [['suvorov', 1, 4], ['rosenbergA', 3, 5]],
  foe: [['macdonald', 13, 5, 4, 'hold'], ['victor', 8, 4, 3], ['infantry', 6, 3], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 7, 2], ['musket', 7, 7], ['cavalry', 8, 1], ['cavalry', 8, 8], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 5, 0, 'guard'], ['infantry', 12, 4, 0, 'hold'], ['musket', 12, 6, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 3], [2, 6], [1, 5], [1, 3]], choose: ITALY,
  win: 'victor macdonald',
  turns: [
    [1, [], B('rosenbergA', '한 연대가 둘러싸였습니다. 물러나야 합니다!'), B('suvorov', '이 돌을 들어 보게. 못 들겠지? 러시아군을 물러나게 하는 것도 그만큼 안 되는 일이네.')],
    [3, [weaken(0.86, 'victor', 'infantry-1', 'infantry-2')], B(null, '바그라티온마저 병사가 반이나 줄었다고 하자, 셔츠 바람의 수보로프는 말에 뛰어올라 밀려나는 대대 속으로 들어갔다. “더 끌고 와라, 더! …서라!”')],
    [6, [startle('france'), weaken(0.87, 'macdonald')], B(null, '돌아선 대대가 강바닥까지 밀어냈다. 왼쪽에서는 리히텐슈타인이 하루에 말 네 필을 잃으며 버텼다. 그날 밤 막도날이 물러났다.')],
  ],
});

// 6월 21일. 산조르조의 뒤쫓기
export const sanGiorgioChase = fight('산조르조의 뒤쫓기', 'france', `
  ff.....f....rr
  f...........rr
  ......cc....r.
  ......c.....r.
  ..............
  ..............
  ......c.....r.
  ......cc....r.
  f...........rr
  ff.....f....rr`, {
  us: '연합군', name: '막도날의 뒤쪽 부대', names: { infantry: '프랑스 반여단' },
  me: [['suvorov', 1, 4]],
  foe: [['victor', 12, 5, 4, 'hold'], ['halfBrigade17', 9, 4, 3], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['musket', 6, 2, 0, 'guard'], ['musket', 6, 7, 0, 'guard'], ['infantry', 8, 5], ['cannon', 9, 3, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 8], ['musket', 11, 4]],
  size: [6, 7], spots: [[2, 3], [2, 4], [2, 5], [2, 6], [1, 5], [1, 3]], choose: ITALY,
  win: 'halfBrigade17 victor', bonus: 10,
  turns: [
    [1, [], B(null, '동이 트기 전에 병사들을 깨우러 나선 수보로프는 적이 밤새 떠났다는 말을 들었다.'), G('떠났다고? 인사도 없이? 그러면 우리가 따라가서 인사하지. 뛰어라!')],
    [4, [weaken(0.85, 'halfBrigade17')], X('halfBrigade17', '우리 연대의 이름을 아는가? 옛 오베르뉴 연대다. …탄약이 몇 발이나 남았나?')],
    [7, [startle('france'), come('musket-3')], B(null, '제17반여단이 무기를 내려놓았고 빅토르의 짐과 서류까지 남겨졌다. 닷새 동안 프랑스군은 절반을 잃었다.')],
  ],
});

// 1799년 8월. 노비. 주베르가 초반에 쓰러지고 모로가 하루 종일 언덕을 지켰다.
export const noviHeights = fight('노비의 언덕', 'france', `
  ........fmmmmm
  .......f..mm..
  .......mm.....
  ........m...f.
  .......cc.....
  .......cc.....
  ........m...f.
  .......mm.....
  .......f..mm..
  ........fmmmmm`, {
  us: '연합군', name: '주베르의 군대',
  me: [['suvorov', 1, 5], ['kray', 3, 1], ['melas', 3, 8]],
  foe: [['joubert', 9, 1, 3], ['moreau', 12, 5, 4, 'hold'], ['saintCyr', 9, 5, 3, 'guard'], ['infantry', 8, 1], ['infantry', 9, 3], ['infantry', 9, 6], ['musket', 7, 4, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['musket', 8, 8, 0, 'guard'], ['cannon', 8, 4, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['cavalry', 11, 3], ['infantry', 11, 7, 0, 'hold']],
  size: [8, 9], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 5]], choose: ITALY,
  win: 'joubert saintCyr moreau',
  turns: [
    [1, [], B(null, '새벽, 크라이가 왼쪽 언덕을 올랐다. 겨우 서른 살의 총사령관 주베르가 맨 앞으로 달려 나오다 총에 맞았다.'), X('kray', '저 언덕을 또 올라가라고요? …명령이라면 세 번이라도 올라가지요.')],
    [4, [weaken(0.86, 'joubert', 'infantry-1', 'infantry-2')], B(null, '바그라티온이 노비의 성벽에 두 번 부딪쳐 두 번 다 물러났다. 수보로프가 노래를 부르며 병사들 사이를 달렸다.')],
    [7, [startle('france'), weaken(0.86, 'moreau', 'saintCyr')], B(null, '오후 네 시, 멜라스가 강을 따라 언덕 뒤로 돌아갔다. 좁은 골짜기로 물러나던 프랑스군이 수레와 뒤엉켜 무너졌다.'), X('melas', '이번에는 늦지 않았지요? 이번에는 말입니다.')],
  ],
});

// 1799년 9월 24일. 고트하르트 고개
export const gotthardPass = fight('고트하르트의 안개', 'france', `
  mmmmm..mmmmmmm
  mmm...f..mmmmm
  mm...mm...mmmm
  m...mmmm....mm
  ..........c...
  ..........c...
  m...mmmm....mm
  mm...mm...mmmm
  mmm...f..mmmmm
  mmmmm..mmmmmmm`, {
  theme: 'fog', us: '알프스를 넘는 군대', name: '르쿠르브의 군대', names: { infantry: '프랑스 척탄병' },
  me: [['suvorov', 1, 4], ['bagration', 3, 7]],
  foe: [['gudin', 12, 4, 4, 'hold'], ['infantry', 8, 4], ['infantry', 8, 5], ['musket', 6, 1, 0, 'guard'], ['musket', 6, 8, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['infantry', 10, 4, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['musket', 11, 3], ['musket', 11, 6], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 5], [1, 5], [0, 4], [0, 5]], choose: ALPS,
  win: 'gudin',
  turns: [
    [1, [], B(null, '알프스의 고개는 가파르고 안개가 짙었다. 정면으로 두 번 올라가 두 번 다 밀려 내려왔다. 천이백 명이 다쳤다.')],
    [4, [weaken(0.85, 'musket-1', 'musket-2', 'infantry-1', 'infantry-2')], X('bagration', '바위를 기어 옆으로 돌겠습니다. 염소가 가는 길이면 추격병도 갑니다!')],
    [7, [startle('france')], P(null, '오후 네 시, 옆 산마루에 바그라티온이 나타났다. 수보로프가 신호를 보내자 모두 다시 달려 올라갔다.'), G('무덤을 파라, 내가 누울 테니! …이 말은 훗날 사람들이 지어냈다더군. 나라면 했을 법도 하지만.')],
  ],
});

// 9월 25일. 우리 구멍과 악마의 다리
export const devilsBridge = fight('악마의 다리', 'france', `
  mmmmmrrmmmmmm
  mmmm.rr..mmmm
  mmm..rr....mm
  mm...rr.....m
  c............
  mm...rr.....m
  mmm..rr....mm
  mmmm.rr..mmmm
  mmmmmrrmmmmmm`, {
  us: '알프스를 넘는 군대', name: '르쿠르브의 군대',
  me: [['suvorov', 0, 4], ['trubnikov', 4, 1], ['trevogin', 4, 7]],
  foe: [['lecourbe', 11, 4, 4, 'hold'], ['infantry', 7, 4, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['musket', 7, 2, 0, 'guard'], ['musket', 7, 6, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['musket', 9, 3], ['musket', 9, 5], ['loison', 10, 6, 2], ['infantry', 11, 3, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [2, 4], [3, 4], [3, 3], [3, 5]], choose: ALPS,
  win: 'lecourbe',
  turns: [
    [1, [], B(null, '바위를 뚫은 굴은 네 걸음 너비에 여든 걸음 길이. 나서면 곧 벼랑이고, 저 아래 로이스강 위에 돌다리가 걸려 있었다.'), X('trubnikov', '삼백 명으로 굴 위의 산을 타겠습니다. 아래를 보지 말라고 일러 두었습니다. 저도 안 볼 겁니다.')],
    [4, [weaken(0.85, 'infantry-1', 'musket-1', 'musket-2', 'cannon-1')], B(null, '트레보긴의 이백 명이 허리까지 차는 얼음물을 건넜다. 프랑스군은 작은 아치를 끊고 물러섰다.'), X('trevogin', '물살이 말보다 셉니다! 손을 놓지 마라. 옆 사람 손이 다리다!')],
    [7, [startle('france'), weaken(0.87, 'lecourbe')], P(null, '헛간을 헐어 온 통나무를 장교들의 허리띠로 묶어 끊긴 다리를 이었다. 한 줄로 서서 그 위를 건넜다.')],
  ],
});
