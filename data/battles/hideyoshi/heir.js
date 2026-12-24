import { F, G, S, T, X, come, fight, startle, weaken } from './kit.js';

// 1582년 6월부터 1583년 4월까지. 야마자키에서 기타노쇼까지

const ours = '하시바';

// 1582년 6월 13일 오후. 덴노산 기슭
export const yamazaki = fight('야마자키, 덴노산 기슭', 'akechi', `
  mmmmff....f...
  mmmmf.........
  mmmff...f.....
  mmmf....f.....
  mmff....f..f..
  mf......f.....
  .......ff.....
  ...f....f...f.
  .......ff.....
  ..f.....f.....`, {
  ours,
  me: [['hashiba', 2, 7], ['takayama', 5, 5], ['nakagawa', 5, 3]],
  foe: [['saitoK', 11, 5, 5], ['iseS', 10, 2, 4], ['cavalry', 9, 1], ['cavalry', 9, 6], ['infantry', 7, 2], ['infantry', 7, 5], ['spear', 9, 3], ['spear', 9, 4], ['musket', 10, 4], ['musket', 10, 6], ['archer', 11, 3], ['infantry', 7, 8], ['spear', 10, 8]],
  size: [6, 8], spots: [[4, 4], [4, 6], [3, 6], [4, 7], [3, 8]], choose: 'hori hidenaga kanbei hachisuka ikeda niwa kiyomasaK fukushimaM horioY nobutaka',
  win: 'saitoK iseS', bonus: 12,
  turns: [
    [1, [], T(null, '1582년 6월 13일, 비. 히데요시의 군사가 열흘 만에 빗추에서 야마자키까지 왔다. 산과 강 사이의 좁은 길목이었다. 오후 네 시쯤, 아케치의 군사가 산기슭의 나카가와에게 달려들었다.'), G('takayama')('습지에 발이 빠지면 끝입니다. 마을 앞의 마른땅에서 버티십시오. 제 군사가 문을 열고 먼저 나가겠습니다.')],
    [4, [come('musket-1', 'archer-1')], X('nakagawa', '산을 내주지 마라! 여기서 내려다보면 저쪽 진이 손바닥이다!')],
    [6, [], F(null, '선교사 프로이스는 이 싸움을 이긴 것이 다카야마 우콘과 그 곁의 사람들이고, 히데요시는 조금 뒤처져 있었다고 적었다. 히데요시의 편지는 다르게 말한다.')],
    [8, [startle('akechi')], X(null, '호리의 군사가 뒤를 받치자 밀리던 앞줄이 다시 일어섰다.')],
  ],
});

// 1582년 6월 13일 저녁. 강을 건너 아케치의 본진으로
export const enmyoji = fight('엔묘지강을 건너서', 'akechi', `
  mmf....r......
  mf.....r...f..
  .......r......
  ..f...........
  ......rr..cc..
  ......r...cc..
  ..............
  ...f..r....f..
  .....rr.......
  rrrrrrrrrrrrrr`, {
  ours,
  me: [['hashiba', 1, 3], ['ikeda', 4, 6]],
  foe: [['akechi', 11, 4, 6, 'guard'], ['atsujiS', 8, 3, 3], ['infantry', 8, 6], ['infantry', 9, 7], ['spear', 8, 2], ['spear', 9, 4], ['musket', 10, 3], ['musket', 10, 6], ['archer', 11, 2], ['archer', 11, 6], ['cavalry', 12, 3], ['cavalry', 12, 7]],
  size: [6, 8], spots: [[3, 6], [3, 3], [4, 4], [4, 5], [2, 4], [2, 6]], choose: 'niwa nobutaka hori katoM takayama nakagawa hidenaga hachisuka kanbei kiyomasaK fukushimaM',
  win: 'akechi', bonus: 12,
  turns: [
    [1, [], X(null, '해가 기울 무렵, 이케다 쓰네오키와 가토 미쓰야스가 물가를 따라 몰래 강을 건넜다.'), G('ikeda')('비에 불심지가 젖어 저쪽 총이 드문드문합니다. 아래쪽 여울로 건너 옆구리를 치겠습니다. 가운데를 붙들어 주십시오.')],
    [4, [weaken(0.86, 'atsujiS', 'musket-2')], X(null, '니와와 노부타카의 군사가 뒤따라 건너자 아케치의 줄이 한쪽부터 무너졌다.')],
    [7, [come('cavalry-1', 'cavalry-2')], X('akechi', '…노부나가 공은 늘 말했지. 도키치로는 빠르다고. 이렇게까지일 줄은 몰랐군.')],
    [9, [], X(null, '밤이 되자 미쓰히데는 쇼류지 성을 빠져나갔다가 오구루스의 대숲에서 마을 사람의 창에 찔려 죽었다. 혼노지의 새벽에서 열하루 뒤였다.')],
  ],
});

// 1583년 2월~3월. 이세 가메야마
export const kameyama = fight('가메야마 성의 땅굴', 'shibata', `
  .f..ccccccc...
  ....c.....c.f.
  ....c.ccc.c...
  ....c.c.c.c...
  .f....c...c...
  ......c...c.f.
  ....c.ccc.c...
  ....c.....c...
  ..f.cc.cccc...
  .......f....f.`, {
  ours, name: '다키가와',
  me: [['hashiba', 1, 5]],
  foe: [['sajiS', 8, 4, 5, 'guard'], ['infantry', 5, 4], ['infantry', 5, 5], ['spear', 6, 8], ['spear', 6, 7], ['musket', 4, 3, 0, 'guard'], ['musket', 4, 6, 0, 'guard'], ['musket', 7, 2, 0, 'guard'], ['archer', 5, 1, 0, 'guard'], ['infantry', 9, 4], ['spear', 9, 6]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [3, 3], [3, 7]], choose: 'gamo hidenaga hori yamauchiK hachisuka kiyomasaK fukushimaM sengokuH katoM tadaoki kanbei',
  win: 'sajiS', bonus: 13,
  turns: [
    [1, [], X(null, '1583년 정월. 시바타가 눈에 갇힌 사이 이세의 다키가와 가즈마스가 먼저 일어섰다. 히데요시는 큰 군사를 이끌고 이세로 가 여러 성을 에워쌌다.'), G('hashiba')('다키가와는 철포를 잘 압니다. 담 위의 총구가 우리를 향할 때 정면으로 가지 마십시오. 땅 파는 이들이 밑에서 돕고 있습니다.')],
    [4, [weaken(0.86, 'musket-1', 'musket-2')], X(null, '굴을 파고 들어가 화약으로 망루 하나를 무너뜨렸다.')],
    [7, [startle('shibata')], X('sajiS', '한 달 넘게 버텼으니 가즈마스 공께도 할 말은 있겠지. …문을 열어라.')],
    [9, [], X(null, '3월 3일 성이 열렸다. 히데요시는 지키던 이들의 목숨을 살려 나가시마로 보내 주었다.')],
  ],
});

// 1583년 4월 21일 새벽. 시즈가타케
export const shizugatake = fight('시즈가타케의 일곱 창', 'shibata', `
  mmmf....fmrrrr
  mmf......frrrr
  mf...f....rrrr
  f....mm...rrrr
  .....mm..frrrr
  ..f......frrrr
  .....f....frrr
  f..........frr
  mf....f.....fr
  mmff.....fmmmm`, {
  ours, theme: 'night',
  me: [['hashiba', 6, 8], ['niwa', 8, 7]],
  foe: [['sakumaMori', 4, 1, 6], ['shibataKM', 7, 2, 4], ['spear', 5, 5], ['spear', 7, 4], ['infantry', 3, 3], ['infantry', 8, 3], ['infantry', 6, 5], ['cavalry', 3, 5], ['cavalry', 6, 1], ['musket', 5, 2], ['musket', 8, 2], ['archer', 4, 3], ['archer', 7, 1]],
  size: [7, 9], spots: [[5, 8], [7, 8], [7, 7], [5, 7], [4, 7], [8, 8], [4, 8]], choose: 'fukushimaM kiyomasaK katoyoshiaki wakizaka katagiriK kasuyaT hiranoN hidenaga hori otaniY ishidaM kanbei',
  win: 'shibataKM sakumaMori', bonus: 13,
  turns: [
    [1, [], S(null, '1583년 4월 21일 새벽. 오가키에서 열세 리, 오늘날로 52킬로미터를 다섯 시간쯤에 달려온 히데요시가 시즈가타케 아래에 닿았다. 사쿠마 모리마사는 물러나기 시작했다.'), G('niwa')('호수를 건너오길 잘했소. 산성은 아직 우리 것이오. 뒤를 받치는 가쓰마사부터 떼어 냅시다. 그러면 모리마사가 돌아설 거요.')],
    [4, [weaken(0.88, 'shibataKM')], S('hashiba', '지금이다! 곁의 젊은것들은 모두 나가라. 공은 창끝으로 세워 와라!')],
    [7, [come('musket-1', 'archer-1')], X(null, '후쿠시마, 가토, 와키자카, 가타기리, 가스야, 히라노. 뒷사람들은 이날의 젊은 무사들을 ‘일곱 창’이라 불렀다. 실제로 상을 받은 이는 일곱보다 많았다.')],
  ],
});

// 1583년 4월 21일 낮. 야나가세
export const yanagase = fight('야나가세의 금빛 고헤이', 'shibata', `
  mmm...ff..mmmm
  mmf.......fmmm
  mm..cc.....fmm
  mf..cc......mm
  m...........mm
  mf.....f....fm
  mm..f......fmm
  mmf.......fmmm
  mmm..f...fmmmm
  mmmf.....mmmmm`, {
  ours,
  me: [['hashiba', 6, 8]],
  foe: [['menjuI', 5, 2, 5, 'guard'], ['haraN', 8, 3, 4], ['spear', 4, 4], ['spear', 7, 4], ['infantry', 5, 5], ['infantry', 9, 5], ['cavalry', 3, 3], ['cavalry', 9, 2], ['musket', 6, 2, 0, 'guard'], ['archer', 7, 1], ['infantry', 3, 5], ['spear', 10, 3]],
  size: [6, 8], spots: [[5, 7], [7, 7], [6, 7], [4, 7], [8, 7], [5, 9], [7, 9]], choose: 'hori hidenaga fukushimaM kiyomasaK katagiriK katoyoshiaki wakizaka kasuyaT hiranoN yamauchiK kanbei',
  win: 'menjuI haraN', bonus: 12,
  turns: [
    [1, [], S(null, '마에다 도시이에의 군사가 산을 내려가 버리자 시바타의 줄이 흔들렸다. 가쓰이에 곁에는 삼천도 남지 않았다.'), G('hashiba')('저 금빛 고헤이가 시바타 공의 깃발입니다. 깃발이 서 있는 한 저쪽은 무너지지 않습니다. 넓게 벌려 다가가십시오.')],
    [4, [], S('menjuI', '주군, 그 깃발을 제게 주십시오. 제가 시바타 가쓰이에가 되어 여기 서 있겠습니다. 그 사이에 기타노쇼로 가십시오.')],
    [7, [come('menjuI')], S(null, '멘주 이에테루는 깃발 아래에서 싸우다 죽었다. 가쓰이에는 그 시간에 북쪽으로 빠져나갔다.')],
  ],
});

// 1583년 4월 23~24일. 기타노쇼
export const kitanosho = fight('기타노쇼, 아홉 층의 성', 'shibata', `
  rrccccccccccrr
  rrc........crr
  rrc..cccc..crr
  rrc..c..c..crr
  rrc..c..c..crr
  rrc..c..c..crr
  rrc........crr
  rrcccc..ccccrr
  rrrrr....rrrrr
  ..............
  .f....f.....f.`, {
  ours,
  me: [['hashiba', 6, 9], ['maeda', 8, 9]],
  foe: [['shibata', 6, 4, 7, 'guard'], ['infantry', 6, 6], ['infantry', 7, 6], ['spear', 6, 7], ['spear', 7, 7], ['musket', 5, 7, 0, 'guard'], ['musket', 8, 7, 0, 'guard'], ['archer', 4, 6], ['archer', 9, 6], ['spear', 4, 3], ['spear', 9, 3], ['infantry', 7, 4, 0, 'guard']],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 10], [7, 10], [4, 9], [9, 9], [8, 10]], choose: 'hori hidenaga kiyomasaK fukushimaM niwa hachisuka katoM katagiriK kanbei otaniY ishidaM maedaT',
  win: 'shibata', bonus: 14,
  turns: [
    [1, [], S(null, '4월 23일, 기타노쇼를 에워쌌다. 앞장선 이는 전날까지 시바타의 편이던 마에다 도시이에였다. 성안에서는 밤새 술을 마시고 노래를 불렀다.'), G('maeda')('저 성의 길은 제가 압니다. 해자를 건너는 곳은 남쪽 하나뿐입니다. …어르신께는, 제가 할 말이 없습니다.')],
    [4, [weaken(0.88, 'musket-1', 'musket-2')], S(null, '24일 새벽 네 시. 북을 울리며 한꺼번에 담에 붙었다.')],
    [8, [], S('shibata', '여름밤 꿈길처럼 덧없는 내 이름을, 산에 우는 두견새야 구름 위까지 전해 다오.')],
    [10, [], S(null, '한낮이 지나 천수각에 불길이 올랐다. 가쓰이에와 오이치는 함께 목숨을 끊었다. 세 딸은 그 전에 성 밖으로 내보냈다.')],
  ],
});
