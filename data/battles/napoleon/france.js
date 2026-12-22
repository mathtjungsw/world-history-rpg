import { L, R, S, X, come, fight, startle, weaken } from './kit.js';

// 1814년. 프랑스 땅에서 싸운 두 달

// 브리엔 성. 어릴 때 다니던 학교 앞
export const brienne = fight('브리엔 성의 저녁', 'russia', `
  fff....f...fff
  ff..........cc
  f......c....c.
  ....f..cc.....
  .........c....
  .........c.cc.
  .........c....
  ....f..cc.....
  f......c....c.
  ff..........cc
  fff....f...fff`, {
  theme: 'snow',
  me: [['napoleon', 2, 5], ['gourgaud', 3, 5]],
  foe: [['blucher', 13, 5, 4, 'hold'], ['olsufiev', 9, 5, 3], ['sacken', 12, 3, 3, 'hold'], ['infantry', 8, 3], ['infantry', 8, 7], ['musket', 9, 3], ['musket', 9, 7], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 6, 0, 'guard'], ['cavalry', 4, 1], ['cavalry', 4, 9], ['pahlen', 10, 1, 2]],
  size: [6, 7], spots: [[3, 4], [3, 6], [1, 4], [1, 6], [2, 6]], choose: 'ney victor marmont grouchy drouot lefebvre mortier gerard larrey',
  win: 'olsufiev pahlen blucher',
  turns: [
    [1, [], L(null, '1814년 1월 29일, 저녁을 먹던 블뤼허는 프랑스군이 성문을 두드리고서야 알았다. 그는 말을 끌고 계단을 내려가 뒷문으로 겨우 빠져나갔다.')],
    [3, [come('cavalry-1', 'cavalry-2')], L(null, '코사크가 뒤에서 덮쳤다. 구르고가 황제의 등에 창을 겨눈 코사크를 권총으로 쏘았다.')],
    [5, [come('sacken')], L('napoleon', '저 나무를 안다. 어릴 때 저 아래에서 타소의 『해방된 예루살렘』을 읽었지.')],
  ],
});

// 라로티에르. 네 갈래로 몰려온 연합군
export const larothiere = fight('라로티에르의 눈보라', 'allied', `
  ff....f.......f
  ..............f
  ....cc.....f...
  ....c..........
  ...............
  .....cc........
  .....cc........
  ...............
  ....c..........
  ....cc.....f...
  ..............f
  ff....f.......f`, {
  theme: 'snow',
  me: [['napoleon', 2, 5]],
  foe: [['blucher', 12, 5, 4], ['sacken', 9, 5, 3], ['olsufiev', 9, 7, 2], ['wurttemberg', 9, 1, 3], ['gyulay', 9, 10, 3], ['wrede', 13, 1, 3], ['infantry', 8, 4], ['infantry', 8, 8], ['cannon', 11, 4], ['cannon', 11, 7], ['cavalry', 12, 2], ['musket', 10, 9]],
  size: [6, 7], spots: [[4, 5], [4, 6], [4, 3], [4, 8], [3, 4], [3, 7]], choose: 'victor marmont gerard ney oudinot drouot grouchy nansouty larrey',
  win: { hold: 8 },
  turns: [
    [1, [], R(null, '2월 1일, 훨씬 많은 적이 몰려왔지만 사만 명의 프랑스군은 라로티에르 마을에 끝까지 매달렸다.')],
    [3, [come('blucher', 'wrede')], X('blucher', '앞으로! 앞으로! 오늘은 저자에게 갚을 날이다!')],
    [5, [weaken(0.92, 'sacken')], X(null, '눈이 너무 세차게 내려 열 걸음 앞이 보이지 않는다.')],
    [7, [], R(null, '대포 일흔세 문과 포로 삼천을 잃었다. 황제는 낙심했다. 이튿날 아침 일찍 브리엔 성을 떠나 트루아로 가는 길에 올랐다.')],
  ],
});

// 샹포베르
export const champaubert = fight('샹포베르의 진흙길', 'russia', `
  ff....f....ff
  f...........f
  .....f..c....
  ........cc...
  ..f..........
  .......f.....
  ..f..........
  ........cc...
  .....f..c....
  f...........f
  ff....f....ff`, {
  me: [['napoleon', 1, 5]],
  foe: [['olsufiev', 10, 5, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 8, 5], ['musket', 6, 2], ['musket', 6, 8], ['musket', 9, 4], ['cannon', 9, 3, 0, 'guard'], ['cannon', 9, 7, 0, 'guard'], ['infantry', 10, 6, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 3], [2, 7], [1, 4], [1, 6]], choose: 'marmont ney nansouty mortier drouot grouchy friant lefebvre larrey',
  win: 'olsufiev',
  turns: [
    [1, [], L(null, '2월, 블뤼허가 군대를 마른강을 따라 길게 늘어놓고 파리로 가고 있었다. 나폴레옹은 화평 문서에 서명하기를 그만두고, 숲과 진흙길을 지나 그 허리로 뛰어들었다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], X(null, '총을 쏠 줄 모르는 어린 신병에게 마르몽이 물었다. “장군, 조준은 할 줄 압니다. 장전만 누가 해 주면요.”')],
    [5, [come('cavalry-1')], L(null, '올수피예프의 부대는 견디지 못하고 흩어져 마른강 쪽으로 달아났다.')],
  ],
});

// 몽미라유
export const montmirail = fight('몽미라유의 농가', 'russia', `
  ff.....f....ff
  f............f
  ....f....cc...
  .........c....
  ..............
  ......cc......
  ......cc......
  ..............
  .........c....
  ....f....cc...
  ff...........f
  ffff...f....ff`, {
  names: { musket: '프로이센 엽병' },
  me: [['napoleon', 1, 5]],
  foe: [['sacken', 9, 5, 4], ['yorck', 12, 1, 4, 'hold'], ['infantry', 6, 4], ['infantry', 6, 7], ['infantry', 8, 6], ['musket', 11, 2, 0, 'hold'], ['musket', 12, 3, 0, 'hold'], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 8, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 10]],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [2, 7]], choose: 'ney mortier friant nansouty drouot lefebvre marmont cambronne larrey',
  win: 'sacken yorck',
  turns: [
    [1, [], S(null, '2월 11일, 프랑스군은 만 이천팔백, 자켄과 요르크는 합쳐 이만 이천칠백이었다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2')], X('napoleon', '늙은 근위대를 내보내라. 에핀 농가를 얻으면 오늘 일은 끝난다.')],
    [5, [come('yorck', 'musket-1', 'musket-2')], X('yorck', '자켄을 여기 두고 갈 수는 없다. 길을 열어 준다!')],
  ],
});

// 샤토티에리
export const thierry1814 = fight('샤토티에리의 다리', 'prussia', `
  ff....ccc...f
  f.....c.c....
  .............
  rrrrrr..rrrrr
  rrrrrr..rrrrr
  .............
  ..f.......f..
  .....f.......
  .............
  f...........f
  ff....f....ff
  ff....f....ff`, {
  me: [['napoleon', 6, 11]],
  foe: [['yorck', 7, 1, 4, 'hold'], ['sacken', 5, 5, 3], ['infantry', 4, 6], ['infantry', 8, 6], ['infantry', 6, 5, 1, 'guard'], ['musket', 3, 5], ['musket', 9, 5], ['cannon', 5, 2, 0, 'guard'], ['cannon', 8, 2, 0, 'guard'], ['cavalry', 1, 5], ['cavalry', 11, 5], ['infantry', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[5, 10], [7, 10], [6, 10], [4, 10], [8, 10]], choose: 'mortier ney nansouty friant drouot lefebvre grouchy marmont larrey',
  win: 'sacken yorck',
  turns: [
    [1, [], L(null, '몽미라유에서 호되게 당한 두 군대가 샤토티에리에서 마른강을 건너 달아났다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'sacken')], X('sacken', '다리를 먼저 건너라! 건너면 불을 놓는다!')],
    [5, [come('infantry-4')], X(null, '강가 마을의 농부들이 쇠스랑과 사냥총을 들고 나왔다. 전쟁이 이제 프랑스 사람들의 집 앞까지 왔다.')],
  ],
});

// 보샹
export const vauchamps = fight('보샹의 네모 진', 'prussia', `
  ffff..f...f..ff
  ff...........ff
  f......cc.....f
  .......c.......
  ...f......f....
  ...............
  ...............
  ...f......f....
  .......c.......
  f......cc.....f
  ff...........ff
  ffff..f...f..ff`, {
  me: [['napoleon', 1, 5], ['marmont', 3, 5]],
  foe: [['blucher', 10, 5, 4], ['kleist', 9, 3, 3], ['gneisenau', 11, 6, 2], ['infantry', 6, 5], ['infantry', 7, 4], ['infantry', 7, 7], ['musket', 8, 6], ['musket', 8, 2], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 8, 0, 'guard'], ['infantry', 12, 5], ['cavalry', 9, 9]],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 6], [2, 8], [2, 3]], choose: 'grouchy ney drouot nansouty friant mortier lefebvre larrey cambronne',
  win: 'blucher kleist',
  turns: [
    [1, [], S(null, '2월 14일, 보병이 앞을 막고 그루시의 기병이 옆으로 돌아 뒤를 끊었다. 블뤼허에게는 기병이 세 연대밖에 없었다.')],
    [3, [come('cavalry-1')], S(null, '블뤼허는 군대를 네모 진 여럿으로 나누어, 하나가 버티는 동안 다른 하나가 물러나게 했다. 피투성이의 뒷걸음이었다.')],
    [5, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], L(null, '늙은 원수는 이날 병사처럼 직접 칼을 들고 싸워야 했다.')],
  ],
});

// 모르망
export const mormant = fight('모르망의 새벽', 'russia', `
  ff.........fff
  f.....f......f
  ..............
  ...f....cc....
  ........cc....
  ..............
  ...f.....f....
  ..............
  f.....f......f
  ff.........fff`, {
  me: [['napoleon', 1, 4]],
  foe: [['pahlen', 8, 5, 4], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 7, 7], ['cavalry', 7, 1], ['cavalry', 7, 8], ['cannon', 9, 3, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['musket', 8, 2], ['wrede', 12, 4, 3, 'hold'], ['cavalry', 12, 6, 0, 'hold'], ['musket', 12, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 3], [1, 5]], choose: 'victor gerard oudinot kellermann drouot grouchy ney larrey friant',
  win: 'pahlen wrede',
  turns: [
    [1, [], S(null, '블뤼허를 꺾는 동안 슈바르첸베르크의 대군이 파리 가까이 왔다. 황제는 짐수레에 병사를 태워 하루 반 만에 센강으로 돌아왔다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], X('pahlen', '물러나게 해 달라고 어젯밤에 말하지 않았는가! 이제는 늦었다, 네모 진을 짜라!')],
    [5, [come('wrede', 'cavalry-3')], X(null, '에스파냐에서 돌아온 늙은 용기병들이 네모 진을 부수었다.')],
  ],
});

// 몽트로
export const montereau = fight('몽트로의 대포', 'austria', `
  ff...f......ff
  f............f
  ....f...cc....
  .......cc.....
  ..............
  ...f....c..f..
  ........c.....
  ..............
  rrrrrrr..rrrrr
  rrrrrrr..rrrrr
  ....cc....cc..
  f...........ff`, {
  name: '뷔르템베르크·오스트리아군',
  me: [['napoleon', 2, 4]],
  foe: [['wurttemberg', 9, 4, 4, 'hold'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 5, 1, 'guard'], ['infantry', 6, 2], ['infantry', 6, 6], ['musket', 7, 2], ['musket', 7, 7], ['cannon', 9, 3, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cavalry', 10, 1], ['bianchi', 8, 10, 3, 'hold'], ['infantry', 6, 11, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [3, 3], [3, 6], [2, 3], [2, 6], [1, 5]], choose: 'gerard victor drouot grouchy oudinot kellermann ney friant larrey',
  win: 'wurttemberg bianchi',
  turns: [
    [1, [], R(null, '2월 18일. 이날 하루 황제는 해 뜨기 전부터 편지 열한 통을 쓰고, 전투를 하고, 대포를 직접 겨누고, 원수 한 사람과 장군 둘을 꾸짖었다.')],
    [3, [weaken(0.87, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2')], L('napoleon', '얘들아, 걱정하지 마라! 나를 죽일 포탄은 아직 만들어지지 않았다.')],
    [5, [come('bianchi', 'infantry-5')], R(null, '파졸의 기병이 눈부신 돌격으로 다리를 통째로 빼앗았다.')],
  ],
});

// 크라온
export const craonne = fight('크라온 고원', 'russia', `
  mmmf.....fmmmm
  mm.........mmm
  m....f........
  ..........c...
  ...f....c..c..
  ........c.....
  ........c..c..
  ...f......c...
  m....f........
  mm.........mmm
  mmmf.....fmmmm`, {
  me: [['napoleon', 1, 5], ['ney', 3, 4]],
  foe: [['vorontsov', 9, 5, 4, 'hold'], ['sacken', 13, 5, 3, 'hold'], ['stpriest', 9, 3, 2], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 7, 2], ['musket', 7, 8], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 9], ['infantry', 12, 4, 0, 'hold']],
  size: [6, 7], spots: [[3, 6], [2, 5], [2, 3], [2, 7], [1, 4]], choose: 'victor drouot grouchy nansouty mortier friant gerard larrey marmont',
  win: 'vorontsov stpriest',
  turns: [
    [1, [], R(null, '3월 7일, 좁고 긴 고원에서 가장 피비린내 나는 싸움이 벌어졌다. 네가 다섯 번 비탈을 올랐고 다섯 번 밀려났다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('vorontsov', '한 걸음도 물러나지 마라. 물러날 때는 행진하듯 물러난다.')],
    [6, [weaken(0.87, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2')], R(null, '황제가 도착해 근위대의 기병과 대포로 여섯 번째 공격을 했다.'), L(null, '러시아군은 열병식을 하듯 천천히 물러났다. 대포 한 문도 얻지 못했다.')],
  ],
});

// 랑. 이기지 못한 언덕
export const laon = fight('안개 낀 랑의 언덕', 'prussia', `
  fff...f....mmm
  ff.........cmm
  f.....f...cc.m
  ..........c...
  ...f..cc..c...
  ......c.......
  ......c...c...
  ...f..cc..c...
  ..........cc.m
  ff.........cmm
  fff...f....mmm`, {
  theme: 'fog',
  me: [['napoleon', 1, 5]],
  foe: [['blucher', 13, 5, 4, 'hold'], ['bulow', 11, 4, 4, 'hold'], ['gneisenau', 12, 6, 3, 'hold'], ['winzingerode', 9, 9, 3], ['yorck', 9, 1, 4], ['infantry', 8, 4], ['infantry', 8, 6], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['musket', 7, 3], ['musket', 7, 7], ['kleist', 12, 3, 3, 'hold']],
  size: [6, 7], spots: [[3, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 6]], choose: 'ney mortier drouot marmont victor friant grouchy nansouty larrey',
  win: { hold: 9 },
  turns: [
    [1, [], L(null, '3월 9일, 짙은 안개를 타고 언덕 아래까지 올라갔다. 안개가 걷히자 포탄이 쏟아졌다.')],
    [3, [come('bulow')], X('bulow', '겨우 저만큼이었나? 안개 때문에 온 프랑스군이 온 줄 알았구나.')],
    [5, [come('kleist')], L(null, '이튿날 새벽 네 시, 말에 오르던 황제에게 소식이 왔다. 밤사이 마르몽의 군단이 습격을 받아 무너졌다는 것이었다.')],
    [7, [], L(null, '그래도 하루를 더 싸우고, 대포 서른 문과 만 명을 잃은 채 물러났다.')],
  ],
});

// 랭스
export const reims = fight('랭스의 한밤', 'russia', `
  ff......ccccc
  f.......c...c
  ...f....c...c
  ........c...c
  .............
  ........c...c
  ...f....c...c
  ........c...c
  f.......c...c
  ff......ccccc`, {
  theme: 'night', names: { infantry: '프로이센 후비군' },
  me: [['napoleon', 1, 4]],
  foe: [['stpriest', 7, 4, 4], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 8, 3, 1, 'guard'], ['infantry', 8, 5, 1, 'guard'], ['musket', 6, 2], ['musket', 6, 7], ['cannon', 9, 4, 0, 'guard'], ['cavalry', 7, 1], ['cavalry', 7, 8], ['musket', 11, 4, 0, 'hold'], ['chernyshev', 11, 6, 2, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 3], [2, 5], [1, 3], [1, 5]], choose: 'marmont ney drouot friant nansouty mortier gerard larrey victor',
  win: 'stpriest chernyshev',
  turns: [
    [1, [], L(null, '프랑스에서 망명한 생프리에스트가 러시아군을 이끌고 랭스를 갑자기 차지했다. 황제가 뜻밖에 나타나 밤중에 도시를 빼앗았다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'stpriest')], L(null, '생프리에스트가 쓰러졌다. 공보에는 모로를 죽인 바로 그 대포가 그를 맞혔다고 적혔지만, 그것을 확인할 수 있는 사람은 없었다.')],
    [5, [come('chernyshev', 'musket-3')], X(null, '랭스 사람들이 창마다 촛불을 켜고 황제를 맞았다.')],
  ],
});

// 아르시. 앞에서 터진 포탄
export const arcis = fight('아르시쉬르오브', 'austria', `
  ff.....f.....ff
  f.............f
  ...........f...
  ....f..........
  .........f.....
  ...............
  ..cc...........
  ..c...f........
  rrr..rrrrrrrrrr
  rrr..rrrrrrrrrr
  ...............
  ff...f......fff`, {
  names: { cavalry: '코사크', infantry: '연합군 척탄병', musket: '연합군 저격병', cannon: '연합군 포대' },
  me: [['napoleon', 5, 1]],
  foe: [['schwarzenberg', 13, 3, 4, 'hold'], ['wrede', 9, 6, 4], ['wurttemberg', 11, 1, 3], ['platov', 4, 7, 3, 'guard'], ['cavalry', 3, 6, 0, 'guard'], ['cavalry', 5, 6, 0, 'guard'], ['infantry', 10, 3], ['infantry', 10, 5], ['cannon', 12, 4], ['cannon', 12, 6], ['gyulay', 13, 5, 3], ['musket', 5, 7, 0, 'guard']],
  size: [6, 7], spots: [[4, 1], [6, 1], [4, 2], [5, 2], [6, 2], [3, 2]], choose: 'ney drouot friant oudinot gerard nansouty lefebvre larrey macdonald',
  win: { reach: [[3, 10], [4, 10], [5, 10]], to: '오브강 건너' }, victory: { title: '오브강을 건너 물러났다', verb: '물러남' },
  turns: [
    [1, [], X(null, '3월 20일, 물러나는 줄 알았던 슈바르첸베르크의 온 군대가 아르시 앞에 나타났다.')],
    [3, [come('schwarzenberg')], X('napoleon', '달아나는 자들은 다리에서 나를 지나가야 할 것이다! 나보다 먼저 건널 사람이 있는가?')],
    [5, [], R(null, '포탄 하나가 황제 바로 앞에 떨어졌다. 그는 말을 그쪽으로 몰았다. 포탄이 터져 말이 쓰러졌지만, 연기 속에서 그는 다치지 않고 일어나 다른 말에 올랐다.')],
  ],
});

// 생디지에. 마지막으로 이긴 싸움
export const saintdizier = fight('생디지에, 마지막 승리', 'russia', `
  ff......f...ff
  f............f
  ....rr..f.....
  ....rr....cc..
  ....rr....c...
  ..............
  ....rr....c...
  ....rr....cc..
  ....rr..f.....
  f............f
  ff......f...ff`, {
  me: [['napoleon', 1, 5]],
  foe: [['winzingerode', 11, 5, 5, 'hold'], ['chernyshev', 8, 4, 4], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 8, 1], ['cavalry', 8, 9], ['musket', 9, 3], ['musket', 9, 7], ['cannon', 10, 5, 0, 'guard'], ['cavalry', 10, 2], ['infantry', 11, 6, 0, 'hold'], ['cannon', 11, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [2, 7]], choose: 'macdonald oudinot ney drouot gerard friant lefebvre cambronne larrey',
  win: 'winzingerode chernyshev',
  turns: [
    [1, [], X(null, '적의 뒤를 끊으면 적이 돌아설 것이다. 나폴레옹은 동쪽으로 갔다. 그러나 붙잡힌 편지로 그 뜻을 안 연합군은 파리로 곧장 갔다.')],
    [3, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('winzingerode', '너무 많다. 이것은 뒤를 지키는 부대가 아니라 황제의 본대다!')],
    [5, [come('infantry-1', 'cannon-2')], X('napoleon', '기병뿐이라고? …보병은 어디 있는가. 저들의 본대는 어디로 갔는가.')],
  ],
});
