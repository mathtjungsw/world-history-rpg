import { A, G, S, X, Y, come, fight, startle, weaken } from './kit.js';

// 1398년부터 1399년까지. 힌두쿠시의 눈 산을 넘어 갠지스까지. 책은 상대를 ‘믿지 않는 자들’이라 부르지만 여기서는 저마다의 이름으로 적는다.

// 1398년 여름. 카토르의 눈 산
export const katorSnow = fight('카토르의 눈 산', 'tribe', `
  mmm...f.mmmmmm
  mm......m..mmm
  m...rr.....mmm
  ....r...m...mm
  ...rr.......mm
  ...r....m...mm
  ...r.......mmm
  m..rr...m..mmm
  mm..r..f..mmmm
  mmm.r...mmmmmm`, {
  theme: 'snow',
  me: [['timur', 1, 5], ['shahMalikT', 2, 4]],
  foe: [['odashuh', 10, 4, 7, 'guard'], ['infantry', 6, 3, 0, 'advance'], ['infantry', 6, 6, 0, 'advance'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 4], ['infantry', 9, 2], ['infantry', 9, 6], ['archer', 9, 3, 0, 'guard'], ['spear', 11, 4, 0, 'guard']],
  size: [6, 8], spots: [[1, 4], [2, 5], [1, 6], [1, 3], [2, 6], [0, 4]], choose: 'mubashirB nuruddinT sulaymanShahT allahdadT aqbughaC barakaS tollun fazlullahT jahanshahB',
  win: 'odashuh', bonus: 14,
  turns: [
    [1, [], Y(null, '1398년 6월. 말은 눈에 미끄러져 떨어졌고, 사람들은 밧줄을 타고 내려왔다. 산 아래에 이르니 카토르 사람들은 강 건너 높은 산으로 옮겨 간 뒤였다.'), G('shahMalikT')('길이 좁아 말은 쓸모가 없습니다. 걸어서 강을 건너고, 바위를 하나씩 빼앗으며 올라갑시다.')],
    [4, [come('infantry-3', 'infantry-4', 'infantry-5')], Y(null, '군사 열네 명이 산꼭대기에서 떨어져 죽었다. 무바시르와 다른 장수들이 저마다 다른 길로 올라갔다.')],
    [7, [weaken(0.86, 'odashuh')], Y(null, '싸움이 사흘 밤낮 이어졌다. 이렇게 끈질긴 상대는 처음이었다고 한다.')],
    [10, [weaken(0.84, 'odashuh'), startle('tribe')], X('odashuh', '우리 산에는 빼앗을 금도 없다. 너희는 무엇을 찾아 이 눈 속까지 왔느냐?')],
  ],
});

// 1398년 11월. 사막 가운데의 성
export const bhatnirWalls = fight('바트니르, 사막의 성', 'india', `
  ..f....ccccccc
  .......c.....c
  ...f...c.....c
  .......c.....c
  .............c
  .............c
  .......c.....c
  ...rr..c.....c
  ..rrr..c.....c
  ..rr...ccccccc`, {
  theme: 'sand', name: '바트니르', names: { infantry: '라지푸트 보병', cavalry: '라지푸트 기병', archer: '바트니르 궁병', spear: '성문의 창병' },
  me: [['timur', 1, 4], ['sulaymanShahT', 4, 5]],
  foe: [['dulchand', 10, 4, 7, 'guard'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 6], ['cavalry', 9, 4], ['cavalry', 9, 5], ['infantry', 11, 5]],
  size: [6, 8], spots: [[2, 4], [3, 4], [2, 5], [3, 5], [2, 3], [3, 3]], choose: 'nuruddinT allahdadT khalilSultanT shahMalikT barakaS mubashirB jahanshahB tollun fazlullahT',
  win: 'dulchand', bonus: 13,
  turns: [
    [1, [], Y(null, '1398년 11월. 달빛에 하룻밤을 달려 사막을 건넜다. 물은 성문 앞 큰 못에만 있었다. 가까운 도시 사람들이 이 성으로 피해 와 있었다.'), G('sulaymanShahT')('못부터 차지했으니 급한 쪽은 저들입니다. 성문 앞에 나온 성주를 노리겠습니다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], Y(null, '성주 라이 둘 찬드가 성문 앞에서 버티다가, 하루만 시간을 달라고 했다. 이튿날 그는 나오지 않았다.')],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'dulchand')], Y(null, '벽 밑을 파는 소리가 커지자 사람들이 탑 위에 올라 살려 달라고 외쳤다.')],
    [9, [weaken(0.86, 'dulchand'), startle('india')], X('dulchand', '이 성은 바깥 군대를 본 적이 없었소. 사막이 우리를 지켜 줄 줄 알았소.')],
  ],
});

// 1398년 12월 17일. 델리 앞의 들판
export const delhiElephants = fight('델리의 코끼리', 'india', `
  .f........cccc
  .........fc..c
  ..f.......c...
  ..............
  .......f......
  ..............
  ..f.......c...
  .........fc..c
  .f........cccc
  ......f.......`, {
  me: [['timur', 1, 4], ['pirMuhammadJ', 3, 2]],
  foe: [['malluK', 10, 4, 8, 'guard'], ['mahmudTq', 12, 4, 6, 'guard'], ['taghiK', 8, 1, 4], ['elephant', 7, 3, 0, 'advance'], ['elephant', 7, 5, 0, 'advance'], ['elephant', 8, 6, 0, 'advance'], ['infantry', 8, 2], ['infantry', 8, 7], ['cavalry', 9, 3], ['cavalry', 9, 5], ['archer', 9, 4]],
  size: [7, 9], spots: [[2, 4], [2, 3], [2, 5], [3, 4], [3, 6], [1, 3], [1, 5]], choose: 'khalilSultanT nuruddinT shahMalikT allahdadT sulaymanShahT husaynG barakaS mubashirB jahanshahB fazlullahT tollun',
  win: 'malluK', bonus: 14,
  turns: [
    [1, [], Y(null, '코끼리를 본 적 없는 군사들은 겁에 질렸다. 싸울 자리를 묻자 학자들은 “여자들 곁에 있고 싶습니다” 하고 답했다. 티무르는 도랑을 파고, 세 갈래 쇠못을 만들게 했다.'), G('pirMuhammadJ')('코끼리는 화살에 약하고, 놀라면 제 편을 밟습니다. 코와 다리를 노리고, 타고 있는 사람을 떨어뜨리십시오.')],
    [3, [weaken(0.84, 'elephant-1', 'elephant-2', 'elephant-3')], A(null, '그는 밤에 쇠못을 뿌려 두고 달아나는 척했다. 또 낙타 등에 마른 풀을 싣고 불을 붙여 코끼리 앞으로 몰았다고도 한다.'), S(null, '낙타가 울부짖고 불이 다가오자 코끼리들이 돌아서서 달아났다. 아무도 붙잡을 수 없었다.')],
    [6, [come('taghiK', 'infantry-1', 'infantry-2'), startle('india')], Y(null, '놀란 코끼리들이 제 편의 줄로 뛰어들었다. 창으로 등 위의 사람을 떨어뜨리고, 칼로 코를 베었다.')],
    [9, [weaken(0.84, 'malluK')], Y(null, '열다섯 살의 손자 할릴이 코끼리 한 마리를 밧줄로 묶어, 밭 가는 소처럼 앞세우고 할아버지에게 왔다.')],
  ],
});

// 1399년 1월. 갠지스강, 하루에 세 번
export const gangesDay = fight('갠지스, 하루 세 번', 'india', `
  mm.....rr...mm
  m.....rr.....m
  ......r....f..
  .....rr.......
  .....r........
  .....r........
  .....rr....f..
  ......r.....ff
  f.....rr...fff
  ff.....r..mmmm`, {
  name: '갠지스의 사람들', names: { infantry: '강가의 보병', cavalry: '강가의 기병', archer: '배 위의 활잡이', spear: '강가의 창병' },
  me: [['timur', 1, 4], ['allahdadT', 3, 5]],
  foe: [['mubarakKh', 11, 4, 5], ['malikShaykha', 12, 3, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['infantry', 10, 3], ['infantry', 10, 5], ['spear', 10, 4, 0, 'guard'], ['cavalry', 12, 5]],
  size: [6, 8], spots: [[3, 4], [2, 5], [3, 3], [2, 3], [3, 6], [2, 6]], choose: 'pirMuhammadJ nuruddinT shahMalikT khalilSultanT sulaymanShahT jahanshahB barakaS fazlullahT mubashirB tollun',
  win: 'mubarakKh malikShaykha', bonus: 14,
  turns: [
    [1, [], Y(null, '1399년 1월. 티무르는 팔이 부어 앓고 있었다. 그런데 배 마흔여덟 척이 강을 내려온다는 말에 말을 찾았다. 군사들은 말을 탄 채 물에 뛰어들었다.'), G('allahdadT')('얕은 곳을 찾았습니다. 배에서 쏘는 자들을 걷어내고 건너면, 건너편에 무바라크 칸의 만 명이 있습니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], Y(null, '강을 건너니 이쪽은 천 명뿐이었다. 그때 다른 길로 갔던 기병 오백이 꼭 맞추어 나타났다. 적은 이들을 큰 군대의 앞줄로 알고 흔들렸다.')],
    [7, [come('malikShaykha', 'cavalry-3', 'infantry-1', 'infantry-2'), weaken(0.86, 'mubarakKh')], Y(null, '곁에 백 명만 남았을 때 말리크 셰이하가 덤벼들었다. 우리 편이라고 잘못 외친 병사 때문에 티무르가 등을 보였다가, 돌아서서 그를 쏘았다.')],
    [10, [weaken(0.84, 'malikShaykha'), startle('india')], Y('timur', '피르 무함마드와 술레이만 샤가 지금 온다면 얼마나 좋을까. 하지만 사흘 전에 멀리 보냈으니 그럴 수는 없겠지.')],
  ],
});
