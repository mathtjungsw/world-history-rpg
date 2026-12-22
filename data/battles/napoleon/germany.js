import { B, C, L, R, S, X, come, fight, startle, weaken } from './kit.js';

// 1813년. 뤼첸에서 라이프치히, 하나우까지

// 뤼첸. 어린 신병들의 첫 싸움
export const lutzen = fight('뤼첸의 네 마을', 'prussia', `
  ff....f......f
  f.............
  .....cc....f..
  .....c........
  ........cc....
  .........c....
  .....c........
  .....cc...f...
  ........c.....
  f.......cc....
  ff....f......f`, {
  names: { cavalry: '러시아 근위 기병' },
  me: [['napoleon', 1, 5], ['ney', 4, 5]],
  foe: [['wittgenstein', 13, 5, 4, 'hold'], ['blucher', 9, 3, 4], ['yorck', 9, 7, 3], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 7, 2], ['musket', 7, 8], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 11, 1], ['cavalry', 11, 9], ['kleist', 12, 3, 2, 'hold']],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 5], [2, 4], [2, 6]], choose: 'marmont drouot bertrand macdonald mortier eugene lauriston larrey duroc',
  win: 'blucher yorck',
  turns: [
    [1, [], L(null, '1813년 5월 2일, 짙은 아침 안개를 틈타 엘스터강을 건넌 연합군이 길게 늘어선 프랑스군의 옆을 쳤다. 바로 전날 베시에르 원수가 죽었다.')],
    [3, [come('kleist')], X('ney', '처음 싸우는 아이들이 옛 병사들보다 낫다! 무서운 것을 아직 모른다!')],
    [5, [weaken(0.87, 'infantry-1', 'infantry-2', 'blucher')], X(null, '드루오가 근위대의 대포 팔십 문을 한데 모아 가운데를 열었다.')],
    [7, [], L(null, '이겼지만 포로도 대포도 얻지 못했다. 기병이 모자랐다. 싸움 한 번으로 전쟁이 끝나던 날은 지나갔다.')],
  ],
});

// 바우첸
export const bautzen = fight('바우첸의 두 줄 진지', 'russia', `
  ff..f.r...f..ff
  f.....r......cc
  ......r....c...
  ...f.......c...
  .....cr........
  ....cc.......c.
  .....cr........
  ...........c...
  ..f...r....c...
  .............cc
  mm....r...m..mm
  mmm...r..mmmmmm`, {
  me: [['napoleon', 2, 5]],
  foe: [['wittgenstein', 14, 5, 4, 'hold'], ['blucher', 11, 1, 4, 'hold'], ['miloradovich', 9, 5, 3], ['kleist', 8, 3, 3], ['barclay', 10, 0, 3, 'hold'], ['infantry', 7, 4], ['infantry', 7, 7], ['cannon', 11, 3, 0, 'guard'], ['cannon', 11, 7, 0, 'guard'], ['musket', 8, 9], ['wurttembergEugen', 9, 8, 2], ['cavalry', 12, 5]],
  size: [7, 8], spots: [[4, 4], [3, 5], [4, 6], [3, 4], [3, 6], [2, 4], [2, 6]], choose: 'ney oudinot macdonald marmont bertrand drouot lauriston mortier duroc',
  win: 'kleist miloradovich blucher',
  turns: [
    [1, [], X(null, '5월 20일, 슈프레강을 건넜다. 이튿날 네가 북쪽에서 적의 뒤로 돌아올 때까지 한가운데를 붙잡아야 한다.')],
    [4, [come('barclay', 'cavalry-1')], X('blucher', '이 언덕은 프로이센의 테르모필레다!')],
    [6, [startle('russia'), weaken(0.9, 'blucher')], X(null, '네의 군단이 프라이티츠에 나타났지만 너무 일찍 언덕 쪽으로 돌았다. 연합군은 열린 길로 빠져나갔다.')],
  ],
});

// 라이헨바흐. 뒤쫓는 싸움에서 뒤로크를 잃었다.
export const reichenbach = fight('라이헨바흐의 뒤쫓기', 'russia', `
  ff......ff....
  f.........f...
  .....f....cc..
  ...........c..
  ..f.....f.....
  ..............
  ..f.....f.....
  ...........c..
  .....f....cc..
  f.........f...
  ff......ff....`, {
  me: [['napoleon', 1, 5], ['duroc', 2, 5]],
  foe: [['wurttembergEugen', 11, 5, 4, 'hold'], ['miloradovich', 9, 4, 3], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 7, 2], ['musket', 7, 8], ['cavalry', 9, 1], ['cavalry', 9, 9], ['pahlen', 12, 5, 2, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'macdonald reynier drouot marmont lauriston nansouty mortier larrey victor',
  win: 'wurttembergEugen miloradovich',
  turns: [
    [1, [], X('napoleon', '이렇게 죽이고도 아무것도 얻지 못하다니! 저자들은 못 하나 남기지 않는구나!')],
    [3, [come('pahlen')], X('duroc', '폐하, 너무 앞으로 나오셨습니다. 저쪽 나무 뒤로 가시지요.')],
    [5, [weaken(0.88, 'cannon-1', 'cannon-2')], C(null, '나무를 부러뜨리고 튄 포탄이 뒤로크의 배를 찢었다. 라레가 달려왔지만 손쓸 길이 없었다.')],
  ],
});

// 드레스덴
export const dresden = fight('드레스덴의 비', 'austria', `
  rrrr..rrrrrrrr
  rrrr..rrrrrrrr
  .ccc.........f
  .c..c....f....
  .....c........
  ...........c..
  .....c.....c..
  .c..c.........
  .ccc....f.....
  ..........f..f
  ff...........f
  fff...f.....ff`, {
  me: [['napoleon', 3, 5]],
  foe: [['schwarzenberg', 13, 6, 4, 'hold'], ['wittgenstein', 9, 2, 3], ['kleist', 9, 4, 3], ['gyulay', 8, 9, 2], ['klenau', 5, 10, 2], ['infantry', 7, 4], ['infantry', 7, 6], ['cannon', 10, 5, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['musket', 7, 3], ['musket', 7, 8], ['cavalry', 11, 9], ['infantry', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[4, 4], [4, 5], [4, 6], [3, 4], [3, 6], [2, 5], [2, 6]], choose: 'murat ney mortier victor drouot vandamme marmont nansouty mouton',
  win: 'wittgenstein kleist gyulay klenau',
  turns: [
    [1, [], X(null, '1813년 8월 26일, 연합군 대군이 드레스덴 앞에 나타났다. 사흘 밤낮을 걸어온 근위대가 마침 다리를 건너 성안으로 들어왔다.')],
    [4, [weaken(0.88, 'gyulay', 'klenau', 'infantry-1', 'infantry-2')], X(null, '밤새 쏟아진 비로 총이 젖었다. 뮈라의 기병이 왼쪽 골짜기에 갇힌 오스트리아 보병에게 다가간다.')],
    [6, [startle('austria')], L(null, '저녁에 한 농부가 피 묻은 장화와 그레이하운드를 가져왔다. 개의 목걸이에 “모로”라고 적혀 있었다. 연합군에 가 있던 옛 경쟁자 모로가 두 다리를 잃고 죽은 것이다.')],
  ],
});

// 라이프치히 첫날. 바하우
export const wachau = fight('라이프치히 바하우', 'allied', `
  ff.....c......f
  f......cc....f.
  ...............
  ....f......cc..
  ......cc....c..
  .......c.......
  ...............
  ......cc....c..
  ....f......cc..
  ...............
  f....c.......f.
  rrr..cc....rrrr`, {
  names: { infantry: '연합군 척탄병', cavalry: '러시아 근위 기병' },
  me: [['napoleon', 2, 5], ['murat', 3, 6]],
  foe: [['schwarzenberg', 14, 5, 4, 'hold'], ['wittgenstein', 11, 5, 4, 'hold'], ['wurttembergEugen', 8, 4, 3], ['kleist', 8, 9, 3], ['klenau', 9, 1, 3], ['merveldt', 7, 10, 2], ['infantry', 8, 7], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 7, 0, 'guard'], ['cannon', 10, 5, 0, 'guard'], ['cavalry', 12, 2], ['cavalry', 12, 9], ['infantry', 13, 6, 0, 'hold']],
  size: [7, 8], spots: [[4, 5], [4, 4], [4, 7], [3, 4], [3, 7], [2, 6]], choose: 'drouot victor augereau poniatowski oudinot mortier macdonald lauriston nansouty',
  win: 'wurttembergEugen kleist klenau wittgenstein',
  turns: [
    [1, [], R(null, '싸움 전날 밤, 황제가 “그대는 이제 카스틸리오네의 오주로가 아니다”라고 하자 오주로가 대꾸했다. “이탈리아의 옛 병사들을 돌려주시오. 그러면 내가 그 오주로인 것을 보여 드리겠소.”')],
    [3, [weaken(0.88, 'wurttembergEugen', 'infantry-1', 'cannon-3')], X(null, '드루오의 대포 백오십 문이 가운데를 찢었다.')],
    [5, [come('cavalry-1', 'cavalry-2', 'infantry-2')], X('murat', '흉갑기병, 박차를 넣어라! 저 언덕에 황제가 셋이나 있다!')],
    [7, [], R(null, '같은 날 북쪽에서는 블뤼허가 마르몽에게 달려들고 있었다. 나폴레옹은 그날 아침까지도 북쪽의 위험을 믿지 않았다.')],
  ],
});

// 라이프치히 사흘째. 프롭스트하이다
export const probstheida = fight('프롭스트하이다', 'allied', `
  ..f..........ff
  ............f..
  .cc....cc......
  .cc....c.......
  ......c.....f..
  ......cc.......
  ......c........
  .cc....c.....f.
  .cc....cc......
  ............f..
  rr..f........ff
  rrrr....f...fff`, {
  names: { infantry: '연합군 척탄병', cavalry: '코사크' },
  me: [['napoleon', 3, 5], ['drouot', 5, 5]],
  foe: [['schwarzenberg', 14, 5, 4, 'hold'], ['kleist', 9, 5, 3], ['wittgenstein', 11, 4, 3], ['bennigsen', 11, 1, 4], ['bianchi', 9, 9, 3], ['blucher', 8, 0, 3], ['infantry', 9, 4], ['infantry', 9, 6], ['cannon', 10, 3], ['cannon', 10, 7], ['cavalry', 13, 2], ['platov', 13, 8, 2], ['infantry', 13, 5]],
  size: [7, 8], spots: [[5, 4], [5, 6], [6, 3], [6, 7], [4, 5], [4, 4]], choose: 'victor macdonald ney poniatowski murat oudinot lauriston marmont mortier',
  win: { hold: 9 },
  turns: [
    [1, [], S(null, '10월 18일, 프랑스군은 라이프치히 둘레에 활처럼 늘어섰다. 가운데는 앞으로 튀어나온 프롭스트하이다 마을이었고, 나폴레옹은 늙은 근위대와 함께 톤베르크 언덕에 있었다.')],
    [3, [come('bennigsen')], X('drouot', '담 하나, 집 하나에 대포 하나씩입니다. 마을은 지킬 수 있습니다.')],
    [5, [come('blucher')], X(null, '한창 싸우는 가운데 작센의 부대가 북소리를 울리며 적에게 넘어가, 포문을 돌렸다.')],
    [7, [], S(null, '황제의 가장 큰 걱정은 물러날 길이었다. 늪과 강 위로 좁은 둑길 하나와 다리 하나뿐이었다.')],
  ],
});

// 엘스터 다리
export const elster = fight('엘스터 다리', 'allied', `
  f....rr.....ccc
  .....rr........
  ..f..rr..cc....
  .....rr..c....c
  .....rr........
  ...............
  .....rr........
  .....rr..c....c
  ..f..rr..cc....
  .....rr........
  f....rr.....ccc`, {
  names: { infantry: '연합군 척탄병', cavalry: '코사크' },
  me: [['napoleon', 8, 5], ['poniatowski', 10, 5]],
  foe: [['blucher', 14, 1, 3, 'hold'], ['bennigsen', 14, 5, 3, 'hold'], ['sacken', 12, 1, 2, 'hold'], ['infantry', 14, 4, 0, 'hold'], ['infantry', 14, 6, 0, 'hold'], ['musket', 13, 9], ['cannon', 14, 2, 0, 'hold'], ['cannon', 14, 8, 0, 'hold'], ['cavalry', 4, 1, 0, 'guard'], ['cavalry', 4, 9, 0, 'guard'], ['gyulay', 2, 5, 3, 'guard'], ['infantry', 4, 5, 1, 'guard'], ['musket', 3, 4, 0, 'guard'], ['musket', 3, 6, 0, 'guard'], ['cannon', 1, 5, 0, 'guard'], ['infantry', 1, 4, 0, 'guard'], ['infantry', 1, 6, 0, 'guard']],
  size: [6, 7], spots: [[9, 5], [9, 4], [9, 6], [8, 4], [8, 6]], choose: 'macdonald bertrand oudinot victor lauriston mortier drouot larrey reynier',
  win: { reach: [[0, 4], [0, 5], [0, 6]], to: '린데나우 너머' }, victory: { title: '라이프치히를 빠져나왔다', verb: '빠져나감' },
  turns: [
    [1, [], S(null, '10월 19일 아침, 프랑스로 가는 길은 엘스터강의 깊은 물 위에 놓인 다리 하나였다. 성문마다 연합군이 밀려들었다.')],
    [3, [weaken(0.88, 'gyulay', 'infantry-3', 'musket-2', 'musket-3'), come('sacken', 'bennigsen', 'infantry-1', 'infantry-2')], X('poniatowski', '폴란드 병사가 뒤를 맡겠습니다. 모두 죽을 준비가 되어 있습니다.')],
    [6, [startle('allied'), come('blucher', 'cannon-1', 'cannon-2')], B(null, '군대가 다 건너기 전에 다리가 폭파되었다.'), X(null, '사흘 전 원수가 된 포니아토프스키는 말을 탄 채 강에 뛰어들었다가 돌아오지 못했다.')],
  ],
});

// 하나우. 앞길을 막은 바이에른군
export const hanau = fight('하나우의 숲', 'allied', `
  ffff..ffff....r
  fff....ff.....r
  ff...........rr
  ...f.........r.
  .....f.....c.r.
  ...............
  .....f.....c.r.
  ...f.........r.
  ff...........rr
  fff....ff.....r
  ffff..ffff....r`, {
  name: '바이에른·오스트리아 연합군',
  me: [['napoleon', 1, 5], ['drouot', 2, 5]],
  foe: [['wrede', 11, 5, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 8, 5], ['musket', 6, 3], ['musket', 6, 7], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 8], ['chernyshev', 8, 1, 3], ['cavalry', 12, 8, 0, 'hold']],
  size: [5, 6], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'macdonald nansouty friant marmont bertrand victor mortier larrey ney',
  win: 'wrede',
  turns: [
    [1, [], S(null, '10월 말, 어제까지 동맹이던 바이에른군이 하나우에서 길을 막았다. 황제 곁에는 육천 명도 채 남지 않았다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3'), come('cavalry-3')], X('drouot', '기병이 와도 대포를 버리지 마라. 막대와 총검으로 막는다!')],
    [5, [weaken(0.9, 'wrede')], L(null, '강을 등진 적을 옛날의 불꽃으로 무너뜨렸다. 한 방앗간 주인이 갑자기 물길을 터서, 프랑스 기병에게 쫓기던 독일 보병을 구했다고 한다.')],
  ],
});
