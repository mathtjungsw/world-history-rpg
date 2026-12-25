import { G, N, X, come, fight, startle, weaken } from './kit.js';

// 팔미라의 오다이나투스와 싸운 두 번. 비문은 이 싸움들을 적지 않는다. 배치는 모두 각색이다.

// 260년, 전리품을 싣고 유프라테스를 건너던 길.
export const euphratesFord = fight('유프라테스의 나루', 'palmyra', `
  .....rrr.....
  ..f..rrr..f..
  .....rrr.....
  .....rrr.....
  .............
  .............
  .....rrr.....
  .....rrr.....
  ..f..rrr..f..
  .....rrr.....`, {
  theme: 'sand',
  me: [['shapur', 8, 4], ['perozAspbed', 6, 5]],
  foe: [['odaenathus', 1, 4, 4], ['hairanPalmyra', 2, 2, 3], ['cavalry', 3, 4], ['cavalry', 3, 5], ['horsearcher', 3, 3], ['horsearcher', 3, 6], ['horsearcher', 2, 7], ['archer', 1, 3], ['archer', 1, 6], ['spear', 2, 5], ['infantry', 1, 5]],
  names: { cavalry: '팔미라 철갑기병', horsearcher: '팔미라 낙타궁수', infantry: '시리아 농부' },
  size: [7, 8], spots: [[7, 4], [8, 5], [8, 3], [9, 4], [8, 6], [9, 5], [7, 5]], choose: 'hormizdArdashir surenSasan papakHazaruft elephantMaster karenPeroz andiganNarseh kartir courtPhysician hormizdScribe vahunam hamazasp ardashirAdiabene',
  win: 'odaenathus',
  turns: [
    [1, [], N(null, '오다이나투스는 시리아의 군사와 시골 사람들을 모아, 돌아가는 페르시아군을 유프라테스 가에서 덮쳤다.'), G('내가 강에 던져 버린 선물의 주인이 왔구나. 나루를 막아라. 저들은 강 한가운데에서 가장 약하다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('odaenathus', '왕이여, 그때 던지신 낙타 짐은 물이 잘 간직하고 있습니다. 오늘은 값을 받으러 왔소.')],
    [7, [startle('palmyra'), weaken(0.85, 'odaenathus')], X(null, '해가 기울 무렵 낙타들이 모래 쪽으로 물러났다. 그러나 강가에는 잃어버린 수레가 길게 남았다.')],
  ],
});

// 262년 무렵. 오다이나투스는 카르하이와 니시비스를 되찾고 크테시폰 앞까지 왔다. 샤푸르는 성을 지켰다.
export const ctesiphonWalls = fight('크테시폰의 성벽', 'palmyra', `
  ....f...rrr..
  ........rrr..
  ccccc...rrr..
  ....c...rrr..
  .............
  .............
  ....c...rrr..
  ccccc...rrr..
  ........rrr..
  ....f...rrr..`, {
  theme: 'sand',
  me: [['shapur', 1, 4], ['hormizdArdashir', 3, 5]],
  foe: [['odaenathus', 11, 4, 4], ['zabdas', 10, 5, 3], ['hairanPalmyra', 11, 2, 2], ['cavalry', 9, 4], ['cavalry', 9, 5], ['horsearcher', 7, 2], ['horsearcher', 7, 7], ['archer', 11, 3], ['archer', 11, 6], ['spear', 10, 4], ['infantry', 11, 7], ['infantry', 12, 5]],
  names: { cavalry: '팔미라 철갑기병', horsearcher: '팔미라 낙타궁수', infantry: '시리아 농부' },
  size: [7, 8], spots: [[3, 4], [2, 4], [2, 5], [4, 4], [4, 5], [1, 5], [3, 6]], choose: 'perozAspbed narsehSaka surenSasan papakHazaruft elephantMaster karenPeroz andiganNarseh kartir courtPhysician hormizdScribe vahunam bahramGilan sapperMaster',
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '오다이나투스는 니시비스와 카르하이를 되찾고, 크테시폰까지 밀고 들어와 둘레의 땅을 불태웠다.'), G('황제를 잡은 왕이 제 집 문을 지키게 되었다. 부끄러워할 틈은 없다. 다리와 문을 지켜라. 각지의 왕들이 오고 있다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('zabdas', '낙타를 말 앞에 세워라. 말은 낙타 냄새를 싫어한다!')],
    [6, [], X('odaenathus', '로마는 나에게 동방을 맡겼소. 그러나 여기까지 온 것은 내 뜻이오.')],
    [9, [weaken(0.88, 'odaenathus', 'zabdas', 'hairanPalmyra')], N(null, '여러 곳의 사트라프가 제 땅을 지키려고 모여들자, 싸움은 길어지고 양쪽에서 많은 사람이 쓰러졌다.')],
  ],
});
