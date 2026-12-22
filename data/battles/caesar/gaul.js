import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 기원전 58년과 57년. 『갈리아 원정기』 1권과 2권을 따른다. 카이사르가 직접 쓴 책이라 글 속의 ‘카이사르’는 자기 자신이다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-caesar.js)에서 정한다.
const one = (by, text) => record('갈리아 원정기 1권', by, text);
const two = (by, text) => record('갈리아 원정기 2권', by, text);

// 아라르강(손강). 넷 가운데 셋이 건너고 티구리니만 남았을 때 새벽에 들이쳤다. (12장)
export const arar = {
  title: '아라르강 전투',
  goal: '목표: 티구리니 족장 격파 · 카이사르가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { gaul: '티구리니' },
  rows: [
    'ff......rrrf',
    'f....f..rrr.',
    '.........rrr',
    '..f......rrr',
    '.........rrr',
    '........rrr.',
    '...f....rrr.',
    '.......rrr..',
    'f..f...rrr.f',
    'ff.....rrrff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 4], ['labienus', 1, 6]),
    ...foes('gaul', 1, { infantry: '티구리니 전사', archer: '티구리니 투창병', cavalry: '티구리니 기병' }, [
      ['tigurinus', 8, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 6, 8], ['infantry', 8, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [3, 4], level: 1, spots: [[2, 5], [2, 3]], choose: pick('crassusYoung galbaServius balbus antistius') },
  win: beat('tigurinus'),
  lose: fall('caesar'),
  bonus: within(8),
  turns: [
    { turn: 1, effects: [startle('gaul')], talk: [one(null, '아라르강은 어느 쪽으로 흐르는지 눈으로 알 수 없을 만큼 느리다. 헬베티족의 넷 가운데 셋이 강을 건넜을 때, 카이사르는 한밤에 세 군단을 이끌고 나섰다.'), guideBy('labienus')('짐을 짊어진 채라 우리가 온 줄도 모릅니다. 적은 이번 차례에 움직이지 못합니다.')] },
    { turn: 4, effects: [come('tigurinus', 'archer-2', 'infantry-3')], talk: [one(null, '이 티구리니는 우리 아버지 때에 집정관 카시우스를 죽이고 그 군대를 멍에 아래로 지나가게 한 바로 그 부족이었다.')] },
  ],
  focus: 'caesar',
};

// 비브락테. 제 말부터 치워 달아날 길을 없앤 것, 방패를 꿰뚫은 투창, 수레로 쌓은 벽, 밤까지 이어진 싸움은 24~26장
export const bibracte = {
  title: '비브락테 전투',
  goal: '목표: 디비코 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '헬베티' },
  rows: [
    'mm.f.......fmm',
    'm...........fm',
    'mf....f.......',
    'm.............',
    'm........f....',
    'mf............',
    'm.....f.......',
    'm.........f..f',
    'mf..........fm',
    'mm.f.......mmm',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 2, 4], ['labienus', 2, 6]),
    ...foes('gaul', 1, { infantry: '헬베티 전사', archer: '수레 위의 투창병', cavalry: '헬베티 기병', spear: '헬베티 밀집대' }, [
      ['divico', 12, 4, 2, 'hold'], ['spear', 6, 3], ['spear', 6, 5], ['infantry', 7, 4], ['infantry', 8, 7], ['cavalry', 8, 1], ['archer', 11, 3, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['infantry', 11, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 3], [3, 5], [2, 3], [2, 5]], choose: pick('crassusYoung baculus galbaServius diviciacus cotta sabinus procillus') },
  win: beat('divico'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [one('caesar', '먼저 내 말부터 치워라. 다음은 모두의 말이다. 위험이 똑같아야 달아날 생각도 없어진다.'), guideBy('labienus')('투창으로 밀집대를 흩고 칼로 뛰어드십시오. 창병은 멀리서 치는 부대에 약합니다.')] },
    { turn: 3, effects: [weaken(0.88, 'spear-1', 'spear-2')], talk: [one(null, '투창 하나가 겹친 방패 여럿을 한꺼번에 꿰뚫었다. 창끝이 휘어 뽑히지도 않으니, 많은 갈리아 군사가 방패를 버리고 맨몸으로 싸웠다.')] },
    { turn: 6, effects: [come('divico', 'archer-1', 'archer-2', 'infantry-3')], talk: [one(null, '한낮부터 저녁까지 싸우는 동안 적이 등을 돌리는 것을 본 사람이 없었다. 그들은 수레를 둘러 벽으로 삼고 밤이 깊도록 버텼다.')] },
  ],
  focus: 'caesar',
};

// 아리오비스투스. 카이사르가 오른쪽에서 먼저 치고, 젊은 크라수스가 셋째 줄을 보내 왼쪽을 구한 것은 51~53장
export const vosges = {
  title: '아리오비스투스와의 결전',
  goal: '목표: 아리오비스투스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { tribe: '게르만' },
  rows: [
    'ffmm.....fffmm',
    'f............m',
    '......f.....f.',
    '..............',
    '..f...........',
    '..........f...',
    '......f.......',
    '..............',
    'f...........f.',
    'mf.........ffm',
    'mmff....fmmmmm',
  ],
  sides: ['rome', 'tribe'],
  units: [
    ...own('rome', 1, ['caesar', 2, 7], ['crassusYoung', 1, 5]),
    ...foes('tribe', 1, { infantry: '게르만 전사', cavalry: '게르만 기병', spear: '게르만 밀집대', archer: '게르만 투창병' }, [
      ['ariovistus', 12, 4, 2, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 2], ['infantry', 8, 3], ['infantry', 8, 8], ['cavalry', 9, 1], ['cavalry', 10, 2], ['archer', 9, 5],
      ['infantry', 11, 5, 0, 'hold'], ['infantry', 11, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[3, 6], [3, 7], [3, 4], [2, 5], [2, 3], [2, 6]], choose: pick('labienus baculus galbaServius diviciacus sabinus cotta procillus antistius') },
  win: beat('ariovistus'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [one(null, '적이 어찌나 빨리 달려들었는지 투창을 던질 틈도 없었다. 군사들은 투창을 버리고 칼을 뽑았다.'), guideBy('crassusYoung')('오른쪽은 장군께서 먼저 치십시오. 왼쪽이 밀리면 제가 뒤의 군사를 몰고 가겠습니다.')] },
    { turn: 3, effects: [weaken(0.88, 'spear-1', 'spear-2')], talk: [one(null, '우리 군사 가운데 여럿이 밀집대 위로 뛰어올라, 손으로 방패를 뜯어내고 위에서 내리찔렀다.')] },
    { turn: 5, effects: [come('ariovistus', 'infantry-4', 'infantry-5', 'archer-2')], talk: [adapted('ariovistus', '열네 해 동안 지붕 밑에서 자 본 적이 없는 전사들이다. 로마인에게 그 힘을 보여 주어라!')] },
  ],
  focus: 'caesar',
};

// 악소나강(엔강). 다리 건너 요새의 사비누스가 알려 와 기병과 궁병을 몰고 건넌 것은 9~10장
export const axona = {
  title: '악소나강 전투',
  goal: '목표: 갈바 왕 격파 · 카이사르나 사비누스가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '벨가이' },
  rows: [
    'f....rrr....ff',
    '.....rrr.....f',
    '..f...rrr.....',
    '......rrr..f..',
    'cc....rrr.....',
    'ccc....rrr....',
    'cc.....rrr....',
    '.......rrr..f.',
    '..f...rrr.....',
    'f.....rrr....f',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 1, 3], ['sabinus', 2, 5]),
    ...foes('gaul', 1, { infantry: '벨가이 전사', archer: '벨가이 투석병', cavalry: '벨가이 기병' }, [
      ['kingGalba', 12, 5, 2, 'hold'], ['infantry', 8, 3], ['infantry', 9, 5], ['infantry', 8, 7], ['archer', 9, 2], ['archer', 10, 6], ['cavalry', 10, 3], ['infantry', 11, 4, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[2, 4], [2, 6], [3, 3], [1, 6]], choose: pick('labienus cotta galbaServius diviciacus baculus crassusYoung procillus') },
  win: beat('kingGalba'),
  lose: fall('caesar', 'sabinus'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [two(null, '적은 얕은 여울을 찾아 강을 건너려 했다. 부장 사비누스가 지키는 요새를 빼앗고 다리를 끊으려는 것이었다.'), guideBy('sabinus')('강물 속에 있는 부대는 방어가 약합니다. 적이 물에 들어섰을 때 치십시오.')] },
    { turn: 4, effects: [weaken(0.9, 'infantry-1', 'infantry-2', 'infantry-3')], talk: [two(null, '뒤따르던 적은 강에 쓰러진 동료의 몸을 밟고 건너려 했으나, 빗발치는 화살과 돌에 밀려났다.')] },
    { turn: 6, effects: [come('kingGalba', 'infantry-4', 'cavalry-2')], talk: [adapted('kingGalba', '벨가이 온 나라가 나를 우두머리로 뽑았다. 빈손으로 돌아갈 수는 없다!')] },
  ],
  focus: 'caesar',
};

// 사비스강. 진을 치던 중에 숲에서 네르비가 쏟아져 나온 것, 카이사르가 방패를 빼앗아 들고 맨 앞에 선 것, 라비에누스가 10군단을 돌려보낸 것은 19~27장
export const sabis = {
  title: '사비스강 전투',
  goal: '목표: 보두오그나투스 격파 · 카이사르가 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { gaul: '네르비' },
  rows: [
    'f....f.rr.ffff',
    '.......rr..fff',
    '..cc...rr...ff',
    '..ccc...rr..ff',
    '..cc....rr..ff',
    '........rr...f',
    '...f....rr..ff',
    '.......rr...ff',
    '..f....rr..fff',
    'f......rr..fff',
    'ff..f.rr..ffff',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 3, 4], ['baculus', 4, 6]),
    ...foes('gaul', 1, { infantry: '네르비 전사', archer: '네르비 투창병', spear: '네르비 장창대' }, [
      ['boduognatus', 10, 6, 2], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 6, 7], ['spear', 7, 6], ['infantry', 6, 2], ['archer', 7, 4], ['archer', 7, 8], ['infantry', 9, 3], ['spear', 10, 5], ['archer', 11, 7],
      ['infantry', 11, 2, 0, 'hold'],
    ]),
  ],
  muster: { size: [7, 8], level: 1, spots: [[4, 3], [4, 4], [3, 2], [3, 6], [2, 5], [4, 7]], choose: pick('labienus galbaServius crassusYoung diviciacus cotta sabinus procillus antistius') },
  win: beat('boduognatus'),
  lose: fall('caesar'),
  bonus: alive('rome'),
  turns: [
    { turn: 1, talk: [two(null, '카이사르는 모든 일을 한꺼번에 해야 했다. 깃발을 올리고, 나팔을 불고, 흙을 파던 군사를 불러들이고, 줄을 세워야 했다. 그러나 적은 벌써 눈앞에 있었다.'), guideBy('baculus')('투구 쓸 틈도 없습니다! 진영의 흙벽에 붙어 버티십시오. 뒤에서 라비에누스 님이 오실 겁니다.')] },
    { turn: 3, talk: [two('caesar', '방패를 이리 내라! 백인대장들아, 줄을 넓혀라! 칼을 휘두를 자리를 만들어라!')] },
    { turn: 5, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'spear-1'), come('infantry-6')], talk: [two(null, '강 건너 적진을 빼앗은 라비에누스가 언덕에서 이쪽을 보고 10군단을 돌려보냈다. 다쳐서 누웠던 군사들까지 방패에 기대어 다시 싸웠다.')] },
  ],
  focus: 'caesar',
};

// 아두아투키의 성. 움직이는 탑을 보고 항복했다가, 숨긴 무기를 들고 한밤에 뛰쳐나온 것은 30~33장
export const aduatuci = {
  title: '아두아투키의 성',
  goal: '목표: 아두아투키 족장 격파 · 카이사르가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { gaul: '아두아투키' },
  theme: 'night',
  rows: [
    'mmmmmmmmmmmm',
    'f....f.mcccm',
    '.......ccccm',
    '..cc...ccccm',
    '.ccc...ccccm',
    '..cc...ccccm',
    '.......ccccm',
    '..f....mcccm',
    'f....f.mmmmm',
    'ff.....fmmmm',
  ],
  sides: ['rome', 'gaul'],
  units: [
    ...own('rome', 1, ['caesar', 2, 4], ['galbaServius', 2, 3]),
    ...foes('gaul', 1, { infantry: '아두아투키 전사', archer: '성벽의 투창병' }, [
      ['aduatucanChief', 10, 4, 2, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 6, 2], ['archer', 7, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold'],
    ]),
  ],
  muster: { size: [5, 6], level: 1, spots: [[3, 4], [3, 5], [1, 4], [2, 5]], choose: pick('labienus baculus crassusYoung diviciacus cotta sabinus procillus') },
  win: beat('aduatucanChief'),
  lose: fall('caesar'),
  bonus: within(9),
  turns: [
    { turn: 1, talk: [two(null, '항복한 줄 알았던 적이 한밤에 뛰쳐나왔다. 나무껍질과 버들가지로 급히 엮은 방패에 가죽을 씌워 들고 있었다.'), guideBy('galbaServius')('미리 일러두신 대로 횃불 신호를 올렸습니다. 요새에 붙어 한꺼번에 막으면 됩니다.')] },
    { turn: 4, effects: [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3', 'infantry-4'), come('infantry-5', 'archer-3')], talk: [two(null, '적은 마지막 희망이 용기뿐인 사람들답게 싸웠다. 그러나 흙벽과 탑에서 쏟아지는 창에 성안으로 밀려났다.')] },
  ],
  focus: 'caesar',
};
