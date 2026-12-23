import { come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';
import { CAO, GAO, HUAI, fight } from './west.js';

// 기원전 204년 정형부터 202년 해하까지. 싸움의 차례와 속임수, 적장의 이름은 『사기』 회음후열전과 전담열전, 번역등관열전, 고조본기를 따른다.
// 맵과 배치, 병력, 턴은 모두 게임용 각색이다.
const GUAN = (by, text) => record('번역등관열전', by, text);

// 강을 등지고 버틴다. 뒤로 물러설 곳이 없다.
export const backToRiver = fight('등 뒤의 강', 'zhao', `
  mmmm......mmmm
  mmm........mmm
  mm..........mm
  m....f..f....m
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  .....rrrr.....
  rrrrrrrrrrrrrr`, {
  name: '조나라', me: [['hanxin', 6, 6], ['zhanger', 7, 7]],
  foe: [['chenyu', 7, 1, 4, 'hold'], ['infantry', 5, 2], ['infantry', 8, 2], ['spear', 6, 3], ['spear', 7, 3], ['cavalry', 3, 3], ['cavalry', 10, 3], ['archer', 4, 2], ['archer', 9, 2], ['infantry', 6, 1]],
  names: { infantry: '조나라 보병', spear: '조나라 창병' },
  size: [5, 6], spots: [[5, 6], [8, 6], [6, 7], [5, 7]], choose: 'kongcong zhangcang chenhe fukuan guanying',
  win: { hold: 7 },
  turns: [
    [1, [], HUAI(null, '한신은 먼저 만 명을 내보내 강을 등지고 진을 치게 했다. 조나라 군대가 바라보고 크게 웃었다.'), G('zhanger')('일곱 턴만 버티면 됩니다. 뒤가 강이라 에워싸이지는 않습니다. 서로 붙어 서서 앞만 막으십시오.')],
    [2, [come('chenyu', 'infantry-1', 'infantry-2', 'infantry-3', 'archer-1', 'archer-2')], HUAI(null, '날이 밝자 한신이 대장의 깃발과 북을 세우고 정형 어귀로 나왔다. 한참 싸우다가 거짓으로 북과 깃발을 버리고 강가의 진으로 달아났다.')],
    [4, [], HUAI(null, '조나라는 과연 성채를 비우고 나와 한나라의 북과 깃발을 다투어 주웠다.'), X('hanxin', '더 물러날 곳은 없다. 앞에 있는 자만 보아라!')],
    [6, [weaken(0.92, 'chenyu')], HUAI(null, '강가의 군대가 모두 죽기로 싸우니 이길 수가 없었다.')],
  ],
});

// 조나라 성채에 붉은 깃발이 섰다. 돌아서다 무너진 조나라 군대를 앞뒤에서 쳤다.
export const redFlags = fight('붉은 깃발 이천 폭', 'zhao', `
  mmm.......mmm
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  .............
  .............
  .f....f....f.
  .............
  .............
  .....rrr.....
  rrrrrrrrrrrrr`, {
  name: '조나라', me: [['hanxin', 6, 8], ['zhanger', 5, 7]],
  foe: [['chenyu', 6, 4, 4], ['infantry', 4, 5], ['infantry', 8, 5], ['spear', 5, 5], ['spear', 7, 5], ['cavalry', 2, 4], ['cavalry', 10, 4], ['archer', 5, 3], ['archer', 7, 3], ['infantry', 6, 3]],
  size: [5, 6], spots: [[7, 7], [4, 7], [8, 7], [6, 7]], choose: 'kongcong zhangcang chenhe fukuan guanying',
  win: 'chenyu', bonus: 10,
  turns: [
    [1, [{ type: 'flags', side: 'han', cells: [[4, 1], [5, 1], [6, 1], [7, 1], [8, 1]] }, startle('zhao')], HUAI(null, '숨어 있던 기병 이천이 빈 성채로 달려들어 조나라 깃발을 모두 뽑고 한나라의 붉은 깃발 이천 폭을 세웠다.'), HUAI(null, '조나라 군대는 돌아가려다가 크게 놀랐다. 한나라가 벌써 조나라 왕과 장수들을 다 잡은 줄 알았다.')],
    [4, [weaken(0.92, 'chenyu')], HUAI(null, '군사들이 어지러이 달아났다. 조나라 장수들이 베며 막아도 멈출 수 없었다.')],
    [6, [], record('장승상열전', null, '장창은 회음후를 따라 조나라를 쳐 진여를 잡았다.'), X('chenyu', '의로운 군대는 속임수를 쓰지 않는다 했거늘….')],
  ],
});

// 초나라가 자주 별동대를 보내 황하를 건너 조나라를 쳤다. 이 부대의 장수는 이름이 전하지 않는다.
export const riverRaiders = fight('황하를 건너온 기병', 'chu', `
  .....f....rrr
  ...........rr
  .cc....f...rr
  .c..........r
  ............r
  ............r
  .c..........r
  .cc....f...rr
  ...........rr
  .....f....rrr`, {
  name: '초군', me: [['hanxin', 3, 4], ['zhanger', 2, 5]],
  foe: [['chuRaider', 9, 5, 4], ['cavalry', 8, 3], ['cavalry', 8, 6], ['cavalry', 9, 2], ['horsearcher', 10, 4], ['horsearcher', 10, 7], ['infantry', 7, 4], ['infantry', 7, 5]],
  size: [5, 6], spots: [[2, 3], [3, 5], [2, 6], [3, 6]], choose: 'lizuoche guanying kongcong zhangcang chenhe fukuan',
  win: 'chuRaider', bonus: 10,
  turns: [
    [1, [], HUAI(null, '초나라가 자주 날랜 군사를 보내 황하를 건너 조나라를 쳤다. 장이와 한신은 오가며 조나라를 구했다.')],
    [4, [], X('chuRaider', '빼앗은 성을 다 지킬 수는 없을 것이다. 빈 곳만 골라 불을 놓아라!')],
    [7, [weaken(0.9, 'chuRaider')], HUAI(null, '한신은 지나는 길에 조나라의 성읍들을 평정하고, 군사를 뽑아 한왕에게 보냈다.')],
  ],
});

// 역하. 화친을 믿고 방비를 푼 제나라 군대를 덮쳤다.
export const lixiaRaid = fight('술 냄새 나는 진영', 'qi', `
  mmmf....fmmm
  mm........mm
  f..cc..cc..f
  ...c....c...
  ............
  ............
  ...c....c...
  f..cc..cc..f
  ............
  .f........f.
  ............`, {
  name: '제나라', theme: 'night', me: [['hanxin', 5, 9], ['guanying', 7, 9]],
  foe: [['huawushang', 5, 3, 3, 'hold'], ['tianxie', 7, 3, 3, 'hold'], ['infantry', 4, 4], ['infantry', 7, 5], ['spear', 5, 5], ['archer', 3, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 2, 3], ['cavalry', 9, 3]],
  size: [5, 6], spots: [[6, 9], [4, 9], [6, 10], [5, 10]], choose: 'caocan lizuoche fukuan kongcong chenhe kuaitong',
  win: 'huawushang tianxie', bonus: 10,
  turns: [
    [1, [startle('qi')], record('전담열전', null, '제나라는 화무상과 전해를 역하에 두어 한나라를 막게 했다. 한나라 사신이 오자 싸울 채비를 풀고 술을 마셨다.')],
    [3, [come('huawushang', 'tianxie')], X('huawushang', '화친을 맺은 것이 며칠 전이다! 어느 나라 군대가 약속한 땅을 밟는단 말이냐?')],
    [6, [weaken(0.9, 'huawushang', 'tianxie')], GUAN(null, '관영의 군사가 거기장군 화무상과 장수 마흔여섯을 사로잡았다.')],
  ],
});

// 임치. 속은 줄 안 제왕은 역이기를 삶아 죽이고 고밀로 달아났고, 재상 전횡도 떠났다. 성 앞의 싸움은 각색이다.
export const linziGate = fight('임치의 늦은 성문', 'qi', `
  ...ccccccc...
  ...c.....c...
  ...c.....c...
  ...ccc.ccc...
  .............
  .f....f....f.
  .............
  ..f.......f..
  .............
  .............`, {
  name: '제나라', me: [['hanxin', 6, 8], ['caocan', 7, 7]],
  foe: [['tianheng', 6, 4, 4], ['tianguangXiang', 6, 2, 2, 'hold'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 4, 5], ['infantry', 8, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['cavalry', 1, 4], ['cavalry', 11, 4]],
  size: [5, 6], spots: [[5, 8], [5, 7], [6, 9], [7, 8]], choose: 'guanying lizuoche fukuan kongcong chenhe kuaitong',
  win: 'tianheng', bonus: 11,
  turns: [
    [1, [], record('역생육가열전', null, '제왕 전광은 한나라 군대가 왔다는 말을 듣고 역이기가 자기를 팔았다고 여겼다. 그를 삶아 죽이고 군사를 이끌고 동쪽으로 달아났다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('tianheng', '왕께서 동쪽으로 떠나셨다. 해가 질 때까지만 문을 막으면 된다!')],
    [7, [weaken(0.9, 'tianheng')], record('전담열전', null, '재상 전횡은 박으로, 전광은 성양으로 달아났다. 한신은 임치를 차지하고 동쪽으로 고밀까지 제왕을 쫓았다.')],
  ],
});

// 유수. 모래주머니로 위쪽 물을 막고, 지는 척 달아나 용저를 강 한가운데로 불러들였다.
export const sandbags = fight('모래주머니 일만 개', 'chu', `
  ..f..rrr..f...
  ......rr......
  ......rr......
  .f....rrr..f..
  .......rr.....
  .......rr.....
  .f....rrr..f..
  ......rr......
  ......rr......
  ..f..rrr..f...`, {
  name: '초군', me: [['hanxin', 4, 4], ['caocan', 3, 6]],
  foe: [['longju', 10, 4, 4], ['zhoulan', 11, 6, 3], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 10, 2], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 7], ['archer', 11, 3]],
  size: [5, 6], spots: [[3, 4], [3, 3], [4, 6], [3, 5]], choose: 'guanying lizuoche fukuan kongcong chenhe kuaitong',
  win: 'longju', bonus: 10,
  turns: [
    [1, [], HUAI(null, '한신은 밤에 자루 일만여 개를 만들어 모래를 채우고 유수의 위쪽을 막았다. 군사 절반을 이끌고 건너가 용저를 치다가, 지는 척 돌아서 달아났다.')],
    [2, [come('longju', 'zhoulan')], HUAI('longju', '한신이 겁쟁이인 줄은 내 진작 알고 있었다!')],
    [4, [startle('chu'), ...['longju', 'zhoulan', 'infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2'].map((unit) => ({ type: 'hurt', unit, rate: 0.15 }))], HUAI(null, '용저가 강을 건너자 한신이 사람을 시켜 모래 자루를 터뜨렸다. 큰물이 쏟아져 내려와 용저의 군사는 절반 넘게 건너지 못했다.')],
    [6, [weaken(0.88, 'longju')], GAO(null, '기병대장 관영이 들이쳐 초나라 군대를 크게 깨뜨리고 용저를 죽였다.')],
  ],
});

// 달아나는 군사를 성양까지 쫓았다. 제왕 전광은 『한서』에서 이때 사로잡혔다.
export const chengyangChase = fight('성양까지', 'qi', `
  mmm.......fmm
  mm.........mm
  m..f.....cc.m
  .........c...
  ......f......
  .............
  ......f......
  .........c...
  m..f.....cc.m
  mm.........mm
  mmm.......fmm`, {
  name: '제나라', me: [['hanxin', 1, 5], ['guanying', 1, 6]],
  foe: [['tianguang', 11, 5, 4], ['tianguangXiang', 9, 3, 3, 'hold'], ['infantry', 6, 5], ['infantry', 7, 7], ['spear', 7, 3], ['spear', 8, 5], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 9, 7, 0, 'hold'], ['archer', 10, 4]],
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 4], [2, 6]], choose: 'caocan lizuoche fukuan kongcong chenhe kuaitong',
  win: 'tianguang', bonus: 10,
  turns: [
    [1, [], record('한서 한신전', null, '한신은 달아나는 적을 성양까지 쫓아가 전광을 사로잡았다. 초나라 군사가 모두 항복하고, 마침내 제나라가 평정되었다.'), X('hanxin', '쉬지 마라. 오늘 놓치면 내년에 다시 싸워야 한다.')],
    [4, [come('tianguangXiang')], X('tianguang', '역이기의 혀에 한 번, 한신의 칼에 한 번. 제나라가 두 번 속았구나.')],
    [7, [weaken(0.9, 'tianguang')], CAO(null, '제나라를 평정해 일흔 남짓한 고을을 얻었다.')],
  ],
});

// 해하. 한신이 삼십만으로 앞에 서고 공 장군이 왼쪽, 비 장군이 오른쪽에 섰다. 한신은 밀리는 척 물러났다가 다시 들이쳤다.
export const thirtyMyriad = fight('해하의 삼십만', 'chu', `
  mmmm.......mmmm
  mm...........mm
  m.....ccc.....m
  .....c...c.....
  .....c...c.....
  ...............
  ...f.......f...
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  name: '초군', me: [['hanxin', 7, 8], ['kongcong', 3, 8], ['chenhe', 11, 8]],
  foe: [['xiangyu', 7, 4, 5], ['zhonglimo', 5, 3, 3, 'hold'], ['jibu', 9, 3, 3], ['cavalry', 6, 5], ['cavalry', 8, 5], ['cavalry', 4, 4], ['cavalry', 10, 4], ['infantry', 6, 6], ['infantry', 8, 6], ['spear', 7, 6], ['archer', 6, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold']],
  size: [7, 8], spots: [[6, 9], [8, 9], [5, 8], [9, 8], [7, 10]], choose: 'guanying zhoubo luwan zhangliang fankuai xiahouying lishang chenping',
  win: 'xiangyu', bonus: 12,
  turns: [
    [1, [], GAO(null, '회음후가 삼십만을 거느리고 앞에서 맞섰다. 공 장군이 왼쪽, 비 장군이 오른쪽에 서고, 한왕은 그 뒤에 있었다. 항우의 군사는 십만쯤 되었다.')],
    [3, [], GAO(null, '회음후가 먼저 맞붙었으나 밀려 물러났다.'), X('hanxin', '물러나되 달아나지는 마라. 가운데가 비어야 좌우가 닫힌다.')],
    [5, [weaken(0.92, 'xiangyu')], GAO(null, '공 장군과 비 장군이 좌우에서 치니 초나라 군대가 밀렸다. 회음후가 다시 들이쳐 해하에서 크게 이겼다.')],
    [7, [weaken(0.92, 'xiangyu', 'zhonglimo', 'jibu')], record('항우본기', null, '밤에 한나라 군대가 사방에서 초나라 노래를 불렀다.'), X('xiangyu', '창을 들고 내 장막 앞에 서 있던 자였다. 그때 그자가 하던 말이 무엇이었더냐.')],
  ],
});
