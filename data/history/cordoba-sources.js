import { sources as doria } from './doria-sources.js';

const prescott = (volume,chapter) => [
  '프레스콧 『페르난도와 이사벨의 치세』 '+volume+'권 2부 '+chapter+'장',
  volume===2?'https://www.gutenberg.org/cache/epub/6967/pg6967.txt':'https://www.gutenberg.org/cache/epub/6968/pg6968.txt',
];
export const sources = {
  early:prescott(2,2), ostia:prescott(2,3), island:prescott(3,10),
  ruvo:prescott(3,11), ditch:prescott(3,12), bank:prescott(3,14), river:prescott(3,15),
  keys:['프레스콧 『페르난도와 이사벨의 치세』 2권 1부 · 그라나다의 항복','https://www.gutenberg.org/cache/epub/6967/pg6967.txt'],
  brit:['브리태니커 〈곤살로 페르난데스 데 코르도바〉','https://www.britannica.com/biography/Gonzalo-Fernandez-de-Cordoba'],
  es:['스페인어 위키백과 〈곤살로 페르난데스 데 코르도바〉','https://es.wikipedia.org/wiki/Gonzalo_Fern%C3%A1ndez_de_C%C3%B3rdoba'],
  en:['영어 위키백과 〈곤살로 페르난데스 데 코르도바〉','https://en.wikipedia.org/wiki/Gonzalo_Fern%C3%A1ndez_de_C%C3%B3rdoba'],
  albuera:['스페인어 위키백과 〈라알부에라 전투〉','https://es.wikipedia.org/wiki/Batalla_de_La_Albuera_(1479)'],
  granada:['스페인어 위키백과 〈그라나다 전쟁〉','https://es.wikipedia.org/wiki/Guerra_de_Granada'],
  firstMarch:['스페인어 위키백과 〈제1차 이탈리아 전쟁〉 · 모라노','https://es.wikipedia.org/wiki/Primera_guerra_italiana'],
  first:['스페인어 위키백과 〈제1차 이탈리아 전쟁〉 · 오스티아 포위','https://es.wikipedia.org/wiki/Primera_guerra_italiana'],
  second:['스페인어 위키백과 〈나폴리 전쟁〉 1501~1504년','https://es.wikipedia.org/wiki/Guerra_de_N%C3%A1poles_(1501-1504)'],
  guns:['영어 위키백과 〈체리뇰라 전투〉','https://en.wikipedia.org/wiki/Battle_of_Cerignola'],
  doria:doria.dbi, offer:doria.es,
};
