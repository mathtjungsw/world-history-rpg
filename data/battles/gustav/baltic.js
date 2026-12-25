import { BALTIC, D, F, G, S, X, come, fight, startle, weaken } from './kit.js';

// 1621~1629년. 폴란드의 왕위를 둘러싼 발트해의 싸움

// 1621년 8월~9월. 왕이 삽을 든 참호.
export const riga = fight('리가의 참호', 'rzecz', `
  .....f.....f..
  .f.ccc.cccc...
  ...c......cc..
  ..cc..c....c..
  ..c.......cc..
  ..cc.cc.ccc...
  ..rrrr.rrrrr..
  ..............
  .c.cc.c.cc.c..
  ..............
  f......f....f.
  ssssssssssssss`, {
  me: [['gustav', 6, 9], ['jakobGA', 8, 9]],
  foe: [['rigaGA', 7, 2, 5], ['musket', 5, 4, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['spear', 6, 5], ['spear', 7, 5], ['cannon', 5, 3, 0, 'hold'], ['cannon', 9, 3, 0, 'hold'], ['infantry', 6, 4], ['radziwillGA', 12, 1, 3], ['cavalry', 12, 3], ['cavalry', 13, 4]],
  size: [6, 8], spots: [[5, 9], [7, 9], [9, 9], [4, 9], [5, 10], [6, 10], [8, 10]], choose: `karlGA ${BALTIC}`,
  win: 'rigaGA', name: '리가', names: { cavalry: '폴란드 기병' },
  turns: [
    [1, [], S(null, '1621년 8월, 배 백쉰여덟 척이 발트해를 건너 리가 앞에 닿았다. 왕과 동생 칼 필립은 진영 하나를 맡아 몸소 삽을 들고 참호를 팠다.'), G('윗옷은 벗어 둬라. 왕의 땀이라고 냄새가 다르진 않더라. 파자!')],
    [3, [come('radziwillGA', 'cavalry-1', 'cavalry-2')], D(null, '라지비우가 폴란드 군사 만 명을 이끌고 강 건너까지 왔지만 참호를 뚫지 못하고 물러났다.'), S(null, '왕이 막 자리를 옮기자, 서 있던 곳을 포탄이 쓸고 지나갔다.')],
    [6, [weaken(0.86, 'rigaGA'), startle('rzecz')], S(null, '하루에 포탄 천 발이 날아들었다. 왕은 성에 스물네 시간을 주었고, 9월 16일 문이 열렸다. 왕은 약탈을 금하고 리가의 옛 권리를 그대로 지켜 주었다.'), X('rigaGA', '여섯 시간만 더… 아니, 되었소. 저 왕은 정말로 시계를 보고 있군.')],
  ],
});

// 1626년 1월. 털 댄 장화를 신고 온 겨울 군대.
export const wallhof = fight('발호프의 눈밭', 'rzecz', `
  ff...f....f.ff
  f............f
  ..............
  ...f......f...
  ..............
  .f...f..f...f.
  ..............
  ff..........ff
  fff...ff...fff
  ff..........ff
  f....f..f....f`, {
  me: [['gustav', 7, 8], ['hornGA', 5, 7]],
  foe: [['sapiehaGA', 7, 1, 5], ['gosiewskiGA', 4, 2, 3], ['cavalry', 3, 1], ['cavalry', 9, 2], ['cavalry', 11, 2], ['horsearcher', 10, 3], ['spear', 6, 2], ['spear', 8, 2], ['musket', 7, 3]],
  size: [6, 8], spots: [[4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [8, 7]], choose: BALTIC,
  theme: 'snow', win: 'sapiehaGA',
  turns: [
    [1, [], F(null, '1626년 1월, 왕은 밤새 눈길을 걸어 새벽에 발호프의 폴란드군을 덮쳤다. 병사들은 털을 댄 장화에 두꺼운 양말을 신고 있었다.'), G('발은 따뜻하냐? 좋다. 발이 따뜻하면 용기는 저절로 난다. 숲 사이로 간다!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X('gosiewskiGA', '이 날씨에 움직이는 군대가 어디 있나! …저기 있군. 말에 안장 얹어라!')],
    [6, [weaken(0.86, 'sapiehaGA', 'gosiewskiGA'), startle('rzecz')], D(null, '왕이 탁 트인 들판에서 큰 군대와 맞서 이긴 첫 싸움이었다. 폴란드군은 천육백 명을 잃었다.')],
  ],
});

// 1626년 가을. 굶주린 성에 들여보낸 밀가루.
export const mewe = fight('메베로 가는 보급 수레', 'rzecz', `
  rr...ccccc....
  rr...c...c.f..
  r....cc.cc....
  rr............
  rr.m....m..f..
  r.mmf..mmm....
  rr.m..f.mm.f..
  rr............
  r.....f.....f.
  rr............
  rr..f....f....`, {
  me: [['gustav', 5, 9], ['thurnGA', 9, 9]],
  foe: [['wladysGA', 9, 3, 5], ['meweGA', 6, 4, 3], ['cavalry', 11, 3], ['cavalry', 11, 5], ['horsearcher', 5, 6], ['horsearcher', 10, 7], ['spear', 6, 3], ['musket', 4, 3], ['cannon', 10, 3, 0, 'hold'], ['spear', 8, 3]],
  size: [6, 8], spots: [[4, 9], [6, 9], [7, 9], [8, 9], [10, 9], [7, 8], [5, 8]], choose: BALTIC,
  win: 'wladysGA', names: { cavalry: '날개 단 후사르', horsearcher: '폴란드 경기병' },
  turns: [
    [1, [], D(null, '1626년 가을, 폴란드 왕과 왕자 브와디스와프가 큰 군대로 비스와강 가의 메베를 에워쌌다. 성안에는 먹을 것이 떨어져 갔다. 왕은 군사 삼천 남짓으로 보급 수레를 이끌고 나섰다.'), X('thurnGA', '폐하, 제가 언덕 앞에서 시끄럽게 굴겠습니다. 그 사이에 밀가루를 들여보내십시오. 시끄러운 건 자신 있습니다.')],
    [3, [come('meweGA', 'horsearcher-1', 'horsearcher-2')], F(null, '이 언저리의 싸움에서 왕은 두 번이나 적에게 붙잡혔다가 두 번 다 제 병사들 손에 구출되었다고 전한다.')],
    [6, [weaken(0.86, 'wladysGA', 'meweGA'), startle('rzecz')], D(null, '투른이 앞에서 눈길을 끄는 사이 왕은 옆으로 돌아 수레를 성안으로 들여보냈다. 에워싼 군대는 물러갔다.'), G('수레 끝까지 들어갔나? 마지막 수레까지 세라. 이긴 건 우리가 아니라 밀가루다.')],
  ],
});

// 1627년 8월 7~8일. 이틀째 되는 날의 총알.
export const dirschau = fight('디르샤우의 이틀', 'rzecz', `
  .cc..ccc..cc..
  .c.........c..
  .cc.c.c.c.cc..
  ..............
  .rrr.rrrr.rrr.
  ....f.........
  ..............
  .f....ff....f.
  ..............
  ...m......m...
  ..............`, {
  me: [['gustav', 7, 9], ['wrangelGA', 10, 8], ['thurnGA', 4, 8]],
  foe: [['koniecGA', 6, 1, 5], ['rokitGA', 4, 5, 2], ['cavalry', 5, 3], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 11, 5], ['musket', 5, 5, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['cannon', 4, 1, 0, 'hold'], ['spear', 7, 3]],
  size: [6, 8], spots: [[5, 9], [6, 9], [8, 9], [9, 9], [6, 10], [8, 10]], choose: BALTIC,
  win: 'koniecGA', names: { cavalry: '날개 단 후사르' },
  turns: [
    [1, [], S(null, '1627년 8월 7일, 왕의 기병과 코니에츠폴스키의 기병이 디르샤우 앞에서 맞부딪쳤다. 스웨덴 기병이 밀려났다가 다시 돌아와 폴란드군을 진영까지 몰아붙였다. 코니에츠폴스키는 모자도 없이 걸어서 돌아갔다.'), G('어제는 저쪽 모자를 벗겼다. 오늘은 진영을 벗기자. 저 마을의 총병부터 몰아내라!')],
    [4, [come('cavalry-3', 'horsearcher-1', 'rokitGA')], F(null, '이튿날 왕은 언덕에 올라 적의 진영을 살폈다. 그때 총알 하나가 목 가까운 오른쪽 어깨에 박혔다.'), X('wrangelGA', '폐하! 팔은 붙어 있습니다! 제가 세어 봤습니다, 둘 다 있습니다!')],
    [6, [weaken(0.84, 'koniecGA', 'rokitGA'), startle('rzecz')], S(null, '코니에츠폴스키는 왕이 죽은 줄 알았다. 맞수를 아까워한 그는 한참을 말없이 서 있었다고 한다.')],
  ],
});

// 1629년 6월. 적이 붙잡은 것은 띠 하나였다.
export const stuhm = fight('슈툼의 좁은 길', 'ferdinand', `
  ff...ff...fff
  f...........f
  ..m..ff..mm..
  ..mm....mmm..
  f..m.....m..f
  ff.........ff
  rrrr.....rrrr
  rrrrr.c.rrrrr
  rrr.......rrr
  ....f...f....
  .............`, {
  me: [['gustav', 6, 5], ['wrangelGA', 6, 8]],
  foe: [['arnimGA', 6, 1, 4], ['koniecGA', 4, 1, 4], ['cavalry', 2, 1], ['cavalry', 9, 1], ['cavalry', 11, 4], ['cavalry', 1, 4], ['horsearcher', 8, 1], ['musket', 5, 0], ['spear', 7, 1], ['musket', 10, 1]],
  size: [6, 8], spots: [[5, 5], [7, 5], [5, 6], [7, 6], [6, 7], [5, 8], [7, 8]], choose: `rheinGA ${BALTIC}`,
  name: '황제군', names: { cavalry: '흉갑기병', horsearcher: '폴란드 경기병' }, win: { hold: 7 },
  turns: [
    [1, [], F(null, '1629년 6월, 황제의 장수 아르님이 만 명을 데리고 와 폴란드군과 합쳤다. 슈툼 근처에서 뒤를 지키던 라인그라프가 명령을 어기고 먼저 달려들었다가 에워싸였다.'), G('저 고집쟁이를 데려오겠다. 나머지는 이 좁은 길을 지켜라. 금방 온다!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-4')], F(null, '왕이 구하러 뛰어들자 폴란드 기병 하나가 왕의 어깨띠를 움켜쥐었다. 왕은 고개를 숙여 띠를 벗고 빠져나왔다. 붉은 깃을 단 잿빛 모자도 두고 왔다.')],
    [5, [weaken(0.88, 'arnimGA', 'koniecGA')], X('koniecGA', '왕은 놓치고 모자만 잡았다고? …그 모자, 구기지 말고 가져와라.')],
  ],
});
