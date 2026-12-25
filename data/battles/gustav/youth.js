import { D, F, G, NARVA, S, X, YOUTH, come, fight, startle, weaken } from './kit.js';

// 1611~1614년. 열여섯 살 왕자의 첫 싸움부터 러시아의 호숫가 요새까지

// 1611년 여름. 칼마르는 놓쳤지만 바다 건너 섬은 되찾았다.
export const oland = fight('섬 위의 성, 보리홀름', 'oldenburg', `
  sssss.....sss
  sss..ccccc..s
  ss...c...c..s
  ss..cc...cc..
  ss...c...c...
  sss..cc.cc..f
  sss.........f
  ss...f......f
  ss........f..
  sss..........
  ssss...f...s.`, {
  me: [['gustav', 6, 9], ['larssonGA', 4, 8]],
  foe: [['borgGA', 7, 2, 5], ['cavalry', 5, 6], ['cavalry', 9, 6], ['musket', 6, 4], ['musket', 8, 4], ['spear', 7, 5], ['archer', 5, 3, 0, 'guard'], ['cannon', 7, 3, 0, 'hold']],
  size: [4, 6], spots: [[5, 9], [7, 9], [8, 9], [5, 8], [7, 8]], choose: YOUTH,
  win: 'borgGA', names: { archer: '성벽의 석궁병' },
  turns: [
    [1, [], D(null, '1611년 여름, 덴마크 왕이 칼마르를 에워쌌다. 열여섯 살 왕자 구스타브가 군사를 데리고 달려갔지만 성은 넘어갔다. 왕자는 배를 돌려 바다 건너 욀란드 섬에 내렸다.'), G('칼마르는 늦었다. 그래도 빈손으로 집에 가면 아버지께서 밥을 안 주신다. 저 성이라도 되찾자.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('larssonGA', '왕자님, 저 말들은 덴마크에서 배를 타고 와서 아직 멀미를 합니다. 지금 가시지요!')],
    [5, [weaken(0.86, 'borgGA'), startle('oldenburg')], D(null, '왕자는 섬과 보리홀름 성을 차지했다. 한 해 전만 해도 그는 전쟁에 데려가 달라고 아버지를 조르던 소년이었다.')],
  ],
});

// 1611년. 붙잡힌 편지 한 장과 빌려 입은 옷 오백 벌.
export const christianopel = fight('덴마크 옷을 입은 오백 명', 'oldenburg', `
  ssssssssssss
  ss.cccccc.ss
  s..c....c..s
  s.cc.cc.cc.s
  s.c......c.s
  s.ccc..ccc.s
  sss.r..r.sss
  ....r..r....
  .f........f.
  ............
  ..f......f..`, {
  me: [['gustav', 5, 8], ['wrangelGA', 6, 8]],
  foe: [['kristGA', 5, 2, 5], ['musket', 4, 4], ['musket', 7, 4], ['spear', 5, 4, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['cavalry', 7, 2], ['archer', 3, 3, 0, 'hold'], ['cannon', 6, 2, 0, 'hold'], ['spear', 4, 2]],
  size: [4, 6], spots: [[5, 9], [6, 9], [4, 9], [7, 9], [5, 7]], choose: YOUTH,
  theme: 'night', win: 'kristGA', names: { archer: '성벽의 석궁병' },
  turns: [
    [1, [], F(null, '돌아오는 길에 왕자는 편지 한 통을 손에 넣었다. 국경 요새 크리스티아노펠의 덴마크 사령관이 제 왕에게 기병 오백 명을 보내 달라고 쓴 것이었다.'), D(null, '왕자는 스웨덴 병사 오백 명에게 덴마크 옷을 입히고 앞장서서 밤에 성문 앞에 섰다. 문이 활짝 열렸다.'), G('부탁하신 기병 오백 명입니다! …조금 스웨덴 말씨지만 신경 쓰지 마십시오.')],
    [3, [startle('oldenburg')], X('kristGA', '잠깐, 답장이 너무 빠르다 했다! 문 닫아! 문!')],
    [5, [weaken(0.86, 'kristGA')], F(null, '그날 밤 요새는 스웨덴 것이 되었다. 석 달 뒤 아버지가 세상을 떠나고, 왕자는 열일곱 살에 왕이 된다.')],
  ],
});

// 1612년 2월. 얼음이 깨진 호수.
export const vittsjo = fight('얼음 호수', 'oldenburg', `
  ff....f....ff
  f...........f
  ..rr...rrr...
  .rrrr..rrrrr.
  .rr.....rrrr.
  ..........rr.
  .rrr..r......
  .rrrrrrr..rr.
  ..rrr....rrr.
  f...........f
  ff...f...f.ff`, {
  me: [['gustav', 6, 5], ['larssonGA', 5, 4]],
  foe: [['iceGA', 6, 1, 4], ['cavalry', 4, 1], ['cavalry', 8, 1], ['cavalry', 12, 5], ['cavalry', 1, 5], ['musket', 4, 2], ['musket', 10, 1], ['spear', 6, 9], ['cavalry', 10, 9], ['musket', 2, 9]],
  size: [5, 7], spots: [[4, 5], [5, 5], [7, 5], [6, 4], [7, 4], [8, 5]], choose: YOUTH,
  theme: 'snow', win: { hold: 7 },
  turns: [
    [1, [], D(null, '1612년 2월, 스코네에서 돌아오던 젊은 왕의 군대를 비트셰 마을에서 덴마크군이 덮쳤다. 왕은 얼어붙은 호수 위에서 싸웠다.'), G('얼음이 두꺼운 데로만 다녀라. 어디가 두껍냐고? …방금 소리 난 데는 아니다!')],
    [3, [come('cavalry-3', 'cavalry-4', 'spear-1')], D(null, '말이 얼음을 밟고 미끄러졌다. 얼음이 깨지며 왕은 말과 함께 물에 빠졌다.'), X('larssonGA', '제 손을 잡으십시오! 말은 제가, 아니 폐하부터! 폐하, 고삐는 놓으셔도 됩니다!')],
    [5, [weaken(0.88, 'iceGA')], S(null, '시종 페르 바네르와 기병 토마스 라르손이 물에 잠기던 왕을 끌어냈다. 왕은 뒤에 라르손의 집안에 대대로 물려줄 땅을 내렸다.')],
  ],
});

// 1614년 9월. 호숫가의 러시아 요새와 편지 한 통.
export const gdov = fight('호숫가의 요새 그도프', 'muscovy', `
  sss.ccccccc..
  ss..c.....c.f
  ss..c.....c.f
  sss.cc...cc..
  ss...ccc.cc.f
  ss..rrr..rr..
  sss..........
  ss...f....f..
  s....c.c.c...
  ss...........
  sss..f...f...`, {
  me: [['gustav', 7, 9], ['evertGA', 5, 9]],
  foe: [['gdovGA', 7, 1, 5], ['streltsyGA', 8, 4, 3], ['musket', 6, 4, 0, 'guard'], ['musket', 5, 3, 0, 'guard'], ['spear', 7, 3], ['horsearcher', 4, 6], ['horsearcher', 10, 6], ['cannon', 6, 2, 0, 'hold'], ['spear', 8, 2]],
  size: [5, 7], spots: [[4, 9], [6, 9], [8, 9], [9, 9], [6, 10], [8, 10]], choose: NARVA,
  win: 'gdovGA', names: { musket: '러시아 총병', horsearcher: '카자크 기병' },
  turns: [
    [1, [], D(null, '1614년, 왕은 에스토니아에서 러시아로 건너가 페이푸스 호숫가의 요새 그도프를 에워쌌다. 스웨덴 사람들은 아우그두프라고 불렀다.'), X('evertGA', '폐하, 참호는 저희가 파겠습니다. 삽은 내려놓으시지요. …그걸 왜 더 꽉 쥐십니까.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('streltsyGA', '스웨덴 왕은 열아홉 살이라지? 우리 도끼가 그보다 나이가 많다!')],
    [6, [weaken(0.86, 'gdovGA', 'streltsyGA'), startle('muscovy')], G('성문이 흔들린다. 오늘 밤에는 편지를 쓸 수 있겠군. …누구한테 쓰는지는 묻지 마라.')],
  ],
});
