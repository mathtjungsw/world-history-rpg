import { alive, beat, come, fall, foes, own, pick, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 1364년부터 1370년까지 북쪽의 싸움. 『태조실록』 총서를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-yiseonggye.js)에서 정한다.
const sil = (by, text) => record('태조실록 총서', by, text);
const JURCHEN = { cavalry: '여진 기병', horsearcher: '여진 궁기병', infantry: '여진 전사', archer: '여진 궁수' };
const YUAN = { cavalry: '동녕부 기병', horsearcher: '동녕부 궁기병', infantry: '동녕부 보병', archer: '동녕부 궁병', spear: '동녕부 창병' };

// 수주 달천. 장수들이 “내일 싸움은 혼자 맡으라”고 하자, 늙은 장수 둘을 좌우에 세우고 가운데를 맡았다.
export const dalcheon = {
  title: '달천 전투',
  goal: '목표: 최유 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  sideNames: { yuan: '덕흥군의 군대' },
  rows: [
    'ff....r.....ff',
    'f.....r......f',
    '......r.......',
    '.......r......',
    '..f...........',
    '..............',
    '.......r...f..',
    '......r.......',
    '......r.......',
    'f....r.......f',
    'ff...r......ff',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5]),
    ...foes('yuan', 1, { cavalry: '요양성 기병', infantry: '요양성 보병', archer: '요양성 궁병', horsearcher: '요양성 궁기병', spear: '요양성 창병' }, [
      ['choiyu', 12, 5, 2, 'hold'], ['cavalry', 9, 2], ['infantry', 9, 1], ['cavalry', 9, 8], ['infantry', 9, 9], ['spear', 9, 5], ['horsearcher', 10, 4], ['archer', 11, 3, 0, 'hold'], ['archer', 11, 7, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 7], [2, 4], [2, 6], [1, 5]], choose: pick('choiyeong yiwongye joinbyeok yiparasil yidalchung hwanghuiseok') },
  win: beat('choiyu'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '최유가 요양성의 군사를 이끌고 덕흥군을 임금으로 세우러 왔다. 앞서 물러난 장수들을 이성계가 겁이 많다고 나무라자, 장수들이 말했다. “내일 싸움은 그대 혼자 맡으시오.”'), sil(null, '이튿날 적이 세 무리로 나뉘었다. 이성계는 가운데에 서고, 부하인 늙은 장수 둘을 왼쪽과 오른쪽에 세워 한 무리씩 맡게 했다.')] },
    { turn: 3, effects: [weaken(0.92, 'infantry-1', 'infantry-2')], talk: [sil(null, '이성계의 말이 진흙에 빠져 매우 위태로웠다. 말이 힘껏 솟구쳐 뛰어나오자 모두 놀랐다.')] },
    { turn: 5, effects: [come('choiyu', 'archer-1', 'archer-2', 'infantry-3')], talk: [sil(null, '두 장수를 돌아보니 칼을 뽑아 마구 치고 있었다. 적은 이미 무너져 달아나고, 먼지만 하늘을 가릴 뿐이었다.')] },
  ],
  focus: 'yiseonggye',
};

// 화주. 한방신, 김귀와 세 방면으로 나아가 쳤다. 정몽주도 이성계를 따라 이 싸움에 있었다. (『고려사』 정몽주전)
export const cheolgwan = {
  title: '화주 탈환전',
  goal: '목표: 삼개 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  rows: [
    'mff.....ffmmm.',
    'mf.......fmm..',
    'f.....f.......',
    '...........c..',
    '....f.....cc..',
    '..............',
    '....f.....cc..',
    '...........c..',
    'f.....f.......',
    'mf.......fmm..',
    'mff.....ffmmm.',
  ],
  sides: ['goryeo', 'jurchen'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('jurchen', 1, JURCHEN, [
      ['samgae', 11, 5, 3, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 7], ['infantry', 8, 5], ['horsearcher', 9, 2, 0, 'guard'], ['horsearcher', 9, 8, 0, 'guard'], ['infantry', 10, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['archer', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 2], [2, 8], [2, 4], [2, 6], [2, 5]], choose: pick('hanbangsin gimgwi jeongmongju yiwongye joinbyeok yiparasil hwanghuiseok') },
  win: beat('samgae'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '이성계가 서북면으로 간 사이, 고종사촌 형제 삼선과 삼개가 여진을 꾀어 함주를 빼앗았다. 한방신과 김귀도 화주에서 무너져 철관으로 물러났다.'), sil(null, '이성계가 군사를 이끌고 철관에 이르자 사람들이 모두 기뻐하고, 장수와 군사들의 담력이 저절로 갑절이 되었다.'), guideBy('yiseonggye')('셋으로 나누어 함께 들어간다. 한쪽만 앞서 나가면 둘러싸인다.')] },
    { turn: 5, effects: [come('samgae', 'archer-1', 'archer-2', 'infantry-2', 'infantry-3')], talk: [adapted('samgae', '성계 형님이 벌써 돌아왔다고? 서쪽에 있다더니!')] },
  ],
  focus: 'yiseonggye',
};

export const hamju = {
  title: '함주 탈환전',
  goal: '목표: 삼선 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  theme: 'snow',
  rows: [
    'ff.....mmmmm..',
    'f......fmmf...',
    '..............',
    '...f....cc....',
    '........c.....',
    '..............',
    '........c.....',
    '...f....cc....',
    '..............',
    'f....rrr......',
    'ff..rrrrrr..ff',
  ],
  sides: ['goryeo', 'jurchen'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('jurchen', 1, JURCHEN, [
      ['samseon', 12, 5, 3, 'hold'], ['cavalry', 6, 2], ['cavalry', 6, 8], ['horsearcher', 7, 4], ['horsearcher', 7, 6], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['cavalry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 7], [2, 4], [2, 6], [2, 5]], choose: pick('hanbangsin gimgwi jeongmongju yiwongye joinbyeok yiparasil hwanghuiseok') },
  win: beat('samseon'),
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [sil(null, '이성계의 집안은 대대로 함주에서 백성을 돌보아, 사람들이 부모처럼 우러르고 여진도 두려워하며 따랐다.'), adapted('yiseonggye', '저 연기 나는 곳이 내가 자란 마을이다. 어서 되찾자.')] },
    { turn: 4, effects: [come('samseon', 'cavalry-3')], talk: [adapted('samseon', '같은 할아버지의 손자끼리다! 이 땅의 반은 내 몫이다!')] },
    { turn: 7, effects: [weaken(0.92, 'samseon')], talk: [sil(null, '크게 쳐서 달아나게 하고 화주와 함주 등 여러 고을을 모두 되찾았다. 삼선과 삼개는 여진으로 달아나 끝내 돌아오지 못했다.')] },
  ],
  focus: 'yiseonggye',
};

// 공주의 조무. 날랜 것이 아까워 살이 넓고 무딘 화살로 수십 번을 맞혔다.
export const gongju = {
  title: '공주의 조무',
  goal: '목표: 조무 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { yuan: '조무의 무리' },
  rows: [
    'ffm.....mmff',
    'f........mmf',
    '...f......m.',
    '............',
    '......f.....',
    '............',
    '...f........',
    '............',
    'f......f...f',
    'ffss..ssssff',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 4]),
    ...foes('yuan', 1, { cavalry: '조무의 기병', infantry: '조무의 보병', archer: '조무의 궁병', horsearcher: '조무의 궁기병' }, [
      ['jomu', 10, 4, 4, 'hold'], ['cavalry', 6, 2], ['infantry', 6, 5], ['horsearcher', 7, 7], ['infantry', 8, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['archer', 10, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 3], [2, 5], [1, 5]], choose: pick('yiwongye joinbyeok hwanghuiseok yiparasil yihwa') },
  win: beat('jomu'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '원나라 장수 조무가 나라가 기울자 무리를 이끌고 공주를 차지했다.'), sil('yiseonggye', '저 사람은 끝내 난리를 일으킬 것이니 그대로 둘 수 없다.')] },
    { turn: 4, effects: [come('jomu', 'archer-2'), weaken(0.9, 'jomu')], talk: [sil(null, '이성계는 조무의 용맹이 아까워, 날이 무딘 고도리살로 수십 번을 쏘아 맞혔다. 조무는 말에서 내려 절했고, 평생 이성계를 섬겨 공조전서에까지 올랐다.')] },
  ],
  focus: 'yiseonggye',
};

// 야둔촌. 이원경이 나와 싸움을 걸다가 갑옷을 벗고 절했다.
export const yadun = {
  title: '야둔촌의 도전',
  goal: '목표: 이원경 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  sideNames: { yuan: '동녕부' },
  rows: [
    'mmff....ffmmmm',
    'mf........fmmm',
    'f...f......fmm',
    '............f.',
    '.......f......',
    '..............',
    '...f......f...',
    '..............',
    'f.....f.....ff',
    'mf.........fmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5]),
    ...foes('yuan', 1, YUAN, [
      ['yiwongyeong', 11, 5, 3, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 6], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 8, 5], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['spear', 11, 4, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 3], [2, 7], [2, 4], [2, 6], [2, 5]], choose: pick('jiyongsu yangbaegyeon hongingye yihwa yiwongye yiparasil hwanghuiseok') },
  win: beat('yiwongyeong'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '이성계는 기병 오천과 보병 만을 이끌고 황초령을 넘어 육백여 리, 설한령까지 또 칠백여 리를 가서 압록강을 건넜다.'), sil(null, '동녕부의 이오로첩목아, 곧 이원경은 우라산성으로 옮겨 길목에서 막으려 했다. 이성계가 야둔촌에 이르자 그가 나와 싸움을 걸었다.')] },
    { turn: 4, effects: [come('yiwongyeong', 'spear-1'), weaken(0.92, 'yiwongyeong')], talk: [adapted('yiwongyeong', '고려의 활이 이렇게 매서웠던가…….')] },
  ],
  focus: 'yiseonggye',
};

// 우라산성. 편전 70여 발이 모두 얼굴에 맞자 성안의 기운이 꺾였고, 고안위는 처자를 버리고 밤에 달아났다.
export const urasan = {
  title: '우라산성 포위전',
  goal: '목표: 고안위 격파 · 이성계가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  theme: 'snow',
  sideNames: { yuan: '우라산성' },
  rows: [
    'ff.....mmmmmmm',
    'f......mccccmm',
    '...f..mcc..ccm',
    '......fc....cm',
    '........c....c',
    '.............c',
    '........c....c',
    '......fc....cm',
    '...f..mcc..ccm',
    'f......mccccmm',
    'ff.....mmmmmmm',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5]),
    ...foes('yuan', 1, { ...YUAN, infantry: '산성 수비병', archer: '산성 궁병', spear: '산성 창병', cavalry: '산성 기병' }, [
      ['goanwi', 12, 5, 3, 'hold'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[1, 3], [1, 7], [2, 4], [2, 6], [1, 5]], choose: pick('yiwongyeong jiyongsu yangbaegyeon hongingye yihwa yiwongye yiparasil') },
  win: beat('goanwi'),
  lose: fall('yiseonggye'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [sil(null, '추장 고안위가 성에 기대어 항복하지 않으니 우리 군사가 에워쌌다. 이성계는 활을 지니고 있지 않아 따르던 사람의 활을 빌렸다.'), guideBy('yiseonggye')('벽 위의 궁수부터 떨어뜨리자. 두 칸 밖에서 쏘면 칼 든 적은 맞받아치지 못한다.')] },
    { turn: 3, effects: [weaken(0.88, 'archer-1', 'archer-2', 'infantry-1', 'infantry-2')], talk: [sil(null, '이성계가 짧은 화살을 재어 칠십여 번을 쏘았는데 모두 얼굴에 맞았다. 성안의 기운이 꺾였다.')] },
    { turn: 6, effects: [come('goanwi', 'archer-3', 'archer-4', 'cavalry-1')], talk: [sil(null, '고안위는 견디지 못하고 처자를 버린 채 밤에 줄을 타고 성을 내려가 달아났다. 이튿날 두목 스무 명 남짓이 백성을 이끌고 나와 항복했다.')] },
  ],
  focus: 'yiseonggye',
};

// 요성 밖. 홍인계와 최공철의 가벼운 기병 3천이 먼저 갔고, 날랜 장수 처명이 세 번 화살을 받고서야 절했다.
export const yoseongField = {
  title: '요성의 처명',
  goal: '목표: 처명 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  sideNames: { yuan: '요성 수비군' },
  rows: [
    'ff........cccc',
    'f.........c...',
    '....f.....c...',
    '..........c...',
    '..............',
    '......f.......',
    '..............',
    '..........c...',
    '....f.....c...',
    'f.........c...',
    'ff........cccc',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 1, 5], ['yiwongyeong', 2, 5]),
    ...foes('yuan', 1, { cavalry: '요성 기병', horsearcher: '요성 궁기병', infantry: '요성 보병', archer: '요성 궁병', spear: '요성 창병' }, [
      ['cheomyeong', 10, 5, 4, 'hold'], ['cavalry', 6, 3], ['cavalry', 6, 7], ['horsearcher', 7, 4], ['horsearcher', 7, 6], ['infantry', 8, 5], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 6, 0, 'guard'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: pick('hongingye jiyongsu yangbaegyeon yihwa yiwongye yiparasil') },
  win: beat('cheomyeong'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '짐을 남겨 두고 이레 치 양식만 지닌 채 나아갔다. 홍인계와 최공철이 가벼운 기병 삼천으로 요성을 들이치자, 적은 우리 군사가 적은 것을 보고 얕보며 나와 싸웠다.'), sil('yiwongyeong', '너는 우리 장군의 재주를 모르는구나. 항복하지 않으면 한 발에 꿰뚫릴 것이다.')] },
    { turn: 4, effects: [come('cheomyeong'), weaken(0.92, 'cheomyeong')], talk: [sil(null, '이성계는 처명의 투구 깃을 일부러 맞혀 떨어뜨리고 다시 달랬다. 듣지 않자 다리를 쏘았다. 처명은 물러났다가 또 돌아와 싸우려 했다.')] },
    { turn: 7, effects: [weaken(0.88, 'cheomyeong')], talk: [sil('yiwongyeong', '항복하지 않으면 이번에는 얼굴을 쏠 것이다!')] },
  ],
  focus: 'yiseonggye',
};

// 높고 가파른 요성을 보병이 화살과 돌을 무릅쓰고 올라 빼앗았다. 기새인첩목아는 달아나고 김백안을 사로잡았다.
export const yoseong = {
  title: '요성 공성전',
  goal: '목표: 김백안 격파 · 이성계가 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'snow',
  sideNames: { yuan: '요성 수비군' },
  rows: [
    'f.....ccccccccc',
    '......c......cc',
    '...f..c...f...c',
    '......c.......c',
    '......c.......c',
    '..............c',
    '......c.......c',
    '......c.......c',
    '...f..c...f...c',
    '......c......cc',
    'f.....ccccccccc',
  ],
  sides: ['goryeo', 'yuan'],
  units: [
    ...own('goryeo', 1, ['yiseonggye', 2, 5]),
    ...foes('yuan', 1, { cavalry: '요성 기병', infantry: '요성 보병', archer: '요성 궁병', spear: '요성 창병' }, [
      ['gimbaegan', 12, 5, 3, 'hold'], ['giseinti', 12, 3, 2, 'hold'], ['spear', 7, 5, 0, 'guard'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 8, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['cavalry', 9, 5, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[2, 4], [2, 6], [1, 3], [1, 7], [1, 5], [1, 4], [1, 6]], choose: pick('cheomyeong yiwongye hongingye yiwongyeong jiyongsu yangbaegyeon yihwa yiparasil hanbok') },
  win: beat('gimbaegan'),
  lose: fall('yiseonggye'),
  bonus: alive('goryeo'),
  turns: [
    { turn: 1, talk: [sil(null, '한 사람이 성에 올라 외쳤다. “우리는 모두 항복하려 하는데 관원들이 억지로 막아 싸우게 합니다. 힘껏 치면 빼앗을 수 있습니다!”'), guideBy('yiseonggye')('문은 하나지만 벽도 넘을 수 있다. 벽 위의 궁수부터 끌어내려라.')] },
    { turn: 4, effects: [weaken(0.92, 'archer-1', 'archer-2', 'archer-3', 'archer-4')], talk: [sil(null, '성이 매우 높고 가팔라 화살이 비 오듯 하고 나무와 돌이 섞여 떨어졌다. 우리 보병은 화살과 돌을 무릅쓰고 성에 바짝 다가가 급히 쳐서 마침내 빼앗았다.')] },
    { turn: 6, effects: [come('gimbaegan', 'giseinti', 'cavalry-1', 'infantry-3', 'infantry-4')], talk: [adapted('giseinti', '아버지의 원수도 못 갚고 또 달아나야 하는가!')] },
  ],
  focus: 'yiseonggye',
};
