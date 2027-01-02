import { regionOf } from './region.js';

// 전장의 분위기를 위한 창작곡이다. region은 곡의 설명이며 역사상 국경을 나타내지 않는다.
export const scores = {
  nile:     { title:'나일의 전차', region:'나일강 유역' },
  han:      { title:'붉은 기치', region:'중국' },
  tide:     { title:'물살을 가르는 북', region:'한반도 수군' },
  korea:    { title:'산성의 횃불', region:'한반도와 만주' },
  japan:    { title:'산길의 진군', region:'일본' },
  steppe:   { title:'바람의 기병', region:'유라시아 초원' },
  indus:    { title:'계절풍의 길', region:'남아시아' },
  monsoon:  { title:'강 너머의 징', region:'동남아시아' },
  oasis:    { title:'황혼의 관문', region:'서아시아와 마그레브' },
  bronze:   { title:'청동 방패', region:'고대 지중해' },
  keep:     { title:'성채의 그림자', region:'중세 유럽' },
  march:    { title:'연기 속 대오', region:'근세와 근대' },
  savanna:  { title:'먼 곳의 응답', region:'사하라 이남 아프리카' },
  sun:      { title:'호수의 방벽', region:'북아메리카와 메소아메리카' },
  andes:    { title:'구름 위의 길', region:'안데스와 남미' },
};

// 지도에서 연고지가 들어간 사각형과 실제 활동 무대가 다른 인물은 따로 지정한다.
// 특히 몽골·발해·대월은 지도에서 모두 '중국과 이웃'에 들어갈 수 있다.
const campaigns = {
  lythuongkiet:'monsoon',
  philip:'march',
  deruyter:'march',
  goseonji:'steppe',
  ahmoseI:'nile', thutmose:'nile', ramesses:'nile', piye:'nile',
  ansiLord:'korea', daejo:'korea', yisunsin:'korea',
  leloi:'monsoon', tranhungdao:'monsoon',
  genghis:'steppe', subutai:'steppe', jebe:'steppe', batu:'steppe', yuanKhan:'steppe',
  kultegin:'steppe', timur:'steppe', jalal:'steppe', uzunAq:'steppe', trinring:'steppe',
  liyuanhao:'steppe', aguda:'steppe', xiuge:'steppe', nurhaci:'steppe', tuobatao:'steppe', murongke:'steppe',
  babur:'steppe', ghazniM:'indus', ghorid:'indus', ahmadshah:'indus',
  abumuslim:'oasis', nader:'oasis', alpArslan:'oasis', suleiman:'oasis', hayreddinC5:'oasis', mehmedII:'oasis', bayezidY:'oasis',
  doriaC5:'march', cordobaAD:'march', bayard:'march',
  yusuf:'oasis', abdrahman:'oasis', mumin:'oasis', yaqub:'oasis',
  seleukos:'bronze', eupator:'bronze', vercingetorix:'bronze',
  washington:'march', bolivar:'march',
};

// 원정지는 같은 열전 안에서도 달라진다. 본편과 재현이 공유하는 전투 ID로만 구분한다.
// 등장 장수, 번역된 제목, 장 번호나 전투 순서에는 의존하지 않는다.
const expeditions = {
  goseonji:{oasis:'qieshi shash talas',han:'shan tong'},
  aurelian:{oasis:'tyana immae daphne emesa palmyra'},
  bayard:{keep:'fornovo binasco canosa minervino mola genoa'},
  cordobaAD:{keep:'albuera tajara loja illora montefrio vega'},
  alexander: {
    oasis: 'antilibanos tyros-sea tyros gaza gaugamela uxioi gates chase axMard artakoana kossaioi',
    steppe: 'axLeg axGaza axFive kyropolis iaxartes',
    indus: 'aspasioi axValley massaga axOra aornos axChariots hydaspes axCarts sangala axDry axBrah axBank malloi axOxy axSecond axOre',
  },
  seleukos: { indus:'hydaspes indus', oasis:'gaza babylon reeds media susa' },
  caesar: { nile:'alexandria cjCherson eunostos cjIsland heptastadion nile' },
  napoleon: { nile:'fortAlexandria shubra pyramids salahieh cairo elarish aboukir', oasis:'jaffa tabor acre' },
  genghis: { han:'yehuling huihepu gmBai gmPass gmWest gmDex huailai gmRidge gmZhuo juyong', indus:'indus' },
  babur: {
    oasis:'qalatWall bdIce hazaraHill kabulSnow bdFlocks qandahar fiveDuels stoneBridge bdGardez bdFever bdMoat kabulGate',
    indus:'hanguValley bdSangur bdChaupara bajaur parhala bdSayyid lahoreField bdDipal panipat bdOmen khanwa chanderi gangesBridge bdCross bdGuns ghaghra',
  },
  ahmadshah: { oasis:'camp farrah ghazni herat nun mashhadFirst nisha cannon mashhadAgain mashhad' },
  ghorid: { oasis:'raghzar ghazna rudbar shadyakh quhistan karasu hazarasp andkhud' },
  ghazniM: {
    oasis:'ep169Herat ep169Nishapur ep169Tus ep169x0 ep169Merv ep169Ispahbud ep169Taq ep169Uq ep169Balkh ep169Ghur ep169GhurPlain ep169GhurWest ep169Khwarazm',
  },
  jalal: {
    indus:'ep168Center ep168x2 ep168Punjab ep168Balala ep168Pasrur ep168Multan ep168Uch',
    oasis:'ep168Tustar ep168Basra ep168Daquq ep168Qush ep168Erbil ep168Tabriz ep168First ep168x5 ep168Siege ep168x6 ep168Mush ep168x7 ep168Amid',
  },
  timur: { indus:'delhiElephants' },
  nader: { indus:'nsKhy nsKarnal' },
  shimazu: { korea:'ep152Jinju ep152Namwon ep152x3 ep152x4' },
  xuerengui: { korea:'ep149x5 ep149Cheonseong ep149Gibeol', steppe:'ep149x1 ep149x2 ep149North' },
};
const theatres = new Map();
for (const [campaign, routes] of Object.entries(expeditions)) {
  for (const [key, chapters] of Object.entries(routes)) {
    for (const chapter of chapters.split(' ')) theatres.set(campaign + '/' + chapter, key);
  }
}

function homeScore(book) {
  const region = book?.home && regionOf(book)?.id;
  switch (region) {
    case 'korea': return 'korea';
    case 'japan': return 'japan';
    case 'china': return 'han';
    case 'steppe': return 'steppe';
    case 'india': return 'indus';
    case 'southeast': return 'monsoon';
    case 'levant': return 'oasis';
    case 'westafrica':
    case 'southafrica': return 'savanna';
    case 'americas': return 'sun';
    case 'andes': return 'andes';
    case 'maghreb':
    case 'mediterranean':
    case 'easteurope':
    case 'europe': {
      // 곡을 고르는 대략적인 시대 구분. 생년 미상 인물도 마지막 활동 시점으로 구분한다.
      const end = book.life?.[1];
      if (end <= 600) return 'bronze';
      return end > 1500 ? 'march' : 'keep';
    }
    default: return 'bronze'; // 훈련과 지역 정보가 없는 구판 전투
  }
}

export function battleScore(book, data) {
  const id = data?.campaign ?? book?.id;
  const chapter = data?.chapter ?? data?.id;
  const key = theatres.get(id + '/' + chapter)
    ?? (Object.hasOwn(campaigns, id) ? campaigns[id] : homeScore(book));
  // 'sea'에는 로마 갤리선과 아메리카의 호수 전투도 포함된다.
  return key === 'korea' && data?.sea ? 'tide' : key;
}
