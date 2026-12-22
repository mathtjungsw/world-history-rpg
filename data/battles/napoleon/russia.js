import { G, L, O, R, X, come, fight, startle, weaken } from './kit.js';

// 1812년. 러시아 원정

// 스몰렌스크의 성벽
export const smolensk = fight('스몰렌스크의 성벽', 'russia', `
  f......cccccc.
  f......c....c.
  ...f...c....c.
  ...........cc.
  .......c....c.
  ..f....c....c.
  ............c.
  .......c...cc.
  ...f...c....c.
  f......c....c.
  ff.....cccccc.`, {
  me: [['napoleon', 1, 5]],
  foe: [['barclay', 11, 5, 4, 'hold'], ['raevsky', 9, 3, 3, 'hold'], ['dokhturov', 9, 6, 3, 'hold'], ['neverovsky', 5, 4, 2], ['infantry', 7, 3, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 7, 4, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['cannon', 8, 2, 0, 'guard'], ['cannon', 8, 8, 0, 'guard'], ['cavalry', 5, 1], ['infantry', 11, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [2, 7]], choose: 'ney davout poniatowski murat friant drouot larrey eugene morand',
  win: 'raevsky dokhturov',
  turns: [
    [1, [], G('napoleon', '이제야 저들을 잡았다!'), G(null, '네베롭스키의 보병 육천이 두껍게 뭉쳐 물러났다. 기병이 몇 번이나 뚫고 들어갔지만 흩어 버리지 못했다.')],
    [4, [weaken(0.88, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], X(null, '성안에서 불길이 오른다. 두꺼운 옛 성벽은 대포를 맞아도 무너지지 않는다.')],
    [6, [come('dokhturov')], G(null, '밤사이 러시아군은 불타는 도시를 버리고 다시 물러났다. 황제가 바라던 결전은 이번에도 오지 않았다.')],
  ],
});

// 셰바르디노 보루
export const shevardino = fight('셰바르디노 보루', 'russia', `
  fff......f..ff
  ff..........ff
  f......c....ff
  ......c.c..f..
  ......c..c....
  .......c......
  ..f...........
  .....f........
  f............f
  ff......f...ff
  ffff...ff..fff`, {
  me: [['napoleon', 1, 5]],
  foe: [['gorchakov', 7, 4, 3, 'hold'], ['bagration', 12, 5, 3, 'hold'], ['musket', 5, 4], ['musket', 5, 6], ['infantry', 6, 5, 1, 'guard'], ['infantry', 8, 6], ['cannon', 7, 3, 0, 'guard'], ['cannon', 8, 4, 0, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 8], ['neverovsky', 10, 5, 2], ['cavalry', 11, 7, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [2, 7]], choose: 'davout poniatowski murat morand friant ney eugene lariboisiere nansouty',
  win: 'gorchakov neverovsky',
  turns: [
    [1, [], G(null, '1812년 9월 5일, 모랑이 보루로, 포니아토프스키가 옆의 숲으로 나아갔다.')],
    [3, [weaken(0.9, 'infantry-1', 'cannon-1', 'cannon-2')], X('gorchakov', '어두워질 때까지만 지키면 된다. 뒤의 진지가 아직 다 되지 않았다!')],
    [5, [come('cavalry-3')], G(null, '어둠 속에서 자리를 찾던 다부의 한 연대가 러시아 흉갑기병 한가운데로 걸어 들어갔다.')],
  ],
});

// 보로디노 아침. 세 보루
export const fleches = fight('보로디노의 화살 보루', 'russia', `
  ff.......f...ff
  f......c.......
  .......cc......
  ...f...........
  ........c...f..
  ........cc.....
  ..f............
  .......c.......
  .......cc..f...
  f..............
  fff......ffff..
  ffff...ffffff..`, {
  me: [['napoleon', 1, 5], ['ney', 4, 5]],
  foe: [['bagration', 10, 5, 4, 'hold'], ['tuchkov', 12, 9, 2, 'hold'], ['neverovsky', 8, 4, 2, 'hold'], ['vorontsov', 8, 7, 2, 'hold'], ['infantry', 7, 2, 1, 'guard'], ['infantry', 7, 8, 1, 'guard'], ['cannon', 8, 2, 0, 'guard'], ['cannon', 9, 5, 0, 'guard'], ['cannon', 8, 8, 0, 'guard'], ['musket', 6, 4], ['musket', 6, 7], ['cavalry', 11, 3]],
  size: [7, 8], spots: [[4, 4], [4, 6], [3, 5], [3, 7], [2, 4], [2, 6]], choose: 'davout murat friant junot poniatowski lariboisiere nansouty rapp larrey',
  win: 'neverovsky vorontsov bagration',
  turns: [
    [1, [], O('napoleon', '병사들이여, 그대들이 그토록 바라던 싸움이 왔다! 이제 승리는 그대들에게 달렸다.'), O('napoleon', '아우스터리츠의 해다!')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-3')], X('bagration', '잘한다! 저 프랑스 척탄병들의 걸음을 보라! …그래도 보루는 내줄 수 없다.')],
    [5, [come('tuchkov', 'cavalry-1')], G(null, '한낮에 네와 다부, 뮈라가 바그라티온을 무너뜨리고 적의 속까지 들여다보았다. 그들은 소리쳐 근위대를 불렀다. “젊은 근위대만이라도! 모습만 보여 주면 됩니다!”')],
    [7, [weaken(0.88, 'bagration')], G('napoleon', '나는 아직 내 장기판이 똑똑히 보이지 않는다.')],
  ],
});

// 보로디노 오후. 큰 보루
export const redoubt = fight('보로디노의 큰 보루', 'russia', `
  ff....r......f
  f.....r...f...
  ......r.......
  ..f......cc...
  ......r.c..c..
  ......r.c.....
  ......r.c..c..
  .........cc...
  ..f...r.......
  f.....r....f..
  ff....r......f`, {
  me: [['napoleon', 1, 6]],
  foe: [['kutuzov', 13, 5, 4, 'hold'], ['raevsky', 9, 5, 4, 'hold'], ['barclay', 11, 5, 3, 'hold'], ['kutaisov', 9, 4, 2, 'hold'], ['infantry', 8, 4, 1, 'guard'], ['infantry', 8, 6, 1, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['musket', 7, 3], ['musket', 7, 7], ['uvarov', 3, 0, 2], ['platov', 1, 0, 2], ['cavalry', 11, 2]],
  size: [7, 8], spots: [[3, 5], [3, 4], [3, 6], [3, 7], [2, 5], [2, 4], [2, 7]], choose: 'eugene ney murat morand friant grouchy lariboisiere drouot poniatowski',
  win: 'raevsky kutaisov barclay',
  turns: [
    [1, [], X(null, '라옙스키의 보루를 두고 다섯 시간 동안 싸웠다. 북쪽 강 건너에서 플라토프와 우바로프의 기병이 뒤로 돌아온다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2', 'kutaisov')], G('napoleon', '이 자리에서 예비대를 내주려면, 먼저 장기판을 더 똑똑히 보아야 한다.')],
    [5, [come('barclay')], X(null, '흉갑기병들이 보루의 뒤쪽 문으로 말을 몰아 뛰어 들어갔다.')],
    [7, [], G(null, '늙은 근위대는 끝까지 쓰지 않았다. 러시아군은 무너지지 않은 채 물러났다.')],
  ],
});

// 고로드냐의 새벽. 코사크가 황제의 코앞까지 왔다.
export const gorodnya = fight('새벽의 코사크', 'russia', `
  fff.....f...ff
  ff...........f
  f......f......
  ..............
  ...f......f...
  ..............
  .......f......
  ..............
  .....f......f.
  f............f
  ff...f......ff
  fff.....f..fff`, {
  theme: 'fog',
  me: [['napoleon', 5, 5], ['rapp', 6, 5]],
  foe: [['platov', 12, 5, 3, 'hold'], ['cavalry', 10, 3], ['cavalry', 10, 7], ['cavalry', 11, 4], ['cavalry', 11, 6], ['cavalry', 12, 1, 0, 'hold'], ['cavalry', 12, 9, 0, 'hold'], ['cavalry', 13, 3, 0, 'hold'], ['cavalry', 13, 8, 0, 'hold'], ['cannon', 13, 5, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold']],
  size: [5, 6], spots: [[4, 5], [5, 4], [5, 6], [4, 4]], choose: 'berthier mortier bessieres lauriston davout friant murat larrey drouot',
  win: 'platov',
  turns: [
    [1, [], G('rapp', '코사크입니다! 돌아서십시오! …정말 돌아서셔야 합니다!'), G(null, '황제는 칼을 뽑아 들고 길 왼쪽에 서서 그들을 기다렸다. 사십 걸음도 떨어지지 않은 곳이었다.')],
    [4, [come('platov', 'cannon-1', 'cavalry-5', 'cavalry-6', 'cavalry-7', 'cavalry-8', 'cavalry-9', 'cavalry-10')], G(null, '맨 앞의 코사크가 창으로 라프의 말 가슴을 찔러 쓰러뜨렸다. 부관들과 근위 기병 몇이 달려들어 그를 구했다.')],
    [5, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], G(null, '황제를 구한 것은 부하들의 용기와, 짐수레부터 약탈하려던 코사크의 욕심이었다.')],
  ],
});

// 크라스니. 늙은 근위대가 길을 열었다.
export const krasny = fight('크라스니의 눈길', 'russia', `
  ff....f.....ff
  f.............
  ...f....f.....
  ..............
  .....rr.......
  ..............
  .....rr.......
  ..............
  ...f....f.....
  f.............
  ff....f.....ff`, {
  theme: 'snow',
  me: [['napoleon', 1, 5], ['mortier', 3, 7]],
  foe: [['miloradovich', 10, 3, 4], ['golitsyn', 10, 7, 3], ['kutuzov', 13, 5, 4, 'hold'], ['infantry', 9, 4], ['infantry', 9, 6], ['cannon', 11, 2, 0, 'guard'], ['cannon', 11, 8, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9], ['musket', 10, 2], ['musket', 10, 8], ['cavalry', 13, 1]],
  size: [6, 7], spots: [[3, 5], [3, 4], [3, 6], [2, 5], [3, 3]], choose: 'drouot friant davout eugene bessieres lefebvre rapp larrey poniatowski',
  win: 'miloradovich golitsyn',
  turns: [
    [1, [], G('napoleon', '황제 노릇은 이만하면 되었다. 이제 장군이 될 때다.'), G(null, '황제는 다부와 네를 기다리려고, 근위병 육천과 함께 팔만 명의 적 한가운데로 되돌아갔다.')],
    [3, [come('cavalry-3')], G(null, '모르티에가 남은 오천 명을 러시아 온 군대의 눈앞에 늘어세웠다. 드루오의 대포가 곁에서 불을 뿜었다.')],
    [5, [weaken(0.9, 'infantry-1', 'infantry-2'), startle('russia')], X('mortier', '늙은 근위대는 느린 걸음으로 간다. 뛰는 것은 근위대답지 않다.')],
    [7, [], R(null, '뒤에 남은 네는 코사크의 구름을 뚫고 얼어붙은 드네프르강을 건너 돌아왔다. 대포 소리로 그 소식을 들은 황제는 튈르리의 금화를 다 주어도 아깝지 않다고 했다.')],
  ],
});

// 베레지나
export const berezina = fight('베레지나강의 두 다리', 'russia', `
  ff.f..rr...f..f
  f.....rr.......
  ......rr....f..
  ...............
  ......rr.....f.
  ..f...rr.......
  ......rr....f..
  ...............
  ......rr.......
  f.....rr...f...
  ff....rr......f`, {
  theme: 'snow',
  me: [['napoleon', 4, 6], ['eble', 4, 7]],
  foe: [['chichagov', 13, 3, 4, 'hold'], ['chaplits', 10, 4, 3], ['wittgenstein', 0, 2, 4], ['platov', 1, 9, 3], ['infantry', 9, 3, 0, 'guard'], ['infantry', 9, 7, 0, 'guard'], ['musket', 10, 2], ['musket', 10, 7], ['cannon', 12, 5, 0, 'guard'], ['cannon', 12, 8, 0, 'guard'], ['cavalry', 11, 9], ['cannon', 0, 4]],
  size: [7, 8], spots: [[4, 4], [4, 5], [3, 5], [5, 3], [5, 7], [3, 6]], choose: 'oudinot ney victor lauriston davout eugene mortier larrey poniatowski',
  win: { reach: [[14, 6], [14, 7], [14, 8]], to: '빌나로 가는 길' }, victory: { title: '베레지나강을 건넜다', verb: '강을 건넘' },
  turns: [
    [1, [], G(null, '1812년 11월 26일. 폴란드 오두막의 들보로 만든 받침 다리가 너무 약해 모두 다시 만들어야 했다.'), X('eble', '얼음물에 들어갈 사람은 내 뒤를 따르게. 이 다리에 온 군대의 목숨이 걸려 있네.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'chaplits')], X(null, '네의 군단이 강 건너 숲에서 치차고프를 밀어낸다. 뒤에서는 비트겐슈타인의 대포가 다리를 겨눈다.')],
    [5, [come('cavalry-1')], X(null, '다리 하나가 무너졌다. 에블레의 병사들이 가슴까지 차는 물에 다시 들어갔다.')],
    [8, [], G(null, '마지막 부대가 건넌 뒤 다리에 불을 놓았다. 건너지 못한 사람들이 강 저편에 수없이 남았다.')],
  ],
});
