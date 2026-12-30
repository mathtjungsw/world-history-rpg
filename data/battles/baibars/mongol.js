import { G, H, JALUT, K, LAST, LATE, X, come, fight, startle, weaken } from './kit.js';

// 몽골의 일 칸국과 싸운 네 해. 1260년의 봄 샘물부터 1277년의 엘비스탄까지

// 1260년 8월. 온 세상이 몽골에게 졌다고 하던 때의 첫 싸움.
export const gazaVanguard = fight('가자의 선봉', 'ilkhan', `
  f....f....f..
  .............
  ...cc.cc.....
  ...c...c...f.
  .............
  .f.........f.
  .............
  ....f...f....
  .............
  .............
  ..f.......f..`, {
  me: [['baibars', 6, 9], ['baysariBB', 4, 9]],
  foe: [['baydaraBB', 5, 3, 4], ['horsearcher', 3, 4], ['horsearcher', 7, 4], ['horsearcher', 9, 3], ['cavalry', 5, 5], ['cavalry', 9, 5], ['spear', 6, 2, 0, 'guard'], ['horsearcher', 2, 5]],
  size: [4, 6], spots: [[5, 9], [7, 9], [8, 9], [3, 9], [6, 8], [5, 8]], choose: JALUT,
  build: 'islam', theme: 'sand', win: 'baydaraBB',
  turns: [
    [1, [], H(null, '1260년 여름, 바그다드와 알레포와 다마스쿠스가 차례로 몽골에게 넘어갔다. 쿠투즈는 바이바르스에게 선봉을 맡겼다. 가자에는 바이다라의 몽골 수비대가 있었다.'), G('저들은 한 번도 진 적이 없다고 한다. 그러니 지는 법을 모를 거다. 우리가 가르쳐 주자.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('baysariBB', '달아나는 척하면서 뒤로 쏘는군요. 고향에서 저희 아버지도 저렇게 쐈습니다. 속아 주지 맙시다.')],
    [5, [weaken(0.88, 'baydaraBB'), startle('ilkhan')], H(null, '바이다라는 키트부카에게 급히 알렸고, 버티라는 답이 왔다. 답이 이르기 전에 수비대는 밀려났다. 바이바르스는 가자를 되찾고 강가까지 뒤쫓았다.')],
  ],
});

// 1260년 9월 3일. 골리앗의 샘.
export const ainJalut = fight('아인잘루트', 'ilkhan', `
  mm.f...ff...fmm
  m..............
  ....f.....f....
  ...............
  .f...........f.
  ...............
  ..rr...........
  .rrr....f......
  ...............
  mf...........fm
  mm.f..f.f..f.mm
  mmm.........mmm`, {
  me: [['baibars', 7, 7], ['qutuzBB', 7, 10]],
  foe: [['kitbugaBB', 7, 1, 5], ['banyasBB', 11, 2, 2], ['thunderBB', 4, 2, 3], ['horsearcher', 6, 3], ['horsearcher', 9, 3], ['horsearcher', 12, 3], ['cavalry', 3, 3], ['cavalry', 8, 3], ['cavalry', 10, 4], ['spear', 7, 2]],
  size: [6, 8], spots: [[6, 7], [6, 9], [8, 9], [5, 9], [9, 9], [6, 8], [9, 8], [7, 8]], choose: JALUT,
  build: 'islam', win: 'kitbugaBB',
  turns: [
    [1, [], K(null, '1260년 9월 3일 해 뜰 무렵, 아인잘루트. 골리앗의 샘이라는 뜻이다. 골짜기는 북소리와 밭에서 외치는 농부들의 소리로 가득했다.'), H(null, '바이바르스의 선봉이 먼저 몽골군과 부딪쳤다. 산비탈에는 쿠투즈의 본대가 숨어 기다렸다고 한다.'), G('내가 앞에서 싸우다 물러난다. 저들이 따라오면 그대들이 덮쳐라. …너무 일찍 나오지도, 너무 늦게 나오지도 마라. 늦으면 내가 좀 곤란하다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], K(null, '몽골의 화살이 비처럼 쏟아지고 이집트군의 한쪽 날개가 무너졌다.')],
    [4, [come('kitbugaBB', 'banyasBB')], K('qutuzBB', '오, 이슬람이여!'), K(null, '쿠투즈는 투구를 벗어 땅에 던지고 그대로 적진으로 뛰어들었다.'), X('qutuzBB', '투구는 이따가 줍겠다! 따라와라!')],
    [7, [weaken(0.86, 'kitbugaBB'), startle('ilkhan')], H('kitbugaBB', '왕께 전해라. 키트부카는 물러나는 부끄러움을 고르지 않았다고. 병사들의 아내가 한 해 아이를 갖지 않고, 말들이 한 해 새끼를 낳지 않았다고 여기시면 된다고.')],
  ],
});

// 같은 날, 달아나던 몽골군이 돌아섰다.
export const baysan = fight('바이산의 두 번째 싸움', 'ilkhan', `
  mm...f...mmm
  mf........fm
  ............
  ...cc..c....
  ............
  f..........f
  ....f..f....
  ............
  .rr......rr.
  rrrr....rrrr
  ............
  ..f......f..`, {
  me: [['baibars', 5, 10], ['balabanBB', 6, 10]],
  foe: [['ridgeBB', 6, 1, 4], ['thunderBB', 3, 2, 2], ['horsearcher', 5, 2], ['horsearcher', 8, 2], ['horsearcher', 2, 4], ['cavalry', 9, 3], ['cavalry', 5, 4], ['cavalry', 7, 4], ['spear', 6, 3]],
  size: [5, 7], spots: [[4, 10], [7, 10], [5, 9], [6, 9], [3, 10], [8, 10]], choose: JALUT,
  build: 'islam', win: 'ridgeBB',
  turns: [
    [1, [], K(null, '키트부카가 쓰러진 뒤에도 싸움은 끝나지 않았다. 살아남은 몽골군이 바이산 가까이에서 다시 모여, 첫 싸움보다 더 거세게 달려들었다.'), G('해가 아직 안 졌다. 저쪽도 알고 우리도 안다. 물 마실 사람은 지금 마셔라.')],
    [3, [come('horsearcher-1', 'cavalry-1', 'cavalry-2')], K(null, '이집트군이 크게 흔들렸다. 술탄이 세 번 외쳤다. 오, 이슬람이여! 신이여, 당신의 종 쿠투즈에게 몽골을 이길 힘을 주소서.'), X('balabanBB', '저분은 목소리 하나로 기병 천은 됩니다. 우리는 기병 천하고 목소리 하나로 갑시다!')],
    [6, [weaken(0.86, 'ridgeBB'), startle('ilkhan')], K(null, '몽골군이 무너졌다. 산꼭대기로 달아난 사람들까지 쫓겼다. 쿠투즈는 말에서 내려 땅에 얼굴을 대고 두 번 절했다.')],
  ],
});

// 1272년 12월. 겨울 강을 헤엄쳐 건넌 기병.
export const euphrates = fight('유프라테스를 헤엄치다', 'ilkhan', `
  ...cc.....f..
  ...cc........
  f........c...
  .............
  .c.c.c.c.c.c.
  rrrr.rr.rrrrr
  rrr..rr..rrrr
  rrrr.rrr.rrrr
  .............
  ...f.....f...
  .............`, {
  me: [['baibars', 5, 9], ['qalawunBB', 7, 9]],
  foe: [['darbayBB', 6, 1, 5], ['bankBB', 6, 4, 3], ['archer', 3, 4, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['horsearcher', 4, 3], ['horsearcher', 8, 3], ['cavalry', 2, 3], ['cavalry', 10, 3], ['spear', 5, 4, 0, 'guard'], ['cannon', 5, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 9], [6, 9], [8, 9], [4, 8], [8, 8], [6, 8], [5, 8], [7, 8]], choose: LATE,
  build: 'islam', win: 'darbayBB', names: { spear: '몽골 방패병' },
  turns: [
    [1, [], K(null, '1272년 12월, 몽골군이 유프라테스 가의 알비라를 에워쌌다. 바이바르스는 조각낸 배를 낙타에 싣고 달려왔다. 건너편 여울에는 말뚝과 방패를 세운 몽골군이 있었다.'), G('배는 활 쏘는 사람이 타고, 우리는 말하고 헤엄친다. 말고삐를 놓치지 마라. 말은 수영을 배운 적이 없는데도 너희보다 잘한다.')],
    [3, [come('horsearcher-1', 'cavalry-1')], K(null, '칼라운이 맨 먼저 뛰어들었고 술탄이 뒤를 이었다. 병사들은 말고삐를 잡고 창을 노처럼 저으며 떼 지어 건넜다.'), X('qalawunBB', '제가 먼저 젖었으니 폐하는 조금만 젖으십시오. 앞사람이 물을 다 묻혔을 겁니다!')],
    [6, [weaken(0.86, 'darbayBB', 'bankBB'), startle('ilkhan')], K(null, '건너편에 가장 먼저 내린 술탄은 적진 한가운데에서 두 번 절하고 싸웠다. 알비라를 에워쌌던 다르바이는 투석기를 버리고 떠났다.')],
  ],
});

// 1277년 4월. 룸의 추운 고원.
export const elbistan = fight('엘비스탄', 'ilkhan', `
  m..f....f...mm
  ..............
  ..............
  f....f...f...f
  ..............
  ..............
  .r..........r.
  .rr...f....rr.
  ..............
  mf..........fm
  mm..f....f..mm`, {
  me: [['baibars', 7, 9], ['sunqurBB', 5, 8]],
  foe: [['tudaunBB', 7, 1, 5], ['tokuBB', 4, 1, 4], ['georgianBB', 10, 2, 3], ['horsearcher', 3, 2], ['horsearcher', 9, 1], ['horsearcher', 12, 2], ['cavalry', 5, 2], ['cavalry', 8, 2], ['cavalry', 11, 3], ['spear', 7, 3], ['infantry', 6, 2]],
  size: [6, 8], spots: [[6, 8], [7, 8], [8, 8], [4, 8], [9, 8], [6, 9], [8, 9], [5, 9]], choose: LAST,
  build: 'islam', theme: 'snow', win: 'tudaunBB tokuBB', names: { infantry: '말에서 내린 몽골군' },
  turns: [
    [1, [], K(null, '1277년 4월, 몹시 추운 날이었다. 고갯길을 넘어온 이집트군 앞에 몽골군이 열한 무리로 늘어섰다. 룸 사람들은 믿을 수 없다며 따로 세워 두었다.'), G('내 나이가 벌써 쉰 언저리다. 이런 날씨에 이런 데서 싸울 나이가 아니다. 그러니 빨리 이기자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'georgianBB')], K(null, '몽골군이 왼쪽을 무섭게 두들겨 깃발을 든 사람들까지 밀렸다. 술탄이 몸소 뛰어들어 줄을 다시 세웠다.'), X('sunqurBB', '왼쪽이 밀립니다! …어, 폐하가 벌써 거기 계시네. 저분은 대체 말이 몇 필입니까?')],
    [6, [come('tokuBB', 'spear-1'), weaken(0.88, 'tudaunBB', 'tokuBB')], K(null, '몽골군은 말에서 내려 죽을 때까지 싸웠다.'), X('tudaunBB', '말에서 내려라! 달아날 다리는 없다고 생각해라!')],
    [8, [startle('ilkhan')], H(null, '투쿠와 투다운이 쓰러졌다. 전하는 수치로는 들판에서 센 몽골군의 주검이 육천칠백일흔이었다.')],
  ],
});
