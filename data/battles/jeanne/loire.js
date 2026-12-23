import { F, W, X, come, fight, startle, weaken } from './kit.js';

// 1429년 6월. 자르조에서 파테까지

// 자르조의 성 밖 집들
export const jargeauSuburb = fight('자르조의 성 밖', 'england', `
  ff...........f
  f......f......
  ....f.....cccc
  ..........c...
  ......f...c...
  ..............
  ......f...c...
  ..........c...
  ....f.....cccc
  f......f......
  rrrrrrrrrrrrrr`, {
  bonus: 10,
  me: [['jeanne', 1, 5], ['alencon', 1, 4]],
  foe: [['alexPole', 9, 5, 4, 'hold'], ['infantry', 6, 5], ['spear', 7, 3], ['spear', 7, 7], ['cavalry', 5, 3], ['cavalry', 5, 7], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 7, 0, 'hold']],
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 4], [2, 6], [0, 5]], choose: 'dunois laHire pasquerel aulon florent xaintrailles boussac vendome maitreJean guyLaval cousinot pierreArc termes',
  win: 'alexPole',
  turns: [
    [1, [], W(null, '6월 11일. 패스톨프가 구하러 온다는 말에 장수들의 뜻이 갈렸다.'), W('jeanne', '적이 많다고 겁내지 마세요. 하느님이 이끄신다고 믿지 않으면, 저도 양이나 치지 이런 위험에 나서지 않아요.')],
    [3, [come('alexPole', 'infantry-2')], W(null, '잉글랜드 군사가 성 밖으로 마주 나와 처음에는 이쪽이 밀렸다. 잔이 깃발을 쥐고 앞으로 달려 나갔다.')],
    [6, [come('infantry-3')], F('jeanne', '하늘의 임금과 샤를 임금께 이 도시를 돌려주고 떠나세요. 그러지 않으면 당신들에게 나쁜 일이 생겨요!')],
    [9, [], W('alencon', '그날 밤 우리는 보초도 세우지 않았소. 적이 나왔다면 큰일 날 뻔했지. 하느님이 이끄셨다고 믿소.')],
  ],
});

// 자르조의 성벽
export const jargeau = fight('자르조의 사다리', 'england', `
  f....cccccccc.
  .....c...c..c.
  .....c......c.
  .f...c..c...c.
  .....c......c.
  ............c.
  .....c..c...c.
  .f...c......c.
  .....cc.ccccc.
  rrrrrrr.rrrrrr
  rrrrrrr.rrrrrr`, {
  bonus: 12,
  me: [['jeanne', 1, 5], ['alencon', 1, 6]],
  foe: [['suffolk', 10, 5, 4, 'guard'], ['johnPole', 8, 5, 3, 'hold'], ['spear', 4, 5], ['spear', 4, 4], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['infantry', 6, 5], ['infantry', 7, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['archer', 8, 3, 0, 'guard'], ['cannon', 5, 1, 0, 'guard']],
  size: [6, 7], spots: [[1, 4], [2, 5], [2, 6], [2, 4], [0, 5]], choose: 'maitreJean dunois laHire pasquerel aulon florent xaintrailles boussac vendome guyLaval cousinot pierreArc termes',
  win: 'suffolk',
  turns: [
    [1, [], W('jeanne', '앞으로, 공작님, 치러 가요!'), W('alencon', '너무 이르지 않소?'), W('jeanne', '걱정 마세요. 하느님이 좋다고 하실 때가 좋은 때예요. 무서우세요? 부인께 성한 몸으로 돌려보내 드린다고 약속했잖아요.')],
    [4, [come('infantry-2', 'infantry-3')], W('jeanne', '거기서 물러나세요. 저 대포가 공작님을 죽일 거예요!'), W(null, '알랑송이 비켜선 자리에서 잠시 뒤 다른 기사가 그 대포에 맞아 죽었다.')],
    [7, [weaken(0.93, 'jeanne')], W(null, '사다리를 오르던 잔의 투구에 돌이 떨어졌다. 땅에 굴렀다가 벌떡 일어났다.'), W('jeanne', '친구들, 올라가요! 하느님이 저들을 우리에게 주셨어요!')],
    [9, [come('johnPole')], F(null, '서퍽은 자기를 쫓아온 젊은이에게 기사냐고 물었다. 아니라고 하자 그 자리에서 기사로 만들어 준 뒤에 항복했다.')],
  ],
});

// 묑의 다리
export const meungBridge = fight('묑의 다리', 'england', `
  cccccc.......
  c....c...f...
  c....c.......
  cccccc.......
  .............
  ...f...c.c...
  .......c.c...
  rrrrrrrr.rrrr
  rrrrrrrr.rrrr
  rrrrrrrr.rrrr
  .......c.c...
  ..f........f.`, {
  bonus: 9,
  me: [['jeanne', 3, 10], ['alencon', 4, 11]],
  foe: [['warwickChild', 8, 6, 4, 'hold'], ['spear', 8, 10], ['infantry', 7, 11], ['infantry', 9, 11], ['archer', 7, 10, 0, 'guard'], ['archer', 9, 10, 0, 'guard'], ['spear', 8, 8, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['archer', 7, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['scales', 5, 4, 4, 'hold']],
  size: [6, 7], spots: [[2, 10], [5, 11], [3, 11], [2, 11], [1, 10]], choose: 'dunois laHire pasquerel maitreJean aulon florent xaintrailles boussac vendome guyLaval cousinot pierreArc termes',
  win: 'warwickChild',
  turns: [
    [1, [], F(null, '저녁 기도 무렵 군대가 움직였다. 묑의 다리는 도시에서 떨어져 있고, 양 끝에 작은 요새가 있었다.'), X('alencon', '도시는 두고 다리만 끊읍시다. 그러면 저들은 강을 건너 도울 수 없소.')],
    [4, [come('scales', 'infantry-3')], X('scales', '다리가 막히면 보장시가 외톨이가 된다. 가서 도와라!')],
    [7, [], F(null, '해가 지기 전에 다리를 빼앗았다. 알랑송은 그 밤을 군사 몇과 함께 가까운 성당에서 지냈는데, 이번에도 보초를 두지 않아 큰일을 겪을 뻔했다.')],
  ],
});

// 보장시
export const beaugency = fight('보장시의 네모난 탑', 'england', `
  .f..........f.
  ..............
  ...f..cc.cc...
  ......c...c...
  ....f.c...c...
  ..............
  .f....c.c.c...
  ......c...c...
  ......cc.cc...
  rrrrrrrr.rrrrr
  rrrrrrrr.rrrrr
  ....f.....f...`, {
  bonus: 12,
  me: [['jeanne', 1, 4], ['alencon', 1, 5]],
  foe: [['gethyn', 8, 6, 4, 'guard'], ['gough', 8, 3, 4, 'guard'], ['archer', 4, 3], ['archer', 4, 6], ['infantry', 5, 4], ['spear', 5, 5], ['spear', 6, 5, 0, 'hold'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['infantry', 7, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['spear', 9, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 3], [2, 6], [0, 5]], choose: 'richemont maitreJean dunois laHire pasquerel aulon florent xaintrailles boussac vendome guyLaval cousinot pierreArc termes',
  win: 'gethyn gough',
  turns: [
    [1, [], F(null, '성 밖 마을로 들어서자 집과 헛간에 숨은 궁수들이 화살을 쏟아부었다.')],
    [4, [], F(null, '왕의 미움을 받던 리슈몽 원수가 천 명을 이끌고 왔다. 알랑송은 그가 오면 떠나겠다고 했다.'), W('jeanne', '적이 오고 있어요. 서로 도와야 해요.')],
    [6, [come('infantry-2', 'infantry-3', 'spear-2')], F(null, '강에서는 배가, 골짜기에서는 대포가 네모난 탑을 때렸다.')],
    [9, [weaken(0.93, 'gethyn', 'gough')], F(null, '구원군이 바로 가까이 온 것을 모른 채 게신은 한밤중에 항복을 청했다. 군사들은 말과 짐을 가지고 떠났다.')],
  ],
});

// 파테의 울타리. 말뚝을 박기 전에 덮쳤다.
export const patayHedge = fight('사슴이 달려간 울타리', 'england', `
  f...........ff
  ..........ff..
  .....f..f.....
  ..........f...
  .........f....
  ..............
  .........f....
  ..........f...
  .....f..f.....
  ..........ff..
  f...........ff`, {
  bonus: 8,
  me: [['jeanne', 0, 5], ['laHire', 3, 4]],
  foe: [['talbot', 11, 5, 5, 'hold'], ['archer', 9, 4], ['archer', 9, 6], ['archer', 8, 3], ['archer', 8, 7], ['archer', 10, 5, 0, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold'], ['infantry', 9, 5]],
  size: [6, 7], spots: [[3, 6], [2, 5], [2, 3], [2, 7], [1, 4]], choose: 'xaintrailles termes boussac dunois alencon richemont pasquerel aulon florent guyLaval vendome cousinot pierreArc',
  win: 'talbot',
  turns: [
    [1, [], W('jeanne', '모두 좋은 박차를 달았나요?'), W('laHire', '우리가 등을 보이고 달아난다는 말이냐?'), W('jeanne', '아니요. 달아나는 건 저쪽이에요. 뒤쫓으려면 좋은 박차가 있어야죠.')],
    [2, [weaken(0.88, 'archer-1', 'archer-2', 'archer-3', 'archer-4', 'archer-5')], F(null, '6월 18일 낮. 정찰대가 놀라게 한 사슴이 골짜기로 뛰어들었다. 잉글랜드 군사들이 사슴을 보고 떠드는 바람에 숨은 곳이 드러났다. 말뚝은 아직 다 박지 못했다.')],
    [5, [come('talbot', 'cavalry-1', 'cavalry-2')], X('talbot', '박차는 됐다, 말부터 가져와라! 본대가 숲에 닿을 때까지만 막으면 된다!')],
  ],
});

// 파테의 들
export const patay = fight('파테', 'england', `
  ......ff....ff
  .........f...f
  ...f..........
  ..........f...
  ..............
  .....f........
  ..............
  ..........f...
  ...f..........
  .........f...f
  ......ff....ff`, {
  bonus: 11,
  me: [['jeanne', 1, 5], ['alencon', 2, 4]],
  foe: [['fastolf', 11, 5, 5, 'hold'], ['scales', 9, 4, 4], ['hungerford', 9, 6, 4], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 7, 5], ['archer', 8, 3], ['archer', 8, 7], ['cavalry', 6, 2], ['cavalry', 6, 8], ['archer', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['cannon', 12, 3, 0, 'hold']],
  size: [7, 8], spots: [[2, 6], [3, 5], [1, 4], [1, 6], [3, 3], [3, 7]], choose: 'laHire xaintrailles dunois richemont termes boussac pasquerel aulon florent guyLaval vendome cousinot pierreArc',
  win: 'fastolf scales hungerford',
  turns: [
    [1, [], W('jeanne', '하느님의 이름으로, 저들이 구름에 매달려 있어도 잡을 거예요. 오늘 우리 임금님은 이제껏 없던 큰 승리를 거두실 거예요!')],
    [3, [startle('england')], F(null, '패스톨프가 앞선 부대와 합치려고 말을 달리자, 앞의 군사들은 그가 싸움에 져서 달아나는 줄 알았다. 그들도 달아났다.')],
    [6, [come('fastolf', 'archer-3', 'archer-4'), weaken(0.92, 'infantry-1', 'infantry-2', 'spear-1')], X('fastolf', '멈춰라! 줄을 지어라! 이러면 앞서 이긴 싸움이 모두 헛것이 된다!')],
    [9, [], W(null, '끌려가던 잉글랜드 포로가 머리를 맞고 쓰러졌다. 잔은 말에서 내려 그의 머리를 받치고, 신부를 불러 위로했다.')],
  ],
});

// 트루아. 해자를 메우는 시늉만으로 문이 열렸다. 수비군이 나와 겨루었다는 기록을 늘려 전투로 만들었다.
export const troyes = fight('트루아의 해자', 'burgundy', `
  .....f.....f..
  ..............
  f...ccccccccc.
  ....c.......c.
  ....c..c....c.
  ............c.
  ....c..c....c.
  ....c.......c.
  f...ccccccccc.
  ..............
  .....f.....f..`, {
  bonus: 11,
  me: [['jeanne', 1, 5], ['alencon', 1, 4]],
  foe: [['rochefort', 9, 4, 4, 'guard'], ['moslant', 9, 6, 4, 'guard'], ['spear', 3, 5], ['infantry', 4, 5], ['archer', 4, 3, 0, 'guard'], ['archer', 4, 7, 0, 'guard'], ['cavalry', 3, 1], ['cavalry', 3, 9], ['infantry', 6, 5, 0, 'hold'], ['archer', 7, 4, 0, 'guard'], ['spear', 8, 5, 0, 'hold'], ['infantry', 8, 7, 0, 'hold']],
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 4], [2, 6], [0, 5]], choose: 'regnault maitreJean dunois laHire pasquerel aulon xaintrailles boussac vendome guyLaval lore albret pierreArc termes',
  win: 'rochefort moslant',
  turns: [
    [1, [], F(null, '군사들은 여드레 동안 빵 구경을 못 하고 들의 콩을 따 먹었다. 그냥 지나가자는 말이 나왔다.'), W('jeanne', '트루아를 에워싸게 하세요. 사흘 안에 사랑으로든 힘으로든 저 도시로 모시고 들어갈게요!')],
    [4, [come('infantry-2')], W(null, '잔은 밤새 천막을 해자 가까이 옮기고 나뭇단을 나르게 했다. 이름난 장수 두셋이 할 일을 혼자 해냈다고 뒤누아는 말했다.')],
    [7, [weaken(0.92, 'spear-1', 'spear-2', 'archer-1', 'archer-2'), come('infantry-3', 'spear-2')], F(null, '나뭇단이 해자로 떨어지는 것을 보고 도시 사람들은 성당으로 달아났다. 이튿날 주교가 나와 문을 열겠다고 했다.')],
  ],
});
