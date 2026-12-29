import { G, P, R, X, come, fight, sail, startle, weaken } from './kit.js';

// 즉위 전 항전의 두 해석. 날짜와 선후는 미상이며 숲속의 매복은 완독 후 가상 재현이다.
// 숲의 싸움과 호수의 싸움은 바이욘과 반테아이 츠마르의 돋을새김에서, 자야슈리의 싸움은 프레아 칸 비문에서 떠올렸다.

// 바이욘 바깥 회랑에는 우거진 나무 사이로 두 나라 군사가 맞붙는 장면이 길게 새겨져 있다.
export const forestAmbush = fight('숲속의 매복', 'cham', `
  fff..fff..fff
  ff....f....ff
  f..f.....f..f
  ....f...f....
  ......f......
  .............
  ....f...f....
  f..f..f..f..f
  ff....f....ff
  fff..fff..fff`, {
  me: [['jayavarman', 1, 5], ['nripasimha', 2, 4]],
  foe: [['tavalSura', 11, 5, 4], ['chamRider', 10, 3, 2], ['cavalry', 8, 4], ['infantry', 7, 5], ['infantry', 7, 6], ['archer', 9, 6], ['horsearcher', 10, 7], ['spear', 6, 4], ['archer', 9, 2]],
  size: [5, 7], spots: [[2, 5], [2, 6], [1, 4], [1, 6], [3, 5], [0, 5]], choose: 'srindra tangCaptain jayakirti princeIn boatMaster indraLavo jayamangala',
  win: 'tavalSura',
  turns: [
    [1, [], R(null, '우거진 나무 사이로 창을 든 군사들이 줄지어 간다. 코끼리 위의 장수가 활을 당기고, 나무 뒤에서 참 군사가 나온다.'), G('말 탄 활잡이는 넓은 곳에서 무섭다. 숲으로 끌어들이면 말은 느려지고 활은 가지에 막힌다.')],
    [3, [come('horsearcher-1', 'cavalry-1')], X('tavalSura', '앙코르의 왕은 죽었다. 저 숲에 숨은 자는 누구냐?')],
    [4, [], X('nripasimha', '내 아버지는 왕자를 지키다 쓰러지셨다. 그 아들이 여기 있다!')],
    [6, [startle('cham'), weaken(0.86, 'tavalSura')], X(null, '숲을 아는 사람들이 나무 뒤에서 한꺼번에 일어섰다.')],
  ],
});

// 톤레사프 호수. 두 사원의 벽에 거의 같은 모습으로 새겨진 배 싸움이다.
export const tonleSap = sail('톤레사프의 배 싸움', 'cham', `
  .f.sssssssss..
  .ssssssssssss.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  .ssssssssssss.
  ff.sssssssss.f`, {
  me: [['jayavarman', 2, 4], ['boatMaster', 3, 5]],
  foe: [['chamAdmiral', 11, 4, 4], ['hookCaptain', 9, 5, 2], ['tavalVikranta', 10, 2, 1], ['kwaeseon', 7, 3], ['kwaeseon', 7, 6], ['kwaeseon', 8, 4], ['kwaeseon', 9, 7], ['kwaeseon', 10, 6], ['kwaeseon', 9, 2]],
  size: [5, 7], spots: [[2, 3], [2, 5], [3, 3], [2, 6], [1, 4], [3, 6]], choose: 'srindra princeIn jayakirti nripasimha tangCaptain jayamangala indraLavo',
  win: 'chamAdmiral',
  turns: [
    [1, [], R(null, '긴 배 옆구리에 노가 빽빽하게 나와 있다. 짧은 머리의 크메르 군사와 꽃 모양 투구를 쓴 참 군사가 창을 겨눈다.'), G('배 위에서는 물러설 곳이 없다. 두 척이 한 척을 끼고 싸워라. 저들의 갈고리에 걸리면 끌려가지 말고 먼저 올라타라.')],
    [3, [come('kwaeseon-1', 'kwaeseon-2')], X('boatMaster', '이 호수는 우기에 부풀고 건기에 줄어듭니다. 어디가 얕은지는 우리가 더 잘 압니다!')],
    [5, [], R(null, '배에서 떨어진 군사가 물에 잠기고, 악어와 큰 물고기가 그 사이를 헤엄친다.')],
    [7, [startle('cham'), weaken(0.86, 'chamAdmiral')], X('jayavarman', '저 배들이 타고 온 물길로 저들을 돌려보내라!')],
  ],
});

// 이긴 자리에 자야슈리라는 도시를 세웠다. 지금의 프레아 칸이다.
export const jayashri = fight('자야슈리의 싸움터', 'cham', `
  ff..rrr...ccc
  f...rrr..cccc
  ....rrr..cc..
  .............
  .............
  .............
  .............
  ....rrr..cc..
  f...rrr..cccc
  ff..rrr...ccc`, {
  me: [['jayavarman', 1, 5], ['srindra', 2, 4]],
  foe: [['jayaIndra', 11, 4, 5, 'hold'], ['tavalVira', 9, 5, 3], ['tavalVikranta', 9, 3, 2], ['elephant', 8, 4], ['spear', 7, 5], ['infantry', 7, 4], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['horsearcher', 8, 6], ['infantry', 8, 3], ['spear', 10, 5, 0, 'guard']],
  size: [6, 8], spots: [[2, 5], [1, 4], [1, 6], [2, 6], [3, 5], [3, 4], [1, 3]], choose: 'nripasimha princeIn jayakirti tangCaptain indraLavo jayamangala boatMaster',
  win: 'jayaIndra',
  turns: [
    [1, [], P(null, '피메아나카스 비문은 참파의 자야 인드라바르만을 캄부자로 쳐들어온 왕으로 그린다.'), G('왕궁 북쪽 벌판이다. 다리목이 셋뿐이니 한 곳으로 몰리지 마라. 저 코끼리가 나오면 활잡이가 맡아라.')],
    [3, [come('elephant-1', 'horsearcher-1')], X('jayaIndra', '네 나라에는 왕이 없다. 네가 무엇이기에 내 앞을 막느냐?'), X('jayavarman', '왕이 될 사람이 아니라, 이 땅에 남은 사람이다.')],
    [7, [startle('cham'), weaken(0.84, 'jayaIndra', 'tavalVira')], X('jayavarman', '다리 너머에 등불이 켜졌다. 어둠이 오기 전에 흩어진 사람들을 불러 모아라!')],
  ],
});
