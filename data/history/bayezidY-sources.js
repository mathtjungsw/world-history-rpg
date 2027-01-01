// 요한 실트베르거 여행기, J. B. Telfer 영역본(1879). 판본의 쪽수에 연결한다.
const memoir = (chapter,page) => ['실트베르거 여행기 '+chapter+'장 · 텔퍼 영역본 '+page+'쪽',
  'https://www.gutenberg.org/cache/epub/52569/pg52569-images.html#Page_'+page];
const overview = (name,page) => ['영어 위키백과 「'+name+'」 · 개설','https://en.wikipedia.org/wiki/'+page];

export const sources = {
  bio:['브리태니커 「바예지드 1세」','https://www.britannica.com/biography/Bayezid-I'],
  prof:['브리태니커 「니코폴리스 전투」','https://www.britannica.com/event/Battle-of-Nicopolis'],
  tr:['튀르키예어 위키백과 「바예지드 1세」 · 생애와 별명','https://tr.wikipedia.org/wiki/I._Bayezid'],
  en:overview('바예지드 1세','Bayezid_I'),
  kos:overview('코소보 전투','Battle_of_Kosovo'),
  kirk:overview('크르크딜림 전투','Battle_of_K%C4%B1rkdilim'),
  can:overview('잔다르 왕조','Candar_dynasty'),
  city:overview('콘스탄티노폴리스 포위','Siege_of_Constantinople_(1394%E2%80%931402)'),
  rovine:overview('로비네 전투','Battle_of_Rovine'),
  mir:overview('미르체아 1세','Mircea_the_Elder'),
  erg:overview('무타하르텐','Mutahharten'),
  ank:overview('앙카라 전투','Battle_of_Ankara'),
  prison:memoir(2,4), bursa:memoir(3,6), karaman:memoir(4,7), larende:memoir(4,9),
  samsun:memoir(7,12), sivas:memoir(9,17), malatya:memoir(10,18), battle:memoir(13,20),
};
