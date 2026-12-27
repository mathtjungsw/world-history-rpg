// 기술명과 대사는 게임용 창작이다. 전투 판정은 역할별로 공유한다.
const roles = {
  rush: '육상 인접 적 공격 · 바로 뒤 적에 50% 피해',
  pincer: '육상 인접 적 공격 · 공격 방향의 좌우 적에 각각 30% 피해',
  volley: '육상 사거리 내 적 공격 · 인접 적 최대 2부대에 각각 30% 피해',
  snare: '3칸 이내 적과 상하좌우 적의 다음 이동 봉쇄 · 공격 가능',
  fleet: '함선 사거리 내 적선 공격 · 인접 적선 최대 2척에 각각 30% 피해',
};

const assignments = {
    "jiangwei": [
    "rush",
    "기산의창",
    "나는 어제와 같은 사람인데 돌아갈 곳이 달라졌다."
  ],
    "choiyeong": [
    "rush",
    "홍산돌파",
    "내 손에 남길 것은 무엇인가."
  ],
    "khalid": [
    "rush",
    "사막의기동",
    "산등성이 위의 활을 보라."
  ],
    "haraldIII": [
    "rush",
    "북해의도끼",
    "내 방패도 저 줄에 세우겠다."
  ],
    "hodong": [
    "volley",
    "옥저의활",
    "궁 안의 사람들은 내 이름보다 어머니의 이름부터 묻는다."
  ],
    "charlesXII": [
    "volley",
    "청색전열",
    "모두가 내가 어디로 갈지 기다리는군."
  ],
    "peterI": [
    "volley",
    "근위일제사격",
    "저 호수 다음에는 무엇이 있을까."
  ],
    "leloi": [
    "rush",
    "람선의칼",
    "저 산에 들어가면 다시 논을 갈 날이 올까."
  ],
    "garibaldi": [
    "volley",
    "붉은일제사격",
    "고향의 산이 수평선에 잠겼다."
  ],
    "banchao": [
    "rush",
    "서역기습",
    "남의 글만 베끼다 늙고 싶지 않다."
  ],
    "akbar": [
    "rush",
    "황제의진격",
    "나를 위해 친 천막인데 내 명령을 기다리는 사람은 적구나."
  ],
    "jeongji": [
    "rush",
    "관음포진격",
    "마을마다 보초만 세워서는 늦는다."
  ],
    "zhangliao": [
    "rush",
    "소요진돌격",
    "오늘부터 다른 깃발 아래 선다."
  ],
    "spartacus": [
    "rush",
    "쇠사슬절단",
    "오늘은 관객이 없다."
  ],
    "hamilcar": [
    "rush",
    "번개의창",
    "항구와 산길을 함께 잡겠다."
  ],
    "simayi": [
    "snare",
    "지구의계",
    "지도에서 하루는 손가락 한 마디다."
  ],
    "luxun": [
    "snare",
    "연영봉쇄",
    "밭이 비면 군량도 없다."
  ],
    "gimchunchu": [
    "snare",
    "외교의수",
    "살아서 돌아오겠네."
  ],
    "ramesses": [
    "volley",
    "태양의화살",
    "전차를 돌려 시위를 당겨라!"
  ],
    "themistocles": [
    "rush",
    "뱃머리의창",
    "방패 사이에 틈을 주지 마라!"
  ],
    "masamuneD": [
    "rush",
    "초승달돌격",
    "달이 기울기 전에 돌파한다!"
  ],
    "yoshitsune": [
    "rush",
    "산길의기습",
    "고삐를 짧게 잡아라!"
  ],
    "alpArslan": [
    "volley",
    "기마연사",
    "돌아서며 쏴라!"
  ],
    "gwonyul": [
    "snare",
    "목책방진",
    "발을 묶고 화살을 아껴라!"
  ],
    "weiqing": [
    "pincer",
    "양익포위",
    "두 날개를 펼쳐라!"
  ],
    "kimsimin": [
    "volley",
    "성루일제사격",
    "사거리 안에 들면 함께 쏴라!"
  ],
    "tecumseh": [
    "volley",
    "숲의일제사격",
    "나무 사이로 신호를 보내라!"
  ],
    "shingen": [
    "pincer",
    "풍림화산",
    "움직일 때가 왔다!"
  ],
    "tupacInca": [
    "pincer",
    "산길협공",
    "양쪽 능선에 신호를 보내라!"
  ],
    "leonidas": [
    "rush",
    "밀집창진",
    "옆사람의 방패에 붙어라!"
  ],
    "bruce": [
    "rush",
    "가시창벽",
    "창끝이 갈라지지 않게!"
  ],
    "lijingTang": [
    "snare",
    "퇴로봉쇄",
    "돌아갈 길부터 헤아려라!"
  ],
    "alfred": [
    "rush",
    "방패벽진격",
    "방패를 맞대고 한 걸음씩!"
  ],
    "pompey": [
    "rush",
    "대군단진격",
    "독수리 깃발을 앞으로!"
  ],
    "zhangfei": [
    "rush",
    "장판의포효",
    "나 장익덕이 여기 있다!"
  ],
    "kenshin": [
    "rush",
    "설국의창",
    "눈길을 헤쳐 선봉에 선다!"
  ],
    "staufen": [
    "rush",
    "황제의기창",
    "독수리 깃발 아래로!"
  ],
    "marius": [
    "rush",
    "군단집결",
    "흩어진 깃발을 내게로!"
  ],
    "zizka": [
    "snare",
    "수레장벽",
    "바퀴를 묶고 틈을 닫아라!"
  ],
    "edwardI": [
    "rush",
    "장창돌파",
    "추격은 여기서 멈춘다!"
  ],
    "nader": [
    "rush",
    "호라산돌파",
    "기병이 먼저 고개를 넘는다!"
  ],
    "frederick": [
    "snare",
    "사선대형",
    "한쪽 날개에 힘을 모아라!"
  ],
    "mehmedII": [
    "snare",
    "쇠사슬너머",
    "물길이 막히면 땅으로 옮겨라!"
  ],
    "pyrrhus": [
    "rush",
    "독수리의 창",
    "창끝이 열리면 나를 따르라!"
  ],
    "vladIII": [
    "snare",
    "야습의횃불",
    "불빛을 쫓는 동안 길을 끊어라!"
  ],
    "zhaoyun": [
    "rush",
    "은창돌파",
    "내가 맨 뒤에 남겠다!"
  ],
    "lvbu": [
    "pincer",
    "적토질풍",
    "내 말고삐를 놓아라!"
  ],
    "naresuan": [
    "rush",
    "왕상돌진",
    "내 코끼리의 걸음에 맞춰라!"
  ],
  gangisik: ['snare','요서 봉쇄','비가 그칠 때까지 이 길은 닫아 둔다.'],
    "yungwan": [
    "rush",
    "별무반돌격",
    "보병이 연 길을 기병이 잇는다!"
  ],
    "zhouyu": [
    "snare",
    "동풍화진",
    "불길보다 먼저 퇴로를 끊어라!"
  ],
  "yeon": [
    "rush",
    "사수철기",
    "얼음이 깨지기 전에 건너라!"
  ],
  "guiscard": [
    "pincer",
    "양익의창",
    "말을 돌려 양옆을 쳐라!"
  ],
  "sunce": [
    "rush",
    "강동선봉",
    "내가 먼저 기슭에 오른다!"
  ],
  "basilII": [
    "snare",
    "황제의방진",
    "방패를 겹쳐 길을 막아라!"
  ],
  "shivaji": [
    "pincer",
    "산성매복",
    "골짜기에 말발굽이 울리면 쳐라!"
  ],
  "williamI": [
    "rush",
    "해협돌격",
    "깃발을 따라 언덕으로!"
  ],
  "subutai": [
    "pincer",
    "초원의우회",
    "돌아가는 길이 가장 빠르다!"
  ],
  "jangbogo": [
    "fleet",
    "청해연격",
    "물목을 막고 노를 맞춰라!"
  ],
  "shaka": [
    "pincer",
    "들소의뿔",
    "양쪽 뿔을 오므려라!"
  ],
  ieyasu: ['snare','미카와의 그물','길을 비워 두어라. 들어오면 닫는다.'],
  liubang: ['snare','사면초가','사방에서 고향의 노래를 불러라.'],
  xiangyu: ['rush','패왕돌격','나를 따라 적진을 뚫어라!'],
  hannibal: ['pincer','포위섬멸','양익을 좁혀라. 지금이다!'],
  genghis: ['volley','초원의 폭풍','말머리를 돌려 한꺼번에 쏴라!'],
  alexander: ['rush','쐐기 돌격','적진의 틈으로 파고든다!'],
  caesar: ['pincer','군단 협공','두 대열을 맞물려라!'],
  yiseonggye: ['volley','신궁연사','시위를 놓아라!'],
  caocao: ['snare','용병술','길을 내주는 척 퇴로를 막아라.'],
  napoleon: ['volley','대포병대','포구를 한 곳에 집중하라!'],
  lishimin: ['volley','현갑의 화살','적이 흩어지기 전에 쏴라!'],
  saladin: ['pincer','사막의 반달','모래바람을 타고 돌아가라!'],
  jeanne: ['rush','선봉의 깃발','깃발이 가는 길을 따라오세요!'],
  wanggeon: ['pincer','삼한협공','양쪽 군사를 한데 모아라.'],
  nobunaga: ['volley','철포 일제사격','연기가 걷히기 전에 쏴라!'],
  washington: ['snare','야간 기습','발자국을 감추고 길목을 잡아라.'],
  liubei: ['pincer','의형의 맹세','서로의 등을 지켜라!'],
  wellington: ['snare','역사면 매복','능선 뒤에서 때를 기다려라.'],
  richard: ['rush','사자심','방패 너머로 돌진하라!'],
  scipio: ['pincer','회전 포위','양 날개를 돌려 적을 감싸라!'],
  gyeonhwon: ['rush','완산의 맹호','단숨에 밀고 나간다!'],
  vercingetorix: ['snare','봉쇄의 불길','적의 보급로를 끊어라!'],
  hanxin: ['snare','배수의 계책','적이 들어오면 길을 닫아라.'],
  gwanggaeto: ['volley','광야의 비우','앞서 달리며 화살비를 내려라!'],
  gimyusin: ['rush','서라벌의 검','물러서지 말고 나를 따르라!'],
  gyebaek: ['rush','결사대','이 한 걸음에 모든 것을 건다!'],
  eulji: ['snare','살수의 덫','지친 적의 발을 묶어라.'],
  ganggamchan: ['snare','귀주 차단','돌아갈 길을 막아라.'],
  bolivar: ['rush','해방의 진격','산맥을 넘던 기세로 전진하라!'],
  suleiman: ['pincer','초승달 진형','좌우에서 압박하라!'],
  belisarius: ['snare','유인 매복','추격해 오면 길목을 닫아라.'],
  timur: ['pincer','철의 포위망','고리를 조여라!'],
  tranhungdao: ['snare','강변 매복','물길과 뭍길을 함께 막아라.'],
  babur: ['volley','기마 집중사격','말 위에서 시위를 당겨라!'],
  hashiba: ['snare','성채 봉쇄','빠져나갈 틈을 주지 마라.'],
  nelson: ['fleet','함열 분단','적의 전열을 가르고 포문을 열어라!'],
  thutmose: ['volley','전차 사격','바퀴를 멈추지 말고 쏴라!'],
  lakshmibai: ['rush','잔시의 칼날','우리 손으로 길을 열자!'],
  guanyiwu: ['snare','군량 차단','양식이 닿는 길을 끊어라.'],
  cyrus: ['volley','왕의 화살','저 깃발 아래로 집중하라!'],
  chandragupta: ['rush','거상의 진격','장벽을 밀어 넘어뜨려라!'],
  charlemagne: ['rush','왕의 선봉','대열을 좁혀 돌파한다!'],
  zhuyuanzhang: ['snare','단절의 계책','적의 앞뒤를 갈라놓아라.'],
  sundiata: ['volley','사바나의 시위','바람이 잦아들면 쏴라!'],
  pachacuti: ['pincer','산등성이 협격','두 능선에서 내려쳐라!'],
  ashurbanipal: ['volley','니네베의 뇌성','전차대를 나란히 세워 쏴라!'],
  jayavarman: ['rush','상아의 쐐기','숲을 헤치고 밀어붙여라!'],
  shapur: ['rush','철갑 돌진','철갑의 무게로 뚫는다!'],
  yuefei: ['pincer','악가군 협공','북소리에 맞춰 포위하라!'],
  suvorov: ['rush','번개 진격','머뭇거릴 시간은 없다!'],
  baiqi: ['snare','퇴로 절단','후방의 통로부터 막아라.'],
  nurhaci: ['volley','팔기의 화살','깃발이 오르면 쏴라!'],
  huoqubing: ['rush','질풍 기습','적이 알아채기 전에 돌파한다!'],
  qijiguang: ['pincer','원앙 협진','짝을 지어 양쪽을 쳐라!'],
  liuyu: ['rush','북진의 창','한 걸음 더 나아간다!'],
  guoziyi: ['pincer','양군 합격','양쪽 진영이 동시에 움직여라!'],
  liyuanhao: ['rush','서하의 돌풍','먼지를 일으키며 돌진하라!'],
  aguda: ['volley','들판의 화살비','흩어져 달리고 함께 쏴라!'],
  yangsu: ['snare','진로 봉쇄','앞길을 빈틈없이 막아라.'],
  xiuge: ['pincer','기마 양익','좌우로 돌아 적진을 덮쳐라!'],
  surena: ['volley','후퇴 사격','뒤를 돌아 시위를 놓아라!'],
  abumuslim: ['snare','검은 깃발','깃발 아래 길목을 장악하라.'],
  krishnadevaraya: ['rush','승리의 진군','선두가 길을 열어라!'],
  itzcoatl: ['pincer','흑요석 협공','양옆에서 한 번에 들어간다!'],
  charles5: ['pincer','제국의 양익','양익을 중앙으로 모아라!'],
  baibars: ['snare','거짓 후퇴','따라오는 적을 가둬라!'],
  gustav: ['volley','북방의 포성','포열을 맞춰 발사하라!'],
  bayinnaung: ['rush','왕도의 돌진','선두의 코끼리를 따라 전진하라!'],
  sobieski: ['rush','날개의 돌격','가속을 붙여 적진을 가른다!'],
};

export const extraSkills = Object.fromEntries(Object.entries(assignments).map(([id,[effect,name,line]]) =>
  [id, { effect: ({fleet:'wings', snare:'formation'})[effect] ?? effect, name, line, rule: roles[effect] }]));
