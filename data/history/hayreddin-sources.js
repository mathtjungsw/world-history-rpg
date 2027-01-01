// 열어 본 전자책 본문의 장 번호다. 책과 현대 요약 사이의 차이는 docs/hayreddinC5.md 참고.
const lane = chapter => ['레인풀·켈리 『바르바리의 해적들』 '+chapter+'장','https://www.gutenberg.org/cache/epub/22169/pg22169.txt'];
const currey = chapter => ['커리 『지중해의 바다 늑대들』 '+chapter+'장','https://www.gutenberg.org/cache/epub/13689/pg13689.txt'];
export const sources = {
  childhood:['브리태니커 〈해적에서 제독으로〉','https://www.britannica.com/story/from-pirate-to-admiral-the-tale-of-barbarossa'],
  life:['브리태니커 〈바르바로사〉','https://www.britannica.com/biography/Barbarossa'],
  early:currey(3), brothers:currey(4), exile:currey(5), coast:currey(8), wells:currey(10),
  skiathos:currey(11), battle:currey(13), oars:currey(14),
  algiers:lane(5), doria:lane(7), tunis:lane(8), islands:lane(9), france:lane(10),
  ships:['브리태니커 〈갤리선〉','https://www.britannica.com/technology/galley-ship'],
  bio:['영어 위키백과 〈하이렛딘 바르바로사〉 · 항해 연표','https://en.wikipedia.org/wiki/Hayreddin_Barbarossa'],
  calabria:['이탈리아어 위키백과 〈하이렛딘 바르바로사〉 · 1534년 여름','https://it.wikipedia.org/wiki/Khayr_al-Din_Barbarossa'],
  born:['스페인어 위키백과 〈하이렛딘 바르바로사〉 · 생년 추정','https://es.wikipedia.org/wiki/Jeiredd%C3%ADn_Barbarroja'],
  regency:['영어 위키백과 〈알제 섭정국〉 · 쿠쿠와의 전쟁','https://en.wikipedia.org/wiki/Regency_of_Algiers'],
  landing:['영어 위키백과 〈1519년 알제 원정〉','https://en.wikipedia.org/wiki/Algiers_expedition_(1519)'],
  tunisBattle:['영어 위키백과 〈1535년 튀니스 정복〉 · 진격과 우물','https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1535)'],
  mahon:['스페인어 위키백과 〈마온 약탈〉','https://es.wikipedia.org/wiki/Saqueo_de_Mah%C3%B3n'],
  preveza:['영어 위키백과 〈프레베자 해전〉','https://en.wikipedia.org/wiki/Battle_of_Preveza'],
  castel:['영어 위키백과 〈카스텔누오보 포위전〉','https://en.wikipedia.org/wiki/Siege_of_Castelnuovo'],
  nice:['영어 위키백과 〈니스 포위전〉','https://en.wikipedia.org/wiki/Siege_of_Nice'],
};
