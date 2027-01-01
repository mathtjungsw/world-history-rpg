import { sources as sea } from './hayreddin-sources.js';

const lane = chapter => ['레인풀·켈리 『바르바리의 해적들』 '+chapter+'장',sea.doria[1]];
export const sources = {
  dbi:['그렌디 〈안드레아 도리아〉 · 이탈리아 인물사전','https://www.treccani.it/enciclopedia/andrea-doria_(Dizionario-Biografico)/'],
  it:['이탈리아어 위키백과 〈안드레아 도리아〉','https://it.wikipedia.org/wiki/Andrea_Doria'],
  es:['스페인어 위키백과 〈안드레아 도리아〉','https://es.wikipedia.org/wiki/Andrea_Doria'],
  en:['영어 위키백과 〈안드레아 도리아〉','https://en.wikipedia.org/wiki/Andrea_Doria'],
  piano:['영어 위키백과 〈피아노사 해전〉','https://en.wikipedia.org/wiki/Battle_of_Pianosa'],
  cher:['영어 위키백과 〈셰르셸 원정〉','https://en.wikipedia.org/wiki/Campaign_of_Cherchell_(1531)'],
  kor:['영어 위키백과 〈1532년 코로니 공략〉','https://en.wikipedia.org/wiki/Conquest_of_Coron_(1532)'],
  relief:['영어 위키백과 〈1533~1534년 코로니 포위전〉','https://en.wikipedia.org/wiki/Siege_of_Coron_(1533%E2%80%931534)'],
  anti:['영어 위키백과 〈안디팍시 해전〉','https://en.wikipedia.org/wiki/Battle_of_Antipaxos'],
  supply:sea.skiathos,
  al:['영어 위키백과 〈1541년 알제 원정〉','https://en.wikipedia.org/wiki/Algiers_expedition_(1541)'],
  ville:['영어 위키백과 〈니스 포위전〉','https://en.wikipedia.org/wiki/Siege_of_Nice'],
  pon:['영어 위키백과 〈1552년 폰차 해전〉','https://en.wikipedia.org/wiki/Battle_of_Ponza_(1552)'],
  invasion:['영어 위키백과 〈1553년 코르시카 침공〉','https://en.wikipedia.org/wiki/Invasion_of_Corsica_(1553)'],
  ge:['영어 위키백과 〈제노바〉','https://en.wikipedia.org/wiki/Genoa'],
  doria:sea.doria, tunisBattle:sea.tunisBattle, wells:sea.wells, islands:sea.islands,
  strait:['커리 『지중해의 바다 늑대들』 12장',sea.battle[1]],
  battle:sea.battle, preveza:sea.preveza, castel:sea.castel, storm:lane(11), dragut:lane(12),
};
