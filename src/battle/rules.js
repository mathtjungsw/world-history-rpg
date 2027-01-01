// 전투 수치를 모아 둔다. 난이도를 조정할 때는 이 파일만 바꾼다.

export const SIDES = {
  han: { name: '한' },
  chu: { name: '초' },
  qin: { name: '진' },
  xiongnu: { name: '흉노' },
  qi: { name: '제' },
  carthage: { name: '카르타고' },
  rome: { name: '로마' },
  tribe: { name: '부족' },
  joseon: { name: '조선' },
  wa: { name: '왜' },
  jurchen: { name: '여진' },
  mongol: { name: '몽골' },
  steppe: { name: '초원 부족' }, // 전투마다 sideNames에 부족 이름을 적는다
  jin: { name: '금' },
  khwarezm: { name: '호라즘' },
  macedon: { name: '마케도니아' },
  greek: { name: '그리스' },
  persia: { name: '페르시아' },
  india: { name: '인도' },
  gaul: { name: '갈리아' },
  pompey: { name: '폼페이우스 편' },
  egypt: { name: '이집트' },
  goryeo: { name: '고려' },
  yuan: { name: '원' },
  redturban: { name: '홍건적' },
  waegu: { name: '왜구' },
  royal: { name: '우왕 편' },
  wei: { name: '조조' },
  yellow: { name: '황건' },
  dong: { name: '동탁' },
  warlord: { name: '군벌' }, // 전투마다 sideNames에 이름을 적는다
  lu: { name: '여포' },
  hebei: { name: '원소' },
  shu: { name: '유비' },
  wu: { name: '손권' },
  wuhuan: { name: '오환' },
  guanzhong: { name: '관서' },
  france: { name: '프랑스' },
  britain: { name: '영국' },
  austria: { name: '오스트리아' },
  russia: { name: '러시아' },
  prussia: { name: '프로이센' },
  sardinia: { name: '사르데냐' },
  royalist: { name: '왕당파' },
  mamluk: { name: '맘루크' },
  ottoman: { name: '오스만' },
  spain: { name: '에스파냐' },
  allied: { name: '연합군' },
  tang: { name: '당' },
  sui: { name: '수' },
  song: { name: '송' },
  bandit: { name: '도적' }, // 전투마다 sideNames에 이름을 적는다
  xueqin: { name: '설거' },
  dingyang: { name: '유무주' },
  zheng: { name: '왕세충' },
  xia: { name: '두건덕' },
  turk: { name: '돌궐' },
  donggong: { name: '태자 편' },
  goguryeo: { name: '고구려' },
  ayyubid: { name: '아이유브' },
  fatimid: { name: '파티마' },
  frank: { name: '프랑크' },
  zengid: { name: '장기 왕조' },
  nizari: { name: '암살단' },
  crusader: { name: '십자군' },
  valois: { name: '샤를 편' },
  england: { name: '잉글랜드' },
  burgundy: { name: '부르고뉴' },
  angevin: { name: '리처드 편' },
  plantagenet: { name: '헨리 2세' },
  aquitaine: { name: '아키텐' },
  capet: { name: '프랑스' },
  cyprus: { name: '키프로스' },
  messina: { name: '메시나' },
  hubaekje: { name: '후백제' },
  silla: { name: '신라' },
  oda: { name: '오다' },
  imagawa: { name: '이마가와' },
  saito: { name: '사이토' },
  azai: { name: '아자이' },
  asakura: { name: '아사쿠라' },
  uesugi: { name: '우에스기' },
  genji: { name: '미나모토' }, heike: { name: '다이라' },
  dateClan: { name: '다테' },
  takeda: { name: '다케다' },
  ikko: { name: '혼간지' },
  mori: { name: '모리' },
  akechi: { name: '아케치' },
  toyotomi: { name: '도요토미' },
  shibata: { name: '시바타' },
  wallachia: { name: '왈라키아' },
  epirus: { name: '에페이로스' },
  afshar: { name: '아프샤르' },
  hussites: { name: '후스파' },
  empireFB: { name: '신성 로마 제국' },
  wessex: { name: '웨식스' },
  danes: { name: '데인인' },
  scotland: { name: '스코틀랜드' },
  sparta: { name: '스파르타' },
  seljuk: { name: '셀주크' },
  normans: { name: '노르만' },
  ndwandwe: { name: '은드완드웨' },
  zulu: { name: '줄루' },
  opposition: { name: '상대군' },
  tokugawa: { name: '도쿠가와' },
  shimazu: { name: '시마즈' },
  hojo: { name: '호조' },
  daimyo: { name: '다이묘' }, // 전투마다 sideNames에 집안 이름을 적는다
  continental: { name: '대륙군' },
  crown: { name: '영국군' },
  hessian: { name: '헤센군' },
  loyalist: { name: '왕당파' },
  newfrance: { name: '프랑스군' },
  nations: { name: '원주민 연합' }, // 전투마다 sideNames에 부족의 이름을 적는다
  mysore: { name: '마이소르' },
  maratha: { name: '마라타' },
  denmark: { name: '덴마크' },
  numidia: { name: '누미디아' },
  seleucid: { name: '시리아' },
  nanzhong: { name: '남중' },
  zhao: { name: '조' },
  baekje: { name: '백제' },
  bidam: { name: '비담군' },
  yamato: { name: '왜' },
  gaya: { name: '가야' },
  khitan: { name: '거란' },
  buyeo: { name: '동부여' },
  yan: { name: '후연' },
  colombia: { name: '독립군' },
  osman: { name: '오스만' }, // 16세기의 오스만. 나폴레옹 편의 오스만(ottoman)과는 차림이 다르다
  hungary: { name: '헝가리' },
  hospital: { name: '성 요한 기사단' },
  habsburg: { name: '합스부르크' },
  safavid: { name: '사파비' },
  sur: { name: '수르' },
  // 탁발도 편. 북연은 후연(yan), 산호와 하동 설씨는 부족(tribe), 유송은 북부군(beifu)의 차림을 그대로 쓴다
  rouran: { name: '유연' },
  helian: { name: '하나라' }, // 혁련발발이 세운 흉노의 나라
  juqu: { name: '북량' },
  // 이존욱 편. 유수광과 진주, 926년의 반란군은 연나라(dayan), 거란은 khitan의 차림을 그대로 쓴다
  hedong: { name: '진나라' }, // 진양의 사타 군대. 923년부터 후당
  houliang: { name: '양나라' }, // 주온이 세운 후량
  // 라젠드라 1세 편
  chola: { name: '촐라' },
  kalyani: { name: '서찰루키아' },
  alupa: { name: '툴루바' },
  pandya: { name: '판디야' },
  chera: { name: '케랄라' },
  odra: { name: '오타' },
  // 테오도리크 편. 고트(goth)와 동로마(byzantium)는 벨리사리우스 편에 있다
  sarmatia: { name: '사르마티아' },
  bulgar: { name: '불가르' },
  gepid: { name: '게피다이' },
  odoacer: { name: '오도아케르군' },
  // 클로비스 1세 편. 서고트는 고트(goth)를 쓴다
  merovi: { name: '프랑크' },
  // 압드 알라흐만 1세 편
  fihr: { name: '피흐르' },
  yaman: { name: '예멘 사람들' },
  ansar: { name: '사라고사' },
  vascon: { name: '바스콘' },
  // 유수프 이븐 타슈핀 편
  murabit: { name: '무라비트' },
  sus: { name: '수스' },
  zenata: { name: '제나타' },
  ghomara: { name: '산지 부족' },
  castile: { name: '카스티야' },
  sevilla: { name: '세비야' },
  syagrius: { name: '시아그리우스군' },
  thoring: { name: '튀링겐' },
  alaman: { name: '알라만' },
  burgund: { name: '부르군트' },
  salian: { name: '캉브레' },
  byzantium: { name: '동로마' }, // 6세기의 동로마. 옛 로마(rome)와는 차림이 다르다
  sasan: { name: '사산 페르시아' },
  vandal: { name: '반달' },
  goth: { name: '고트' },
  mutiny: { name: '반란군' }, // 니카의 폭도와 아프리카의 반란군
  timur: { name: '티무르' },
  iran: { name: '이란 제후' }, // 전투마다 sideNames에 성이나 제후의 이름을 적는다
  jochi: { name: '킵차크' },
  georgia: { name: '조지아' },
  daiviet: { name: '대월' },
  babur: { name: '바부르' },
  uzbek: { name: '우즈베크' },
  rajput: { name: '메와르' },
  kemet: { name: '이집트' }, // 기원전 15세기의 이집트. 클레오파트라 때의 이집트(egypt)와는 차림이 다르다
  kadesh: { name: '카데시' },
  canaan: { name: '가나안' }, // 전투마다 sideNames에 도시의 이름을 적는다
  hatti: { name: '히타이트' },
  mitanni: { name: '미탄니' },
  // 에자나 편
  aksum: { name: '악숨' },
  agwezat: { name: '아그웨잣' },
  sarane: { name: '사라네' },
  noba: { name: '노바' },
  // 사무드라굽타 편
  gupta: { name: '굽타' },
  naga: { name: '나가' },
  kosala: { name: '코살라' },
  atavi: { name: '숲 나라' },
  kalinga: { name: '바닷가 나라' },
  vengi: { name: '벵기' },
  pallava: { name: '팔라바' },
  pushkara: { name: '푸슈카라나' },
  // 수필룰리우마 1세 편
  kaska: { name: '카스카' },
  hayasa: { name: '하야사' },
  arzawa: { name: '아르자와' },
  isuwa: { name: '이수와' },
  shasu: { name: '샤수' },
  herd: { name: '코끼리 떼' },
  jhansi: { name: '잔시' },
  orchha: { name: '오르차' },
  raj: { name: '영국' }, // 1858년 인도의 영국군. 나폴레옹 때의 영국(britain)과는 차림이 다르다
  sindhia: { name: '신디아' },
  // 춘추시대의 나라. 초한지의 제(qi)와 초(chu), 여포(lu)와는 다른 진영이다
  qiguo: { name: '제' },
  luguo: { name: '노' },
  yanguo: { name: '연' },
  zhuxia: { name: '제후' },
  zhouwang: { name: '주' },
  shanrong: { name: '산융' },
  guzhu: { name: '고죽' },
  chidi: { name: '북적' },
  caiguo: { name: '채' },
  chuguo: { name: '초' },
  // 키루스 편. 페르시아는 알렉산드로스 편과 같은 진영을 쓴다
  media: { name: '메디아' },
  lydia: { name: '리디아' },
  saka: { name: '사카' },
  babylon: { name: '바빌로니아' },
  massagetae: { name: '마사게타이' },
  // 찬드라굽타 편. 마케도니아와 시리아는 앞의 열전과 같은 진영을 쓴다
  maurya: { name: '마우리아' },
  nanda: { name: '난다' },
  // 카롤루스 편. 살라딘 편의 프랑크(십자군)와 다른 진영이다. 아키텐은 리처드 편과 같은 진영을 쓴다
  karling: { name: '프랑크 왕국' },
  saxon: { name: '작센' },
  lombard: { name: '랑고바르드' },
  saracen: { name: '사라센' },
  wilzi: { name: '빌치' },
  avar: { name: '아바르' },
  // 주원장 편. 원나라는 이성계 편과 같은 진영을 쓴다
  ming: { name: '주원장' },
  chenhan: { name: '진우량' },
  zhangwu: { name: '장사성' },
  // 순디아타 편
  mali: { name: '말리' },
  sosso: { name: '소소' },
  hillfolk: { name: '산 사람들' },
  diaghan: { name: '디아간' },
  kita: { name: '키타' },
  // 파차쿠티 편. 신치는 전쟁 때 뽑는 고을의 우두머리다
  inca: { name: '잉카' },
  chanca: { name: '찬카' },
  panaka: { name: '우르코 편' },
  sinchi: { name: '신치들' },
  soras: { name: '소라스' },
  colla: { name: '코야' },
  // 아슈르바니팔 편. 티로스는 가나안, 바빌론과 감불루는 바빌로니아와 같은 진영을 쓴다
  ashur: { name: '아시리아' },
  kush: { name: '쿠시' },
  mannai: { name: '만나이' },
  elam: { name: '엘람' },
  arab: { name: '아랍' },
  lion: { name: '사자 떼' },
  // 자야바르만 7세 편
  khmer: { name: '크메르' },
  cham: { name: '참파' },
  // 샤푸르 1세 편. 페르시아는 벨리사리우스 편, 로마는 카이사르 편과 같은 진영을 쓴다
  parthia: { name: '파르티아' },
  hatra: { name: '하트라' },
  palmyra: { name: '팔미라' },
  // 악비 편. 금나라는 칭기즈 칸 편과 같은 진영을 쓴다
  yuejia: { name: '악가군' },
  daqi: { name: '제' },
  dongting: { name: '양요군' },
  catherine: { name: '러시아' }, // 18세기의 러시아. 나폴레옹 편의 러시아(russia)와는 차림이 다르다
  // 얀 소비에스키 편. 1651~1691년. 폴란드(rzecz), 스웨덴(vasa), 러시아(muscovy)는 구스타브 아돌프 편, 오스만(osman)은 술레이만 편의 진영을 함께 쓴다
  krym: { name: '크림 칸국' },
  kozak: { name: '코사크' },
  taungoo: { name: '따웅우' },
  hanthawaddy: { name: '한타와디' },
  ava: { name: '아바' },
  shan: { name: '샨' },
  arakan: { name: '아라칸' },
  ayutthaya: { name: '아유타야' },
  lanna: { name: '란나' },
  lanxang: { name: '란상' },
  // 구스타브 아돌프 편. 1611~1632년. 넬슨 편의 덴마크(denmark), 나폴레옹 편의 러시아, 카를 5세 편의 황제군(kaiser)과는 때와 차림이 다르다
  redshirts: { name: '붉은 셔츠대' },
  norseKing: { name: '노르웨이' },
  vasa: { name: '스웨덴' },
  oldenburg: { name: '덴마크' },
  muscovy: { name: '러시아' },
  rzecz: { name: '폴란드' },
  ferdinand: { name: '황제군' }, // 페르디난트 2세의 군대
  liga: { name: '가톨릭 동맹' },
  tercio: { name: '에스파냐' },
  // 앙리 4세 편. 1570~1600년. 왕의 군대(lily)는 카를 5세 편, 에스파냐(tercio)는 구스타브 아돌프 편의 진영을 함께 쓴다
  navarre: { name: '나바라' },
  ligue: { name: '가톨릭 동맹' }, // 독일의 가톨릭 동맹(liga)과는 다른 프랑스의 동맹이다
  savoia: { name: '사보이' },
  // 바이바르스 편. 1250~1277년. 나폴레옹 편의 맘루크(mamluk)보다 오백 년 앞선 사람들이다
  bahri: { name: '바흐리' },
  cairo: { name: '카이로' },
  ilkhan: { name: '일 칸국' },
  templar: { name: '성전기사단' },
  hospitaller: { name: '구호기사단' }, // 13세기 시리아의 성들. 로도스의 성 요한 기사단(hospital)과 같은 기사단이다
  teutonic: { name: '튜턴 기사단' },
  antioch: { name: '안티오키아' },
  cilicia: { name: '킬리키아' },
  // 카를 5세 편. 1535~1554년. 술레이만 편의 오스만, 합스부르크와는 차림이 다르다
  kaiser: { name: '황제군' },
  corsair: { name: '바르바로사' },
  algiers: { name: '알제' },
  cleves: { name: '클레베' },
  lily: { name: '프랑스' }, // 16세기의 프랑스. 나폴레옹 편의 프랑스(france)와는 차림이 다르다
  schmalk: { name: '신교 동맹' },
  // 이츠코아틀 편. 1427~1440년
  mexica: { name: '멕시카' },
  tepanec: { name: '테파넥' },
  acolhua: { name: '아콜우아' },
  xochimilca: { name: '소치밀코' },
  cuitlahuaca: { name: '쿠이틀라우악' },
  tlalhuica: { name: '틀랄우이카' },
  chalca: { name: '찰코' },
  // 크리슈나데바라야 편. 1509~1529년
  vijaya: { name: '비자야나가르' },
  gajapati: { name: '가자파티' },
  bijapur: { name: '비자푸르' },
  ummattur: { name: '우마투르' },
  portugal: { name: '포르투갈' },
  // 아부 무슬림 편. 747~754년. 메르브의 예멘계 아랍 사람은 벨리사리우스 편의 arab을 쓴다
  abbasid: { name: '아바스' },
  umayyad: { name: '우마이야' },
  sogd: { name: '소그드' },
  syria: { name: '시리아' },
  // 수레나 편. 기원전 55~53년. 파르티아는 샤푸르 편의 parthia를, 로마는 카이사르 편의 rome을, 알카우도니오스는 벨리사리우스 편의 arab을 그대로 쓴다
  mithrid: { name: '미트리다테스군' },
  osroene: { name: '오스로에네' },
  armenia: { name: '아르메니아' },
  // 야율휴가 편. 965~989년. 요나라는 광개토대왕 편의 khitan을, 송나라는 이원호 편의 dasong을 그대로 쓴다
  wugu: { name: '오고부' },
  // 양소 편. 575~604년. 북주와 수나라는 을지문덕 편의 sui를, 돌궐은 이세민 편의 turk를 그대로 쓴다
  beiqi: { name: '북제' },
  chen: { name: '진' }, // 남조의 마지막 나라. 진시황의 진(qin)과 다르다
  jiangnan: { name: '강남군' },
  hanwang: { name: '한왕 군' },
  // 완안아골타 편. 1115년부터는 금나라라 부른다. 다른 여진 부족과 거란은 앞 열전의 것을 쓴다
  wanyan: { name: '완안부' },
  // 이원호 편. 11세기 서하와 북송. 회흘과 토번, 거란은 앞 열전의 것을 쓴다
  tangut: { name: '서하' },
  dasong: { name: '송나라' },
  // 곽자의 편. 755~767년. 당나라는 이세민 편의 tang을 그대로 쓴다
  dayan: { name: '연나라' }, // 안녹산과 안경서, 사사명의 군대
  huihe: { name: '회흘' },
  // 퀼 테긴 편. 701~716년. 돌궐은 이세민 편의 turk를, 당나라는 tang을 그대로 쓴다. 바이르쿠와 이즈길은 oguz로, 코슈는 turgesh로 묶었다
  kyrgyz: { name: '키르기스' },
  turgesh: { name: '튀르기시' },
  karluk: { name: '카를룩' },
  oguz: { name: '오구즈' },
  azfolk: { name: '아즈' },
  tubo: { name: '토번' },
  yanqi: { name: '언기' }, // 가르친링 편. 687년 무렵. 토번은 곽자의 편의 tubo를, 당나라는 tang을 그대로 쓴다
  // 모용각 편. 4세기. 전연은 유유 편과 광개토대왕 편의 후연(yan)보다 앞선 나라라 차림을 따로 그렸다. 고구려와 부여, 동진(beifu)은 앞의 차림을 그대로 쓴다
  murong: { name: '전연' },
  ghorid: { name: '고르' },
  ghaznavid: { name: '가즈니' },
  chauhan: { name: '차우한' },
  solanki: { name: '구자라트' },
  gahadavala: { name: '카나우지' },
  khokhar: { name: '코카르' },
  houzhao: { name: '후조' }, // 소림과 여호의 군대도 이 차림을 빌려 쓴다
  yuwen: { name: '우문부' },
  ranwei: { name: '염위' },
  duankan: { name: '단감군' },
  // 유유 편. 5세기 초 동진의 북부군과 그 적들. 남연의 선비는 후연(yan)의 차림을 그대로 쓴다
  beifu: { name: '북부군' },
  wudou: { name: '손은군' }, // 오두미도의 반란군. 뒤에는 노순군
  huanchu: { name: '환초' }, // 환현이 세운 초나라. 사마휴지의 형주군도 이 차림을 쓴다
  tuoba: { name: '북위' },
  // 척계광 편. 고려 말의 왜구보다 백여든 해쯤 뒤이고, 쇠뿔 투구를 새로 그렸다. 중국 사람이 많이 섞여 있었다
  wokou: { name: '왜구' },
  // 복건과 광동의 해적. 강서의 산적도 이 차림을 빌려 쓴다
  haidao: { name: '해적' },
  // 곽거병 편. 유방 편의 흉노보다 여든 해쯤 뒤이고, 펠트 모자와 천막 진영을 새로 그렸다
  hunnu: { name: '흉노' },
  // 누르하치 편. 다른 여진 부족은 고려·조선 편의 여진과, 할하와 코르친은 몽골과 같은 진영을 쓴다. 명나라 끝 무렵의 군대는 주원장(ming)과 차림이 다르다
  manju: { name: '건주여진' },
  daming: { name: '명나라' },
  // 백기 편. 전국시대의 나라다. 초나라는 관중 편과 같은 진영을 쓴다. 초한지의 진(qin), 한신 편의 조(zhao), 조조(wei)와는 차림이 다르다
  qinguo: { name: '진' },
  hanguo: { name: '한' },
  weiguo: { name: '위' },
  zhaoguo: { name: '조' },
  poland: { name: '폴란드' }, // 바르 연맹과 1794년의 봉기군. 전투마다 sideNames에 이름을 적는다
  songhai: { name: '송가이' },
  jagiellon: { name: '폴란드·리투아니아' }, // 전투마다 sideNames에 빌뉴스군·리투아니아군·폴란드군을 나누어 적는다
  trakai: { name: '비타우타스' },
  ordensland: { name: '독일 기사단' }, // 1383~1422년의 프로이센 쪽 기사단. 앞 시대의 튜턴 기사단(teutonic)과는 차림이 다르다
  opole: { name: '오폴레' },
  volhyn: { name: '시비드리기에우워' },
  toison: { name: '부르고뉴' }, // 15세기 후반, 용담공 샤를 때의 부르고뉴. 잔 다르크 때의 부르고뉴(burgundy)와는 차림이 다르다
  ghent: { name: '헨트' },
  louisxi: { name: '프랑스' }, // 루이 11세 때의 프랑스
  liege: { name: '리에주' }, // 전투마다 sideNames에 리에주와 디낭을 나누어 적는다
  gelre: { name: '네이메헌' },
  rheinland: { name: '노이스' }, // 노이스와 황제군
  lorraine: { name: '로렌' },
  swiss: { name: '스위스' },
  rusi: { name: '루시' }, // 10세기의 키이우 루시. 나폴레옹 때의 러시아(russia)와는 차림이 다르다
  khazar: { name: '하자르' },
  alania: { name: '야시' }, // 전투마다 sideNames에 야시와 카소그를 나누어 적는다
  vyatich: { name: '뱌티치' },
  preslav: { name: '불가리아' },
  pecheneg: { name: '페체네그' },
  romaioi: { name: '동로마' }, // 10세기의 동로마. 6세기의 동로마(byzantium)와는 차림이 다르다
  mossi: { name: '모시' },
  baru: { name: '손니 바루' },
  maga: { name: '바카르 마가' },
  borgu: { name: '보르구' },
  hausa: { name: '카트시나' },
  kebbi: { name: '칸타' },
  // 다비트 4세 편. 조지아(georgia)는 티무르 편의 것을 함께 쓴다
  kakheti: { name: '카헤티' },
  turkmen: { name: '투르크' },
  ganja: { name: '간자' },
  tiflis: { name: '트빌리시' },
  shirvan: { name: '시르반' },
  darband: { name: '데르벤트' },
  ilghazi: { name: '일가지' },
  // 칼로얀 편. 동로마(romaioi)는 스뱌토슬라프 편의 것을 함께 쓴다
  asenid: { name: '불가리아' },
  latinos: { name: '라틴' }, // 1204년에 콘스탄티노폴리스를 차지한 십자군의 제국. 살라딘 편의 십자군(crusader)과 구별한다
  // 벨러 4세 편. 불가리아(asenid)와 몽골(mongol)은 다른 편의 것을 함께 쓴다
  arpad: { name: '헝가리' }, // 아르파드 왕조. 16세기의 헝가리(hungary)와는 차림이 다르다
  halych: { name: '루시' }, // 할리치와 볼히니아의 공들
  babenberg: { name: '오스트리아' },
  premysl: { name: '보헤미아' },
  // 오타카르 2세 편
  vaclav: { name: '왕의 군대' },
  wittel: { name: '바이에른' },
  samb: { name: '잠비아' },
  krain: { name: '크라인' },
  rudolf: { name: '독일' },
  // 미트리다테스 6세 편. 로마(rome)는 다른 편의 것을 함께 쓴다
  pontos: { name: '폰토스' },
  kappadok: { name: '카파도키아' },
  karia: { name: '카리아' },
  rhodos: { name: '로도스' },
  lykia: { name: '리키아' },
  achaioi: { name: '아카이아이' }, // 캅카스 바닷가에 살던 부족. 그리스 본토의 아카이아와 다르다
  kyzikos: { name: '키지코스' },
  perinthos: { name: '페린토스' },
  chotene: { name: '코테네' },
  // 스테판 두샨 편. 불가리아(asenid)는 칼로얀 편의 것을 함께 쓴다
  nemanjic: { name: '세르비아' }, // 네마니치 왕조
  beylikBY: { name: '아나톨리아 토후군' },
  qingKX: { name: '청군' },
  coastKX: { name: '연해 세력' },
  vocKX: { name: '네덜란드 동인도회사' },
  republicDR: { name: '네덜란드 공화국' },
  alemanAU: { name: '알레만니' },
  iuthAU: { name: '유퉁기' },
  carpiAU: { name: '카르피' },
  gallicAU: { name: '갈리아 제국' },
  raska: { name: '왕의 군대' }, // 두샨의 아버지 우로시 3세를 따르는 세르비아 군대
  bosnia: { name: '보스니아' },
  palaiologos: { name: '동로마' }, // 14세기의 동로마. 10~12세기의 동로마(romaioi)와는 차림이 다르다
  anjou: { name: '헝가리' }, // 앙주 왕조의 헝가리. 아르파드 왕조(arpad)나 16세기의 헝가리(hungary)와는 차림이 다르다
  // 아흐마드 샤 두라니 편. 페르시아(afshar)와 마라타(maratha), 시크(misl)는 다른 편의 것을 함께 쓴다
  durrani: { name: '아프간' }, // 두라니 왕조. 란지트 싱 편의 바라크자이(barakzai)와는 차림이 다르다
  mughal: { name: '무굴' }, // 18세기 라호르와 델리의 군대
  khurasan: { name: '후라산' }, // 헤라트와 니샤푸르, 마슈하드의 군대
  jat: { name: '자트' },
  baloch: { name: '발루치' },
  // 란지트 싱 편
  khalsa: { name: '시크' }, // 란지트 싱의 군대
  misl: { name: '미슬' }, // 그와 맞선 시크 우두머리들
  nawab: { name: '나와브' }, // 펀자브의 이슬람 성주들
  pahari: { name: '산악' }, // 산기슭의 우두머리들
  gorkha: { name: '구르카' },
  barakzai: { name: '아프간' },
  // 아폰수 1세 편
  borgonha: { name: '포르투갈' },
  leones: { name: '레온' }, // 갈리시아의 백작들까지 함께 묶는다
  gharb: { name: '안달루스' }, // 이베리아 서쪽의 무슬림 도시들
  saffarid: { name: '사파르' },
  bost: { name: '부스트' },
  zunbil: { name: '준빌' },
  khariji: { name: '카와리지' },
  tahirid: { name: '타히르' },
  banijur: { name: '바니주르' },
  alids: { name: '타바리스탄' },
  wasil: { name: '파르스 토호' },
  muwahhid: { name: '알모아데' },
  // 압드 알무민 편
  sanhaja: { name: '산하자' },
  sebta: { name: '세우타' },
  barghawata: { name: '바르가와타' },
  tunis: { name: '튀니스' },
  // 이드리스 알로마 편. 투아레그(tuareg)는 손니 알리 편의 것을 함께 쓴다
  bornu: { name: '보르누' },
  ngafata: { name: '은가파타' },
  amsaka: { name: '암사카' },
  kano: { name: '카노' },
  tubu: { name: '투부' },
  mandara: { name: '만다라' },
  ngizim: { name: '은기짐' },
  makari: { name: '마카리' },
  bulala: { name: '불랄라' },
  kenaniyya: { name: '케나니야' },
  aragon: { name: '아라곤' },
  ricos: { name: '아라곤 귀족' },
  urgell: { name: '우르헬' },
  mayurqa: { name: '마요르카' },
  balansiya: { name: '발렌시아' },
  xateba: { name: '하티바' },
  azraq: { name: '알아즈라크' },
  mursiya: { name: '무르시아' },
  empuries: { name: '엠푸리에스' },
  dogon: { name: '툰디' },
  jenne: { name: '젠네' },
  tuareg: { name: '투아레그' },
  fula: { name: '풀라니' },
};

// strong: 이 병과가 유리한 상대. 책략가와 치료사는 상성이 없고, 코끼리는 화살과 투창에 약하다.
// reach: 책략이 더 멀리 닿는 칸 수
export const TYPES = {
  shield: { name: '방패병', move: 3, range: 1, strong: ['cavalry'], trait: '방패 대기 시 다음 차례까지 일반 피해 −30% · 턴 종료 제외' },
  mountain: { name: '산악병', move: 4, range: 1, strong: [], trait: '숲 이동 비용 1 · 산 2 · 기병에 약함' },
  infantry: { name: '보병', move: 4, range: 1, strong: ['cavalry'] },
  cavalry: { name: '기병', move: 6, range: 1, strong: ['mountain', 'archer', 'horsearcher', 'musket', 'cannon'] },
  // 긴 창을 두 손으로 쥔 밀집대. 맞붙으면 가장 강하지만 느리고, 화살과 코끼리에 약하다.
  spear: { name: '창병', move: 3, range: 1, strong: ['shield', 'mountain', 'infantry', 'cavalry', 'chariot'] },
  // 말을 달리며 활을 쏜다. 기병처럼 산에 들어가지 못하고, 바짝 붙어 싸우는 기병에게 약하다.
  horsearcher: { name: '궁기병', move: 5, range: 2, strong: ['shield', 'mountain', 'infantry', 'spear'] },
  archer: { name: '궁병', move: 4, range: 2, strong: ['shield', 'mountain', 'infantry', 'elephant', 'spear'] },
  // 총과 대포. 보병을 멀리서 무너뜨리지만 달려드는 기병에게 약하다. 포병은 세 칸까지 치는 대신 느리고, 산과 강에 대포를 끌고 갈 수 없다.
  musket: { name: '총병', move: 4, range: 2, strong: ['shield', 'mountain', 'infantry', 'spear', 'archer', 'elephant'] },
  cannon: { name: '포병', move: 3, range: 3, strong: ['shield', 'mountain', 'infantry', 'musket', 'spear', 'elephant'] },
  elephant: { name: '코끼리', move: 4, range: 1, strong: ['cavalry', 'spear'] },
  // 말 두 마리가 끄는 수레에서 활을 쏜다. 평지에서는 기병만큼 빠르지만 숲에서는 아주 느리고, 산과 강에는 바퀴가 들어가지 못한다.
  chariot: { name: '전차', move: 6, range: 2, strong: ['shield', 'mountain', 'infantry', 'archer'] },
  strategist: { name: '책략가', move: 4, range: 2, reach: 1 },
  healer: { name: '치료사', move: 4, range: 1, reach: 1 },
  // 배. 바다에서만 쓴다. 판옥선은 대포로 두 칸까지 치고, 거북선과 세키부네는 바로 옆에서 싸운다.
  panok: { name: '판옥선', move: 4, range: 2, strong: ['atake'] },
  turtle: { name: '거북선', move: 5, range: 1, strong: ['seki'], order:'charge' },
  seki: { name: '세키부네', move: 5, range: 1, strong: ['panok'] },
  atake: { name: '아타케부네', move: 4, range: 2 },
  // 지중해의 배. 삼단노선은 뱃머리로 들이받고, 오단노선은 갑판에 얹은 투석기로 두 칸까지 친다.
  trireme: { name: '삼단노선', move: 5, range: 1, strong: ['quinquereme'], order:'charge' },
  quinquereme: { name: '오단노선', move: 4, range: 2 },
  // 후삼국의 배. 누선은 갑판에 올린 누각에서 활을 두 칸까지 쏘고, 쾌선은 빨리 다가가 붙는다.
  nuseon: { name: '누선', move: 4, range: 2 },
  kwaeseon: { name: '쾌선', move: 5, range: 1, strong: ['nuseon'] },
  // 게임에서 가정한 방화 효과. 실제 철판의 범위와 화재 피해는 불확실하다.
  tekko: { name: '철갑선', move: 3, range: 2, strong: ['seki', 'atake'], fireResist:50 },
  // 18세기의 돛배. 프리깃은 빠르고, 전열함은 대포를 두 층으로 실어 무겁게 친다.
  // 노를 젓는 무장 보트는 큰 배의 대포가 닿지 않는 밑으로 파고들지만, 빠른 프리깃에게 잡힌다.
  frigate: { name: '프리깃', move: 5, range: 2, strong: ['gunboat'] },
  liner: { name: '전열함', move: 4, range: 2, strong: ['frigate'], order:'broadside' },
  gunboat: { name: '무장 보트', move: 5, range: 1, strong: ['liner'], order:'close' },
};

// 바다에 나온 장수가 타는 배. 장수 자료의 sea가 있으면 그 배를 타고, 책략가와 치료사는 배 위에서도 맡은 일이 같다.
// 그 밖에는 그 전투의 배(usual)를 탄다.
export const shipOf = ({ type, sea }, usual) => sea ?? (['strategist', 'healer'].includes(type) ? type : usual);

// cost: 이동 비용, cover: 지형 방어율, guard: 방어력 배율,
// fire: 화계 피해 배율, heal: 턴마다 회복하는 비율, blocks: 들어갈 수 없는 병과, slow: 이동 비용이 따로 정해진 병과, water: 배만 다니는 곳
export const TERRAIN = {
  '.': { name: '평지', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [] },
  f: { name: '숲', cost: 2, cover: 0.2, guard: 1, fire: 1.5, heal: 0, blocks: [], slow: { mountain: 1, chariot: 4 } },
  m: { name: '산', slow: { mountain: 2 }, cost: 3, cover: 0.3, guard: 1, fire: 1, heal: 0, blocks: ['cavalry', 'horsearcher', 'elephant', 'cannon', 'chariot'] },
  d: { name: '깊은 강', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [], water: true },
  ...Object.fromEntries(['b','B'].map(key => [key, { name: '다리', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [] }])),
  ...Object.fromEntries(['n','N'].map(key => [key, { name: '나루터', cost: 2, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [] }])),
  r: { name: '얕은 강(여울)', cost: 3, cover: 0, guard: 0.8, fire: 1, heal: 0, blocks: ['elephant', 'cannon', 'chariot'] },
  c: { name: '성', cost: 1, cover: 0.4, guard: 1, fire: 1, heal: 0.05, blocks: [] },
  s: { name: '바다', cost: 1, cover: 0, guard: 1, fire: 1, heal: 0, blocks: [], water: true },
  w: { name: '거센 물살', cost: 2, cover: 0, guard: 0.8, fire: 1, heal: 0, blocks: [], water: true },
};

export const COMBAT = {
  power: 0.3,
  strong: 1.25,
  weak: 0.8,
  counter: 0.7,
  level: 0.05, // 상대보다 레벨이 1 높을 때마다 더 주는 피해. 낮으면 그만큼 덜 준다
  levelMost: 0.5,
};

// target: 책략을 쓸 수 있는 상대
export const TACTICS = {
  fire: { name: '화계', target: 'enemy', range: 3, power: 0.2 },
  heal: { name: '회복', target: 'ally', range: 2, power: 0.3 },
  confuse: { name: '혼란', target: 'enemy', range: 3 },
};
