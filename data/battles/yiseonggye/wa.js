import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 1377년부터 1380년까지 왜구와의 싸움. 『태조실록』 총서를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-yiseonggye.js)에서 정한다.
const sil = (by, text) => record('태조실록 총서', by, text);
const WA = { infantry: '왜구 칼잡이', spear: '왜구 창병', archer: '왜구 궁수', cavalry: '왜구 기병' };

// 지리산 아래. 200걸음 밖에서 볼기를 두드리며 놀리던 적을 짧은 화살 한 발로 쓰러뜨렸다.
export const jirisan = {
  title: '지리산 아래의 화살',
  goal: '목표: 지리산의 왜장 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff......ffmmmm',
    'f.........fmmm',
    '...f.......fmm',
    '............fm',
    '......f.......',
    '..............',
    '..............',
    '...f.....f...f',
    'f..........fmm',
    'ff.......ffmmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('waegu', 1, WA, [
      ['jirisanCaptain', 11, 5, 3, 'hold'], ['infantry', 6, 3], ['infantry', 6, 6], ['infantry', 7, 5], ['spear', 8, 4], ['spear', 8, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 11, 4, 0, 'hold'], ['archer', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 7], [2, 4], [2, 6], [2, 5]], choose: pick('yijiran yibanggwa cheomyeong yihwa sinjo yiwongyeong hanbok') },
  win: beat('jirisanCaptain'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '왜구가 바다를 덮고 몰려온다는 급한 소식이 잇달았다. 이성계는 이틀 길을 하루에 달려 지리산 아래에 이르렀다.'), sil(null, '이백 걸음쯤 떨어진 곳에서 적 하나가 등을 돌리고 엎드려 볼기를 두드리며 놀렸다. 이성계가 짧은 화살을 쏘아 한 발에 쓰러뜨렸다.')] },
    { turn: 2, effects: [weaken(0.92, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [sil(null, '적은 놀라고 두려워 기운이 꺾였다.')] },
    { turn: 5, effects: [come('jirisanCaptain', 'infantry-4', 'archer-3')] },
  ],
  focus: 'yiseonggye',
};

// 절벽 위로 달아난 적. 이방과까지 올라갈 수 없다고 하자, 칼등으로 말을 쳐서 단숨에 뛰어올랐다.
export const cliff = {
  title: '지리산 절벽',
  goal: '목표: 절벽 위의 적 모두 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  rows: [
    'mmmmmmmmmmmm',
    'mm...f....mm',
    'm..........m',
    'm....f.....m',
    'mmm..mm..mmm',
    'mmm.fmmf.mmm',
    'mm...mm...mm',
    'm....f.....m',
    '............',
    '...f....f...',
    'f..........f',
    'ff........ff',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 5, 9], ['yibanggwa', 4, 9]),
    ...foes('waegu', 1, WA, [
      ['jirisanCaptain', 5, 1, 1, 'hold'], ['spear', 3, 4, 0, 'guard'], ['spear', 8, 4, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 4, 3, 0, 'hold'], ['infantry', 7, 3, 0, 'hold'], ['archer', 5, 2, 0, 'hold'], ['spear', 6, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 9], [5, 10], [6, 10], [7, 9], [4, 10]], choose: pick('yijiran cheomyeong yihwa sinjo yiwongyeong hanbok') },
  win: [{ type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [sil(null, '적은 산으로 올라가 절벽 끝에서 칼을 내밀고 창을 고슴도치 털처럼 드리웠다. 부하 장수가 갔다가 돌아와, 바위가 높고 가팔라 말이 오를 수 없다고 했다.'), sil('yiseonggye', '그렇다면 내가 직접 가서 보겠다. 내 말이 먼저 오르거든 너희는 뒤따라라.')] },
    { turn: 3, effects: [startle('waegu')], talk: [sil(null, '한낮이라 칼빛이 번개 같았다. 이성계가 칼을 뽑아 칼등으로 말을 치자 말이 한 번에 뛰어올랐다. 군사들은 밀거나 붙잡으며 뒤따랐다.')] },
    { turn: 5, effects: [come('jirisanCaptain', 'infantry-1', 'infantry-2', 'archer-3', 'spear-3')] },
  ],
  focus: 'yiseonggye',
};

// 해주 동정자. 투구를 세 번 꿰뚫어 이길 것을 점쳤고, 큰 깃 화살 스무 개 가운데 열일곱을 썼다.
export const haeju = {
  title: '해주 동정자',
  goal: '목표: 해주의 왜장 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff.....rr....f',
    'f......r......',
    '....f..r......',
    '......rr...f..',
    '..............',
    '..............',
    '......rr......',
    '..f....r...f..',
    '.......rr.....',
    'f.......r....f',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('waegu', 1, WA, [
      ['haejuChief', 12, 5, 3, 'hold'], ['infantry', 8, 3], ['infantry', 8, 7], ['spear', 8, 4], ['spear', 8, 5], ['cavalry', 9, 2], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 11, 4, 0, 'hold'], ['archer', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 7], [2, 4], [2, 6], [2, 5]], choose: pick('byeonanyeol ryumansu yijiran gimsahun sinjo cheomyeong yihwa hanbok') },
  win: beat('haejuChief'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '변안열과 임견미의 군대가 해주에서 무너졌다. 이성계는 싸우기 전에 투구를 백 수십 걸음 밖에 놓고 쏘아 이길지 점쳤다. 세 발이 모두 꿰뚫었다.'), sil('yiseonggye', '오늘 일은 알 만하다.')] },
    { turn: 3, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'spear-1', 'spear-2')], talk: [sil(null, '한창 싸우는데 한 길이 넘는 진창이 나왔다. 이성계의 말은 한 번에 뛰어넘었으나 따르던 사람은 아무도 건너지 못했다. 이성계가 큰 깃 화살 열일곱 발로 열일곱 명을 쓰러뜨렸다.')] },
    { turn: 5, effects: [come('haejuChief', 'infantry-3', 'archer-3')] },
  ],
  focus: 'yiseonggye',
};

// 험한 곳에 섶을 쌓고 버티는 적. 이성계는 의자에 앉아 풍악을 울리고 신조가 고기를 베어 술을 올리는 가운데 섶을 태웠다.
export const hurdle = {
  title: '섶 울타리의 불',
  goal: '목표: 7턴이 끝날 때까지 이성계가 버티거나 적을 모두 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  victory: { title: '섶이 모두 탔다', verb: '버팀', report: '뛰쳐나온 적을 막아 냄' },
  rows: [
    'mmmmmmmmmmmmm',
    'mmf.......fmm',
    'mf.........fm',
    'f....f.f....f',
    '.............',
    '......c......',
    '.............',
    'f....f.f....f',
    'mf.........fm',
    'mmf.......fmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 6, 5]),
    ...foes('waegu', 1, WA, [
      ['infantry', 3, 2], ['infantry', 9, 2], ['spear', 6, 1], ['cavalry', 1, 4], ['cavalry', 11, 4], ['archer', 4, 1], ['archer', 8, 1], ['infantry', 1, 6], ['spear', 11, 6], ['infantry', 4, 9], ['infantry', 8, 9],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[6, 4], [5, 5], [7, 5], [6, 6], [5, 6]], choose: pick('sinjo gimsahun yijiran byeonanyeol ryumansu cheomyeong yihwa hanbok') },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '남은 적이 험한 곳에 섶을 쌓고 버텼다. 이성계는 말에서 내려 의자에 앉아 풍악을 울리게 했다. 승려 신조가 고기를 베어 술을 올리고, 군사들에게 섶을 태우게 하니 연기와 불꽃이 하늘에 가득했다.'), guideBy('yiseonggye')('막다른 적이 사방에서 뛰쳐나올 것이다. 자리를 지키며 일곱 턴만 버티면 된다.')] },
    { turn: 3, talk: [sil(null, '적이 몰려 죽을힘을 다해 뛰쳐나왔다. 화살이 자리 앞의 술병에 맞았으나, 이성계는 편히 앉은 채 일어나지 않았다.')] },
    { turn: 5, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'spear-1', 'cavalry-1', 'cavalry-2')], talk: [sil(null, '이성계가 김사훈과 노현수, 이만중에게 치게 하니 거의 다 무찔렀다.')] },
  ],
  focus: 'yiseonggye',
};

// 해풍. 최영의 중군이 쫓겨 달아날 때, 이성계가 날랜 기병을 이끌고 곧장 들어가 양백연과 함께 쳤다.
export const haepung = {
  title: '해풍 전투',
  goal: '목표: 왜구 전멸 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'f.....f....sss',
    '...........sss',
    '..f.........ss',
    '............ss',
    '......f......s',
    '.............s',
    '..........f..s',
    '..f.........ss',
    '............ss',
    '...........sss',
    'f....f.....sss',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5], ['choiyeong', 3, 5]),
    ...foes('waegu', 1, WA, [
      ['haepungChief', 11, 5, 3, 'hold'], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 10, 5, 0, 'hold'], ['infantry', 10, 4, 0, 'hold'], ['archer', 11, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [6, 7], level: 1, spots: [[3, 4], [3, 6], [2, 3], [2, 7], [1, 6]], choose: pick('yangbaegyeon yijiran yibanggwa cheomyeong sinjo yihwa hanbok ryumansu') },
  win: [{ type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '왜선이 착량에 크게 모여 승천부로 들어와 개경을 치겠다고 떠들었다. 적은 최영의 군대만 깨면 서울을 넘볼 수 있다고 여겨 곧장 해풍으로 몰려왔다.'), adapted('choiyeong', '나라가 살고 죽는 것이 이 한 번의 싸움에 달렸다!')] },
    { turn: 4, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'spear-1', 'spear-2')], talk: [sil(null, '적이 최영을 쫓아 최영이 달아났다. 이성계가 날랜 기병을 이끌고 곧장 들어가 양백연과 함께 쳐서 크게 깨뜨렸다. 최영도 돌아서서 옆에서 쳤다.')] },
    { turn: 6, effects: [come('haepungChief', 'infantry-3', 'infantry-4', 'archer-3')] },
  ],
  focus: 'yiseonggye',
};

// 황산 첫 싸움. 정산봉에서 오른쪽 험한 길을 보고, 적이 뒤를 칠 것을 알아 스스로 그 길로 들어갔다.
export const jeongsan = {
  title: '정산봉의 샛길',
  goal: '목표: 샛길의 적 모두 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { waegu: '왜구 기습대' },
  rows: [
    'mmmmmmmmmmmmmm',
    'mmf....fmmmmmm',
    'mf......fmm..m',
    'm....m.......m',
    '....mmm.......',
    '.....m....m...',
    '.........mmm..',
    'f.........m..f',
    'mf....f.....fm',
    'mmmm......mmmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('waegu', 1, WA, [
      ['infantry', 6, 2, 1], ['infantry', 7, 5, 1], ['spear', 7, 3], ['archer', 8, 6], ['cavalry', 9, 4], ['spear', 11, 3, 0, 'guard'], ['infantry', 12, 5, 0, 'guard'], ['archer', 12, 4, 0, 'guard'], ['cavalry', 8, 8], ['infantry', 11, 7, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [2, 5], [1, 4], [1, 6]], choose: pick('yijiran cheomyeong yidaejung yibanggwa sinjo jeongmongju yiwongye') },
  win: [{ type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '황산 서북쪽 정산봉에 오른 이성계가 길 오른쪽의 험한 샛길을 보았다.'), sil('yiseonggye', '적은 반드시 이리로 나와 우리 뒤를 칠 것이다. 내가 저리로 가야겠다.')] },
    { turn: 3, effects: [come('spear-2', 'infantry-3', 'archer-2', 'infantry-4')], talk: [sil(null, '과연 적의 날랜 군사가 뛰쳐나왔다. 이성계는 큰 깃 화살 스무 발과 버들잎 화살 쉰 발 남짓을 쏘았고, 모두 얼굴에 맞아 쓰러졌다.')] },
    { turn: 5, effects: [weaken(0.9, 'spear-2', 'infantry-3', 'archer-2', 'infantry-4')], talk: [sil(null, '땅이 진창이라 우리도 적도 빠져 함께 넘어졌다. 나와 보니 죽은 자는 모두 적이고 우리 군사는 한 사람도 다치지 않았다.')] },
  ],
  focus: 'yiseonggye',
};

// 황산. 산 위의 적을 올려다보며 치는 싸움. 말이 두 번 쓰러지고 왼쪽 다리에 화살을 맞았다.
export const hwangsan = {
  title: '황산 대첩',
  goal: '목표: 창 든 왜장 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'ff....f...mmmmm',
    'f........fmmmmm',
    '........f..mmmm',
    '...f.........mm',
    '..........f...m',
    '..............m',
    '......f.......m',
    '..........f...m',
    '...f.........mm',
    '........f..mmmm',
    'f........fmmmmm',
    'ff....f...mmmmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5], ['yijiran', 2, 6]),
    ...foes('waegu', 1, WA, [
      ['ungbongSpearman', 13, 5, 3, 'hold'], ['infantry', 7, 3], ['infantry', 7, 8], ['spear', 8, 4], ['spear', 8, 7], ['infantry', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 9], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['spear', 12, 5, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'], ['archer', 13, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 3], [2, 8], [2, 4], [2, 7], [1, 5], [1, 6]], choose: pick('cheomyeong yidaejung byeonanyeol baegeukryeom yiwongye sinjo yibanggwa jeongmongju yihwa') },
  win: beat('ungbongSpearman'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '적이 산에 올라 스스로 굳게 지켰다. 우리 군사가 올려다보며 치자 적은 죽을힘을 다해 높은 곳에서 부딪쳐 왔고, 우리 군사가 흩어져 내려왔다.'), sil('yiseonggye', '고삐를 단단히 잡아 말이 넘어지지 않게 하라!')] },
    { turn: 3, effects: [{ type: 'hurt', unit: 'yiseonggye', rate: 0.12 }], talk: [sil(null, '이성계의 말이 화살에 맞아 쓰러져 바꿔 탔으나 또 쓰러져 다시 바꿔 탔다. 날아온 화살이 왼쪽 다리에 맞자 화살을 뽑고 더욱 힘차게 싸웠다. 군사들은 다친 줄도 몰랐다.')] },
    { turn: 5, effects: [come('ungbongSpearman', 'spear-3', 'infantry-4', 'archer-3')], talk: [sil('yijiran', '영공, 뒤를 보시오! 영공, 뒤를 보시오!'), sil(null, '적장이 창을 들고 이성계의 등 뒤로 바짝 달려들었다. 이성계가 미처 보지 못하자 이두란이 쏘아 쓰러뜨렸다.')] },
    { turn: 7, effects: [weaken(0.9, 'ungbongSpearman')], talk: [sil('yiseonggye', '겁나는 자는 물러가라. 나는 적에게 죽을 것이다!')] },
  ],
  focus: 'yiseonggye',
};

// 아기발도. 투구 꼭지를 두 번 맞혀 떨어뜨리자 이두란이 쏘았다.
export const ajibaldoFight = {
  title: '아기발도',
  goal: '목표: 아기발도 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmf.....fmmmmm',
    'mmf.......fmmmm',
    'mf...........mm',
    'f......f......m',
    '..............m',
    '...f......f....',
    '...............',
    '.......f......m',
    'f.............m',
    'mf...........mm',
    'mmf.......fmmmm',
    'mmmf.....fmmmmm',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5], ['yijiran', 2, 6]),
    ...foes('waegu', 1, WA, [
      ['ajibaldo', 13, 5, 4, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 8], ['infantry', 7, 5], ['infantry', 7, 6], ['spear', 9, 4], ['spear', 9, 7], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 8, 0, 'guard'], ['infantry', 12, 5, 0, 'hold'], ['cavalry', 12, 6, 0, 'hold'], ['archer', 12, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 4], [3, 7], [2, 4], [2, 7], [1, 5], [1, 6]], choose: pick('cheomyeong yidaejung byeonanyeol baegeukryeom yiwongye sinjo yibanggwa jeongmongju yihwa') },
  win: beat('ajibaldo'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '나이 겨우 열대여섯인 적장 하나가 흰 말을 타고 창을 휘두르며 달리는데 아무도 당해 내지 못했다. 우리 군사는 그를 아기발도라 부르며 다투어 피했다.'), sil('yijiran', '사로잡으려 하면 반드시 우리 사람이 다칩니다.')] },
    { turn: 3, effects: [come('ajibaldo', 'infantry-3', 'cavalry-3', 'archer-3')], talk: [sil(null, '아기발도는 갑옷을 입고 목과 얼굴까지 가려 쏠 만한 틈이 없었다.'), sil('yiseonggye', '내가 투구 꼭지를 쏘아 투구를 벗길 테니, 그대가 바로 쏘아라.')] },
    { turn: 6, effects: [weaken(0.85, 'ajibaldo')], talk: [sil(null, '이성계가 투구 꼭지를 맞혀 끈이 끊어지고 투구가 기울자 그가 급히 바로 썼다. 다시 꼭지를 맞히자 투구가 떨어졌고, 이두란이 곧바로 쏘았다. 적의 기운이 꺾였다.')] },
  ],
  focus: 'yiseonggye',
};

// 말을 버리고 산으로 오르는 적을 사방에서 무너뜨렸다. 말 1,600필을 얻고, 남은 70여 명이 지리산으로 달아났다.
export const summit = {
  title: '붉은 냇물',
  goal: '목표: 산 위의 적 모두 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { waegu: '산으로 달아난 왜구' },
  rows: [
    'ff...fff...ff',
    'f...........f',
    '.....mmm.....',
    '...mm...mm...',
    '...m.....m...',
    'f...........f',
    '...m..c..m...',
    '...mm...mm...',
    'f....m.m....f',
    '.............',
    'f.....f.....f',
  ],
  sides: ['goryeo', 'waegu'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('waegu', 1, WA, [
      ['spear', 4, 5, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['spear', 6, 8, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['archer', 6, 6, 1, 'guard'], ['archer', 5, 5, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 6, 4, 1, 'guard'], ['infantry', 6, 7, 0, 'guard'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 4], [1, 6], [2, 5], [6, 10], [6, 9]], choose: pick('yijiran cheomyeong byeonanyeol baegeukryeom yidaejung yiwongye sinjo') },
  win: [{ type: 'rout', side: 'waegu' }],
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, effects: [weaken(0.92, 'spear-1', 'spear-2', 'spear-3')], talk: [sil(null, '적의 울음소리가 소 만 마리가 우는 듯했다. 적은 말을 버리고 산으로 올랐다.'), guideBy('yiseonggye')('사방에서 함께 올라가라. 길목에 한 사람씩 서면 갇히는 것은 우리다. 둘씩 붙어 가라.')] },
    { turn: 4, effects: [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4', 'spear-1', 'spear-2', 'spear-3')], talk: [sil(null, '관군이 이긴 기세로 산에 달려 올라 북을 치고 소리를 지르니 천지가 울렸다. 사방에서 무너뜨려 마침내 크게 깨뜨렸다. 냇물이 온통 붉어 예닐곱 날 동안 빛이 변하지 않았다.')] },
  ],
  focus: 'yiseonggye',
};
