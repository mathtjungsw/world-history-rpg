import { G, H, S, WEST, X, come, fight, startle, weaken } from './kit.js';

// 기원전 121년 봄. 표기장군이 되어 만 기병으로 농서에서 나갔다. 오려산을 넘어 속복을 쳤다.
export const wuliPass = fight('오려산을 넘어', `
  mmmmm..mmmmm
  mmm......mmm
  mm........mm
  ......f.....
  .........ccc
  .........c.c
  ...f.....c.c
  mm........mm
  mmm......mmm
  mmmmm..mmmmm`, {
  me: [['huoqubing', 1, 4]],
  foe: [['supuKeeper', 10, 5, 1, 'hold'], ['spear', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 6, 5]],
  size: [5, 7], spots: [[1, 3], [2, 4], [2, 5], [1, 5], [0, 4], [1, 6]], choose: WEST,
  win: 'supuKeeper', bonus: 10,
  turns: [
    [1, [], S('hanwudi', '표기장군이 군사를 거느리고 오려산을 넘어 속복을 쳤다.'), G('산길은 좁고 앞은 넓다. 넓은 데로 먼저 나가는 쪽이 이긴다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('supuKeeper', '저 산은 말이 넘는 산이 아니다. 누가 길을 알려 주었느냐!')],
    [6, [startle('hunnu'), weaken(0.86, 'supuKeeper')], X('huoqubing', '짐은 줍지 마라. 다음 물까지 간다.')],
  ],
});

// 호노수를 건너 다섯 왕국을 지났다.
export const fiveRealms = fight('호노수의 다섯 왕국', `
  ....rr.......
  .f..rr..ccc..
  ....rr..c....
  .....rr.ccc..
  .............
  .....rr......
  ....rr...ccc.
  .f..rr.....c.
  ....rr...ccc.
  ....rr.......`, {
  me: [['huoqubing', 1, 4]],
  foe: [['hunuKing', 10, 2, 1, 'hold'], ['hunuKing2', 10, 7, 1, 'hold'], ['archer', 7, 1, 0, 'guard'], ['archer', 7, 8, 0, 'guard'], ['cavalry', 8, 4], ['cavalry', 9, 5], ['infantry', 7, 3], ['horsearcher', 12, 4]],
  size: [5, 7], spots: [[1, 3], [2, 4], [2, 3], [1, 5], [2, 5], [0, 4]], choose: WEST,
  win: 'hunuKing hunuKing2',
  turns: [
    [1, [], S('hanwudi', '호노를 건너 다섯 왕국을 지났다. 두려워 떠는 사람들의 짐과 백성은 빼앗지 않고, 단우의 아들을 잡기를 바랐다.'), G('엎드린 사람은 그냥 지나간다. 활을 든 사람만 본다. 여울은 가운데 하나다.')],
    [4, [come('horsearcher-1', 'infantry-1')], X('hunuKing', '어제 옆 나라에 있던 군대가 어떻게 오늘 여기 있느냐? 하루에 나라를 하나씩 먹는단 말이냐!')],
    [7, [startle('hunnu'), weaken(0.86, 'hunuKing', 'hunuKing2')], X('huoqubing', '단우의 아들은?')],
  ],
});

// 엿새 동안 옮겨 가며 싸워 연지산을 지나 천 리를 넘었다.
export const sixDays = fight('연지산의 엿새', `
  mmm..fff..mmmm
  mm....f....mmm
  ..............
  ....f.........
  ..........f...
  ..............
  ...f......f...
  ..............
  mm....f....mmm
  mmm..fff..mmmm`, {
  me: [['huoqubing', 1, 5]],
  foe: [['yanzhiKeeper', 12, 5, 1, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['cavalry', 9, 5], ['horsearcher', 10, 2], ['horsearcher', 10, 7], ['horsearcher', 11, 4], ['infantry', 7, 4], ['infantry', 7, 6]],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [0, 5]], choose: WEST,
  win: 'yanzhiKeeper',
  turns: [
    [1, [], S('hanwudi', '엿새 동안 옮겨 가며 싸우고, 연지산을 지나 천 리 남짓을 더 갔다.'), G('말을 두 마리씩 끌어라. 한 마리가 지치면 바꿔 탄다. 멈추는 날은 없다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3')], X('yanzhiKeeper', '밥도 안 먹고 잠도 안 자는 군대인가? 저쪽 말도 쓰러질 때가 되었다. 끌고 다녀라!')],
    [7, [startle('hunnu'), weaken(0.86, 'yanzhiKeeper')], X(null, '산기슭에 붉은 꽃이 가득했다. 여인들이 뺨에 바르는 연지를 만드는 꽃이라고 했다.')],
  ],
});

// 고란산 아래에서 짧은 칼을 맞대고 싸웠다.
export const gaolanMelee = fight('고란산 아래', `
  mmmmmmmmmmmm
  mmm......mmm
  mm........mm
  m..........m
  ............
  ............
  m..........m
  mm...f....mm
  rrrr....rrrr
  rrrrrrrrrrrr`, {
  me: [['huoqubing', 2, 4]],
  foe: [['zhelanKing', 9, 4, 1], ['luhouKing', 9, 6, 1], ['cavalry', 7, 3], ['cavalry', 7, 5], ['infantry', 6, 4], ['infantry', 6, 6], ['spear', 8, 5], ['spear', 8, 3], ['horsearcher', 10, 5], ['cavalry', 8, 7]],
  size: [6, 7], spots: [[2, 3], [3, 4], [3, 5], [2, 5], [1, 4], [2, 6]], choose: WEST,
  win: 'zhelanKing luhouKing', bonus: 11,
  turns: [
    [1, [], H('hanwudi', '짧은 무기를 맞대고 고란산 아래에서 힘을 다해 싸웠다.'), G('활을 쏠 자리가 없다. 저쪽도 마찬가지다. 창을 짧게 쥐어라.')],
    [4, [], X('zhelanKing', '한나라 사람은 멀리서 쇠뇌나 쏘는 줄 알았다. 좋다, 이제야 사람과 싸우는 것 같구나!')],
    [7, [startle('hunnu'), weaken(0.86, 'zhelanKing', 'luhouKing')], S('hanwudi', '절란왕을 죽이고 노호왕을 베었다.')],
  ],
});

// 혼야왕의 아들과 상국, 도위를 사로잡았다.
export const hunyeSon = fight('혼야왕의 아들', `
  mm.......mmm
  m..f......mm
  .......ccc..
  .......c.c..
  .......c.c..
  ............
  ....f.......
  .........f..
  m.........mm
  mm.......mmm`, {
  theme: 'sand', me: [['huoqubing', 1, 5]],
  foe: [['hunyePrince', 8, 3, 1, 'guard'], ['hunyeChancellor', 10, 4, 1], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 2, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['cavalry', 6, 6], ['cavalry', 8, 7], ['horsearcher', 10, 6], ['infantry', 6, 3]],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [1, 6], [2, 6], [0, 5]], choose: WEST,
  win: 'hunyePrince hunyeChancellor',
  turns: [
    [1, [], S('hanwudi', '혼야왕의 아들과 상국과 도위를 사로잡았다.'), G('왕자는 살려서 잡는다. 말만 쓰러뜨려라.')],
    [4, [come('horsearcher-1')], X('hunyePrince', '아버지께 전해라. 봄풀이 나기도 전에 한나라가 왔다고!')],
    [7, [startle('hunnu'), weaken(0.86, 'hunyePrince', 'hunyeChancellor')], X('hunyeChancellor', '왕자께서 잡히셨다… 활을 내려라. 더 쏘면 다친다.')],
  ],
});

// 휴도왕이 하늘에 제사 지내던 금인을 얻었다.
export const goldenIdol = fight('하늘에 제사하는 금인', `
  ....ccccc....
  ....c...c....
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .............
  m...f...f...m
  mm.........mm`, {
  me: [['huoqubing', 6, 8]],
  foe: [['xiutuKing', 6, 1, 1, 'hold'], ['spear', 6, 3, 0, 'guard'], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['infantry', 5, 2, 0, 'guard'], ['cavalry', 2, 4], ['cavalry', 10, 4], ['horsearcher', 1, 2], ['horsearcher', 11, 2], ['cavalry', 6, 5]],
  size: [6, 7], spots: [[5, 7], [6, 7], [7, 7], [5, 8], [7, 8], [6, 9]], choose: WEST,
  win: 'xiutuKing',
  turns: [
    [1, [], S('hanwudi', '벤 머리와 사로잡은 이가 팔천 남짓이고, 휴도의 하늘에 제사하는 금인을 거두었다.'), G('문은 남쪽 하나다. 양옆의 기병부터 떼어 놓아라.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('xiutuKing', '하늘에 올리는 자리다! 말을 탄 채 들어오지 마라!')],
    [7, [startle('hunnu'), weaken(0.86, 'xiutuKing')], X('xiutuKing', '금인은 두고 간다. 일제야, 어머니와 아우를 데리고 말에 올라라.')],
  ],
});
