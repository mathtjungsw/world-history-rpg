import { F, G, L, N, U, X, Z, come, fight, startle, weaken } from './kit.js';
import { record } from '../../stories/lines.js';

// 1857년 가을부터 1858년 4월까지. 잔시를 지킨 싸움. 센의 『1857년』과 포리스트의 『인도 반란사』, 잔시 지방지를 따른다.

// 1857년 9월 3일부터 10월까지. 오르차군의 포위
export const orchhaSiege = fight('잔시를 에워싼 오르차', 'orchha', `
  ff....f....fff
  f............f
  .ccc......f...
  .ccc..........
  .ccc....f.....
  .ccc..........
  .ccc......f...
  .....f........
  f..........f.f
  fff....f....ff`, {
  me: [['lakshmibai', 3, 4], ['ghausKhan', 2, 3]],
  foe: [['natheKhan', 11, 4, 3], ['orchhaGunner', 9, 2, 1, 'guard'], ['orchhaThakur', 8, 5, 1], ['infantry', 7, 3], ['infantry', 7, 6], ['cavalry', 10, 7], ['musket', 9, 4]],
  names: { infantry: '분델라 보병', cavalry: '분델라 기병' },
  size: [4, 5], spots: [[3, 3], [3, 5], [2, 5], [3, 6]], choose: 'jawahirSingh raghunathSingh motiBai khudaBakhsh mardanSingh kashiBai laluBakhshi moropant',
  win: 'natheKhan',
  turns: [
    [1, [], record('라니가 해밀턴에게 보낸 서한 요지', 'lakshmibai', '9월 3일, 오르차의 군대가 사만 명과 대포 스물여덟 문으로 잔시에 쳐들어왔습니다.'), N(null, '라니가 군대 앞에 처음 모습을 드러낸 것은 아마 이때였을 것이다.'), G('성벽 안에서는 다친 군사가 조금씩 기운을 차린다. 대포로 먼저 때리고, 흩어지면 말을 달려라.')],
    [3, [come('infantry-1', 'infantry-2')], X('natheKhan', '과부 하나가 지키는 성이다. 사다리를 가져와라!'), X('ghausKhan', '사다리는 가져와도 됩니다. 가까이 올수록 겨누기 쉬우니까요.')],
    [6, [weaken(0.88, 'natheKhan', 'orchhaThakur')], N(null, '라니의 새 군대는 마우라니푸르와 바르와 사가르에서도 적을 물리쳤다. 나테 칸은 체면을 잃었다.')],
  ],
});

// 1858년 3월 25일부터 30일까지. 휴 로즈의 포격
export const seventeenDays = fight('성벽을 고치는 여인들', 'raj', `
  f..........f..
  ....ccccc.....
  ...cccccc...f.
  ..cccccccc....
  ..cccccccc....
  ...cccccc.....
  ....ccccc...f.
  .f............
  ......f.....ff
  ff.......f....`, {
  theme: 'sand',
  me: [['lakshmibai', 6, 4], ['ghausKhan', 8, 3]],
  foe: [['hughRose', 13, 4, 3, 'hold'], ['lightfootJ', 12, 6, 2], ['cannon', 12, 3, 1], ['cannon', 6, 9, 1], ['musket', 10, 1], ['musket', 11, 7], ['infantry', 10, 8], ['cavalry', 13, 1]],
  names: { cannon: '공성 포대', musket: '86연대', infantry: '25 뭄바이 연대', cavalry: '14용기병대' },
  size: [4, 6], spots: [[8, 5], [7, 2], [7, 6], [9, 4], [5, 5], [6, 3]], choose: 'khudaBakhsh motiBai jawahirSingh kashiBai raghunathSingh gulMuhammad deshmukh mundar laluBakhshi moropant',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '1858년 3월, 휴 로즈의 대포가 밤낮으로 불을 뿜었다. 성벽이 무너지면 여인들과 아이들이 나와 돌을 쌓고, 탄약을 날랐다.'), G('적의 대포는 멀리서 때린다. 성벽에 붙어 버티되, 가까이 온 포대는 놓치지 마라.')],
    [3, [come('cannon-1')], L(null, '저녁이면 라니와 시녀들이 화려한 차림으로 포대를 찾아와 군사들을 북돋웠다.'), X('lakshmibai', '오늘 무너진 자리는 어디냐? 해가 뜨기 전에 어제보다 높이 쌓자.')],
    [5, [come('cannon-2'), weaken(0.9, 'lightfootJ')], Z(null, '노포수 굴람 가우스 칸이 적의 포수를 쏘아 맞히고 라니에게 금팔찌를 받았다고 전한다.'), X('ghausKhan', '팔찌는 무거워서 못 끼겠습니다. 대포에나 걸어 두지요.')],
    [7, [startle('raj')], U(null, '포탄이 요새의 화약을 터뜨려 마흔 명이 죽었다. 라니는 그날 저녁까지 먹지 않았고, 몹시 괴로워했다.')],
  ],
});

// 1858년 4월 3일 새벽. 오른쪽 공격대의 사다리
export const brokenLadders = fight('부러진 사다리', 'raj', `
  cccccccccc...
  cccccccccc...
  cccccccccc...
  .............
  .f....f......
  ........f....
  ..f..........
  .....f....f..
  f............
  ff...f..f...f`, {
  theme: 'night',
  me: [['lakshmibai', 5, 1]],
  foe: [['dickW', 4, 5, 2], ['meiklejohnH', 7, 5, 2], ['bonusJ', 9, 6, 2], ['infantry', 3, 6], ['infantry', 6, 6], ['musket', 5, 7], ['musket', 8, 7, 0, 'guard'], ['infantry', 10, 5]],
  names: { infantry: '3유럽 연대', musket: '마드라스 공병대' },
  size: [4, 6], spots: [[4, 2], [6, 2], [2, 2], [8, 2], [5, 2], [7, 1]], choose: 'jawahirSingh gulMuhammad khudaBakhsh motiBai kashiBai raghunathSingh deshmukh mundar laluBakhshi moropant',
  win: 'dickW meiklejohnH bonusJ',
  turns: [
    [1, [], F(null, '4월 3일 새벽, 달이 밝았다. 사다리를 멘 병사들이 숨은 곳에서 나오자 성벽의 나팔이 울렸고, 벽을 따라 불길이 한 장의 천처럼 번졌다.'), G('사다리를 이끄는 장교 셋을 물리치면 이쪽 공격은 끝난다. 벽 위에서 내려다보고 싸워라.')],
    [3, [come('infantry-1', 'infantry-2')], F(null, '성벽에서는 총알과 로켓, 화약을 채운 항아리, 통나무까지 손에 잡히는 것은 무엇이든 쏟아졌다.'), X('lakshmibai', '화약 항아리는 사다리 밑으로 굴려라. 사다리부터 부숴!')],
    [5, [weaken(0.88, 'meiklejohnH', 'dickW')], F(null, '몰려든 병사들의 무게에 사다리가 부러졌다. 메이클존은 벽 위에 홀로 남아 쓰러졌고, 딕도 성벽에서 떨어졌다. 뒷문을 터뜨렸으나 그 안은 큰 돌로 막혀 있었다.')],
    [7, [], X('lakshmibai', '이쪽은 물러간다! …그런데 남쪽 벽에서 들리는 저 고함은 무엇이냐?')],
  ],
});

// 1858년 4월 3일. 거리와 궁전의 싸움
export const streetByStreet = fight('집에서 집으로', 'raj', `
  cc..ccc..ccc..
  cc..ccc..ccc..
  ..............
  .f..cc...cc...
  ....cc...cc.f.
  cc............
  cc...ccc..ccc.
  .....ccc..ccc.
  ..............
  ccc..cc..cc..f`, {
  me: [['lakshmibai', 3, 4], ['gulMuhammad', 4, 5]],
  foe: [['hughRose', 13, 8, 3, 'hold'], ['lowthH', 10, 5, 2], ['dartnellJ', 8, 4, 1], ['darbyC', 8, 8, 1], ['infantry', 7, 5], ['infantry', 9, 2], ['musket', 11, 4], ['musket', 10, 8]],
  names: { infantry: '86연대', musket: '25 뭄바이 연대' },
  size: [5, 6], spots: [[4, 3], [3, 5], [2, 4], [4, 6], [3, 3]], choose: 'jawahirSingh kashiBai raghunathSingh khudaBakhsh deshmukh mundar motiBai laluBakhshi moropant',
  win: 'dartnellJ darbyC',
  turns: [
    [1, [], F(null, '왼쪽 공격대는 무너진 틈과 로켓 탑으로 들어왔다. 맨 먼저 오른 다트넬은 칼을 팔로 막으며 버텼고, 성벽에서 내려온 군사들은 궁전으로 가는 거리로 쏟아졌다.'), record('영국 국립육군박물관 · 잔시의 반격', null, '라니가 직접 반격을 이끌었다.'), G('들어온 장교 둘을 물리쳐 길을 막자. 집들을 방패로 삼아라.')],
    [2, [], X('gulMuhammad', '마마, 저 골목 끝은 궁전입니다. 길이 좁아 말 두 필도 나란히 못 갑니다.'), X('lakshmibai', '왼쪽 담을 따라가자. 오른쪽은 사람들이 빠져나가게 비워 둬라.')],
    [3, [come('infantry-1', 'infantry-2')], N(null, '거리에서 거리로, 집에서 집으로, 방에서 방으로 싸움이 번졌다.')],
    [5, [come('lowthH')], N(null, '궁전의 마구간에서는 라니의 경호대가 마지막까지 버텼다. 불이 붙은 옷으로 뛰어나와 방패로 머리를 가리고 칼을 휘둘렀다.'), X('gulMuhammad', '저 마구간에 내 동생들이 있습니다.')],
    [7, [weaken(0.88, 'dartnellJ', 'darbyC')], X('lakshmibai', '한 거리만 더! 사람들이 요새로 들어갈 틈을 벌자.')],
  ],
});

// 1858년 4월 4일 밤 무렵. 요새를 나와 반데르 쪽으로
export const darkNight = fight('처음으로 캄캄한 밤', 'raj', `
  ccc...f....ff..
  ccc.........f..
  ccc..f....f....
  .........f.....
  ..f............
  .....ff...f....
  ............f..
  ...f....f......
  f.........f....
  ff...f......fff`, {
  theme: 'night',
  me: [['lakshmibai', 2, 2], ['mundar', 1, 1]],
  foe: [['gallR', 9, 4, 2], ['musket', 6, 3], ['musket', 6, 6], ['cavalry', 11, 3, 1], ['cavalry', 10, 6, 1], ['infantry', 12, 5], ['musket', 13, 2, 0, 'guard']],
  names: { musket: '보초대', infantry: '오르차의 보초', cavalry: '14용기병대' },
  size: [4, 6], spots: [[2, 1], [1, 2], [3, 3], [2, 3]], choose: 'deshmukh gulMuhammad raghunathSingh jawahirSingh kashiBai moropant',
  win: { reach: [[14, 3], [14, 4], [14, 5], [14, 6], [14, 7]], to: '동쪽 길' },
  bonus: 9,
  turns: [
    [1, [], F(null, '라니는 어둠 속에서 양아들과 함께 요새를 빠져나왔다. 호위 병력과 기병이 뒤를 따랐다.'), X('lakshmibai', '다모다르, 꼭 붙잡아라. 소리는 내지 말고.'), G('모두 물리칠 필요는 없다. 보초대 사이의 틈으로 나를 동쪽 끝까지 데려가라.')],
    [3, [come('musket-1', 'musket-2')], N(null, '일행은 오르차 보초들 사이를 들키지 않고 지났다. 그러나 다음 보초대와 마주치자 흩어졌고, 다시 모이지 못했다.')],
    [6, [startle('raj')], X('mundar', '저쪽에서 불빛이 흔들립니다. 우리 쪽 사람들이 일부러 소리를 내고 있습니다. 지금입니다!')],
  ],
});
