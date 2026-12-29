import { fight as open, come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';
import { novel } from '../../stories/lines.js';

// 기원전 206년 진창부터 205년 알여까지. 싸운 곳과 적장의 이름, 속임수는 『사기』 회음후열전과 고조본기, 조상국세가, 『한서』 고제기를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-hanxin.js)에서 정한다.
export const HUAI = (by, text) => record('회음후열전', by, text);
export const GAO = (by, text) => record('고조본기', by, text);
export const CAO = (by, text) => record('조상국세가', by, text);
export const HANGAO = (by, text) => record('한서 고제기', by, text);
export const fight = (title, side, map, data) => open(title, side, map, { mine: 'han', ...data });

// 옛길로 돌아 나온 한나라 군대를 장한이 진창에서 맞았다. 유방 편의 진창 전투를 대장군의 자리에서 새로 그렸다.
export const chencangRoad = fight('옛길로 돌아온 군대', 'qin', `
  mmmmm....mmm
  mmmf......mm
  mmf.....cccm
  mf......c.cm
  m.......c.cm
  ..f.....ccc.
  .......f....
  mf......f..m
  mmf.......mm
  mmmmf...mmmm`, {
  name: '옹군', me: [['hanxin', 2, 6], ['liubang', 1, 5]],
  foe: [['zhanghan', 9, 3, 3, 'hold'], ['infantry', 6, 3], ['infantry', 6, 6], ['spear', 7, 4], ['archer', 8, 5, 0, 'hold'], ['cavalry', 7, 8]],
  size: [5, 6], spots: [[2, 5], [3, 6], [2, 7], [3, 5]], choose: 'fankuai caocan luwan zhoubo xiahouying guanying kongcong chenhe',
  win: 'zhanghan', bonus: 10,
  turns: [
    [1, [startle('qin')], GAO(null, '8월, 한왕은 한신의 계책을 써서 옛길로 돌아 나와 옹왕 장한을 습격했다.'), G('liubang')('이 재현에서는 대장군이 앞에 서시오. 적은 놀라 한 차례를 쉴 테니 그 틈에 나아갑시다. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르면 되오.'), G('liubang')('지더라도 겪은 만큼 강해지니 다시 덤비면 되오. ‘자동 전투’도 있지만 직접 움직이는 편이 훨씬 낫소.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1', 'cavalry-1')], novel(null, '장한은 불탄 벼랑길만 지켜보고 있었다. 길이 고쳐지려면 몇 해가 걸린다고 믿었기 때문이다.'), X('zhanghan', '한신이라니, 남의 가랑이 밑을 기었다던 그자 말이냐?')],
    [6, [weaken(0.9, 'zhanghan')], GAO(null, '장한은 진창에서 한나라 군대를 맞아 싸웠으나 져서 달아났다.')],
  ],
});

// 팽성에서 무너진 군사를 형양에서 모아 초나라를 막았다. 이 싸움의 초나라 장수는 기록에 없어 종리매로 각색했다.
export const jingAndSuo = fight('경현과 삭정 사이', 'chu', `
  ..f.....f....
  .....f.......
  ..........f..
  .f...........
  .............
  .............
  .f.......f...
  .....f.......
  ..........f..
  ..f.....f....`, {
  name: '초군', me: [['hanxin', 2, 4], ['guanying', 2, 6]],
  foe: [['zhonglimo', 10, 5, 3], ['cavalry', 8, 3], ['cavalry', 8, 7], ['cavalry', 9, 4], ['horsearcher', 11, 3], ['infantry', 7, 5], ['archer', 11, 6]],
  size: [5, 6], spots: [[1, 4], [1, 5], [2, 5], [1, 6]], choose: 'caocan luwan kongcong fankuai chenhe fukuan xiahouying',
  win: 'zhonglimo', bonus: 10,
  turns: [
    [1, [], HUAI(null, '팽성에서 한군이 무너지자 한신은 흩어진 군사를 다시 거두어 형양에서 한왕과 만났다.'), X('hanxin', '기병에게 쫓겨 여기까지 왔으니 여기서는 기병을 세워 막는다. 관 장군, 말 탄 자를 모두 맡기겠소.')],
    [4, [], record('번역등관열전', null, '관영이 낭중기병을 이끌고 형양 동쪽에서 초나라 기병을 쳐 크게 깨뜨렸다.')],
    [7, [weaken(0.9, 'zhonglimo')], HUAI(null, '경현과 삭정 사이에서 초나라를 깨뜨리니, 초나라 군대는 끝내 서쪽으로 나아가지 못했다.')],
  ],
});

// 하양에서 나무통으로 황하를 건너 처음 만난 군대. 조참이 한신과 함께 손속을 깨뜨렸다.
export const dongzhang = fight('나무통으로 건넌 강', 'warlord', `
  fr....f....mm
  rr..........m
  rr....f......
  r........cc..
  r........c...
  r............
  rr.......c...
  rr.......cc..
  rrr...f......
  frr.........m`, {
  name: '위나라', theme: 'night', me: [['hanxin', 2, 4], ['caocan', 3, 6]],
  foe: [['sunsu', 10, 5, 3, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 7, 2], ['infantry', 7, 8], ['archer', 9, 4, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 11, 2]],
  size: [5, 6], spots: [[2, 5], [2, 3], [2, 6], [3, 3]], choose: 'guanying luwan kongcong chenhe fukuan zhangcang',
  win: 'sunsu', bonus: 10,
  turns: [
    [1, [startle('warlord')], HUAI(null, '위왕은 포판에 군사를 모아 임진을 막았다. 한신은 배를 늘어놓아 임진을 건너려는 척하고, 숨긴 군사는 하양에서 나무통을 타고 건넜다.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('sunsu', '강에 배 한 척 없었는데 저자들이 어디서 나왔단 말이냐?')],
    [6, [weaken(0.9, 'sunsu')], CAO(null, '조참은 한신과 함께 동쪽으로 동장에서 위나라 장군 손속의 군대를 쳐 크게 깨뜨렸다.')],
  ],
});

// 안읍. 위나라의 옛 도읍을 비어 있는 뒤쪽에서 덮쳤다.
export const anyiRaid = fight('비어 있던 안읍', 'warlord', `
  mmmm....f...
  mm..........
  m....ccccc..
  .....c...c..
  .f.......c..
  .........c..
  .f...c...c..
  .....ccccc..
  m...........
  mm....f....f`, {
  name: '위나라', me: [['hanxin', 1, 5], ['caocan', 2, 6]],
  foe: [['wangxiang', 8, 4, 3, 'hold'], ['xiangta', 6, 5, 2], ['infantry', 5, 3], ['infantry', 5, 6], ['spear', 6, 4], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 10, 3], ['cavalry', 10, 6]],
  size: [5, 6], spots: [[1, 3], [0, 4], [0, 5], [2, 3]], choose: 'guanying luwan kongcong chenhe fukuan zhangcang',
  win: 'wangxiang xiangta', bonus: 11,
  turns: [
    [1, [], HUAI(null, '한신은 안읍을 습격했다.'), HANGAO(null, '한왕이 위나라 보병의 장수를 물었다. “항타입니다.” “그자는 조참을 당하지 못한다. 나는 걱정이 없다.”')],
    [4, [come('cavalry-1', 'cavalry-2')], X('wangxiang', '왕께서는 포판에 계시다! 돌아오실 때까지 문을 지켜라!')],
    [7, [weaken(0.9, 'wangxiang')], CAO(null, '안읍을 쳐서 위나라 장수 왕양을 사로잡았다.')],
  ],
});

// 놀라 돌아온 위왕 표를 곡양에서 치고 무원까지 쫓아가 사로잡았다.
export const weiKing = fight('무원까지 쫓긴 왕', 'warlord', `
  f......f.....
  ....f......f.
  .............
  ..........cc.
  .f.....f..c..
  .............
  .f.....f..c..
  ..........cc.
  .............
  ....f......f.
  f......f.....`, {
  name: '위나라', me: [['hanxin', 2, 5], ['caocan', 2, 7]],
  foe: [['weibao', 11, 5, 4], ['baizhi', 7, 5, 2], ['fengjing', 8, 3, 2], ['cavalry', 8, 8], ['cavalry', 9, 2], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 8, 6], ['archer', 10, 6]],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 6], [1, 6]], choose: 'guanying luwan kongcong chenhe fukuan zhangcang',
  win: 'weibao', bonus: 11,
  turns: [
    [1, [], HUAI(null, '위왕 표가 놀라 군사를 이끌고 한신을 맞았다.'), HANGAO(null, '한왕이 위나라 대장이 누구냐고 물었다. “백직입니다.” “입에서 아직 젖내가 나는 자다. 한신을 당할 수 없다.”')],
    [3, [come('weibao', 'archer-1')], X('weibao', '사람의 한평생이 흰 망아지가 틈을 지나는 것 같다 했다. 짧은 평생을 욕이나 들으며 살지는 않겠다!')],
    [6, [weaken(0.88, 'weibao')], CAO(null, '곡양에서 위왕을 치고 무원까지 쫓아가 위왕 표를 사로잡았다. 위나라 땅 쉰두 성이 모두 평정되었다.')],
  ],
});

// 대나라의 상국 하열. 진여를 대신해 대 땅을 지켰다.
export const yanyuPass = fight('알여의 하열', 'zhao', `
  mmmm...mmmmm
  mmf.....fmmm
  mf...f....mm
  f........ccm
  .........c.m
  ....f......m
  .........c.m
  f........ccm
  mf...f....mm
  mmf.....fmmm
  mmmm...mmmmm`, {
  name: '대나라', me: [['hanxin', 1, 5], ['caocan', 1, 4]],
  foe: [['xiayue', 10, 5, 4, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 6, 3], ['infantry', 6, 7], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['horsearcher', 7, 2], ['horsearcher', 7, 8]],
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 6], [2, 6]], choose: 'zhanger guanying kongcong chenhe fukuan zhangcang',
  win: 'xiayue', bonus: 11,
  turns: [
    [1, [], record('장이진여열전', null, '진여는 조왕이 약하고 나라가 막 안정되었다며 자기 나라로 가지 않고, 하열을 상국으로 삼아 대 땅을 지키게 했다.')],
    [4, [come('spear-1', 'spear-2')], X('xiayue', '위나라를 뺏은 지 한 달도 안 되었다. 지친 군사다. 골짜기에서 밀어내라!')],
    [7, [weaken(0.88, 'xiayue')], HUAI(null, '윤9월에 대나라 군대를 깨뜨리고 알여에서 하열을 사로잡았다.')],
  ],
});
