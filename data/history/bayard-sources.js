import { sources as naples } from './cordoba-sources.js';

// 장 번호는 조제프 로망 교정본(1878)을 따른다. 맨 끝 원정의 세부 기록은 본문과 편집자 주를 구별한다.
const life = chapter=>['충직한 시종 『바야르 전기』 '+chapter+'장','https://archive.org/details/latrsjoyeusepl00mailuoft'];
const hare = chapter=>['헤어 『두려움도 흠도 없는 기사 바야르』 '+chapter+'장','https://www.gutenberg.org/cache/epub/11363/pg11363.txt'];
export const sources = {
  brit:['브리태니커 〈피에르 테라유 드 바야르〉','https://www.britannica.com/biography/Pierre-Terrail-seigneur-de-Bayard'],
  town:['프랑스어 위키백과 〈피에르 테라유 드 바야르〉','https://fr.wikipedia.org/wiki/Pierre_Terrail_de_Bayard'],
  it:['이탈리아어 위키백과 〈피에르 테라유 드 바야르〉','https://it.wikipedia.org/wiki/Pierre_Terrail_de_Bayard'],
  en:['영어 위키백과 〈피에르 테라유 드 바야르〉','https://en.wikipedia.org/wiki/Pierre_Terrail,_seigneur_de_Bayard'],
  knight:['프랑스어 위키백과 〈마리냐노 전투〉 · 기사 서임 논쟁','https://fr.wikipedia.org/wiki/Bataille_de_Marignan'],
  letters:['프랑스어 위키백과 〈메지에르 포위전〉','https://fr.wikipedia.org/wiki/Si%C3%A8ge_de_M%C3%A9zi%C3%A8res_(1521)'],
  sesia:['영어 위키백과 〈세시아강 전투〉','https://en.wikipedia.org/wiki/Battle_of_the_Sesia_(1524)'],
  canosa:naples.ruvo, river:naples.river, legend:naples.bank,
  start:life('1~11'), fornovo:life(11), milan:life(14), release:life(15), south:life(18),
  sortie:life(19), prisoner:life('19~22'), duel:life(22), bridge:life(25), genoa:life(27),
  muster:hare(5), adda:life(29), padua:life('30~31'), gate:life(33), treviso:life(35), bassano:life(36),
  withdraw:life('37~38'), verona:life(39), spy:life(40), snow:life('42~43'), bastia:life(44),
  valeggio:life(49), brescia:life(50), house:life(51), canal:life(53), ravenna:life(54),
  letter:hare(7), pavia:life(55), navarre:life(56), spurs:life(57), villa:life(59),
  marignano:life(60), meuse:life(63), last:life(64), end:hare(9),
};
