import { commentary } from '../../stories/lines.js';
import { A, G, J, X, come, fight, startle, weaken } from './kit.js';

// 기원전 317년 무렵, 인도에 남은 알렉산드로스의 총독들. 유스티누스는 찬드라굽타가 그들을 물리쳤다고만 적었다. 싸움터는 각색이다.
// 기원전 305년 무렵, 인더스강을 건너온 셀레우코스. 아피아노스는 전쟁이 있었고 화해했다고만 적었다.
// 두 군대가 정말 크게 부딪쳤는지, 누가 이겼는지는 기록이 없다. 전투는 화해의 조건을 보고 지은 각색이다.

// 인도에 남은 마지막 총독의 요새
export const lastSatrap = fight('마지막 총독', 'macedon', `
  ff......ccccc
  f.......ccccc
  ....f...ccccc
  ........ccccc
  ........c....
  ........ccccc
  ...f....ccccc
  f.......ccccc
  ff...f..ccccc`, {
  build: 'classic',
  me: [['chandragupta', 2, 4], ['chanakya', 1, 4]],
  foe: [['eudemosI', 11, 4, 3, 'hold'], ['peithonI', 9, 3, 2, 'guard'], ['spear', 8, 4, 1, 'guard'], ['spear', 8, 2, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['archer', 9, 5, 0, 'hold'], ['cavalry', 7, 1], ['cavalry', 7, 7]],
  size: [5, 7], spots: [[3, 3], [3, 5], [4, 4], [2, 2], [2, 6]], choose: 'rakshasa hunterC simhabala bhadrabhata womanGuard jivasiddhi purushadatta rohitaksha weaverChief pushyagupta vijayavarman dingarata rajasena balagupta',
  win: 'eudemosI',
  turns: [
    [1, [], J(null, '인도는 알렉산드로스가 죽은 뒤, 목에서 멍에를 벗어 던지듯 총독들을 물리쳤다. 그 자유를 이끈 사람이 산드로코토스, 곧 찬드라굽타였다.'), X('eudemosI', '우리는 신과 같은 분의 군대다. 코끼리를 탄 도둑의 왕에게 성을 내줄 것 같으냐!'), G('성벽 위의 적은 단단하다. 활로 창병을 줄이고, 기병은 코끼리로 받아 내라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('peithonI', '왕께서 돌아가신 뒤로 편지가 오지 않는다. 우리를 잊은 것이다.')],
    [6, [come('peithonI', 'spear-1')], X('chandragupta', '도둑이라 불러도 좋다. 그대는 손님으로 부른 포로스왕을 속여 죽이고 코끼리를 빼앗지 않았는가.')],
    [8, [weaken(0.88, 'eudemosI', 'peithonI')], X('eudemosI', '서쪽에서 장군들이 서로 싸운다지……. 나도 그리로 가야겠다. 코끼리를 챙겨라!')],
  ],
});

// 인더스강 나루를 건너온 선발대
export const indusFord = fight('인더스강을 건너온 군대', 'seleucid', `
  f....rr....f..
  .....rr.......
  .........f....
  .....rr.......
  .f...rr.....f.
  .....rr.......
  .........f....
  .....rr.......
  .....rr.......
  ff...rr...f..f`, {
  theme: 'sand',
  me: [['chandragupta', 12, 5], ['rakshasa', 11, 6]],
  foe: [['patroklesI', 2, 5, 3, 'hold'], ['bactrianChief', 3, 2, 2], ['sibyrtios', 3, 6, 2, 'guard'], ['horsearcher', 4, 3], ['cavalry', 7, 2], ['cavalry', 7, 6], ['spear', 4, 2, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['archer', 2, 4, 0, 'guard']],
  size: [6, 8], spots: [[11, 4], [10, 5], [11, 2], [10, 3], [12, 7], [10, 7]], choose: 'chanakya bhadrabhata hunterC simhabala womanGuard purushadatta jivasiddhi pushyagupta rohitaksha weaverChief vijayavarman dingarata',
  win: 'patroklesI',
  turns: [
    [1, [], A(null, '셀레우코스가 인더스강을 건너, 그 강가에 사는 인도 사람들의 왕 안드로코토스와 전쟁을 벌였다.'), X('patroklesI', '알렉산드로스께서 건너신 강이다. 저쪽도 이 나루를 지켜보고 있을 것이다.'), G('코끼리는 깊은 물에 들어가지 못한다. 위아래 두 여울목으로 건너가 나루의 장수를 물리쳐라.')],
    [3, [come('horsearcher-1', 'bactrianChief')], X('rakshasa', '예전에는 폐하께 이 칼을 겨누었지요. 오늘은 방향이 마음에 듭니다.')],
    [6, [come('sibyrtios', 'spear-1', 'spear-2')], X('sibyrtios', '장군, 저 강 건너가 온통 코끼리입니다. 언덕인 줄 알았는데 걸어오고 있습니다!')],
    [9, [weaken(0.88, 'patroklesI', 'bactrianChief')], X('patroklesI', '왕께 알려라. 나루를 지키는 저들은 갠지스강에서 온 임금의 깃발을 들었다.')],
  ],
});

// 셀레우코스와 마주 선 마지막 싸움
export const twoKings = fight('두 왕의 벌판', 'seleucid', `
  ff.....f....ff
  f............f
  ..............
  ....f....f....
  ..............
  ..............
  ....f....f....
  ..............
  f............f
  ff....f.....ff`, {
  theme: 'sand',
  me: [['chandragupta', 1, 4], ['chanakya', 1, 5]],
  foe: [['seleukos', 12, 5, 4, 'hold'], ['antiochosP', 11, 2, 2], ['bactrianChief', 11, 8, 2], ['sibyrtios', 10, 5, 1, 'guard'], ['spear', 9, 4], ['spear', 9, 6], ['cavalry', 10, 1], ['cavalry', 10, 9], ['horsearcher', 10, 3], ['archer', 12, 4, 0, 'guard']],
  size: [6, 8], spots: [[2, 3], [2, 5], [3, 4], [1, 3], [2, 7], [1, 6]], choose: 'rakshasa bhadrabhata womanGuard hunterC simhabala purushadatta jivasiddhi pushyagupta rohitaksha weaverChief vijayavarman balagupta',
  win: 'seleukos',
  turns: [
    [1, [], commentary('아피아노스 시리아 전쟁 55', null, '셀레우코스와 찬드라굽타의 전쟁을 한 전장으로 옮겼다. 대결 장소와 두 왕의 전술은 전해지지 않는다.'), X('seleukos', '히다스페스강에서도 코끼리와 싸웠다. 그런데 이번에는 저들이 우리 긴 창을 기다리고 있군.'), G('긴 창 부대가 가운데를 막고 기병이 양옆을 돈다. 코끼리로 기병을 막고 가운데는 활로 줄여라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'antiochosP')], X('antiochosP', '아버지, 말들이 코끼리 앞으로 가려 하지 않습니다!')],
    [6, [startle('seleucid')], J(null, '셀레우코스가 뒷날의 큰 나라를 다지던 때, 찬드라굽타는 이미 인도의 임자였다.')],
    [9, [weaken(0.88, 'seleukos', 'sibyrtios')], X('chandragupta', '셀레우코스여, 서쪽에 더 큰 적이 있다고 들었소. 우리가 여기서 서로를 다 쓰러뜨리면 누가 기뻐하겠소?')],
  ],
});
