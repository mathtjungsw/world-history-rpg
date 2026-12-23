import { T, X, come, fight, startle, weaken } from './kit.js';

// 624년의 돌궐과 626년의 현무문

// 오롱판. 군대가 떨 때 백 기만 데리고 카간 앞에 나갔다.
export const wulong = fight('오롱판의 백 기병', 'turk', `
  mmf........fmm
  mf..........fm
  f......f.....f
  ....f.....f...
  .......r......
  ......rr......
  .......r......
  ....f.....f...
  f......f.....f
  mf..........fm
  mmf........fmm`, {
  me: [['lishimin', 3, 5], ['yuchijingde', 3, 4]],
  foe: [['jieli', 12, 5, 5, 'guard'], ['tuli', 11, 8, 5, 'guard'], ['cavalry', 8, 4], ['cavalry', 8, 6], ['horsearcher', 9, 3], ['horsearcher', 9, 7], ['cavalry', 9, 5], ['horsearcher', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['cavalry', 11, 4, 0, 'hold'], ['horsearcher', 12, 2, 0, 'hold'], ['horsearcher', 12, 7, 0, 'hold']],
  size: [7, 8], spots: [[3, 6], [2, 4], [2, 5], [2, 6], [1, 5], [4, 6]], choose: 'qinshubao chengzhijie fangxuanling lijunxian zhaizhangsun qiuxinggong lidaozong duanzhixuan duruhui',
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '힐리와 돌리 두 카간이 나라를 다 기울여 쳐들어왔다. 만여 기가 갑자기 성 서쪽에 이르러 오롱판에 진을 치자 장수와 병사들이 떨었다.'), T('lishimin', '나는 진왕이다. 카간이 싸울 수 있거든 홀로 나와 나와 싸우자. 무리로 오겠다면 나는 이 백 기로 맞서겠다!')],
    [4, [come('horsearcher-3', 'cavalry-4', 'cavalry-5')], T('lishimin', '돌리여, 너는 지난날 나와 맹세하며 급할 때 서로 돕자고 했다. 이제 군사를 끌고 와 치니, 어찌 향불 앞의 정이 없는가!')],
    [7, [], T(null, '세민이 도랑을 건너려 하자, 향불이라는 말을 들은 힐리는 돌리와 세민이 짠 것이 아닌지 의심했다.'), T('jieli', '왕은 건너올 것 없소. 나는 다른 뜻이 없고, 왕과 맹약을 다시 굳히고 싶을 뿐이오.')],
  ],
});

// 비 오는 밤. 활의 아교가 풀렸다.
export const rainNight = fight('비 오는 밤의 진군', 'turk', `
  ffmm......ffff
  ff..........ff
  f...r.......f.
  ....rr........
  .....r....f...
  ..............
  .....r....f...
  ....rr........
  f...r.......f.
  ff..........ff
  ffmm......ffff`, {
  bonus: 11,
  me: [['lishimin', 1, 5], ['qinshubao', 2, 4]],
  foe: [['ashinasimo', 12, 5, 6, 'hold'], ['horsearcher', 7, 4], ['horsearcher', 7, 6], ['cavalry', 8, 5], ['cavalry', 8, 2], ['cavalry', 8, 8], ['horsearcher', 9, 3], ['horsearcher', 9, 7], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['horsearcher', 12, 3, 0, 'hold'], ['horsearcher', 12, 7, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 6], [2, 5], [1, 4], [1, 6], [3, 5], [2, 3]], choose: 'yuchijingde chengzhijie fangxuanling lijunxian zhaizhangsun qiuxinggong lidaozong duanzhixuan duruhui',
  win: 'ashinasimo',
  turns: [
    [1, [weaken(0.85, 'horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'horsearcher-4', 'horsearcher-5', 'horsearcher-6')], T('lishimin', '저들이 믿는 것은 활과 화살뿐이다. 비가 오래 내려 힘줄과 아교가 모두 풀렸으니, 나는 새가 날개를 꺾인 것과 같다. 우리는 지붕 아래 자고 익힌 것을 먹으며 칼과 창이 날카롭다. 지금을 놓치면 언제를 기다리겠는가!')],
    [3, [], T(null, '군사를 몰래 내보내 밤에 비를 무릅쓰고 나아가니 돌궐이 크게 놀랐다.'), X('qinshubao', '빗소리가 말발굽을 덮어 줍니다. 바로 앞까지 갈 수 있겠습니다.')],
    [6, [come('ashinasimo', 'cavalry-4', 'cavalry-5')], T(null, '돌리에게 이로움과 해로움을 일러 주자 돌리가 기뻐하며 따랐다. 싸우려던 힐리는 어쩔 수 없이 아사나사마를 보내 화친을 청했다.')],
  ],
});

const PRINCE = { ours: '진왕부' };

// 626년 6월 4일. 형과 아우
export const linhu = fight('임호전의 아침', 'donggong', `
  ccccccccccccccc
  c......c......c
  c..f...c...f..c
  c......c......c
  c.............c
  c......f......c
  c.............c
  c..rrr...rrr..c
  c..rrr...rrr..c
  c......f......c
  ccccccc.ccccccc`, {
  ...PRINCE, bonus: 10,
  me: [['lishimin', 5, 1], ['yuchijingde', 6, 1], ['zhangsunwuji', 5, 2]],
  foe: [['lijiancheng', 10, 9, 6, 'hold'], ['liyuanji', 4, 9, 6, 'hold'], ['cavalry', 7, 6], ['cavalry', 6, 6], ['cavalry', 8, 6], ['archer', 7, 8], ['infantry', 6, 9], ['infantry', 8, 9], ['archer', 9, 9, 0, 'hold'], ['spear', 11, 9, 0, 'hold'], ['spear', 3, 9, 0, 'hold'], ['spear', 7, 10, 0, 'hold']],
  size: [6, 7], spots: [[4, 1], [4, 2], [6, 3], [9, 2]], choose: 'houjunji zhanggongjin fangxuanling duruhui duanzhixuan qututong yuwenshiji qinshubao chengzhijie',
  win: 'lijiancheng liyuanji',
  turns: [
    [1, [], T(null, '무덕 9년 6월 4일, 세민이 장손무기 등을 이끌고 들어가 현무문에 군사를 숨겼다. 이원길은 병을 핑계로 들어가지 말자고 했지만, 이건성은 “군사의 방비가 엄하니 함께 들어가 소식을 알아보자”고 했다.')],
    [3, [come('liyuanji', 'spear-2')], T(null, '임호전에 이르러 낌새를 챈 두 사람이 말머리를 돌렸다. 세민이 뒤따르며 불렀다. 이원길이 활을 당겼으나 두 번 세 번 다 당기지 못했고, 세민이 이건성을 쏘아 죽였다.'), X('lijiancheng', '세민아, 그 활을 끝내 내게 당기는구나.')],
    [5, [come('lijiancheng', 'archer-2', 'spear-1')], T(null, '세민의 말이 놀라 숲으로 뛰어들어 나뭇가지에 걸렸다. 떨어져 일어나지 못하는 세민에게 이원길이 달려들어 활을 빼앗아 목을 조르려 할 때, 위지경덕이 말을 달려 꾸짖었다.')],
  ],
});

// 현무문. 장공근이 혼자 문을 닫고 막았다.
export const xuanwuGate = fight('현무문 지키기', 'donggong', `
  ......f.......
  ..f.......f...
  ..............
  ..............
  .....f..f.....
  ..............
  cccccc..cccccc
  ccc........ccc
  c............c
  c..f......f..c
  cccccccccccccc`, {
  ...PRINCE,
  me: [['lishimin', 6, 9], ['zhanggongjin', 6, 7], ['yuchijingde', 7, 7]],
  foe: [['xuewanche', 7, 1, 6, 'hold'], ['fengli', 4, 2, 5, 'hold'], ['xieshufang', 10, 2, 5, 'hold'], ['infantry', 6, 4], ['infantry', 7, 4], ['spear', 5, 3], ['spear', 9, 3], ['cavalry', 3, 3], ['cavalry', 11, 3], ['archer', 6, 3], ['archer', 8, 3], ['infantry', 6, 1, 0, 'hold'], ['infantry', 8, 1, 0, 'hold'], ['cavalry', 12, 1, 0, 'hold']],
  size: [7, 8], spots: [[5, 7], [8, 7], [5, 8], [8, 8], [7, 9]], choose: 'houjunji zhangsunwuji fangxuanling duruhui duanzhixuan qututong yuwenshiji qinshubao chengzhijie',
  win: { hold: 9 },
  turns: [
    [1, [], T('fengli', '어찌 살아서 은혜를 받고 죽을 때 어려움을 피하겠는가!'), T(null, '풍립이 설만철, 사숙방과 함께 동궁과 제왕부의 날랜 군사 이천을 이끌고 현무문으로 달려왔다. 힘이 센 장공근이 홀로 문을 닫아걸고 막았다.')],
    [3, [come('fengli', 'xieshufang')], T(null, '문을 지키던 경군홍과 여세형이 크게 소리치며 나가 싸우다 모두 죽었다.')],
    [6, [come('xuewanche', 'infantry-3', 'infantry-4', 'cavalry-3')], T(null, '설만철이 북을 울리며 진왕부를 치려 하자 장수와 병사들이 크게 두려워했다.'), X('zhanggongjin', '진왕부에는 가족들이 있습니다. 여기서 끝내야 합니다!')],
    [8, [startle('donggong')], T(null, '위지경덕이 이건성과 이원길의 머리를 들어 보이자 군사들이 무너졌다. 뒷날 세민은 자수한 이들을 두고 말했다. “모두 섬기던 이에게 충성한 의로운 사람들이다.” 그리고 풀어 주었다.')],
  ],
});
