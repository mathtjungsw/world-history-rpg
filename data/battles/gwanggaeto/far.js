import { come, startle, weaken } from '../liubei/kit.js';
import { adapted as X } from '../lines.js';
import { GO, STELE, fight, sail } from './south.js';

// 거란과 비려, 신라에 가득한 왜, 대방의 왜, 동부여. 싸운 해와 곳은 광개토대왕릉비와 『삼국사기』 고구려본기를 따른다.
// 적장은 거의 모두 이름이 전하지 않는다. 맵과 배치, 병력, 턴은 모두 게임용 각색이다.

// 거란에게 잡혀간 백성 일만을 되찾아 온 싸움
export const khitan = fight('돌아온 만 명', 'khitan', `
  ..f.......f..
  .............
  .....f.......
  ..........f..
  .............
  .............
  ..f..........
  .......f.....
  .............
  f.........f..`, {
  name: '거란', me: [['gwanggaeto', 2, 4], ['modulu', 2, 5]],
  foe: [['khitanChief', 11, 4, 4], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['cavalry', 7, 4], ['cavalry', 7, 5], ['cavalry', 9, 6], ['archer', 10, 3]],
  size: [5, 6], spots: [[1, 4], [1, 5], [2, 3], [2, 6]], choose: 'galno yeommo maenggwang goik jinjasa silseong',
  win: 'khitanChief', bonus: 9,
  turns: [
    [1, [], GO(null, '9월, 고구려가 북쪽으로 거란을 쳤다.'), X('modulu', '저 천막들 뒤에 우리말을 쓰는 사람들이 있습니다. 여러 해 전 북쪽 변경 여덟 마을에서 끌려간 이들입니다.')],
    [3, [come('khitanChief', 'archer-1')], X('khitanChief', '열네 해나 지난 일을 이제 와서 따지는가?')],
    [6, [weaken(0.88, 'khitanChief')], GO(null, '남녀 오백 명을 사로잡고, 잡혀가 있던 본국 백성 일만 명을 불러 타일러 데리고 돌아왔다.')],
  ],
});

// 부산을 지나 염수 가에서 비려의 세 부락을 친 싸움. 패려(비려)를 거란계로 보는 해석을 반영한다.
export const yeomsu = fight('소금물 가의 육칠백 영', 'khitan', `
  mm...f......f
  m............
  ......f......
  .........rrr.
  ..........rrr
  .f........rrr
  .........rrr.
  ......f......
  m............
  mm...f......f`, {
  name: '패려', me: [['gwanggaeto', 2, 5]],
  foe: [['piryeoChief', 12, 2, 4], ['horsearcher', 7, 3], ['horsearcher', 7, 6], ['horsearcher', 9, 8], ['cavalry', 8, 4], ['cavalry', 8, 1], ['cavalry', 8, 8], ['archer', 10, 2]],
  names: { cavalry: '부락의 기병', horsearcher: '부락의 궁기병' },
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 5], [3, 5], [1, 4]], choose: 'galno modulu yeommo maenggwang goik jinjasa silseong',
  win: 'piryeoChief', bonus: 10,
  turns: [
    [1, [], STELE(null, '영락 5년, 왕은 몸소 군사를 이끌고 패려를 쳤다. 패려를 치게 된 까닭은 비문이 닳아 모두 읽을 수 없다.'), X('gwanggaeto', '부락이 셋이니 셋을 따로 만난다. 서로 소식을 전하기 전에 달려라.')],
    [4, [come('piryeoChief', 'archer-1')], X('piryeoChief', '산을 두 번이나 넘어 여기까지 왕이 왔다고? 말을 모두 끌어내라!')],
    [7, [weaken(0.88, 'piryeoChief')], STELE(null, '염수 가에 이르러 세 부락의 육칠백 영을 깨뜨렸다. 얻은 소와 말과 양 떼는 이루 셀 수 없었다.')],
  ],
});

// 400년의 신라 구원. 비문은 왕이 보병과 기병 오만을 “보냈다”고 적었다. 왕이 함께 간 것은 각색이다.
export const sillaCity = fight('신라성에 가득한 왜', 'yamato', `
  ..f.......f..
  .............
  ....ccccc....
  ....c...c..f.
  ........c....
  ........c....
  ....c...c....
  ....ccccc..f.
  .............
  ..f.......f..`, {
  me: [['gwanggaeto', 1, 4], ['silseong', 1, 5]],
  foe: [['waeLord', 7, 4, 4, 'hold'], ['waeVanguard', 5, 5, 3], ['infantry', 6, 3], ['infantry', 6, 6], ['spear', 4, 3], ['spear', 4, 6], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['infantry', 10, 5]],
  size: [6, 7], spots: [[2, 3], [2, 6], [1, 3], [1, 6], [0, 4]], choose: 'modulu maenggwang damsi yeommo galno jinjasa goik',
  win: 'waeLord', bonus: 11,
  turns: [
    [1, [], STELE(null, '10년 경자년, 보병과 기병 오만을 보내 신라를 구하게 했다. 남거성에서 신라성까지 왜가 가득했다.'), X(null, '비문에는 왕이 군사를 보냈다고만 되어 있다. 왕이 함께 간 것은 이 이야기의 각색이다.'), X('silseong', '저 문으로 여덟 해 전에 볼모가 되어 나왔습니다. 이렇게 돌아올 줄은 몰랐습니다.')],
    [4, [come('waeVanguard', 'infantry-3')], X('waeVanguard', '북쪽에서 말 울음이 끝없이 온다. 배까지 길을 열어라!')],
    [8, [weaken(0.86, 'waeLord')], STELE(null, '관군이 이르자 왜적이 물러났다.')],
  ],
});

// 임나가라의 종발성까지 뒤쫓았다. 가락국의 이시품왕이 여기 나온 것은 각색이다.
export const jongbal = fight('임나가라의 종발성', 'gaya', `
  mmm..f...mmmm
  mm.........mm
  m......ccc.rr
  .......c.c.rr
  ..f....c.c.rr
  .........c.rr
  ..f....c.c.rr
  .......c.c.rr
  m......ccc.rr
  mm.........mm
  mmm..f...mmmm`, {
  name: '가야', me: [['gwanggaeto', 1, 5]],
  foe: [['isipum', 8, 4, 4, 'hold'], ['waeVanguard', 6, 5, 4], ['spear', 6, 3], ['spear', 6, 7], ['infantry', 5, 4, 0, undefined, '왜 보병'], ['infantry', 5, 6, 0, undefined, '왜 보병'], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 8, 0, 'hold'], ['cavalry', 9, 1], ['infantry', 9, 9, 0, undefined, '안라인 수비대']],
  size: [6, 7], spots: [[2, 5], [2, 3], [2, 7], [1, 4], [1, 6], [0, 5]], choose: 'maenggwang modulu damsi yeommo galno jinjasa goik silseong',
  win: 'isipum', bonus: 12,
  turns: [
    [1, [], STELE(null, '왜의 등 뒤를 급히 쫓아 임나가라의 종발성에 이르렀다.'), X('gwanggaeto', '이 나라의 창과 갑옷은 쇠가 좋다. 얕보고 달려들지 마라.')],
    [4, [come('waeVanguard', 'cavalry-1')], X('isipum', '쇠를 사러 온 배들이 싸움까지 데려왔구나. 문을 닫아라!')],
    [8, [weaken(0.86, 'isipum')], STELE(null, '성은 곧 항복하여 돌아왔다. 왜구는 크게 무너졌다.')],
  ],
});

// 404년, 대방 경계로 들어온 왜의 배들. 비문의 글자가 많이 떨어져 “배를 잇대어”만 읽힌다. 바다에서 싸운 것은 각색이다.
export const daebangSea = sail('대방 앞바다의 이은 배', 'yamato', `
  ...ssssssssss
  ...ssssssssss
  ..sssssssssss
  ..sssssssssss
  .sssssswwssss
  .sssssswwssss
  ..sssssssssss
  ..sssssssssss
  ...ssssssssss
  ...ssssssssss`, {
  theme: 'fog', me: [['gwanggaeto', 2, 4]],
  foe: [['waeAdmiral', 11, 5, 4], ['nuseon', 9, 3], ['nuseon', 9, 6], ['nuseon', 10, 4], ['kwaeseon', 7, 2], ['kwaeseon', 7, 7], ['kwaeseon', 8, 1], ['kwaeseon', 8, 8]],
  names: { nuseon: '왜의 큰 배', kwaeseon: '왜의 빠른 배' },
  size: [5, 6], spots: [[2, 5], [3, 3], [3, 6], [3, 4], [2, 3]], choose: 'maenggwang modulu damsi galno yeommo jinjasa goik',
  win: 'waeAdmiral', bonus: 10,
  turns: [
    [1, [], STELE(null, '14년 갑진년, 왜가 법도를 어기고 대방 경계에 침입했다. (글자가 떨어져 나감) …배를 잇대어….'), X('gwanggaeto', '배를 줄로 이었다. 앞의 배가 멈추면 뒤의 배도 멈춘다. 맨 앞을 잡아라.')],
    [4, [come('waeAdmiral')], X('waeAdmiral', '백제 사람은 이 바다에 고구려 배가 없다고 했다!')],
    [7, [weaken(0.88, 'waeAdmiral')], X(null, '안개가 걷혔을 때 바닷가에 내린 왜군은 돌아갈 배를 잃은 뒤였다.')],
  ],
});

// 왕의 깃발을 든 부대가 길을 끊고 들이쳤다.
export const royalBanner = fight('길을 끊은 왕의 깃발', 'yamato', `
  rr..f....f...
  rr...........
  rrr.....f....
  rr...........
  .............
  .............
  rr...........
  rrr.....f....
  rr...........
  rr..f....f...`, {
  me: [['gwanggaeto', 6, 0], ['maenggwang', 7, 1]],
  foe: [['waeLord', 3, 5, 5], ['waeVanguard', 7, 5, 3], ['infantry', 5, 4], ['infantry', 5, 6], ['spear', 8, 4], ['spear', 8, 6], ['archer', 4, 3], ['archer', 4, 7], ['cavalry', 10, 5, 0, undefined, '후위 기병'], ['cavalry', 10, 8, 0, undefined, '후위 기병']],
  size: [6, 7], spots: [[5, 1], [6, 1], [8, 1], [7, 2], [7, 0]], choose: 'galno modulu damsi yeommo jinjasa goik',
  win: 'waeLord waeVanguard', bonus: 11,
  turns: [
    [1, [], STELE(null, '왕이 몸소 이끌고 … 평양을 거쳐 … 양쪽의 선봉이 마주쳤다.'), X('gwanggaeto', '줄이 길게 늘어졌다. 머리도 꼬리도 치지 말고 허리로 들어간다. 왕의 깃발을 앞에 세워라.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('waeLord', '저 깃발이다! 저 깃발만 꺾으면 끝난다!')],
    [8, [weaken(0.86, 'waeLord')], STELE(null, '왕의 군대가 길목을 끊고 들이쳤다.')],
  ],
});

// 동부여의 여성. 비문은 싸움보다 “온 나라가 놀라 복종했다”는 데 무게를 둔다. 성 앞의 싸움과 장군은 각색이다.
export const yeoseong = fight('동부여의 여성', 'buyeo', `
  mmff......fmm
  mf.........mm
  f......cccc.m
  .......c..c..
  ..f...c...c..
  ..........c..
  ..f...c...c..
  .......c..c..
  f......cccc.m
  mf.........mm
  mmff......fmm`, {
  me: [['gwanggaeto', 1, 5], ['georyeon', 1, 6]],
  foe: [['buyeoKing', 9, 5, 5, 'hold'], ['buyeoCaptain', 6, 5, 4], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 5, 5], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['horsearcher', 9, 1], ['cavalry', 11, 5]],
  size: [5, 6], spots: [[2, 5], [2, 7], [1, 4], [1, 7]], choose: 'galno maenggwang modulu goik yeommo',
  win: 'buyeoKing', bonus: 12,
  turns: [
    [1, [], STELE(null, '20년 경술년, 동부여는 옛날 추모왕의 속민이었는데 도중에 배반하여 조공하지 않았다. 왕이 몸소 군사를 거느리고 가서 쳤다.'), X('georyeon', '아버지, 저 성이 시조께서 떠나오신 나라입니까?'), X('gwanggaeto', '그 나라에서 갈라진 곳이라 들었다. 그러니 문이 열리면 거기서 멈춘다.')],
    [4, [startle('buyeo'), come('buyeoCaptain', 'cavalry-1')], X('buyeoCaptain', '눈길이 막혔을 터인데, 저 깃발이 어떻게 여기에…!')],
    [8, [weaken(0.84, 'buyeoKing')], STELE(null, '군대가 여성에 이르자 부여가 놀랐다. 뒤이어 몇 글자가 보이지 않고 왕이 돌아왔다는 말이 이어진다.')],
  ],
});
