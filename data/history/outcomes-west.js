// 한 전투를 여러 임무로 나누면 각각 그 국면의 결과까지만 들려준다.
// 군대의 행동을 영웅 개인의 전공으로 돌리지 않는다. 범위와 이설은 docs/history-h5-west.md 참조.
const pharsalus = ['카이사르 『내전기』 3권 88~99장', 'https://www.livius.org/articles/battle/pharsalus-48-bce'];
const cannae = ['리비우스 『로마사』 22권 47~53장', 'https://classicsincontext.org/read/livy-22/'];
const zama = ['리비우스 『로마사』 30권 33~36장', 'https://classicsincontext.org/read/livy-30/'];
const appian = ['아피아노스 『포에니 전쟁사』 36~40절', 'https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-8/'];
const waterloo = ['영국 국립육군박물관 · 워털루 전투', 'https://www.nam.ac.uk/explore/battle-waterloo'];
const campaign = ['영국 왕립무기박물관 · 워털루 전역', 'https://royalarmouries.org/objects-and-stories/stories/waterloo-1815'];

export const westOutcomes = {
  'caesar/pharsalus': [
    '카이사르가 뒤에 숨겨 둔 보병 여섯 대대가 폼페이우스의 기병을 몰아내고 좌익을 포위했다.',
    '진영까지 잃은 폼페이우스군은 산으로 물러났다가 물길이 막히자 이튿날 무기를 내려놓았다.', pharsalus
  ],
  'pompey/gpPha': [
    '기병대가 무너진 뒤 진영으로 돌아온 폼페이우스는 카이사르군이 참호까지 넘어오는 것을 보았다.',
    '그는 장군의 옷을 벗고 뒷문으로 빠져나가 라리사로 달아났고, 남은 군대는 지휘관을 잃었다.', pharsalus
  ],
  'hannibal/cannae': [
    '로마 보병이 한니발의 중앙을 밀고 들어가자 양옆의 아프리카 보병이 돌아서서 포위망을 닫았다.',
    '집정관 파울루스가 전사했고, 살아남은 병사들은 두 진영과 인근 도시로 흩어졌다.', cannae
  ],
  'scipio/cannaeRiver': [
    '칸나이에서 대패한 로마군 가운데 포위망을 벗어난 병사들이 카누시움에 모여들었다.',
    '살아남은 장교들은 젊은 스키피오와 아피우스 클라우디우스에게 함께 지휘를 맡겼다.', cannae
  ],
  'scipio/zamaScouts': [
    '아피아노스에 따르면 자마 근처에서 양쪽 기병이 먼저 맞붙어 스키피오 쪽이 우세를 보였다.',
    '뒤이은 소규모 교전 중에 스키피오는 식량이 부족한 한니발이 보급대를 기다린다는 소식을 들었다.', appian
  ],
  'scipio/cillaHill': [
    '아피아노스는 스키피오가 한니발의 군사들보다 먼저 킬라 근처의 언덕을 차지했다고 전한다.',
    '물을 구할 수 없는 들판에서 발이 묶인 한니발의 병사들은 밤새 우물을 파야 했다.', appian
  ],
  'scipio/zama': [
    '카르타고군의 앞 두 줄이 무너진 뒤에도 한니발이 이탈리아에서 데려온 병사들은 대열을 지켰다.',
    '시신과 무기가 앞길을 막자 스키피오는 추격을 멈추고 보병을 양옆으로 펼쳐 전열을 다시 짰다.', zama
  ],
  'scipio/zamaVeterans': [
    '추격을 마치고 돌아온 라일리우스와 마시니사의 기병이 뒤를 치자 카르타고군의 마지막 전열이 무너졌다.',
    '스키피오는 라일리우스를 로마로 보내 승전을 알렸다.', zama
  ],
  'hannibal/zama': [
    '로마와 누미디아의 기병이 뒤를 덮치자 한니발은 전투에서 지고 기병 몇 명과 하드루메툼으로 빠져나갔다.',
    '카르타고로 돌아간 그는 원로원에 로마와 화평을 맺자고 권했다.', zama
  ],

  'napoleon/ligny': [
    '나폴레옹은 리니에서 프로이센군을 물리쳤지만 블뤼허의 군대는 북쪽으로 물러나 전열을 수습했다.',
    '덕분에 프로이센군은 웰링턴과 연락을 이어 갈 수 있었다.', waterloo
  ],
  'wellington/quatreBrasDay': [
    '프랑스군이 농장들을 점령하고 갈림길을 압박할 때 픽턴의 사단과 네덜란드·벨기에 기병이 도착했다.',
    '지휘를 맡은 웰링턴은 두 부대를 불러 위태로운 왼쪽 날개를 보강했다.',
    ['나폴레옹 시리즈 · 카트르브라 전투', 'https://www.napoleon-series.org/military-info/battles/hundred/c_chapter3.html']
  ],
  'wellington/quatreBrasEvening': [
    '웰링턴은 저녁까지 카트르브라의 갈림길을 지켰지만 같은 날 리니에서는 프로이센군이 패했다.',
    '혼자 남아 측면을 내줄 위험이 커지자 웰링턴은 이튿날 북쪽으로 물러났다.', waterloo
  ],
  'ney/ep165x10': [
    '네 원수는 카트르브라에서 웰링턴을 몰아내지 못했지만 연합군의 발을 묶었다.',
    '그동안 리니에서 나폴레옹과 싸우던 블뤼허는 웰링턴의 지원을 받지 못했다.', campaign
  ],
  'wellington/genappe': [
    '주나프에서 영국 근위기병이 언덕을 달려 내려가 아군을 뒤쫓던 프랑스 창기병을 밀어냈다.',
    '쫓기던 기병들이 위기를 벗어나고 웰링턴의 본대는 워털루로 계속 물러날 수 있었다.',
    ['영국 왕실기병박물관 · 주나프의 제1근위기병연대', 'https://householdcavalrymuseum.co.uk/blog/the-charge-of-the-1st-life-guards-at-genappe/']
  ],
  'napoleon/hougoumont': [
    '제롬의 병사들은 우구몽 앞 숲을 차지했지만 숲을 벗어나자 농장 수비대의 사격에 막혔다.',
    '연합군의 시선을 끌려던 이 공격에 프랑스군은 오후 내내 병력을 쏟아부었다.', waterloo
  ],
  'napoleon/lahaye': [
    '프랑스 기병은 연합군의 방진을 깨지 못했지만 저녁 무렵 프랑스군이 라에생트 농장을 점령했다.',
    '웰링턴의 중앙이 흔들리자 네 원수는 이 틈을 파고들 증원군을 요청했다.', waterloo
  ],
  'napoleon/plancenoit': [
    '프로이센군이 오른쪽 측면의 플랑스누아를 차지하자 나폴레옹은 마을을 되찾을 병력을 먼저 보냈다.',
    '네 원수가 지원을 기다리는 사이 웰링턴은 약해진 중앙을 보강할 시간을 벌었다.', waterloo
  ],
  'napoleon/guard': [
    '능선에 오른 황제 근위대가 영국 근위병과 경보병의 집중 사격에 밀려 물러났다.',
    '후퇴가 전군으로 번졌고, 워털루에서 패한 나폴레옹은 다시 황제 자리에서 물러났다.', waterloo
  ],
  'wellington/hougoumontGate': [
    '프랑스군 일부가 우구몽 북문을 통과했지만 수비대가 문을 다시 닫아 뒤따르던 병사들을 차단했다.',
    '연합군은 오른쪽 날개를 지키는 이 거점을 하루 내내 지켜 냈다.', waterloo
  ],
  'wellington/laHaye': [
    '독일 병사들이 지키던 라에생트 농장은 저녁 무렵 프랑스군의 손에 넘어갔다.',
    '농장 뒤로 이어지는 능선 한가운데가 집중 사격을 받으면서 웰링턴의 중앙이 무너지기 시작했다.', waterloo
  ],
  'wellington/erlonAttack': [
    '그날 오후 일찍, 영국 보병이 능선에서 프랑스군을 멈춰 세우자 중기병이 달려들어 적 보병을 흩어 놓았다.',
    '추격에 나선 중기병은 너무 멀리 달려가 프랑스 기병의 반격에 큰 피해를 입었다.', waterloo
  ],
  'wellington/greatSquares': [
    '웰링턴의 보병은 포격에 병사들을 잃으면서도 네모난 대열을 유지해 프랑스 기병의 돌격을 막아 냈다.',
    '그 사이 프로이센군이 프랑스군 오른쪽에 속속 도착해 나폴레옹의 병력을 갈라놓았다.', waterloo
  ],
  'wellington/lastGuard': [
    '웰링턴의 근위병과 경보병이 능선을 오르던 황제 근위대를 사격으로 물리쳤다.',
    '프랑스군 전체가 물러나자 프로이센 기병은 밤새 패잔병을 추격했고 연합군은 워털루에서 승리했다.', waterloo
  ],
  'ney/ep165x11': [
    '네 원수의 기병은 연합군의 방진을 깨지 못했고, 라에생트를 차지한 뒤 요청한 지원도 늦어졌다.',
    '저녁에 투입된 황제 근위대마저 물러나면서 프랑스군은 워털루에서 패했다.', waterloo
  ]
};
