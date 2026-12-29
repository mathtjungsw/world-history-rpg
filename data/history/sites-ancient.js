// 연대는 기원전. 좌표는 고대 도시와 지형의 대표점이며 정확한 진영이나 전열이 아니다.
// 출처와 위치를 표시하지 않은 이유는 docs/history-h10-ancient.md에 정리한다.
function event(name, aliases, year, place, source, loc) {
  return (role, date = '기원전 '+(-year)+'년') => ({
    name, aliases, history:[year, date, place, role, source], ...(loc && {loc})
  });
}

const marathon = event('마라톤 전투', ['마라톤 평원','Marathon'], -490, '아티카의 마라톤 평원',
  ['플루타르코스 『아리스테이데스전』 5장','https://lexundria.com/plut_arist/5/prr'],
  {lat:38.1179,lon:23.9783,label:'마라톤 평원 · 아테네군 봉분 일대',
    source:['마라톤 봉분 위치 · 영문 위키백과','https://en.wikipedia.org/wiki/Marathon_tumuli']});
const artemisium = event('아르테미시온 해전', ['아르테미시움','아르테미시온곶','Artemisium'], -480, '에우보이아섬 북쪽 아르테미시온곶 앞바다',
  ['헤로도토스 『역사』 8권 1~18절','https://classics.mit.edu/Herodotus/history.8.viii.html'],
  {lat:39.05,lon:23.2,label:'아르테미시온곶 앞바다 일대',
    source:['아르테미시온 해역 위치 · 영문 위키백과','https://en.wikipedia.org/wiki/Battle_of_Artemisium']});
const salamis = event('살라미스 해전', ['살라미스 해협','Salamis'], -480, '살라미스섬과 아티카 사이의 해협',
  ['리비우스 역사 자료실 · 살라미스 해전','https://www.livius.org/articles/battle/salamis-480-bce'],
  {lat:37.9514,lon:23.5667,label:'살라미스 해협 일대',
    source:['살라미스 해역 위치 · 영문 위키백과','https://en.wikipedia.org/wiki/Battle_of_Salamis']});

const punic = ['History of War · 제2차 포에니 전쟁','https://www.historyofwar.org/articles/wars_punic2.html'];
const saguntum = event('사군툼 공성전', ['사군툼 포위전','사군토','Saguntum'], -219, '이베리아 동부 사군툼', punic,
  {lat:39.6758,lon:-0.2775,label:'사군툼의 옛 시가지 · 사군토 성 일대',
    source:['사군토 성 위치 · 영문 위키백과','https://en.wikipedia.org/wiki/Sagunto_Castle']});
const newCarthage = event('새 카르타고 공성전', ['신카르타고','카르타고 노바','카르타헤나','New Carthage'], -209, '이베리아 동남부 새 카르타고', punic,
  {lat:37.6042,lon:-0.9786,label:'새 카르타고 · 카르타헤나의 포에니 성벽 일대',
    source:['카르타헤나 성벽 위치 · 스페인어 위키백과','https://es.wikipedia.org/wiki/Muralla_p%C3%BAnica_de_Cartagena']});
const cannae = event('칸나이 전투', ['칸나에','칸네','Cannae'], -216, '이탈리아 남부 칸나이 부근',
  ['리비우스 『로마사』 22권 47~53장','https://classicsincontext.org/read/livy-22/']);

// 아피아노스가 전하는 두 선행 교전은 본전투와 시점을 구별한다.
const zamaApproach = place => event('자마 전투', ['자마 회전','자마 전초전','Zama'], -202, place,
  ['아피아노스 『포에니 전쟁사』 36~40절','https://www.livius.org/sources/content/appian/appian-the-punic-wars/appian-the-punic-wars-8/']);
const zama = event('자마 전투', ['자마 회전','Zama'], -202, '북아프리카 자마 전역 · 위치 이설',
  ['리비우스 『로마사』 30권 33~36장','https://classicsincontext.org/read/livy-30/']);
const siegeOfZama = event('자마 공성전', ['유구르타 전쟁','자마 포위전','Siege of Zama'], -109, '누미디아의 자마성',
  ['살루스티우스 『유구르타 전쟁기』 56~61장','https://lexundria.com/sal_jug/56-62/r']);

const gergovia = event('게르고비아 전투', ['게르고비아 공방전','Gergovia'], -52, '갈리아 게르고비아 고원 일대',
  ['게르고비아 박물관 · 전투와 유적','https://musee-gergovie.fr/le-plateau-de-gergovie/histoire/'],
  {lat:45.7203,lon:3.1181,label:'게르고비아 고원 일대',
    source:['게르고비아 고원 위치 · 프랑스어 위키백과','https://fr.wikipedia.org/wiki/Plateau_de_Gergovie']});
const alesia = event('알레시아 공방전', ['알레시아 전투','알레시아 포위전','알레시아 공성전','Alesia'], -52, '갈리아 알레시아 성과 포위선',
  ['카이사르 『갈리아 전기』 7권 · 알레시아 공방전','https://www.livius.org/sources/content/caesar/caesar-on-the-siege-of-alesia'],
  {lat:47.5367,lon:4.5039,label:'알레시아 성터 · 몽오수아 일대',
    source:['몽오수아 위치 · 프랑스어 위키백과','https://fr.wikipedia.org/wiki/Mont_Auxois']});
const pharsalus = event('파르살루스 전투', ['파르살로스','파르살루스 회전','Pharsalus'], -48, '테살리아의 파르살루스 부근 · 위치 이설',
  ['카이사르 『내전기』 3권 88~99장','https://www.livius.org/articles/battle/pharsalus-48-bce']);

// 같은 해역의 전투는 위치와 검색어를 공유하고 시점과 역할은 각 임무의 사료를 따른다.
function locationOf(place){
  const {name,aliases,loc}=place();
  return {name,aliases,loc};
}
export const ancientSites = {
  'themistocles/tmMar':locationOf(marathon),
  'themistocles/tmOne':locationOf(artemisium),
  'themistocles/tmOut':locationOf(artemisium),
  'themistocles/tmTwo':locationOf(artemisium),
  'themistocles/tmArc':locationOf(artemisium),
  'themistocles/tmThree':locationOf(artemisium),
  'themistocles/tmSal':locationOf(salamis),
  'themistocles/tmLine':locationOf(salamis),
  'themistocles/tmPress':locationOf(salamis),

  'hannibal/saguntum-siege': saguntum('카르타고군 지휘관'),
  'hannibal/cannae': cannae('카르타고군 지휘관'),
  'scipio/cannaeRiver': cannae('로마 제2군단 군사 호민관','기원전 216년 · 전투 직후'),
  'scipio/novaGate': newCarthage('성문을 공격한 로마군 지휘관'),
  'scipio/novaLagoon': newCarthage('석호 쪽으로 병력을 보낸 로마군 지휘관'),
  'scipio/novaCitadel': newCarthage('성 안으로 진격한 로마군 지휘관'),
  'scipio/zamaScouts': zamaApproach('북아프리카 자마 부근')('로마군 지휘관','기원전 202년 · 결전 전 기병전'),
  'scipio/cillaHill': zamaApproach('북아프리카 킬라 부근 언덕')('로마군 지휘관','기원전 202년 · 결전 전 언덕 쟁탈'),
  'scipio/zama': zama('로마군 지휘관 · 보병전'),
  'scipio/zamaVeterans': zama('로마군 지휘관 · 최후의 전열'),
  'hannibal/zama': zama('카르타고군 지휘관'),
  'marius/gmZam': siegeOfZama('메텔루스 휘하의 로마군 지휘관'),

  'caesar/gergovia': gergovia('로마군 지휘관'),
  'vercingetorix/dailyRiders': gergovia('갈리아군 지휘관'),
  'vercingetorix/whiteHill': gergovia('갈리아군 지휘관'),
  'vercingetorix/fabiusCamp': gergovia('갈리아군 지휘관'),
  'vercingetorix/gergoviaWall': gergovia('갈리아군 지휘관'),
  'vercingetorix/tenthLegion': gergovia('갈리아군 지휘관'),
  'caesar/alesia-night': alesia('포위선을 지키는 로마군 지휘관'),
  'caesar/alesia': alesia('포위선을 지키는 로마군 지휘관'),
  'antonius/ep156x1': alesia('트레보니우스와 포위선 일부를 맡은 로마군 장군'),
  'vercingetorix/plainRiders': alesia('성 안의 갈리아군 지휘관'),
  'vercingetorix/wallBuilders': alesia('성 안의 갈리아군 지휘관'),
  'vercingetorix/reliefArrives': alesia('성 안의 갈리아군 지휘관'),
  'vercingetorix/midnightHorn': alesia('성 안의 갈리아군 지휘관'),
  'vercingetorix/steepWall': alesia('성 안의 갈리아군 지휘관'),
  'vercingetorix/lastDay': alesia('성 안의 갈리아군 지휘관'),
  'caesar/pharsalus': pharsalus('카이사르파 군대의 총지휘관'),
  'pompey/gpPha': pharsalus('원로원파 군대의 총지휘관'),
  'antonius/ep156x3': pharsalus('카이사르군 좌익 지휘관')
};
