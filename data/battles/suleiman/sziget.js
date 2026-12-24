import { G, M, X, come, fight, startle, weaken } from './kit.js';

// 1566년 8월. 일흔을 넘긴 술탄의 마지막 원정, 시게트바르

// 옛 도시와 새 도시를 차례로 빼앗는다.
export const twoTowns = fight('시게트바르의 두 도시', 'hungary', `
  .f..rrrrrr..rr
  ...rr.cc.r.rrr
  ..rr..cc..r.rr
  ..r...........
  ......cc..c..r
  ......cc..c..r
  ..r...........
  ..rr..cc..r.rr
  ...rr.cc.r.rrr
  .f..rrrrrr..rr`, {
  names: { infantry: '크로아티아 보병', musket: '시게트의 총병', cavalry: '후사르 기병' }, name: '시게트 수비대',
  me: [['suleiman', 0, 4], ['sokolluM', 2, 4]],
  foe: [['patacicP', 8, 4, 6, 'guard'], ['alapicG', 11, 5, 7, 'guard'], ['infantry', 6, 3], ['infantry', 6, 6], ['musket', 6, 4, 0, 'guard'], ['musket', 6, 5, 0, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['infantry', 10, 3], ['infantry', 10, 6], ['cannon', 12, 4, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [1, 5], [2, 5], [0, 5], [3, 3], [3, 6]], choose: 'ilyasY portukA semsiA zalM feridunB kaysuniB orhanT',
  win: 'patacicP alapicG', bonus: 13,
  turns: [
    [1, [], M(null, '1566년 8월 5일. 술레이만이 늪 너머의 언덕에 모습을 보이자 성에서 큰 대포 한 발이 울렸다. 즈리니 미클로시의 인사였다.'), G('sokolluM')('성으로 가는 길은 옛 도시와 새 도시를 지나야만 합니다. 여름이 가물어 늪이 얕은 것이 다행입니다.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('patacicP', '백작께서 우리와 함께 맹세하셨다. 한 사람도 이 도시를 두고 달아나지 않는다!')],
    [7, [startle('hungary')], M(null, '두 주일의 싸움 끝에 8월 19일까지 옛 도시와 새 도시가 모두 넘어갔다. 살아남은 사람들은 물로 둘러싸인 성으로 들어갔다.')],
    [10, [weaken(0.84, 'patacicP', 'alapicG')], X('alapicG', '다리를 끊어라! 뒤에 남은 사람은… 하느님께 맡긴다.')],
  ],
});

// 8월 29일의 둑길. 술레이만이 살아서 본 마지막 큰 싸움이다.
export const causeway = fight('늪을 건너는 둑길', 'hungary', `
  .f.rrrrrrrrrr.
  ..rrrrrrccccr.
  .frrrrrcc..ccr
  ..rrrrrc....cr
  ............cr
  ............cr
  ..rrrrrc....cr
  .frrrrrcc..ccr
  ..rrrrrrccccr.
  .f.rrrrrrrrrr.`, {
  names: { infantry: '크로아티아 보병', musket: '시게트의 총병', spear: '성문의 창병' }, name: '시게트 수비대',
  me: [['suleiman', 0, 4], ['sokolluM', 1, 4], ['ilyasY', 1, 5]],
  foe: [['zrinyi', 10, 4, 8, 'guard'], ['juranicL', 8, 5, 6, 'guard'], ['alapicG', 9, 6, 6], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['musket', 8, 2, 0, 'guard'], ['musket', 8, 7, 0, 'guard'], ['infantry', 8, 3], ['cannon', 10, 5, 0, 'hold'], ['cannon', 9, 3, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [2, 5], [0, 5], [1, 3], [1, 6], [0, 3]], choose: 'portukA semsiA zalM feridunB kaysuniB orhanT',
  win: { reach: [[9, 4], [9, 5], [10, 3], [10, 6]], to: '성 안마당' }, bonus: 15,
  turns: [
    [1, [], M(null, '8월 29일. 베오그라드와 모하치와 부다에서 이긴 날이었다. 술레이만은 이날이라면 반드시 이긴다고 믿었다. 늪 위에 흙과 나무로 둑길이 놓였다.'), G('sokolluM')('파디샤, 가마에서 내리지 마십시오… 아닙니다. 저희가 길을 열겠습니다. 성 안마당까지입니다.')],
    [4, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('zrinyi', '술탄께서 몸소 오셨다니 영광이오. 문은 열어 드릴 수 없으니 벽을 보고 가시오.')],
    [8, [startle('hungary'), come('alapicG', 'infantry-3')], X('ilyasY', '열여덟 살에 베오그라드의 벽을 올랐는데, 예순셋에 또 벽이군. 파디샤도 나도 늙을 줄을 몰라.')],
    [11, [weaken(0.84, 'zrinyi', 'juranicL', 'alapicG')], M(null, '돌격은 끝내 되밀렸다. 이레 뒤 큰 보루 밑의 지뢰가 터지고 바람이 불길을 성안으로 몰았지만, 그 불을 술레이만이 보았는지는 알 수 없다.')],
  ],
});
