// 지도의 점은 전장 일대를 찾을 기준이다. 부대의 실제 위치나 이동 경로를 뜻하지 않는다.
// 이미 H4에 연대·장소·역할이 있는 단계는 그 자료를 그대로 쓴다.
const englishSite = (id,lat,lon,label) => ({
  lat, lon, label, source:['영국 정부 전장 등록 자료','https://www.planning.data.gov.uk/entity/'+id]
});
const historicEngland = id => ['히스토릭 잉글랜드 · 등록 전장','https://historicengland.org.uk/listing/the-list/list-entry/'+id];
const yuan = ['원사 권121 · 수부타이전','https://zh.wikisource.org/wiki/元史/卷121'];
const mohi = { name:'모히 전투', aliases:['무히 전투','셔요강 전투','Mohi','Muhi'] };
const bannockburn = { name:'배넉번 전투', aliases:['배녹번 전투','배너크번 전투','Bannockburn'] };
const bruce = ['스코틀랜드 내셔널 트러스트 · 로버트 1세','https://www.nts.org.uk/visit/places/bannockburn/robert-the-bruce'];
const trafalgar = {
  name:'트라팔가르 해전', aliases:['트래펄가 해전','Trafalgar'],
  loc:{ lat:36.25, lon:-6.2, label:'트라팔가르곶 앞바다',
    source:['영문 위키백과 · 트라팔가르 해역 좌표','https://en.wikipedia.org/wiki/Battle_of_Trafalgar'] },
  history:[1805,'1805년 10월 21일','트라팔가르곶 앞바다','영국 함대 사령관',
    ['영국 그리니치 왕립박물관 · 트라팔가르 해전','https://www.rmg.co.uk/stories/maritime-history/battle-trafalgar-background']]
};

const empire = (name,slug) => ['Napoleon & Empire · '+name,'https://www.napoleon-empire.org/en/battles/'+slug+'.php'];
const borodino = {
  name:'보로디노 전투', aliases:['모스크바강 전투','Borodino'],
  loc:{ lat:55.51919, lon:35.82687, label:'보로디노 전장 일대', source:empire('보로디노의 라옙스키 보루','borodino') }
};
const borodinoFrench = {
  ...borodino,
  history:[1812,'1812년 9월 7일','보로디노','프랑스 황제',
    ['History of War · 보로디노 전투','https://www.historyofwar.org/articles/battles_borodino.html']]
};
const lutzen1813 = {
  name:'뤼첸 전투 (1813년)', aliases:['뤼첸 전투','뤼첸','그로스괴르셴 전투','Lützen','Lutzen'],
  loc:{ lat:51.19444, lon:12.18493, label:'그로스괴르셴 남쪽 능선 일대', source:empire('1813년 뤼첸 전투','luetzen') }
};
const quatreBras = {
  name:'카트르브라 전투', aliases:['카트르 브라','카트르브라','Quatre Bras'],
  loc:{ lat:50.57141, lon:4.45325, label:'카트르브라 교차로 일대', source:empire('카트르브라 교차로','quatre-bras') }
};
const quatreBrasAllies = {
  ...quatreBras,
  history:[1815,'1815년 6월 16일','카트르브라 교차로','연합군 지휘관',empire('카트르브라 전투','quatre-bras')]
};
// 워털루 당일 양군의 여러 국면을 하나의 전장으로 본다. 앞선 리니와 카트르브라는 별도 사건이다.
const waterloo = {
  name:'워털루 전투', aliases:['워털루','워털로','워터루','워털로 전투','몽생장 전투','Waterloo'],
  loc:{ lat:50.67801, lon:4.41228, label:'워털루 전장 일대', source:empire('워털루 중앙의 라에생트 농장','waterloo') }
};

export const europeSites = {
  'haraldIII/ep129x6': {
    name:'스탬퍼드 브리지 전투', aliases:['스탬포드 브리지 전투','Stamford Bridge'],
    loc:englishSite(1400035,53.986869,-0.903377,'스탬퍼드 브리지 전장 일대'),
    history:[1066,'1066년 9월 25일','잉글랜드 스탬퍼드 브리지','노르웨이 국왕',historicEngland(1000035)]
  },
  'williamI/hastings': {
    name:'헤이스팅스 전투', aliases:['헤이스팅즈 전투','Hastings'],
    loc:englishSite(1400013,50.912009,0.484694,'배틀 수도원 부근 전장'),
    history:[1066,'1066년 10월 14일','잉글랜드 헤이스팅스 북서쪽','노르망디 공작',historicEngland(1000013)]
  },
  // 모히의 도하 지점과 배넉번의 이틀간 전투 위치는 지도에 고정하지 않는다.
  'subutai/mohi': {
    ...mohi, history:[1241,'1241년 4월','헝가리 모히 부근 셔요강','하류 도하를 맡은 몽골군 장수',yuan]
  },
  'batu/ep167x5': {
    ...mohi, history:[1241,'1241년 4월','헝가리 모히 부근 셔요강','상류의 몽골군을 이끈 왕자',yuan]
  },
  'bruce/rbBan': {
    ...bannockburn, history:[1314,'1314년 6월 23일','스코틀랜드 스털링 남쪽','스코틀랜드 국왕',bruce]
  },
  'bruce/rbDay': {
    ...bannockburn, history:[1314,'1314년 6월 24일','스코틀랜드 스털링 남쪽','스코틀랜드 국왕',bruce]
  },
  'gustav/lutzen': {
    name:'뤼첸 전투 (1632년)', aliases:['뤼첸 전투','뤼첸','Lützen','Lutzen'],
    loc:{ lat:51.25667, lon:12.14139, label:'뤼첸 일대',
      source:['영국 왕실 컬렉션 · 1632년 뤼첸 전투 지도','https://www.rct.uk/collection/722069/battle-of-luetzen-1632-luetzen-saxony-anhalt-germany-51-1524-n-12-0829-e'] },
    history:[1632,'1632년 11월 16일 (구력 6일)','뤼첸 일대','스웨덴 국왕',
      ['할레 주립 선사박물관 · 뤼첸 전장 발굴','https://www.landesmuseum-vorgeschichte.de/en/conservation-at-the-museum/the-projects/the-luetzen-mass-grave']]
  },
  'nelson/trafalgar': trafalgar,
  'nelson/redoutable': trafalgar,
  'napoleon/fleches': borodinoFrench,
  'napoleon/redoubt': borodinoFrench,
  'ney/ep165x6': borodino,
  'napoleon/lutzen': {
    ...lutzen1813, history:[1813,'1813년 5월 2일','뤼첸 남동쪽 그로스괴르셴 일대','프랑스 황제',
      ['History of War · 1813년 뤼첸 전투','https://www.historyofwar.org/articles/battles_lutzen_1813.html']]
  },
  'ney/ep165x8': lutzen1813,
  'napoleon/ligny': {
    name:'리니 전투', aliases:['리니','Ligny'],
    loc:{ lat:50.51155, lon:4.57583, label:'리니 전장 일대',
      source:['Napoleon & Empire · 리니의 앙오 농장','https://www.napoleon-empire.org/en/battlefields.php'] },
    history:[1815,'1815년 6월 16일','벨기에 리니 일대','프랑스 황제',empire('리니 전투','ligny')]
  },
  'wellington/quatreBrasDay': quatreBrasAllies,
  'wellington/quatreBrasEvening': quatreBrasAllies,
  'ney/ep165x10': quatreBras,
  'napoleon/hougoumont': waterloo,
  'napoleon/lahaye': waterloo,
  'napoleon/plancenoit': waterloo,
  'napoleon/guard': waterloo,
  'wellington/hougoumontGate': waterloo,
  'wellington/laHaye': waterloo,
  'wellington/erlonAttack': waterloo,
  'wellington/greatSquares': waterloo,
  'wellington/lastGuard': waterloo,
  'ney/ep165x11': waterloo
};
