import { L, O, R, X, come, fight, startle, weaken } from './kit.js';

// 1800년부터 1807년까지. 마렝고, 아우스터리츠, 예나, 아일라우, 프리틀란트

// 바르 요새. 골짜기를 막은 작은 요새 앞으로 밤에 대포를 끌고 지나갔다.
export const bard = fight('바르 요새의 짚', 'austria', `
  mmmmmmmmmmmmm
  mmm..mmmmmmmm
  mm....mmmcccm
  m......mmc.cm
  ............c
  .............
  ............c
  rrrrrrrrrc.cr
  rrrrrrrrrcccr
  mmm...mmmmmmm
  mmmmmmmmmmmmm`, {
  theme: 'night',
  me: [['napoleon', 1, 5], ['marmont', 0, 5]],
  foe: [['bernkopf', 10, 3, 3, 'hold'], ['cannon', 11, 4, 0, 'guard'], ['cannon', 11, 6, 0, 'guard'], ['musket', 9, 4, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['infantry', 8, 5, 1, 'guard'], ['musket', 4, 1], ['infantry', 11, 5, 1, 'guard']],
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 6], [2, 4]], choose: 'lannes berthier victor murat duroc bessieres rapp junot',
  win: { reach: [[12, 4], [12, 5], [12, 6]], to: '골짜기 끝' }, victory: { title: '골짜기를 지났다', verb: '빠져나감' },
  turns: [
    [1, [], L(null, '1800년 5월, 알프스를 넘은 군대의 앞길을 바위 위의 작은 요새가 막았다. 포병 한 줄이 골짜기 전체를 쓸 수 있었다.')],
    [3, [weaken(0.87, 'cannon-1', 'cannon-2', 'infantry-3', 'infantry-4')], L(null, '보병은 알바레도 산의 염소 길로 돌아갔다. 대포는 짚과 나뭇가지로 덮고, 거리에는 짚과 거름을 깐 뒤 밤에 병사들이 끌고 지나갔다.')],
    [5, [come('musket-3')], X('bernkopf', '저 소리는 무엇인가? 불덩이를 던져 거리를 비춰라!')],
  ],
});

// 마렝고 아침. 드제가 돌아올 때까지 버틴다.
export const marengo = fight('마렝고의 아침', 'austria', `
  ff....f......r
  f............r
  .....f...r....
  .........r....
  ..f......r..f.
  ....cc........
  ....cc...r....
  ..f......r..f.
  .........r....
  .....f...r....
  f............r
  ff....f......r`, {
  me: [['napoleon', 2, 5], ['victor', 6, 5], ['lannes', 6, 7]],
  foe: [['melas', 12, 5, 3], ['ott', 11, 2, 2], ['haddick', 10, 5, 2], ['elsnitz', 11, 8, 2], ['infantry', 10, 3], ['infantry', 10, 7], ['cannon', 11, 6], ['cannon', 11, 4], ['cavalry', 12, 1], ['cavalry', 12, 10], ['infantry', 12, 6], ['musket', 10, 9]],
  size: [6, 7], spots: [[5, 4], [5, 7], [4, 4], [4, 7]], choose: 'kellermann murat berthier marmont bessieres duroc eugene rapp',
  win: { hold: 8 },
  turns: [
    [1, [], L(null, '1800년 6월 14일, 멜라스가 보르미다강을 건너 쳐들어왔다. 나폴레옹은 전날 드제를 노비 쪽으로 보낸 뒤였다.')],
    [3, [come('melas')], X('victor', '포도밭 하나를 네 번째 되찾고 있습니다. 탄약이 없습니다!')],
    [5, [weaken(0.92, 'haddick', 'infantry-1')], X('lannes', '한 시간에 천 걸음씩만 물러난다. 등을 보이는 자는 내가 쏘겠다.')],
    [7, [], L(null, '일흔 살이 넘은 멜라스는 이긴 줄 알고 지친 몸으로 진영에 돌아가고, 자흐에게 뒤쫓는 일을 맡겼다.')],
  ],
});

// 마렝고 저녁. 드제가 돌아왔다.
export const marengoEvening = fight('드제가 돌아온 저녁', 'austria', `
  ff...........ff
  f......f......f
  ...............
  ....f....f.....
  .........f...c.
  ............cc.
  ............cc.
  .........f...c.
  ....f....f.....
  ...............
  f......f......f
  ff...........ff`, {
  me: [['napoleon', 1, 5], ['desaix', 3, 6]],
  foe: [['zach', 9, 6, 3], ['elsnitz', 10, 3, 2], ['ott', 12, 9, 2, 'hold'], ['infantry', 7, 5], ['infantry', 7, 6], ['infantry', 7, 7], ['musket', 8, 4], ['musket', 8, 8], ['cavalry', 9, 2], ['cavalry', 9, 9], ['cannon', 11, 6, 0, 'guard'], ['haddick', 12, 4, 1, 'hold']],
  size: [6, 7], spots: [[3, 5], [3, 7], [2, 4], [2, 8], [2, 6]], choose: 'kellermann marmont lannes victor berthier murat bessieres rapp duroc',
  win: 'zach elsnitz',
  turns: [
    [1, [], L('desaix', '이 싸움은 졌습니다.'), L('napoleon', '나는 이긴 싸움이라고 생각하네. 병사들이여, 물러날 만큼 물러났다. 이제 나아가자. 내가 늘 싸움터에서 잔다는 것을 알고 있겠지!')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], L(null, '드제는 오천 명의 척탄병을 이끌고 나아가다가 첫 번째 총격에 쓰러졌다. “아, 나에게는 눈물 흘리는 것도 허락되지 않는구나.”')],
    [5, [startle('austria'), come('ott', 'haddick')], L(null, '그 순간 켈레르만의 기병이 옆에서 들이쳤다. 자흐 장군과 앞선 부대가 모두 사로잡혔다.')],
  ],
});

// 엘힝겐과 울름
export const ulm = fight('엘힝겐 다리와 울름', 'austria', `
  mmm....f...mmm
  mm.........cc.
  f......cc...c.
  .......c......
  ....f......c..
  .........f....
  rrr.rrrrrr.rrr
  rrr.rrrrrr.rrr
  ..............
  ...f.....f....
  f............f
  ff....f.....ff`, {
  me: [['napoleon', 3, 10], ['ney', 3, 9]],
  foe: [['mack', 12, 3, 3, 'hold'], ['riesch', 7, 3, 2, 'guard'], ['infantry', 4, 5], ['musket', 2, 4], ['musket', 6, 4], ['infantry', 8, 4], ['cannon', 6, 2, 0, 'guard'], ['cannon', 11, 4, 0, 'guard'], ['cavalry', 10, 3], ['infantry', 11, 2, 0, 'hold'], ['infantry', 13, 4, 0, 'hold'], ['cavalry', 9, 1]],
  size: [6, 7], spots: [[2, 9], [4, 9], [3, 8], [10, 8], [9, 9]], choose: 'lannes murat marmont soult davout berthier larrey oudinot bessieres',
  win: 'riesch mack',
  turns: [
    [1, [], L(null, '1805년 10월, 불로뉴에 있던 군대가 어느새 다뉴브강을 건너 울름의 마크를 뒤에서 에워쌌다.'), X(null, '14일 아침, 널빤지 몇 장만 남은 엘힝겐 다리 위로 네의 군단이 달렸다.')],
    [4, [come('cavalry-1', 'infantry-3')], X('ney', '총보다 다리로 이긴 싸움이라고 병사들이 투덜댑니다. 그래도 신이 나 있습니다.')],
    [6, [weaken(0.86, 'mack', 'cannon-2', 'infantry-4')], L(null, '성안에는 잘 훈련된 이만 명과 넉넉한 양식이 있었고 러시아군도 멀지 않았다. 그런데도 마크는 항복했다.')],
  ],
});

// 아우스터리츠. 안개가 걷히자 프라첸 고지로 올라갔다.
export const austerlitz = fight('프라첸 고지', 'russia', `
  ff....f......ff
  f.....f.......f
  ........cc.....
  .......cc......
  ...f....c...f..
  ........cc.....
  ...............
  ....f..........
  rr...cc...f....
  rrr..c.....ff..
  ..ssss....sss..
  ..sssss..ssss..`, {
  theme: 'fog', names: { infantry: '러시아 척탄병', cavalry: '오스트리아 흉갑기병' },
  me: [['napoleon', 2, 5], ['soult', 4, 5]],
  foe: [['kutuzov', 11, 4, 4, 'hold'], ['miloradovich', 9, 3, 2], ['kollowrat', 9, 5, 2], ['langeron', 7, 8, 2], ['dokhturov', 9, 9, 2], ['weyrother', 11, 5, 1, 'hold'], ['infantry', 8, 6], ['musket', 7, 6], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 11, 1], ['musket', 6, 9]],
  size: [6, 7], spots: [[4, 4], [4, 6], [3, 5], [3, 3], [2, 6]], choose: 'sainthilaire vandamme davout friant berthier marmont lannes larrey percy',
  win: 'miloradovich kollowrat kutuzov',
  turns: [
    [1, [], L(null, '1805년 12월 2일. 적은 프랑스군의 오른쪽을 돌아 빈으로 가는 길을 끊으려고, 한가운데의 프라첸 고지를 비우고 내려왔다.')],
    [3, [weaken(0.88, 'miloradovich', 'kollowrat', 'infantry-1', 'musket-1')], X('napoleon', '고지까지 오르는 데 얼마나 걸리는가?'), X('soult', '이십 분이면 됩니다, 폐하.')],
    [5, [startle('russia')], X(null, '안개가 걷히고 눈부신 해가 떠올랐다. 뒷날 보로디노의 새벽에 황제는 “아우스터리츠의 해다”라고 말하게 된다.')],
    [7, [come('weyrother', 'cavalry-1')], X('kutuzov', '고지를 잃으면 모든 것을 잃는다! 뒤의 부대를 되돌려라!')],
  ],
});

// 근위대와 근위대. 콘스탄틴 대공의 러시아 근위 기병
export const austerlitzGuard = fight('두 근위대의 돌격', 'russia', `
  ff...........ff
  f.............f
  .....f.........
  ....cc.....f...
  ....c..........
  ............f..
  ....c..........
  ....cc.....f...
  .....f.........
  f.............f
  ff....sss....ff
  ff...sssss...ff`, {
  names: { cavalry: '러시아 근위 기병', infantry: '러시아 근위 보병', musket: '러시아 근위 엽병' },
  me: [['napoleon', 2, 5]],
  foe: [['constantine', 10, 5, 4], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['infantry', 9, 5], ['musket', 10, 3], ['musket', 10, 7], ['cannon', 12, 4, 0, 'guard'], ['cannon', 12, 6, 0, 'guard'], ['liechtenstein', 12, 1, 2, 'hold'], ['bagration', 13, 5, 2, 'hold']],
  size: [6, 7], spots: [[4, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 5]], choose: 'bessieres rapp murat bernadotte lannes soult kellermann suchet larrey',
  win: 'constantine liechtenstein',
  turns: [
    [1, [], L(null, '콘스탄틴 대공이 러시아 근위대를 이끌고 고지를 되찾으러 올라와 프랑스 보병을 밀어냈다.')],
    [3, [come('liechtenstein')], L(null, '나폴레옹이 베시에르에게 근위대를 이끌고 달려가라고 명령했다. 두 황제의 근위대가 고지 위에서 부딪쳤다.')],
    [5, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4'), come('bagration')], X(null, '피투성이가 된 라프가 부러진 칼을 들고 돌아와, 사로잡은 러시아 공작을 황제 앞에 세웠다.')],
  ],
});

// 예나의 새벽. 밤새 길을 넓혀 대포를 고원에 올렸다.
export const jena = fight('예나 고원의 안개', 'prussia', `
  fff....f....fff
  ff...........ff
  f.....cc......f
  .....cc....f...
  ....f..........
  .........f..c..
  ............c..
  ....f..........
  .....cc....f...
  f.....cc......f
  mm...........ff
  mmmm...ff...fff`, {
  theme: 'fog',
  me: [['napoleon', 2, 5], ['lannes', 3, 5]],
  foe: [['tauentzien', 7, 5, 2], ['hohenlohe', 13, 5, 3, 'hold'], ['grawert', 11, 3, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 7, 3], ['musket', 7, 7], ['cannon', 10, 5, 0, 'guard'], ['cannon', 11, 7, 0, 'guard'], ['cavalry', 11, 1], ['cavalry', 11, 9], ['infantry', 13, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [1, 5]], choose: 'soult ney augereau suchet berthier senarmont murat lefebvre larrey',
  win: 'tauentzien grawert hohenlohe',
  turns: [
    [1, [], L(null, '1806년 10월 13일 밤, 병사들은 바위를 깎아 길을 내고 가벼운 대포를 고원 위로 끌어 올렸다. 황제는 밤새 그 자리에서 병사들을 북돋우고 지휘했다.')],
    [3, [weaken(0.9, 'tauentzien', 'infantry-1', 'infantry-2')], X('lannes', '아무것도 보이지 않는다. 총불이 번쩍이는 쪽으로 쏴라!')],
    [5, [come('cavalry-1', 'cavalry-2')], X(null, '안개가 걷히자 네가 명령도 없이 너무 앞으로 나가 기병에게 에워싸여 있었다.')],
    [7, [come('infantry-3')], X('hohenlohe', '뤼헬은 어디 있는가? 한 시간만 더 버티면 온다!')],
  ],
});

// 카펠렌도르프로 온 뤼헬
export const jenaRuchel = fight('너무 늦은 뤼헬', 'prussia', `
  ff...........ff
  f......f......f
  .........cc....
  ....f.....c....
  ...........f...
  .........c.....
  .........c.....
  ...........f...
  ....f.....c....
  .........cc....
  f......f......f
  ff...........ff`, {
  me: [['napoleon', 1, 5]],
  foe: [['ruchel', 9, 4, 3], ['hohenlohe', 13, 6, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 7, 7], ['musket', 8, 2], ['musket', 8, 8], ['cannon', 10, 5, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 10], ['cannon', 11, 6, 0, 'guard'], ['cavalry', 12, 5, 0, 'hold']],
  size: [6, 7], spots: [[3, 5], [3, 6], [2, 4], [2, 7], [3, 3], [1, 6]], choose: 'murat ney soult augereau lannes suchet senarmont sainthilaire larrey',
  win: 'ruchel hohenlohe',
  turns: [
    [1, [], X(null, '뤼헬이 만 오천 명을 이끌고 카펠렌도르프에 도착했을 때, 싸움은 이미 기울어 있었다.')],
    [3, [come('cavalry-3')], X('ruchel', '물러나는 자들은 비켜라! 프로이센 보병이 어떻게 걷는지 보여 주겠다!')],
    [5, [weaken(0.87, 'infantry-1', 'infantry-2', 'infantry-3')], L(null, '같은 날, 북쪽 아우어슈테트에서는 다부의 군단 하나가 프로이센 왕의 본대를 꺾었다. 황제는 그날 저녁까지 자기가 본대와 싸운 줄 알았다.')],
  ],
});

// 차르노보의 밤 도하
export const czarnowo = fight('차르노보의 밤', 'russia', `
  ff.....ccc...f
  f.....cc.....f
  ......c.......
  ...f.....f....
  .......c......
  .....f........
  .............f
  rr.rrrrr.rrrrr
  rr.rrrrr.rrrrr
  ....f.........
  ..............
  ff.......f...f`, {
  theme: 'night',
  me: [['napoleon', 4, 10], ['davout', 5, 9]],
  foe: [['ostermann', 9, 1, 4, 'hold'], ['infantry', 3, 5], ['infantry', 7, 5], ['musket', 2, 4], ['musket', 9, 5], ['cannon', 7, 2, 0, 'guard'], ['cannon', 6, 3, 0, 'guard'], ['musket', 11, 4], ['infantry', 8, 3], ['infantry', 10, 2, 0, 'hold'], ['cavalry', 12, 1, 0, 'hold']],
  size: [5, 6], spots: [[2, 9], [3, 9], [7, 9], [8, 9]], choose: 'morand friant augereau senarmont lasalle berthier percy rapp',
  win: 'ostermann',
  turns: [
    [1, [], X(null, '1806년 12월 23일 밤, 다부의 군단이 브크라강의 섬에서 배와 널빤지로 다리를 놓고 건넜다.')],
    [3, [weaken(0.88, 'cannon-1', 'cannon-2')], X('davout', '젖은 짚에 불을 붙여라. 연기가 다리를 가려 줄 것이다.')],
    [5, [come('infantry-4', 'cavalry-1')], R(null, '눈과 비, 얼었다 녹는 진흙 때문에 사람은 무릎까지, 말은 배까지 빠졌다. 병사들은 폴란드를 두고두고 원망했다.')],
  ],
});

// 아일라우 전날. 교회와 묘지를 얻었다.
export const eylauVillage = fight('아일라우의 교회', 'russia', `
  ff.........fff
  f...........ff
  .......cc....f
  ...f...c..c...
  .......c......
  ..........c...
  .......c......
  ...f...c..c...
  .......cc.....
  ...sss........
  f.sssss.....ff
  ff.sss.....fff`, {
  theme: 'snow',
  me: [['napoleon', 1, 5]],
  foe: [['barclay', 8, 5, 3, 'hold'], ['bagration', 6, 4, 3], ['musket', 6, 3], ['musket', 6, 7], ['infantry', 7, 4, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 7, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['cavalry', 8, 1], ['cavalry', 11, 8], ['musket', 5, 5]],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'soult murat sainthilaire bessieres senarmont augereau larrey berthier percy',
  win: 'barclay bagration',
  turns: [
    [1, [], O(null, '1807년 2월 7일, 아일라우의 교회와 묘지를 두고 저녁부터 밤까지 싸웠다.')],
    [3, [come('barclay')], X('barclay', '팔이 부러졌다고 물러날 수는 없다. 묘지의 담을 지켜라!')],
    [5, [weaken(0.88, 'infantry-1', 'infantry-2'), come('infantry-3')], X(null, '밤은 추웠고 마을에는 지붕이 있었다. 양쪽 모두 그 지붕 때문에 싸웠다.')],
  ],
});

// 아일라우. 눈보라 속의 기병 돌격
export const eylau = fight('아일라우의 눈보라', 'russia', `
  fff.........fff
  ff...........ff
  f.....f......cc
  ...........c...
  ..cc.......c...
  ..c......f.....
  ..c........c...
  ..cc.......c...
  .....f.......cc
  f.............f
  ff...sss.....ff
  fff.sssss...fff`, {
  theme: 'snow',
  me: [['napoleon', 2, 5], ['murat', 3, 6]],
  foe: [['bennigsen', 13, 5, 4, 'hold'], ['tuchkov', 11, 2, 2], ['sacken', 11, 8, 2], ['ostermann', 11, 5, 2], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 9, 1], ['musket', 9, 9], ['lestocq', 13, 0, 3, 'hold'], ['cavalry', 12, 0, 0, 'hold']],
  size: [7, 8], spots: [[3, 5], [3, 4], [3, 7], [1, 4], [1, 6], [4, 5]], choose: 'davout ney soult augereau bessieres senarmont larrey friant lasalle',
  win: 'tuchkov ostermann sacken',
  turns: [
    [1, [], L(null, '2월 8일 새벽부터 대포가 울렸다. 한낮에 사나운 눈보라가 러시아군의 눈으로 몰아쳤다.')],
    [3, [come('cavalry-1')], X(null, '오주로의 군단은 눈보라 속에서 길을 잃고 대포 앞으로 걸어 들어가 거의 사라졌다.'), X('napoleon', '저자들이 우리를 먹어 치우게 둘 텐가?')],
    [5, [weaken(0.88, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2')], X('murat', '여든 개 기병 중대, 앞으로!')],
    [7, [come('lestocq')], L(null, '저녁 무렵 레스토크의 프로이센군이 나타나 다부를 밀어냈다. 열네 시간의 싸움 끝에 두 군대는 아침과 같은 자리에 있었다.')],
  ],
});

// 하일스베르크
export const heilsberg = fight('하일스베르크의 보루', 'russia', `
  ff.....f......
  f..........cc.
  ....f....cc...
  .........c..c.
  .............c
  ...f.........c
  .............c
  .........c..c.
  ....f....cc...
  f..........cc.
  rrrrrr.rrrrrrr
  ff.....f......`, {
  me: [['napoleon', 1, 5]],
  foe: [['bennigsen', 13, 6, 4, 'hold'], ['bagration', 8, 4, 3], ['uvarov', 9, 1, 2], ['gorchakov', 11, 5, 2, 'hold'], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['infantry', 9, 4], ['infantry', 9, 6], ['musket', 8, 6], ['musket', 8, 8], ['infantry', 12, 4, 0, 'hold'], ['cavalry', 11, 9]],
  size: [6, 7], spots: [[2, 5], [3, 4], [3, 6], [2, 4], [2, 6], [1, 6]], choose: 'soult murat lannes sainthilaire senarmont lasalle percy larrey berthier',
  win: { hold: 9 },
  turns: [
    [1, [], R(null, '6월 10일, 베니히센이 하일스베르크의 보루에서 갑자기 돌아섰다. 술트의 군단은 포도탄과 총알에 쓰러지며 비탈을 오르려 했으나 소용이 없었다.')],
    [3, [come('infantry-1', 'infantry-2')], X(null, '너무 앞으로 나간 뮈라를 라살이 구하고, 조금 뒤에는 뮈라가 라살을 구했다.')],
    [5, [come('gorchakov')], R(null, '오후에 달려온 나폴레옹이 근위대와 란의 부대까지 보냈지만 러시아군은 꿈쩍하지 않았다. 작은 아일라우였다.')],
    [7, [come('infantry-3')], R(null, '그러나 하루 뒤, 베니히센은 이긴 자리를 버리고 물러났다.')],
  ],
});

// 프리틀란트. 강을 등진 러시아군
export const friedland = fight('프리틀란트의 다리', 'russia', `
  fff...f....r..
  ff.........r..
  ff.....r...r..
  f......r...r..
  ...f...r...r..
  ..........cr..
  ..........c...
  ..........cr..
  f......cc..r..
  ff......c..r..
  fff........r..
  fff...f....r..`, {
  me: [['napoleon', 1, 6], ['ney', 3, 7]],
  foe: [['bennigsen', 12, 6, 4, 'hold'], ['bagration', 8, 7, 3], ['gorchakov', 8, 3, 2], ['infantry', 6, 6], ['infantry', 7, 9], ['musket', 6, 8], ['musket', 6, 3], ['cannon', 9, 5, 0, 'guard'], ['cannon', 9, 9, 0, 'guard'], ['uvarov', 9, 2, 1], ['cavalry', 6, 10], ['infantry', 10, 6, 1, 'guard']],
  size: [6, 7], spots: [[3, 6], [3, 8], [2, 5], [2, 7], [3, 5]], choose: 'senarmont lannes mortier victor oudinot grouchy larrey berthier percy',
  win: 'bagration gorchakov bennigsen',
  turns: [
    [1, [], O(null, '1807년 6월 14일. 황제는 뒷날 이 승리가 마렝고 전투의 기념일에 이루어졌다고 자랑스럽게 적었다.'), L(null, '나폴레옹은 숲에 군대를 감추고 작은 부대만 보여 주었다. 베니히센은 그 부대를 혼내 주려고 강을 건넜다가 온 군대가 덫에 들어왔다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'musket-1')], X('ney', '저 마을 종탑만 보고 간다. 옆은 보지 마라!')],
    [5, [weaken(0.86, 'cannon-1', 'cannon-2', 'bagration')], X(null, '세나르몽이 대포 서른여섯 문을 줄지어 끌고 나가, 쏘고 다시 끌기를 되풀이하며 백 걸음 앞까지 다가갔다.')],
    [7, [], L(null, '먼저 강을 건넌 러시아군이 겁에 질려 다리를 부수는 바람에, 나머지는 깊고 위험한 여울을 찾아 건너야 했다.')],
  ],
});
