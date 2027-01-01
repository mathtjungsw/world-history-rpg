// 항목 전체의 링크에 읽은 절을 함께 적는다. 군기·서장에 관한 간접 설명은 원문 인용과 구별한다.
const article = (title,part) => ['일본어 위키백과 「'+title+'」 · '+part,'https://ja.wikipedia.org/wiki/'+title];
const life = part => article('真田昌幸',part);
const family = part => ['사나다 보물관 「사나다 가문」 · '+part,'https://www.sanadahoumotsukan.com/sanadake.php'];
const ueda = year => ['우에다시 「우에다성의 역사」 · '+year+'년','https://www.city.ueda.nagano.jp/site/uedajo/123940.html'];
const north = part => article('小田原征伐',part);
const dictionary = part => [part+' 「사나다 마사유키」 · 코토뱅크','https://kotobank.jp/word/真田昌幸-69628'];

export const sources = {
  aikawa:['아이카와정 · 미마세 전적지','https://www.town.aikawa.kanagawa.jp/sports_bunka/bunka/bunkazaihogo/bunkazai/6763.html'],
  hama:['하마마쓰시 · 미카타가하라 전투','https://www.city.hamamatsu.shizuoka.jp/documents/117049/dai-1sho.pdf#page=27'],
  v8:['오타 규이치 『신장공기』 권8 · 나가시노 구원','https://rosettalibrary.com/read/shincho-koki/ja/9'],
  han:['아라이 하쿠세키 『번한보』 제4 상 · 혼다 다다카쓰','https://www.historyfolio.com/projects/hankanfu/f/f020/'],
  youth:dictionary('일본대백과전서'),
  brothers:family('무토 기헤이와 두 형'),
  mima:life('신겐의 오다와라 공격 · 미마세의 전령'),
  pass:article('三増峠の戦い','다케다군의 지휘관'),
  mikata:life('신겐의 서진 · 미카타가하라 참전'),
  plain:article('三方ヶ原の戦い','다케다군 무토 기헤이'),
  naga:article('長篠の戦い','참전 무장 · 다케다군 명단'),
  numata:article('沼田城','연혁 · 야자와 요리쓰나와 개성'),
  lands:family('마사유키의 누마타 진출과 다케다의 멸망'),
  nezu:life('덴쇼 진고의 난 · 10월 19일 네즈 공격'),
  dig:ueda(1583),
  ultimatum:family('우에스기 가게카쓰와 노부시게'),
  wall:ueda(1585),
  ambush:article('上田合戦','제1차 우에다 전투 · 니노마루와 도이시성'),
  ruse:life('표리비흥이라는 평과 당시의 외교'),
  divide:life('도요토미 정권 아래 · 누마타 재정'),
  north:north('마쓰이다성 공방 · 북쪽 부대'),
  son:['조모신문 · 안나카시 마쓰이다성 전시 취재','https://kitakan-navi.jp/archives/12665'],
  hill:north('북방군의 진격 · 무사시 마쓰야마성'),
  wet:article('忍城の戦い','6월 초 공격과 하치가타 파견'),
  bank:article('鉢形城','호조 우지쿠니와 연합군'),
  relief:north('하치가타성 공격과 오시성 복귀'),
  woods:article('八王子城','1590년 6월 23일 공방과 성안 사람들'),
  siege:north('하치오지성 공격군 편성'),
  levy:life('히젠 나고야 대기와 후시미성 부역'),
  elder:family('사나다 노부유키'),
  sons:dictionary('브리태니커 국제대백과사전'),
  second:ueda(1600),
  delay:life('세키가하라 전역 · 히데타다의 철수와 전령'),
  pardon:family('장남의 구명과 구도야마 유배'),
  letters:life('말년 · 노부유키에게 보낸 편지'),
  end:dictionary('일본인명대사전'),
};
