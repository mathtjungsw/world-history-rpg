import { A, G, X, Y, come, fight, startle, weaken } from './kit.js';

// 1391년부터 1395년까지. 토크타미시와 샤 만수르

// 1391년 6월. 볼가 근처 쿤두즈차
export const kunduzcha = fight('쿤두즈차, 일곱 부대', 'jochi', `
  ..f........f..
  ..............
  ........f.....
  ...f..........
  ..............
  ..............
  ........f.....
  ..f...........
  ..........f...
  .f............`, {
  me: [['timur', 2, 4], ['umarShaykhT', 4, 7], ['barakaS', 1, 5]],
  foe: [['toqtamysh', 11, 4, 7], ['bekYaruq', 8, 3, 3], ['cavalry', 7, 2, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['horsearcher', 8, 5, 0, 'advance'], ['horsearcher', 9, 1], ['horsearcher', 9, 8], ['cavalry', 10, 3], ['cavalry', 10, 5], ['spear', 12, 5, 0, 'guard']],
  size: [7, 9], spots: [[3, 4], [3, 3], [3, 5], [2, 3], [2, 5], [4, 2], [1, 4]], choose: 'sayfuddinT muhammadSultanT miranshahT osmanAbbas shaykhAliB shahMalikT sulaymanShahT sarayMulk tollun',
  win: 'toqtamysh', bonus: 14,
  turns: [
    [1, [], Y(null, '1391년. 다섯 달을 걸어 북쪽 끝에 이르렀다. 엿새 내린 비가 그치자 티무르는 군대를 일곱으로 나누었다. 그리고 적이 보는 앞에서 말에서 내려 천막을 치게 했다.'), G('umarShaykhT')('저렇게 태평하면 토크타미시도 당황할 겁니다. 저는 왼쪽을 맡겠습니다. 적이 뒤로 돌아 들어오지 못하게 하십시오.')],
    [3, [weaken(0.88, 'bekYaruq', 'cavalry-1')], Y('barakaS', '(흙을 한 줌 집어 적을 향해 뿌리며) 너희 얼굴은 패배의 부끄러움으로 검어질 것이다. 티무르여, 가고 싶은 곳으로 가십시오. 이길 것입니다.')],
    [6, [come('toqtamysh', 'cavalry-3', 'cavalry-4', 'horsearcher-2')], Y(null, '토크타미시가 셀두즈 부대를 뚫고 티무르의 군대 뒤에 줄을 세웠다. 우마르 셰이흐가 방패를 앞세우고 막아섰다.')],
    [9, [weaken(0.84, 'toqtamysh'), startle('jochi')], Y(null, '쫓아가던 티무르가 되돌아왔다. 황제의 깃발을 본 토크타미시는 나라를 버리고 말머리를 돌렸다.')],
  ],
});

// 1393년 5월. 하얀 성
export const whiteCastle = fight('하얀 성', 'iran', `
  mmmm....mmmmmm
  mm...f..mcccmm
  m......mmc..cm
  .......m....cm
  ............cm
  .......m....cm
  m......mmc..cm
  mm..f...mcccmm
  mmm.....mmmmmm
  mmmm..f..mmmmm`, {
  name: '하얀 성', names: { infantry: '하얀 성 수비병', archer: '돌을 던지는 병사', spear: '길목의 창병' },
  me: [['timur', 1, 4], ['aqbughaC', 5, 3]],
  foe: [['saadatW', 11, 4, 7, 'guard'], ['spear', 8, 4, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 9, 4], ['archer', 10, 3, 0, 'guard'], ['infantry', 10, 5]],
  size: [6, 8], spots: [[2, 4], [3, 4], [2, 3], [2, 5], [3, 5], [4, 4]], choose: 'muhammadSultanT pirMuhammadJ shahrukhT barakaS mubashirB osmanAbbas sulaymanShahT sarayMulk tollun shahMalikT',
  win: 'saadatW', bonus: 13,
  turns: [
    [1, [], Y(null, '1393년 봄. 길 하나로만 오르는 바위산 위의 성이었다. 세 사람이면 십만 명을 막는다는 곳이다. 성 위에 밭과 샘이 있어 굶길 수도 없었다.'), G('aqbughaC')('저는 말 한 필이 전 재산인 사람입니다. 잃을 게 없으니 저 바위를 올라가 보겠습니다. 그동안 길목을 두드려 주십시오.')],
    [3, [come('infantry-1', 'infantry-2')], Y(null, '종일 돌과 화살이 떨어졌다. 밤이 되자 군사들은 저마다 서 있던 바위에서 그대로 잤다.')],
    [6, [startle('iran'), weaken(0.84, 'saadatW', 'archer-1', 'archer-2', 'archer-3')], Y('aqbughaC', '(아무도 오를 수 없다던 바위 꼭대기에서) 티무르가 이겼다! 적은 무너졌다!')],
    [9, [weaken(0.86, 'saadatW')], Y(null, '이 바위 위에 사람이 설 줄은 몰랐던 수비병들이 싸움을 멈추었다. 그 사이 다른 군사들이 문 앞에 깃발을 세웠다.')],
  ],
});

// 1393년 5월. 시라즈 앞, 파틸라
export const shahMansurCharge = fight('시라즈, 투구를 친 칼', 'iran', `
  .....f....ccc.
  ..........c...
  ..f......f....
  ..............
  ..............
  ..............
  ..f......f....
  ..........c...
  .....f....ccc.
  ..............`, {
  name: '샤 만수르', names: { cavalry: '비단 마갑의 기병', horsearcher: '시라즈 기마 궁수', archer: '시라즈 궁병' },
  me: [['timur', 2, 4], ['shahrukhT', 3, 6]],
  foe: [['shahMansur', 8, 4, 8, 'advance'], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['cavalry', 8, 2, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['cavalry', 9, 4, 0, 'advance'], ['horsearcher', 9, 3], ['horsearcher', 9, 5], ['archer', 11, 4]],
  size: [6, 8], spots: [[3, 4], [3, 3], [3, 5], [2, 3], [2, 5], [1, 4]], choose: 'muhammadSultanT pirMuhammadJ osmanAbbas barakaS mubashirB aqbughaC shahMalikT sulaymanShahT sarayMulk tollun',
  win: 'shahMansur', bonus: 11,
  turns: [
    [1, [], Y(null, '1393년. 샤 만수르가 삼사천 기병을 이끌고 삼만 명의 한가운데로 뛰어들었다. 금요일 기도 시간이었다.'), G('shahrukhT')('저 사람은 곧장 아버지께 옵니다! 줄이 뚫려도 흩어지지 말고 둘레를 좁히십시오.')],
    [3, [], Y(null, '창을 맡은 사람까지 달아나 티무르는 빈손이었다. 곁에는 열네댓 명뿐이었다. 샤 만수르의 칼이 투구를 두 번 내리쳤다. 티무르는 바위처럼 움직이지 않았다.')],
    [5, [weaken(0.84, 'shahMansur'), startle('iran')], Y(null, '한 사람이 방패를 들어 티무르의 머리를 가리고, 한 사람이 앞을 막다가 손을 베였다. 열일곱 살의 샤루흐가 흩어진 군사를 다시 모았다.')],
    [8, [weaken(0.84, 'shahMansur')], A('shahMansur', '(상처투성이로 숨어) 나는 샤 만수르다. 이 보석을 받고 나를 못 본 것으로 해 다오.')],
  ],
});

// 1393년 11월~12월. 티그리스 강가의 바위
export const tikritRock = fight('티크리트, 붉은 줄', 'iran', `
  rrr....ccccccc
  ..rr...cm...mc
  ...r...c.....c
  ...rr..m.....c
  ....r........c
  .............c
  ....r..m.....c
  ...rr..c.....c
  ...r...cm...mc
  ..rr...ccccccc`, {
  theme: 'sand', name: '티크리트', names: { infantry: '성안의 도적', archer: '벽 위의 궁수', spear: '성문의 창병' },
  me: [['timur', 2, 5], ['shahMalikT', 5, 5]],
  foe: [['hasanTk', 11, 5, 7, 'guard'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['infantry', 9, 3], ['archer', 9, 6, 0, 'guard'], ['infantry', 10, 5]],
  size: [6, 8], spots: [[5, 4], [5, 6], [6, 4], [6, 5], [6, 3], [5, 3]], choose: 'shahrukhT muhammadSultanT barakaS mubashirB aqbughaC sulaymanShahT miranshahT tollun sarayMulk fazlullahT',
  win: 'hasanTk', bonus: 13,
  turns: [
    [1, [], Y(null, '1393년 겨울. 지나가는 상인을 털고 목숨까지 빼앗던 바위 위의 성이었다. 티무르는 성벽을 붉은 줄로 나누고, 부대마다 팔 자리를 글로 적어 주었다.'), G('shahMalikT')('칠만 이천 명이 한꺼번에 벽 밑을 파고 있습니다. 파는 사람들에게 성에서 나온 자들이 붙지 못하게 해 주십시오.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], Y(null, '성주 하산이 어머니를 보내 용서를 빌었다. 티무르는 어머니를 정중히 맞았으나, 아들이 직접 나와야 한다고 했다. 하산은 나오지 않았다.')],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'spear-1', 'spear-2')], Y(null, '벽 밑에 판 굴에 불을 놓자 벽과 탑이 주저앉았다.')],
    [9, [weaken(0.84, 'hasanTk'), startle('iran')], X('hasanTk', '여기는 임금 백 명이 헛걸음한 바위다. 백한 번째는… 달랐구나.')],
  ],
});

// 1395년 4월. 테레크강
export const terekRiver = fight('테레크강, 부러진 창', 'jochi', `
  ....f......rr.
  .........f..r.
  ..f.........r.
  ............rr
  .............r
  ..............
  ..f.....f....r
  ............rr
  ....f.......r.
  ...........rr.`, {
  me: [['timur', 3, 5], ['nuruddinT', 4, 5]],
  foe: [['toqtamysh', 11, 5, 8], ['aqtau', 7, 6, 4, 'advance'], ['yaghlibi', 8, 2, 4], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['horsearcher', 8, 7, 0, 'advance'], ['horsearcher', 8, 3], ['cavalry', 9, 1], ['cavalry', 10, 4], ['cavalry', 10, 6], ['horsearcher', 11, 3]],
  size: [7, 9], spots: [[2, 5], [2, 4], [3, 4], [3, 6], [4, 2], [2, 6], [4, 7]], choose: 'osmanAbbas sayfuddinT muhammadSultanT jahanshahB rustamT allahdadT barakaS shahMalikT sulaymanShahT sarayMulk fazlullahT tollun',
  win: 'toqtamysh', bonus: 14,
  turns: [
    [1, [], Y(null, '1395년 4월. 아들처럼 키운 토크타미시와 두 번째로 마주 섰다. 티무르는 스물일곱 부대를 곁에 두고, 무너지는 쪽으로 달려가기로 했다.'), G('nuruddinT')('제 옆을 떠나지 마십시오. 저들이 수레 사이로 들어오면 저희 쉰 명이 내려서 막겠습니다.')],
    [3, [come('yaghlibi', 'horsearcher-2')], Y(null, '달아나던 적이 돌아서자 앞선 부대가 뒤엉켰다. 티무르의 화살은 다 떨어지고, 짧은 창은 부러지고, 칼만 남았다. 적이 그를 에워쌌다.')],
    [5, [weaken(0.86, 'aqtau', 'cavalry-1', 'cavalry-2')], Y(null, '누레딘이 말에서 내려 쉰 명과 함께 화살로 막아섰다. 세 사람이 적의 수레 세 대를 빼앗아 주인 앞에 벽을 만들었다.')],
    [7, [come('toqtamysh', 'cavalry-3', 'cavalry-4', 'cavalry-5')], X('yaghlibi', '오스만은 어디 있느냐! 싸움터가 곧 만날 자리다. 나와라!')],
    [10, [weaken(0.84, 'toqtamysh'), startle('jochi')], Y(null, '칼이 부러진 두 장수는 서로의 멱살을 잡고 단검으로 싸웠다. 오스만이 이겼다. 토크타미시가 또다시 달아났다.')],
  ],
});
