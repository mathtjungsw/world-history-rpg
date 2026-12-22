import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 1383년부터 1388년까지. 『태조실록』 총서와 『고려사』 최영전을 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-yiseonggye.js)에서 정한다.
const sil = (by, text) => record('태조실록 총서', by, text);
const WA = { infantry: '왜구 칼잡이', spear: '왜구 창병', archer: '왜구 궁수', cavalry: '왜구 기병' };
const GAEGYEONG = { infantry: '개경 수비병', spear: '개경 창병', archer: '개경 궁병', cavalry: '개경 기병' };

// 길주 들판. 호발도와 칼로 맞서다 말을 쏘아 넘어뜨렸다.
export const gilju = {
  title: '길주 들판의 호발도',
  goal: '목표: 호발도와 호위 기병을 몰아냄 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '승리', verb: '호발도를 몰아냄' },
  rows: [
    'mff.......ffmm',
    'mf.........fmm',
    'f....f.......f',
    '..............',
    '.........f....',
    '..............',
    '..............',
    '....f.........',
    '..........f...',
    'f............f',
    'mf.........fmm',
  ],
  sides: ['goryeo', 'jurchen'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5], ['yijiran', 3, 5]),
    ...foes('jurchen', 1, { cavalry: '여진 기병', horsearcher: '여진 궁기병', infantry: '여진 전사', archer: '여진 궁수' }, [
      ['hobaldo', 11, 5, 4, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['horsearcher', 8, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 8], ['infantry', 9, 4], ['infantry', 9, 6], ['cavalry', 11, 4, 0, 'hold', '호위 기병'], ['cavalry', 11, 6, 0, 'hold', '호위 기병'], ['archer', 12, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: pick('hwanghuiseok cheomyeong yihwa joyeonggyu sinjo hanbok yiwongyeong') },
  win: beat('hobaldo', 'cavalry-3', 'cavalry-4'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '앞장선 이두란이 먼저 싸우다 크게 져서 돌아왔다. 곧 이성계가 이르니, 호발도는 두꺼운 갑옷을 세 겹 입고 붉은 갈색 옷을 걸친 채 검은 암말을 타고 진을 가로막고 기다렸다.'), guideBy('yijiran')('갑옷이 세 겹이라 화살이 깊이 들지 않습니다. 말을 노리십시오.')] },
    { turn: 4, effects: [come('hobaldo', 'cavalry-3', 'cavalry-4', 'archer-1')], talk: [sil(null, '호발도는 이성계를 얕보아 군사를 남겨 두고 칼을 뽑아 혼자 달려 나왔다. 이성계도 혼자 칼을 뽑고 나아가 서로 휘둘렀으나, 둘 다 번개같이 비켜 맞지 않았다.')] },
    { turn: 6, effects: [weaken(0.87, 'hobaldo')], talk: [sil(null, '이성계가 급히 말을 돌려 그 등을 쏘았으나 갑옷이 두꺼워 깊이 들어가지 않았다. 곧 다시 말을 쏘아 꿰뚫자 말이 넘어지고 호발도가 떨어졌다.')] },
  ],
  focus: 'yiseonggye',
};

// 함주 토아동. 백여 기로 고삐를 잡고 천천히 지나가 적이 의심하게 하고, 숨긴 군사 앞으로 끌어들였다.
export const togdong = {
  title: '토아동의 소라 소리',
  goal: '목표: 토아동의 왜장 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmff......ffmmm',
    'mf..........fmm',
    'f....mm......fm',
    '....mmm........',
    '.....f......f..',
    '...............',
    '...............',
    '.....f......f..',
    '....mmm........',
    'f....mm......fm',
    'mf..........fmm',
    'mmff......ffmmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 3, 5], ['yijiran', 3, 6]),
    ...foes('waegu', 1, WA, [
      ['togdongChief', 13, 5, 3, 'hold'], ['infantry', 9, 4], ['infantry', 9, 7], ['spear', 9, 5], ['spear', 9, 6], ['cavalry', 10, 3], ['cavalry', 10, 8], ['archer', 11, 5], ['archer', 11, 6], ['infantry', 12, 4, 0, 'hold'], ['infantry', 12, 7, 0, 'hold'], ['spear', 12, 5, 0, 'hold'], ['archer', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[4, 1], [5, 1], [4, 10], [5, 10], [2, 5], [2, 6]], choose: pick('joyeonggyu goyeo anjonggeom cheomyeong hwanghuiseok yihwa sinjo simdeokbu hanbok') },
  win: beat('togdongChief'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '골짜기 좌우에 군사를 숨긴 이성계가 소라를 불었다. 멀리서 듣고 적이 크게 놀라 말했다. “이성계의 차거 소라다!”'), sil(null, '이성계가 백여 기로 고삐를 늦추고 천천히 지나가자, 적은 군사가 적고 걸음이 느린 까닭을 알 수 없어 감히 치지 못했다.')] },
    { turn: 2, talk: [sil('yiseonggye', '지금 온 장수는 이성계 만호다. 빨리 항복하라. 그러지 않으면 뉘우쳐도 늦을 것이다!'), guideBy('yijiran')('앞에서 끌고 물러나면, 숲에 숨은 군사가 옆을 칩니다.')] },
    { turn: 4, effects: [come('togdongChief', 'infantry-3', 'infantry-4', 'spear-3', 'archer-3')], talk: [sil(null, '적의 선봉 수백이 쫓아왔다. 이성계는 거짓으로 쫓기며 스스로 맨 뒤가 되어 물러나다, 숨긴 군사 사이로 들어서자 말을 돌려 스무 명 남짓을 쏘아 쓰러뜨렸다.')] },
    { turn: 6, effects: [weaken(0.9, 'togdongChief', 'infantry-3', 'infantry-4', 'spear-3')], talk: [sil(null, '숨은 군사까지 일어나자 이성계는 앞장서 혼자 적의 뒤로 뛰어들었다. 가는 곳마다 무너지고, 나왔다가 다시 들어가기를 서너 번 했다.')] },
  ],
  focus: 'yiseonggye',
};

// 천불산. 여진군이 마구 죽이자 “궁한 적이 불쌍하니 죽이지 말고 사로잡으라”고 했다.
export const cheonbul = {
  title: '천불산의 남은 적',
  goal: '목표: 천불산의 적 모두 사로잡음 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  victory: { title: '모두 사로잡았다', verb: '사로잡음' },
  rows: [
    'mmmmmm...mmmm',
    'mmf........mm',
    'mf....m.....m',
    'f....mmm....m',
    '......m......',
    '.............',
    '...m.....m...',
    '..mmm...mmm..',
    'f..m.....m..f',
    'ff.........ff',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('waegu', 1, WA, [
      ['infantry', 5, 5], ['spear', 6, 8], ['archer', 7, 1, 0, 'guard'], ['infantry', 8, 2, 0, 'guard'], ['spear', 8, 4, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['infantry', 9, 3, 1, 'guard'], ['cavalry', 11, 5, 0, 'guard'], ['spear', 10, 2, 0, 'guard'], ['archer', 9, 1, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 5], [1, 4], [1, 6], [2, 8]], choose: pick('yijiran joyeonggyu goyeo anjonggeom cheomyeong hwanghuiseok sinjo') },
  win: [{ type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [sil(null, '여진 군사들이 이긴 기세로 마구 죽이자 이성계가 명령했다.'), sil('yiseonggye', '적이 궁지에 몰려 불쌍하니 죽이지 말고 사로잡아라.')] },
    { turn: 4, effects: [come('archer-1', 'infantry-2', 'spear-2', 'archer-2', 'infantry-3', 'cavalry-1', 'spear-3', 'archer-3')], talk: [sil(null, '남은 적은 천불산으로 들어갔다. 그들도 모두 사로잡았다.')] },
  ],
  focus: 'yiseonggye',
};

// 숭인문. 먼저 보낸 류만수가 최영에게 쫓겨 돌아오자, 백 걸음 밖의 작은 소나무를 한 발에 꺾고 나섰다.
export const sungin = {
  title: '숭인문',
  goal: '목표: 정승가 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { royal: '최영의 군대' },
  rows: [
    'ff...ccccccccc',
    'f....c..c....c',
    '.....c..c....c',
    '.....c.......c',
    '..f..........c',
    '.............c',
    '..f..........c',
    '.....c.......c',
    '.....c..c....c',
    'f....c..c....c',
    'ff...ccccccccc',
  ],
  sides: ['goryeo', 'royal'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('royal', 1, GAEGYEONG, [
      ['jeongseungga', 11, 5, 3, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 7, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['cavalry', 9, 3], ['cavalry', 9, 7], ['infantry', 10, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 4], [3, 6], [2, 5], [2, 3], [2, 7], [1, 4]], choose: pick('ryumansu yijiran joyeonggyu yihwa nameun sinjo goyeo baegeukryeom simdeokbu') },
  win: beat('jeongseungga'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil('yiseonggye', '류만수는 눈이 크고 빛이 없으니 담이 작은 사람이다. 가면 반드시 쫓겨 올 것이다.'), sil(null, '과연 류만수가 쫓겨 왔다. 이성계는 느긋이 밥을 먹고 일어나, 백 걸음쯤 떨어진 작은 소나무를 한 발에 꺾었다.'), sil('yiseonggye', '다시 무엇이 있겠느냐!')] },
    { turn: 4, effects: [weaken(0.92, 'spear-1', 'spear-2', 'infantry-1')], talk: [sil(null, '이성계가 숭인문으로 들어가 왼쪽 군대와 함께 나아갔다. 도성 사람들은 다투어 술과 마실 것을 들고 나와 맞고, 수레를 끌어내 길을 열었다.')] },
    { turn: 6, effects: [come('jeongseungga', 'infantry-2', 'infantry-3', 'archer-3', 'archer-4')] },
  ],
  focus: 'yiseonggye',
};

// 남산. 조민수의 검은 깃발이 영의서교에서 밀린 뒤, 이성계의 누런 깃발이 선죽교를 지나 남산에 올랐다.
export const namsan = {
  title: '남산의 누런 깃발',
  goal: '목표: 안소 격파 · 이성계가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { royal: '최영의 군대' },
  rows: [
    '.....rr..fmmm',
    '......r...fmm',
    '......r....fm',
    '......r..f...',
    '.............',
    '......r......',
    '..........f..',
    '.....r.......',
    '.....r.....fm',
    '.....r....fmm',
    '....rr...fmmm',
  ],
  sides: ['goryeo', 'royal'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5], ['jominsu', 3, 5]),
    ...foes('royal', 1, GAEGYEONG, [
      ['ansu', 11, 5, 3, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 2], ['infantry', 8, 8], ['cavalry', 8, 5], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 10, 5, 0, 'hold'], ['archer', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [2, 3], [2, 7]], choose: pick('yijiran joyeonggyu yihwa nameun sinjo goyeo') },
  win: beat('ansu'),
  lose: fall('yiseonggye'),
  bonus: within(8),
  turns: [
    { turn: 1, talk: [sil(null, '조민수는 검은 큰 깃발을, 이성계는 누런 큰 깃발을 세웠다. 검은 깃발은 영의서교에서 최영의 군대에 쫓겨 달아났다.'), adapted('jominsu', '다리 하나를 못 건너다니! 이 장군, 남산부터 잡아 주시오!')] },
    { turn: 4, effects: [come('ansu', 'infantry-3', 'archer-3'), weaken(0.9, 'ansu', 'spear-1', 'spear-2')], talk: [sil(null, '누런 깃발이 선죽에서 남산으로 오르자, 날랜 군사를 이끌고 먼저 자리 잡았던 최영의 부하 안소가 깃발만 보고 무너져 달아났다.')] },
  ],
  focus: 'yiseonggye',
};

// 화원. 우왕과 최영이 있던 팔각전을 수백 겹으로 에워쌌다.
export const hwawon = {
  title: '화원의 최영',
  goal: '목표: 최영 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { royal: '최영의 군대' },
  rows: [
    'f.f.........f.f',
    '...ccccccccc...',
    '...c.......c...',
    '...c.f...f.c...',
    '...c...c...c...',
    '......ccc......',
    '......ccc......',
    '...c...c...c...',
    '...c.f...f.c...',
    '...c.......c...',
    '...ccc...ccc...',
    'f.f.........f.f',
  ],
  sides: ['goryeo', 'royal'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('royal', 1, { ...GAEGYEONG, infantry: '대궐 수비병', spear: '대궐 창병', archer: '대궐 궁병' }, [
      ['choiyeong', 7, 5, 5, 'hold'], ['ansu', 9, 6, 2, 'hold'], ['spear', 4, 5, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['spear', 7, 9, 0, 'guard'], ['archer', 3, 4, 0, 'guard'], ['archer', 3, 7, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 5, 7, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 5, 0, 'hold'], ['cavalry', 9, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[1, 4], [1, 6], [1, 7], [0, 5], [0, 6], [6, 11], [7, 11]], choose: pick('yijiran jominsu joyeonggyu yihwa simdeokbu baegeukryeom nameun sinjo goyeo ryumansu') },
  win: beat('choiyeong'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '이성계가 암방사 북쪽 고개에 올라 큰 소라를 불었다. 다른 군대는 모두 뿔 나팔을 불고 이성계의 군대만 소라를 불었기에, 도성 사람들은 그 소리를 듣고 이성계의 군사가 온 줄 알았다.'), record('고려사 최영전', null, '최영은 화원으로 달아나며 분함을 이기지 못해 창으로 문지기를 찌르고 들어갔다. 군사들이 화원을 수백 겹으로 에워싸고 최영을 내놓으라고 외쳤다.')] },
    { turn: 4, effects: [come('ansu', 'cavalry-1')], talk: [adapted('choiyeong', '성계야, 내가 너를 나라의 기둥이라 했는데, 그 기둥이 나를 치러 왔구나.')] },
    { turn: 6, effects: [weaken(0.9, 'choiyeong'), come('choiyeong', 'infantry-3')], talk: [record('고려사 최영전', null, '군사들이 한꺼번에 담을 무너뜨리고 뜰로 밀려들었다. 곽충보 등 서너 사람이 곧장 전각으로 들어가 최영을 찾았다.')] },
  ],
  focus: 'yiseonggye',
};
