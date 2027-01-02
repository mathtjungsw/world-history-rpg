// 병종·사거리·승급은 전투 규칙이 정한다. 이 표는 외형과 공격 연출, 장비 설명에만 쓴다.
import { portugueseGunners, foreignColumns } from '../../data/campaigns/group9-armies.js';
import { kits } from '../../docs/c9/kits.js';

const campaigns = {
  charlesbold:'frontier', trinring:'frontier', murongke:'frontier', ghorid:'frontier', sonniali:'frontier', svyatoslav:'frontier',
  samudragupta:'frontier', ezana:'frontier', henriIV:'frontier', seleukos:'frontier', kultegin:'frontier',
  theodoric:'frontier', clovis:'frontier', yusuf:'frontier', abdrahman:'frontier',
  ismail:'frontier', shershah:'frontier', tuobatao:'frontier', licunxu:'frontier', rajendra:'frontier',
  baibars:'frontier', bayinnaung:'frontier', ieyasu:'frontier', gustav:'frontier', sobieski:'frontier',
  surena:'frontier', abumuslim:'frontier', krishnadevaraya:'frontier', charles5:'frontier',
  guoziyi:'frontier', liyuanhao:'frontier', aguda:'frontier', yangsu:'frontier', xiuge:'frontier',
  baiqi:'frontier', nurhaci:'frontier', huoqubing:'frontier', qijiguang:'frontier', liuyu:'frontier',
  jayavarman:'frontier', shapur:'frontier', yuefei:'frontier',
  charlemagne:'frontier', zhuyuanzhang:'frontier', sundiata:'frontier', ashurbanipal:'frontier',
  timur:'frontier', tranhungdao:'frontier', babur:'frontier', hashiba:'frontier', nelson:'line',
  eulji:'frontier', ganggamchan:'frontier', yanggyu:'frontier', elcid:'frontier', hayreddinC5:'frontier', doriaC5:'frontier', cordobaAD:'frontier', bayard:'frontier', cheok:'frontier', ganning:'frontier', masayuki:'frontier', lythuongkiet:'frontier', philip:'frontier', xenophon:'frontier', bayezidY:'frontier', koxinga:'frontier', aurelian:'frontier', goseonji:'frontier', deruyter:'frontier', suleiman:'frontier', belisarius:'frontier',
  hanxin:'frontier', gwanggaeto:'frontier', gimyusin:'frontier', gyebaek:'frontier',
  scipio:'frontier', gyeonhwon:'frontier', vercingetorix:'frontier', guanyu:'frontier', zhugeliang:'frontier',
  nobunaga:'frontier', liubei:'frontier', richard:'frontier',
  lishimin:'frontier', saladin:'frontier', jeanne:'frontier', wanggeon:'frontier',
  genghis:'frontier', alexander:'frontier', caesar:'frontier', yiseonggye:'frontier', caocao:'frontier',
  liubang:'frontier', xiangyu:'frontier', hannibal:'frontier', yisunsin:'frontier',
  shivaji:'frontier', williamI:'frontier', subutai:'frontier', jangbogo:'frontier', shaka:'frontier',
  zhouyu:'frontier', yeon:'frontier', guiscard:'frontier', sunce:'frontier', basilII:'frontier',
  alpArslan:'frontier', yoshitsune:'frontier', masamuneD:'frontier', themistocles:'frontier',
  shingen:'frontier', tecumseh:'frontier', kimsimin:'frontier', weiqing:'frontier', gwonyul:'frontier',
  lijingTang:'frontier', bruce:'frontier', leonidas:'frontier',
  staufen:'frontier', kenshin:'frontier', zhangfei:'frontier', pompey:'frontier', alfred:'frontier',
  nader:'frontier', edwardI:'frontier', zizka:'frontier', marius:'frontier',
  zhaoyun:'frontier', vladIII:'frontier', pyrrhus:'frontier', mehmedII:'frontier',
  yungwan:'frontier', naresuan:'frontier', lvbu:'frontier',
  haraldIII:'frontier', khalid:'frontier', choiyeong:'frontier', jiangwei:'frontier',
  leloi:'frontier',
  spartacus:'frontier', zhangliao:'frontier', jeongji:'frontier', akbar:'frontier', banchao:'frontier',
  gimchunchu:'frontier', luxun:'frontier', simayi:'frontier', hamilcar:'frontier',
  quangTrung:'frontier', alaung:'frontier',
  jalal:'frontier', ghazniM:'frontier', bajirao:'frontier', uzunAq:'frontier',
  hunyadi:'frontier', jagiello:'frontier', askia:'frontier', jaume:'frontier', davit:'frontier', alooma:'frontier', kaloyan:'frontier', afonso:'frontier', ranjit:'frontier', bela:'frontier', dusan:'frontier', ahmadshah:'frontier', ottokar:'frontier', eupator:'frontier', mumin:'frontier', yaqub:'frontier', jebe:'frontier', batu:'frontier', nzinga:'frontier',
  germanicus:'frontier', trajan:'frontier', skanderbeg:'frontier', blackPrince:'frontier', guesclin:'frontier',
  honda:'frontier', moriM:'frontier', yuanKhan:'frontier', antonius:'frontier', sulla:'frontier',
  limu:'frontier', xuerengui:'frontier', xuda:'frontier', sanadaN:'frontier', shimazu:'frontier',
  lvmeng:'frontier', dengai:'frontier', xiahouyuan:'frontier', xuhuang:'frontier', wangjian:'frontier',
  gwakjaeu:'frontier', giryong:'frontier', eungha:'frontier', sunjian:'frontier', zhanghe:'frontier',
  kimjong:'frontier', ansiLord:'frontier', heukchi:'frontier', daejo:'frontier', sinrip:'frontier',
  thutmose:'nile', ramesses:'nile', ahmoseI:'nile', suppiluliuma:'nile', piye:'kush',
  itzcoatl:'mexico', cuauhtemoc:'mexico', cortesC5:'expedition',
  pachacuti:'andes', tupacInca:'andes', lautaro:'mapuche',
  napoleon:'line', wellington:'line', ney:'line', washington:'line', bolivar:'line',
  frederick:'line', suvorov:'line', savoyE:'line', peterI:'line', charlesXII:'line',
  garibaldi:'line', samori:'rifle', menelikII:'rifle', tipu:'mysore',
};
const labels = {
  catapult:'라이추르의 큰 돌 투석기',
  camelThrower:'발희의 낙타 안장 투석기',
  langxian:'가지 달린 대나무 창 낭선',
  axe:'도끼', scythe:'긴 자루에 날을 세운 전투용 낫',
  lion:'수사자', lioness:'암사자',
  bronze:'청동 날과 가죽 방패', bow:'활과 화살통', chariot:'두 필이 끄는 전차와 활',
  scout:'도보 정찰병의 짧은 창', spear:'창과 방패', horse:'기마 정찰병의 창', pike:'긴 창',
  mac:'흑요석 날을 끼운 목검', club:'목제 곤봉', mace:'곤봉과 직물 장식', sling:'돌팔매와 투석구',
  raft:'급히 엮은 뗏목', canoe:'노로 젓는 카누', brig:'포를 실은 베르간틴', cross:'석궁', sword:'검',
  trireme:'충각을 단 삼단노선', galley:'활을 쏘는 군선', towerShip:'높은 갑판에서 활을 쏘는 누선',
  quinquereme:'투석기를 실은 오단노선', javelin:'던지는 짧은 창', stone:'던지거나 굴리는 돌',
  panok:'화포를 실은 판옥선', turtle:'덮개와 용머리가 있는 거북선', seki:'세키부네', atake:'높은 누각의 아타케부네',
  commandShip:'지휘선', aidShip:'구호선', rocket:'신기전 발사대',
  warship:'화포를 실은 전선', cutter:'노를 젓는 가벼운 군선',
  cog:'사각 돛을 단 중세 범선',
  liner:'여러 층에 함포를 둔 전열함', gunboat:'포를 실은 작은 군선', frigate:'돛과 함포를 갖춘 군함',
  bayonet:'총검을 단 장총', musket:'장총', square:'방진을 지키는 총검', guard:'방진의 사격대',
  sabre:'기병도', cuirass:'흉갑과 기병도', lance:'기병창', fieldGun:'야전포', horseGun:'기마포병의 야전포',
  healer:'구호용 약낭', strategist:'지휘봉과 문서', wild:'야생 코끼리', elephant:'전투 코끼리와 기수',
};
const effects = {
  catapult:'boulder',
  camelThrower:'stones', langxian:'thrust',
  axe:'slash', scythe:'slash', lion:'ram',lioness:'slash',
  elephant:'ram', scout:'thrust', sling:'stones', cross:'arrows', musket:'shot', guard:'shot', bayonet:'thrust',
  square:'thrust', lance:'thrust', horse:'thrust', brig:'cannon', raft:'arrows', canoe:'arrows', pike:'thrust',
  trireme:'ram', galley:'arrows', towerShip:'arrows',
  quinquereme:'boulder', javelin:'arrows', stone:'stones', panok:'cannon', turtle:'cannon',
  seki:'slash', atake:'shot', commandShip:'gust', aidShip:'ram', rocket:'volley',
  liner:'cannon', gunboat:'shot', frigate:'cannon', cog:'arrows', warship:'cannon', cutter:'arrows',
  mace:'ram', club:'ram', sword:'slash', sabre:'slash', cuirass:'slash', bow:'arrows',
};
const austrianAllies = new Set(['coburg','karaczay','chasteler','liechtenstein','kray','melas','weyrother']);
const lineBattles = new Set(['napoleon','wellington','ney']);
const heavyHorse = new Set(['milhaud','kellermann']);
const mounted = new Set(['cavalry','horsearcher']);

function tradition(book,step,unit,own) {
  // 원정대끼리 싸우는 셈포알라와 현지 군대가 있는 전투를 구분한다.
  if(book==='cortesC5' && !own && step!=='ep178x2')return /^ep178(?:x0|Bank|Gulf|Maize)$/.test(step)?'maya':'mexico';
  if(book==='cuauhtemoc' && step==='ep179Oaxaca' && !own)return 'mexico';
  if((book==='cuauhtemoc'||book==='lautaro') && !own)return 'expedition';
  if(book==='piye' && !own)return 'nile';
  if(book==='ahmoseI' && step==='ep174x2' && !own)return 'kush';
  if(book==='vladIII')return 'frontier';
  if(!own && ['mamluk','maratha','mysore','ottoman','osman'].includes(unit.side))return 'regional';
  if(book==='tipu' && !own)return step==='ep171x4'||unit.side==='opposition'?'regional':'line';
  if(!own && foreignColumns.has(step))return 'line';
  return campaigns[book]??null;
}

function arm(book,step,u,group,own,hero) {
  if(book==='ganning' && !u.afloat && u.officer==='ganning')return 'bow';
  const {type,officer,side}=u;
  if(u.afloat){
    if(book==='bayinnaung'||book==='hayreddinC5'||book==='doriaC5'||book==='koxinga')return type==='strategist'?'commandShip':type==='healer'?'aidShip':type==='nuseon'?'warship':'cutter';
    if(book==='nelson'||book==='deruyter')return type==='strategist'?'commandShip':type==='healer'?'aidShip':type;
    // 한수 범람 때 방덕은 작은 배를 탔다. 적의 선박 분류와 능력치는 저장 그대로 유지한다.
    // 『삼국지』 권18 방덕전 https://zh.wikisource.org/wiki/三國志/卷18
    if(book==='guanyu' && step==='sevenArmies' && !own)return officer==='pangde'?'cutter':'raft';
    // 낭미탄은 황룡과 청룡, 연주는 오아, 절강 별동대는 경선이다.
    // https://zh.wikisource.org/wiki/隋書/卷48 · https://zh.wikisource.org/wiki/資治通鑑/卷177
    if(book==='yangsu' && step==='zhejiangSmoke' && officer==='laihuer')return 'cutter';
    if(['yangsu','nobunaga','liubei','richard','gyeonhwon','guanyu','zhugeliang','gwanggaeto','gimyusin','tranhungdao','zhuyuanzhang','jayavarman','yuefei','liuyu'].includes(book)){
      if(type==='strategist')return 'commandShip';
      if(type==='healer')return 'aidShip';
      if(book==='nobunaga')return type==='atake'?'atake':'seki';
      if(book!=='richard')return type==='nuseon'?'towerShip':'cutter';
      return own?'galley':'cog';
    }
    if(['hannibal','yisunsin','alexander','caesar','scipio'].includes(book)){
      if(type==='strategist')return 'commandShip';
      if(type==='healer')return 'aidShip';
      return ['trireme','quinquereme','panok','turtle','seki','atake'].includes(type)?type:null;
    }
    if(book==='themistocles')return type==='nuseon'?'galley':'trireme';
    if(book==='ganning')return type==='strategist'?'commandShip':type==='healer'?'aidShip':type==='nuseon'?'towerShip':'cutter';
    if(['zhouyu','sunce'].includes(book))return type==='nuseon'?'towerShip':'cutter';
    if(book==='guiscard')return type==='kwaeseon'?'cutter':'galley';
    if(['yoshitsune','jangbogo','shivaji'].includes(book))return 'cutter';
    if(book==='wanggeon')return type==='kwaeseon'?'cutter':type==='nuseon'?'towerShip':type==='healer'?'aidShip':type==='strategist'?'commandShip':null;
    if(book==='edwardI')return 'cog';
    if(['haraldIII','alfred','pompey','lijingTang'].includes(book))return 'cutter';
    if(book==='naresuan'||book==='pyrrhus'||book==='mehmedII')return type==='kwaeseon'?'cutter':'warship';
    if(book==='peterI'||book==='garibaldi')return type==='frigate'?'frigate':'gunboat';
    if(book==='quangTrung'||book==='alaung'||book==='jeongji')return type==='kwaeseon'?'cutter':'warship';
    if(book==='blackPrince' && step==='ep161Winchelsea')return 'cog';
    if(group==='mexico')return 'canoe';
    if(group==='expedition')return type==='kwaeseon'?'canoe':'brig';
    return null;
  }
  if(side==='herd')return 'wild';
  // 4.5단계 7묶음. 병과와 무기가 다른 장수·병사는 전장 이름과 docs/c9/kits.js를 따른다.
  if(officer===book && ['dusan','ottokar','eupator','mumin','yaqub','elcid'].includes(book))return 'lance';
  if(book==='bayard'){
    if(officer===book)return 'lance';
    if(type==='archer' && side!=='england')return 'cross';
    if(type==='spear')return 'pike';
  }
  if(book==='cordobaAD'){
    if(officer===book)return 'sword';
    if(type==='archer' && side!=='saracen' && side!=='osman')return 'cross';
    if(type==='spear' && ['tercio','lily','kaiser'].includes(side))return 'pike';
  }
  if(book==='ahmadshah'){
    if(officer===book)return 'sword';
    if(type==='elephant')return 'elephant';
    if(type==='horsearcher' && /말 탄 총잡이/.test(u.name))return 'musket';
  }
  if(book==='ottokar' && (officer==='hynekOT'||/석궁병/.test(u.name)))return 'cross';
  if(book==='eupator' && (officer==='slingEU'||/돌팔매꾼/.test(u.name)))return 'sling';
  if(book==='mumin' && officer==='stoneQM')return 'stone';
  // 4.5단계 6묶음. docs/c9/kits.js와 전장별 병사 이름을 대조한다.
  if(officer===book && ['alooma','kaloyan','afonso','ranjit','bela'].includes(book))return 'sword';
  if(['alooma','ranjit','bela'].includes(book) && /돌 던지는 이/.test(u.name))return 'stone';
  if(book==='kaloyan' && /쇠뇌병/.test(u.name))return 'cross';
  if(book==='afonso' && officer==='javelinAF')return 'javelin';
  // 4.5단계 5묶음. 주인공의 무기는 docs/c9/kits.js, 부대의 무기는 전장 명칭을 따른다.
  if(officer===book && ['charlesbold','askia','jaume','davit'].includes(book))return 'sword';
  if(book==='charlesbold'){
    if(type==='spear' && /장창/.test(u.name))return 'pike';
    if(type==='archer' && /석궁/.test(u.name))return 'cross';
    if(type==='archer' && /총수/.test(u.name))return 'musket';
  }
  // 4.5단계 4묶음. 고유 도트의 검과 창을 따르고 타라인의 전투 코끼리를 기병과 구별한다.
  if(book==='ghorid' && type==='elephant')return 'elephant';
  if(['ghorid','trinring','svyatoslav'].includes(book) && officer===book)return 'sword';
  // 4.5단계 3묶음. docs/c9/kits.js의 무기와 각 전투의 부대 이름을 함께 본다.
  if(['samudragupta','ezana','seleukos'].includes(book) && type==='elephant')return 'elephant';
  if(book==='henriIV'){
    if(officer===book)return 'sword';
    if(type==='spear')return 'pike';
    if(type==='cavalry')return /창기병/.test(u.name)?'lance':'sword';
  }
  if(book==='seleukos' && type==='spear' && (side==='macedon'||own))return 'pike';
  if(book==='kultegin' && !own && side==='tang' && type==='archer' && /쇠뇌/.test(u.name))return 'cross';
  // 4.5단계 2묶음. 고유 도트의 기마 무기와 이름에 직책이 남은 동료를 구분한다. docs/c9/kits.js, docs/clovis.md, docs/yusuf.md
  if((book==='theodoric'||book==='clovis') && officer===book)return 'sword';
  if(book==='clovis' && officer==='wakoCL')return 'axe';
  if(book==='yusuf' && officer==='yubaYU')return 'cross';
  if(book==='abdrahman' && officer===book)return 'bow';
  // 4.5단계 1묶음. 고유 도트의 활과 창, 코끼리, 덕승 나루 결사대의 도끼를 구별한다.
  // 이스마일의 활은 docs/ismail.md, 덕승은 『자치통감』 권270 https://zh.wikisource.org/wiki/資治通鑑/卷270
  if(book==='ismail' && officer===book)return 'bow';
  if((book==='shershah'||book==='rajendra') && type==='elephant')return 'elephant';
  if(book==='licunxu' && step==='desheng' && (officer==='jianjiLX'||/도끼병/.test(u.name)))return 'axe';
  // 38묶음. 주인공은 C9 고유 도트의 손무기에 맞추고, 포병으로 저장한 중세 공성대는 투석기로 그린다.
  // 마크리지 『맘루크 술탄들의 역사』 https://archive.org/details/histoiredessulta01maqr
  if(book==='baibars' && type==='cannon')return 'catapult';
  if((book==='baibars'||book==='gustav') && type==='archer' && /석궁/.test(u.name))return 'cross';
  if((book==='baibars'||book==='gustav') && officer===book)return 'sword';
  if(book==='sobieski' && (officer===book||type==='cavalry' && /창기병/.test(u.name)))return 'lance';
  if(book==='bayinnaung' && type==='elephant')return 'elephant';
  if(book==='ieyasu' && type==='spear' && /장창/.test(u.name))return 'pike';
  // 도지 『구스타브 아돌프』 https://archive.org/details/gustavusadolphus00dodg
  if(book==='gustav' && type==='spear')return 'pike';
  if((book==='gustav'||book==='sobieski') && type==='cavalry')return 'sabre';
  // 플루타르코스 『크라수스』 24~25. 궁병으로 등록한 로마 투창병과 활을 쓰는 궁수를 구분한다.
  if(book==='surena' && officer==='lightRoman')return 'javelin';
  // 누니스의 라이추르 기록. 대포와 별도로 큰 돌을 던진 TRABUCOS가 있다.
  // https://www.gutenberg.org/cache/epub/3310/pg3310-images.html
  if(book==='krishnadevaraya' && officer==='trabucoVj')return 'catapult';
  if(book==='krishnadevaraya' && type==='elephant')return 'elephant';
  // 기병인 두 주인공의 고유 도트에는 검이 있다. 일반 기병과 장창병은 그대로 구분한다.
  if((book==='krishnadevaraya'||book==='charles5') && officer===book)return 'sword';
  if((book==='charles5'||book==='doriaC5') && type==='spear' && side!=='algiers' && side!=='corsair' && side!=='osman')return 'pike';
  // 서하서사 권12의 발희. 저장된 포병의 능력은 그대로 두고 투석기로 그린다.
  // https://zh.wikisource.org/wiki/西夏書事/12
  if(book==='liyuanhao' && own && type==='cannon')return 'camelThrower';
  // 송사 권196의 보행 사수 표본. 이름이 있는 장수의 활과 궁기병의 활은 유지한다.
  // https://zh.wikisource.org/wiki/宋史/卷196
  if((book==='liyuanhao'||book==='xiuge') && side==='dasong' && type==='archer' && officer==='soldierArcher')return 'cross';
  // 후대 진시황릉의 쇠뇌 출토는 병장기의 표본이다. 전국의 모든 궁병에게 같은 무기를 주지 않는다.
  // https://archaeology.org/news/2015/03/20/150320-china-qin-crossbow/
  if(book==='baiqi' && type==='archer' && (own||/쇠뇌|석궁/.test(u.name)))return 'cross';
  // 한대 쇠뇌 방아쇠. 이광의 활과 강노장군 이저가 지휘한 쇠뇌 부대를 구분한다.
  // https://www.metmuseum.org/art/collection/search/61048
  if(book==='huoqubing' && type==='archer' && officer==='liju')return 'cross';
  if((book==='nurhaci'||book==='qijiguang') && type==='musket')return 'musket';
  // 『기효신서』 권1·6. 낭선과 장창의 역할을 다른 부대 표본으로 보인다. 실물 소유자 추정은 하지 않는다.
  // https://zh.wikisource.org/wiki/紀效新書/卷六
  if(book==='qijiguang' && type==='spear' && own){
    return ['wuweizhong','qijiguangRelief_wuweizhong'].includes(officer)?'langxian':'pike';
  }
  // https://zh.wikisource.org/wiki/資治通鑑/卷118 각월진의 주초석이 가져온 큰 쇠뇌
  if(book==='liuyu' && step==='crescentMoon' && own && type==='archer')return 'cross';
  if(book==='suvorov'){
    if(type==='spear' && /낫병/.test(u.name))return 'scythe';
    if(type==='cavalry' && /창기병/.test(u.name))return 'lance';
  }
  if(book==='deruyter' && type==='spear')return 'pike';
  if(book==='lythuongkiet'){
    if(officer===book)return 'sword';
    if(step==='yong' && side==='dasong' && type==='archer')return 'cross';
    if(type==='spear')return 'spear';
  }
  if(book==='philip'){
    if(own && type==='spear')return 'pike';
    if(['infantry','spear','cavalry'].includes(type))return 'spear';
  }
  if(book==='goseonji'){
    if(type==='cavalry')return 'lance';
    if(type==='infantry')return 'sword';
    if(type==='horsearcher')return 'bow';
  }
  if(book==='aurelian'){
    if(officer==='clubAU')return 'club';
    if(officer==='slingAU')return 'sling';
    if(type==='cavalry')return 'lance';
    if(type==='infantry')return 'sword';
  }
  if(book==='shapur'){
    if(type==='archer' && /투석/.test(u.name))return 'sling';
    if(type==='horsearcher' && (officer==='moorLancer'||/창기병/.test(u.name)))return 'javelin';
  }
  // 송군의 보행 사수에 쇠뇌를 배정하고 말 위의 활은 유지한다. 개별 장수의 실물 장비는 아니다.
  // https://depts.washington.edu/chinaciv/tg/tmiltech.pdf#page=15
  if(book==='yuefei' && type==='archer' && own)return 'cross';
  if(book==='ashurbanipal' && side==='lion')return officer==='blackMane'||type==='cavalry'?'lion':'lioness';
  if(['naresuan','pyrrhus','nader','hannibal','alexander','genghis','caesar','scipio','zhugeliang','timur','babur','tranhungdao','jayavarman','shapur'].includes(book) && type==='elephant')return 'elephant';
  if(type==='healer'||type==='strategist'||type==='chariot')return type;
  if(type==='cannon')return officer==='mercerC'?'horseGun':'fieldGun';
  if(type==='archer' && ['timur','babur','tranhungdao'].includes(book)){
    if(/석궁|쇠뇌/.test(u.name))return 'cross';
    if(book==='timur' && /돌을 던지/.test(u.name))return 'stone';
  }
  // 프로코피우스 『전쟁사』 3·4권. 반달군의 칼과 무어인의 투창을 구별한다.
  // https://www.gutenberg.org/files/16765/16765-h/16765-h.htm
  if(book==='belisarius' && !own){
    if(side==='vandal' && /투창/.test(u.name))return 'javelin';
    if(side==='vandal' && type==='cavalry' && step==='tricamarum')return 'sabre';
    if(step==='nikaGate' && type==='archer' && /지붕/.test(u.name))return 'stone';
  }
  if(book==='scipio' && type==='horsearcher' && (/투창/.test(u.name)||officer==='dacamas'))return 'javelin';
  if(type==='horsearcher')return 'bow';
  if(book==='bayezidY' && type==='cavalry')return 'lance';
  if(mounted.has(type)){
    if(group==='nile'||group==='mexico'||group==='andes'||group==='maya')return 'scout';
    if(group==='line'){
      // 콜롬비아 공화국은행 · 론돈의 창기병 https://enciclopedia.banrepcultural.org/index.php?title=Lanceros
      if(book==='bolivar' && (['rondon','paez'].includes(officer)||/야네로|창기병/.test(u.name)))return 'lance';
      if(side==='france' && (heavyHorse.has(officer)||u.corps==='heavy'||
        (officer==='soldierCavalry' && ['greatSquares','laHaye','quatreBrasEvening'].includes(step))))return 'cuirass';
      if(['erlonAttack','genappe'].includes(step) && side==='france' && officer==='soldierCavalry')return 'lance';
      return 'sabre';
    }
    return group==='expedition'?'lance':'horse';
  }
  if(type==='musket'||type==='archer'){
    if(book==='yisunsin'){
      if(u.corps==='rocket')return 'rocket';
      if(!own && side==='wa')return 'musket';
    }
    if(['alexander','caesar','scipio','vercingetorix'].includes(book)){
      if(u.corps==='javelin'||/투창/.test(u.name))return 'javelin';
      if(!own && /투석병|돌팔매/.test(u.name))return 'sling';
    }
    if(book==='gimyusin' && own && ['pyoha','kyPyoTurn'].includes(step) && !hero)return 'cross';
    if(book==='hanxin' && !own && side==='qin' && !hero)return 'cross';
    if(book==='richard' && (/쇠뇌|석궁/.test(u.name)||['basileP','cadoc'].includes(officer)))return 'cross';
    if((book==='liubei'||book==='zhaoyun') && u.corps==='cross')return 'cross';
    if(['zhugeliang','guanyu','vercingetorix'].includes(book) &&
      (u.corps==='cross'||/쇠뇌|석궁|각노/.test(u.name)))return 'cross';
    if(book==='jeanne' && !hero && /쇠뇌|석궁/.test(u.name))return 'cross';
    if(book==='caocao' && !own && (u.corps==='cross'||(!hero && ['ye','hanshui'].includes(step))))return 'cross';
    if(book==='hannibal' && !own){
      if(/투창|벨리테스/.test(u.name))return 'javelin';
      if(/돌팔매/.test(u.name))return 'sling';
      if(/돌을 던지|바위를 굴리/.test(u.name))return 'stone';
    }
    // 광무에서 누번은 말을 타고 활을 쏘았다. 숨겨 둔 쇠뇌는 초군 보행 사수로 표현한다.
    if((book==='liubang'||book==='xiangyu') && !hero &&
        (side==='qin' || (side==='chu' && step==='guangwu')))return 'cross';
    if(type==='musket' && (group==='regional'||group==='frontier'))return 'musket';
    if(group==='andes')return 'sling';
    if(book==='weiqing' && own && type==='archer' && !hero)return 'cross';
    if(!own && type==='archer' && (book==='tipu'||(book==='uzunAq' && ['ep172Center','ep172x2'].includes(step))))return 'musket';
    if(!own && (book==='quangTrung'||book==='alaung'))return 'musket';
    if(!own && portugueseGunners.has(step))return 'musket';
    // 사나다마루의 보루 사격과 사천 수비군의 조총. 초빙한 장수의 무기는 바꾸지 않는다.
    if(type==='archer' && own && !hero && ((book==='sanadaN' && step==='ep151x1') ||
        (book==='shimazu' && step==='ep152x3') || (book==='honda' && step==='ep153x4')))return 'musket';
    // 활을 쏘는 사냥꾼과 포수 밖의 성벽 사격은 석궁으로 그린다.
    if(type==='archer' && (book==='jaume' || !own && book==='jagiello'))return 'cross';
    if(type==='archer' && !hero && book==='zhangfei' && step==='zfQu')return 'cross';
    if(type==='archer' && own && book==='zizka' && !hero)return 'cross';
    if(type==='archer' && own && book==='lvmeng' && step==='ep143Ruxu')return 'cross';
    if(type==='archer' && own && !hero && book==='banchao' && step==='ep123x1')return 'cross';
    if(type==='archer' && !own && book==='akbar' && ['ep122Mine','ep122x4'].includes(step))return 'musket';
    if(group==='expedition')return 'cross';
    if(group==='line' && step==='greatSquares' && side==='britain')return 'guard';
    return ['line','rifle','mysore'].includes(group)?'musket':'bow';
  }
  if(group==='line'){
    if(hero)return 'sword';
    if((step==='greatSquares' && side==='britain')||
        (step==='lahaye' && officer==='soldierInfantry')||
        (step==='ep165x11' && !own && type==='spear'))return 'square';
    if(type==='spear' && ['peterI','charlesXII'].includes(book))return 'pike';
    return 'bayonet';
  }
  if(book==='suleiman' && side==='habsburg' && type==='spear' && /장창/.test(u.name))return 'pike';
  if(['nobunaga','hashiba'].includes(book) && type==='spear' && /장창/.test(u.name))return 'pike';
  if(book==='alexander' && type==='mountain')return own?'javelin':'spear';
  if(book==='leonidas' && type==='shield')return own && step==='leLast'?'sword':'spear';
  if(book==='alexander' && own && type==='spear')return 'pike';
  if(book==='shaka' && (type==='infantry'||type==='spear'))return 'spear';
  if(book==='xenophon' && (own || side==='greek')){
    if(type==='mountain')return 'javelin';
    if(type==='infantry'||type==='spear')return 'spear';
  }
  if(book==='themistocles' && (type==='spear'||(own && type==='infantry')))return 'spear';
  if(book==='leonidas' && own && (type==='infantry'||type==='spear'))return step==='leLast'?'sword':'spear';
  if(type==='spear')return ['expedition','mapuche','rifle','mysore'].includes(group)?'pike':'spear';
  if(group==='regional'||group==='frontier')return 'sword';
  return {nile:'bronze',kush:'spear',mexico:'mac',maya:'club',andes:'mace',mapuche:'club',
    expedition:'sword',rifle:'sword',mysore:'sword'}[group];
}

const earlyFleet=new Set(['naples','convoy','gulf','crotone']);

// 같은 진영 코드도 열전과 전장에 따라 다른 군대일 수 있다. 초빙한 주인공은 고유 차림을 유지한다.
export function equipment(campaign,step,u,own){
  const hero=kits.get(u.officer);
  // 고정 동료와 상대 장수는 아직 개별 장비표가 없어도 같은 시대의 장비를 쓴다.
  const companion=campaign==='zhuyuanzhang' && own && u.officer==='xuda' ||
    campaign==='hashiba' && u.officer==='ieyasu' ||
    campaign==='eulji' && own && u.officer==='gangisik' ||
    campaign==='nobunaga' && own && ['hashiba','ieyasu'].includes(u.officer) ||
    campaign==='liubei' && own && ['guanyu','zhugeliang'].includes(u.officer) ||
    campaign==='saladin' && !own && u.officer==='richard' ||
    campaign==='wanggeon' && u.officer==='gyeonhwon' ||
    campaign==='alexander' && u.officer==='seleukos' ||
    step==='chaeroneia' && own && (
      campaign==='alexander' && u.officer==='philip' ||
      campaign==='philip' && u.officer==='alexander'
    ) ||
    campaign==='seleukos' && !own && u.officer==='chandragupta' ||
    campaign==='caesar' && !own && u.officer==='vercingetorix' ||
    campaign==='caocao' && ['liubei','guanyu'].includes(u.officer) ||
    (campaign==='liubang' && own || campaign==='xiangyu' && !own) && u.officer==='hanxin' ||
    campaign==='hannibal' && !own && u.officer==='scipio' ||
    campaign==='lijingTang' && own && u.officer==='lishimin' ||
    campaign==='zhangfei' && own && ['liubei','zhaoyun','guanyu','zhugeliang'].includes(u.officer) ||
    campaign==='zhaoyun' && own && ['liubei','zhangfei','zhugeliang','huangzhong'].includes(u.officer);
  const book=!u.afloat && hero && !companion ? hero.id : campaign;
  if(!Object.hasOwn(campaigns,book))return null;
  if(hero && !u.afloat)own=true;
  const group=tradition(book,step,u,own);
  if(!group)return null;
  const weapon=arm(book,step,u,group,own,hero);
  if(!weapon)return null;
  // 수보로프 편의 같은 아군 코드에 러시아와 오스트리아 지휘관이 함께 들어간다.
  const nation=book==='suvorov' && own ? (austrianAllies.has(u.officer)?'austrianAlly':'russia') :
    book==='guoziyi' && u.side==='huihe' && (u.officer==='mazhongying'||/토번/.test(u.name)) ? 'tubo' :
    u.officer==='zieten'?'prussia':u.side;
  const napoleonic=lineBattles.has(book);
  // 그리니치 왕립박물관의 빅토리호 모형 https://www.rmg.co.uk/collections/objects/rmgc-object-66475
  const victory=book==='nelson' && weapon==='liner' && u.officer==='nelson' && step==='trafalgar';
  const label=victory?'기함 빅토리호 · 전열함':
    weapon==='bow' && u.corps==='english' ? '잉글랜드 장궁' :
    weapon==='bow' && u.corps==='bow' ? '장궁' :
    book==='mehmedII' && weapon==='musket' && u.corps==='janissary' ? '예니체리의 초기 화기' :
    book==='dusan' && u.officer===book ? '두샨의 기병창' :
    book==='ahmadshah' && u.officer===book ? '아흐마드 샤의 굽은 검' :
    book==='ottokar' && u.officer===book ? '오타카르의 기병창' :
    book==='eupator' && u.officer===book ? '미트리다테스의 긴 창' :
    book==='bayezidY' && weapon==='lance' ? (u.officer==='stefanL'?'세르비아 갑옷 기병의 창':'기병의 긴 창') :
    book==='xenophon' && (own || u.side==='greek') && weapon==='spear' ? '중장보병의 창과 둥근 방패' :
    book==='xenophon' && weapon==='javelin' ? '경장병의 투창' :
    book==='philip' && weapon==='pike' ? '마케도니아의 장창 사리사' :
    book==='lythuongkiet' && u.officer===book ? '리트엉끼엣의 검과 방패' :
    book==='lythuongkiet' && weapon==='cross' && u.side==='dasong' ? '옹주 수비대의 신비궁' :
    book==='philip' && u.side==='greek' && weapon==='spear' ? '그리스군의 창' :
    book==='masayuki' && u.officer===book && !u.afloat ? '마사유키의 지휘 부채' :
    book==='ganning' && u.officer===book && !u.afloat ? '감녕의 활' :
    book==='cheok' && u.officer===book ? '척준경의 검과 방패' :
    book==='bayard' && u.officer===book ? '바야르의 기병창과 푸른 깃폭' :
    book==='bayard' && weapon==='musket' ? '화승총' :
    book==='bayard' && weapon==='fieldGun' ? '화약포' :
    book==='bayard' && weapon==='pike' ? '대열을 지키는 장창' :
    book==='cordobaAD' && u.officer===book ? '곤살로의 검과 둥근 방패' :
    book==='cordobaAD' && weapon==='musket' ? '화승총' :
    book==='cordobaAD' && weapon==='fieldGun' ? '화약포' :
    book==='cordobaAD' && weapon==='pike' ? '대열을 지키는 장창' :
    book==='elcid' && u.officer===book ? '엘 시드의 기병창' :
    book==='yanggyu' && u.officer===book ? '양규의 활과 흰 깃 화살' :
    book==='yaqub' && u.officer===book ? '야쿠브의 기병창' :
    book==='mumin' && u.officer===book ? '압드 알무민의 긴 창' :
    book==='ahmadshah' && weapon==='musket' ? (u.type==='horsearcher'||u.officer==='khushalAH'?'말 위에서 쏘는 장총':'총병의 장총') :
    book==='ahmadshah' && weapon==='fieldGun' ? (/낙타포/.test(u.name)?'낙타에 실은 작은 포':'포병의 대포') :
    book==='eupator' && u.side==='rome' && weapon==='sword' ? '로마군의 검과 방패' :
    book==='mumin' && u.officer==='stoneQM' ? '성벽에서 굴리는 돌' :
    book==='alooma' && u.officer===book ? '이드리스의 검' :
    book==='kaloyan' && u.officer===book ? '칼로얀의 검' :
    book==='afonso' && u.officer===book ? '아폰수의 검' :
    book==='ranjit' && u.officer===book ? '란지트 싱의 기마검' :
    book==='bela' && u.officer===book ? '벨러 4세의 검' :
    book==='ranjit' && weapon==='musket' ? '펀자브 전장의 장총' :
    book==='ranjit' && weapon==='fieldGun' ? '포대의 대포' :
    book==='charlesbold' && u.officer===book ? '용담공 샤를의 검' :
    book==='jagiello' && u.officer===book ? '야기에우워의 기병창' :
    book==='askia' && u.officer===book ? '아스키아의 기마검' :
    book==='jaume' && u.officer===book ? '하이메의 검' :
    book==='davit' && u.officer===book ? '다비트의 검' :
    book==='charlesbold' && weapon==='musket' ? '손에 들고 쏘는 화기' :
    ['charlesbold','jagiello'].includes(book) && weapon==='fieldGun' ? '화약을 쓰는 대포' :
    book==='trinring' && u.officer===book ? '가르친링의 검' :
    book==='murongke' && u.officer===book ? '모용각의 기병창' :
    book==='ghorid' && u.officer===book ? '무함마드의 기마검' :
    book==='sonniali' && u.officer===book ? '손니 알리의 기병창' :
    book==='svyatoslav' && u.officer===book ? '루시 공의 검' :
    book==='samudragupta' && u.officer===book ? '사무드라굽타의 활' :
    book==='ezana' && u.officer===book ? '악숨 왕의 창과 방패' :
    book==='ezana' && weapon==='elephant' ? '베레카의 코끼리' :
    book==='henriIV' && u.officer===book ? '앙리의 기마검' :
    book==='henriIV' && weapon==='musket' ? '보병의 화승총' :
    book==='henriIV' && weapon==='pike' ? '장창병의 긴 창' :
    book==='seleukos' && u.officer===book ? '셀레우코스의 검과 방패' :
    book==='seleukos' && weapon==='pike' ? '마케도니아식 장창' :
    book==='kultegin' && u.officer===book ? (step==='tudun'?'퀼 테긴의 창':'퀼 테긴의 기병창') :
    book==='kultegin' && weapon==='cross' ? '삭방군의 쇠뇌' :
    book==='theodoric' && u.officer===book ? '테오도리크의 검' :
    book==='clovis' && u.officer===book ? '클로비스의 검' :
    book==='clovis' && weapon==='axe' ? '와코의 도끼' :
    book==='yusuf' && weapon==='cross' ? '유바의 쇠뇌' :
    book==='yusuf' && own && weapon==='horse' ? '무라비트 기병의 창' :
    book==='abdrahman' && u.officer===book ? '압드 알라흐만의 활' :
    book==='suppiluliuma' && weapon==='chariot' ? (own?'하티의 전차와 활':'전차와 활') :
    book==='suppiluliuma' && weapon==='spear' ? '청동 날을 단 창과 방패' :
    book==='ismail' && u.officer===book ? '이스마일의 활' :
    book==='ismail' && weapon==='fieldGun' ? '사슬로 이은 대포' :
    book==='ismail' && weapon==='musket' ? '오스만군의 화승총' :
    book==='shershah' && weapon==='fieldGun' ? (step==='garhiPass'?'배에서 내린 대포':step==='bilgram'?'수레 위의 대포':'대포') :
    book==='shershah' && weapon==='musket' ? (!own && step==='garhiPass'?'포르투갈 부대의 화승총':'화승총') :
    book==='shershah' && weapon==='elephant' ? '전투 코끼리와 기수' :
    book==='tuobatao' && weapon==='horse' ? (own?'북위 기병의 창':'기병의 창') :
    book==='tuobatao' && u.type==='horsearcher' ? '궁기병의 활과 화살통' :
    book==='licunxu' && weapon==='axe' ? (own?'밧줄을 끊는 결사대의 도끼':'몽충 수비대의 도끼') :
    book==='licunxu' && weapon==='horse' && own ? '사타 기병의 창' :
    book==='rajendra' && weapon==='elephant' ? (own?'촐라의 전투 코끼리':'전투 코끼리와 기수') :
    book==='rajendra' && weapon==='spear' ? '창과 둥근 방패' :
    book==='baibars' && weapon==='catapult' ? '성벽에 돌을 던지는 투석기' :
    book==='baibars' && u.officer===book ? '바이바르스의 기마검' :
    book==='baibars' && weapon==='cross' ? '석궁과 짧은 화살' :
    book==='deruyter' && weapon==='musket' ? '17세기 장총' :
    book==='deruyter' && weapon==='liner' && u.officer===book ? '제독의 기함 · 함포' :
    book==='deruyter' && weapon==='commandShip' ? '함상 지휘' :
    book==='deruyter' && weapon==='aidShip' ? '함상 구호' :
    book==='goseonji' && u.officer==='lisiye' ? '이사업의 막도' :
    book==='goseonji' && weapon==='lance' && u.side==='tang' ? '안서 기병의 창' :
    book==='goseonji' && weapon==='lance' && u.side==='abbasid' ? '카를루크 기병의 창' :
    book==='aurelian' && weapon==='club' ? '팔레스타인 보병의 곤봉' :
    book==='aurelian' && weapon==='sling' ? '다프네 고지의 투석구' :
    book==='aurelian' && weapon==='lance' && u.side==='palmyra' ? '팔미라 중기병의 긴 창' :
    book==='koxinga' && weapon==='warship' ? (u.officer===book?'정성공의 포격 기함':'화포를 실은 대형 군선') :
    book==='koxinga' && weapon==='cutter' ? '얕은 항구를 오가는 경비선' :
    book==='koxinga' && weapon==='fieldGun' ? (u.ashore?'해안 포대':u.side==='vocKX'?'동인도회사 요새포':'수레에 실은 화포') :
    book==='koxinga' && weapon==='musket' ? '17세기 화승총' :
    book==='doriaC5' && weapon==='warship' ? (own?'제노바 갤리선·선수포':step==='supply' && u.name?.includes('수송선')?'물자를 실은 수송선':'갤리선·선수포') :
    book==='doriaC5' && weapon==='cutter' ? '노를 젓는 경비선' :
    book==='doriaC5' && weapon==='fieldGun' ? (u.ashore?'해안의 화약포':'수레에 실은 대포') :
    book==='doriaC5' && weapon==='musket' ? '화승총' :
    book==='doriaC5' && weapon==='pike' ? '보병 대열의 장창' :
    book==='hayreddinC5' && weapon==='warship' ? (own?(earlyFleet.has(step)?'하이렛딘 선단의 갤리선·선수포':'오스만 갤리선·선수포'):u.officer==='nefHR'?'나폴리 대형 범선':u.officer==='condHR'?'베네치아 대형 범선·함포':'적 포격선·함포') :
    book==='hayreddinC5' && weapon==='cutter' ? '노를 젓는 소형 군선' :
    book==='hayreddinC5' && u.officer===book ? '하이렛딘의 외날 곡도' :
    book==='bayinnaung' && weapon==='warship' ? '대포를 실은 큰 배' :
    book==='bayinnaung' && weapon==='elephant' ? '전투 코끼리와 코끼리꾼' :
    book==='bayinnaung' && weapon==='musket' ? '화승을 쓰는 총' :
    book==='ieyasu' && weapon==='musket' ? '철포대의 화승총' :
    book==='ieyasu' && weapon==='pike' ? '아시가루의 장창' :
    book==='ieyasu' && u.officer===book ? '이에야스의 검' :
    book==='gustav' && u.officer===book ? '국왕의 기마검' :
    book==='gustav' && weapon==='pike' ? '대열을 지키는 장창' :
    book==='gustav' && weapon==='musket' ? '총병의 머스킷' :
    book==='gustav' && weapon==='fieldGun' ? '포대의 대포' :
    book==='sobieski' && weapon==='lance' ? '폴란드 기병의 긴 창' :
    book==='sobieski' && weapon==='bow' && nation==='krym' ? '크림 타타르 기병의 활' :
    book==='sobieski' && weapon==='musket' ? '보병과 용기병의 장총' :
    book==='surena' && weapon==='bow' && u.type==='horsearcher' ? '파르티아 궁기병의 활' :
    book==='surena' && weapon==='horse' && own ? '파르티아 중기병의 긴 창' :
    book==='surena' && weapon==='javelin' ? '로마 경보병의 투창' :
    book==='surena' && nation==='rome' && weapon==='sword' ? '군단병의 검과 방패' :
    book==='abumuslim' && u.officer==='abumuslim' ? '검은 깃발 아래의 지휘 부채' :
    book==='abumuslim' && weapon==='horse' ? (own?'호라산 기병의 창':nation==='syria'?'시리아 기병의 창':'총독군의 기창') :
    book==='abumuslim' && weapon==='bow' && nation==='sogd' ? (step==='oxusCrossing'?'지야드군의 활':'소그드의 활') :
    book==='krishnadevaraya' && u.officer==='krishnadevaraya' ? '말 위에서 휘두르는 왕의 검' :
    book==='krishnadevaraya' && u.officer==='figueiredoVj' ? '포르투갈 사수의 화승총' :
    book==='krishnadevaraya' && weapon==='elephant' ? '전투 코끼리와 코끼리꾼' :
    book==='krishnadevaraya' && weapon==='fieldGun' ? '비자푸르군의 대포' :
    book==='itzcoatl' && weapon==='mac' ? '흑요석 날을 끼운 마쿠아우이틀' :
    book==='itzcoatl' && weapon==='bow' && !own && step==='piercedWall' ? '담 구멍에서 쏘는 활' :
    book==='charles5' && u.officer==='charles5' ? '말 위에서 휘두르는 황제의 검' :
    book==='charles5' && weapon==='musket' ? '화승총' :
    book==='charles5' && weapon==='pike' ? '보병 대열의 장창' :
    book==='charles5' && weapon==='fieldGun' ? '화약을 쓰는 대포' :
    book==='guoziyi' && weapon==='bow' && u.type==='horsearcher' ? (nation==='huihe'?'회흘 기병의 활':nation==='tubo'?'토번 기병의 활':'궁기병의 활') :
    book==='guoziyi' && weapon==='horse' && nation==='tubo' ? '토번 기병의 창' :
    book==='liyuanhao' && weapon==='horse' && own ? '서하 철기의 창' :
    (book==='liyuanhao'||book==='xiuge') && weapon==='cross' ? '송군 보행 사수의 쇠뇌' :
    book==='aguda' && weapon==='bow' && own && u.type==='horsearcher' ? '여진 기병의 활' :
    (book==='xiuge'||book==='aguda'||book==='liyuanhao') && u.side==='khitan' && weapon==='horse' ? '거란 기병의 창' :
    (book==='xiuge'||book==='aguda'||book==='liyuanhao') && u.side==='khitan' && weapon==='bow' && u.type==='horsearcher' ? '거란 기병의 활' :
    book==='yangsu' && weapon==='towerShip' && step==='wolfTailNight' ? (own?'황룡선':'청룡선') :
    book==='yangsu' && weapon==='towerShip' && step==='yanzhouBeams' && own ? '박간을 갖춘 오아' :
    book==='yangsu' && weapon==='cutter' && u.officer==='laihuer' ? '내호아의 경선' :
    book==='yangsu' && weapon==='bow' && u.side==='turk' ? '돌궐 기병의 활' :
    book==='baiqi' && weapon==='cross' ? (own?'진군의 쇠뇌':'보행 사수의 쇠뇌') :
    book==='baiqi' && weapon==='chariot' ? '전국시대의 전차와 활' :
    book==='nurhaci' && weapon==='fieldGun' ? (step==='ningyuan'?'영원성의 서양 대포':'명군의 화포') :
    book==='nurhaci' && weapon==='bow' && u.type==='horsearcher' ? (u.side==='mongol'?'할하 기병의 활':'여진 기병의 활') :
    book==='huoqubing' && weapon==='cross' ? '강노장군 부대의 쇠뇌' :
    book==='huoqubing' && weapon==='bow' && u.side==='hunnu' && u.type==='horsearcher' ? '흉노 기병의 활' :
    book==='qijiguang' && weapon==='pike' ? '명군의 장창' :
    book==='qijiguang' && weapon==='musket' && own ? '화승을 붙여 쏘는 조총' :
    book==='liuyu' && weapon==='cross' ? '각월진에 보낸 큰 쇠뇌' :
    book==='liuyu' && weapon==='towerShip' ? '높은 갑판을 갖춘 군선' :
    book==='liuyu' && own && weapon==='sword' && step==='haiyanSortie' ? '결사대의 짧은 칼' :
    book==='jayavarman' && weapon==='cutter' ? '노를 나란히 젓는 긴 군선' :
    book==='jayavarman' && weapon==='elephant' ? '코끼리와 등 위의 전사' :
    book==='shapur' && own && weapon==='horse' ? '사산 기병의 긴 창' :
    book==='shapur' && weapon==='javelin' ? '마우레타니아 기병의 투창' :
    book==='shapur' && weapon==='sling' ? (step==='emesaSlingers'?'에메사의 투석구':'로도스의 투석구') :
    book==='yuefei' && weapon==='cross' ? '송군 보행 사수의 쇠뇌' :
    book==='yuefei' && weapon==='towerShip' ? '높은 갑판의 전선' :
    book==='yuefei' && weapon==='bow' && u.type==='horsearcher' ? '궁기병의 활' :
    book==='suvorov' && weapon==='sword' ? '지휘관의 검' :
    book==='zhuyuanzhang' && weapon==='chariot' ? '매화문의 수레 부대' :
    book==='zhuyuanzhang' && weapon==='towerShip' ? '높은 갑판을 둔 전선' :
    book==='zhuyuanzhang' && weapon==='cutter' ? '노를 젓는 쾌선' :
    book==='ashurbanipal' && weapon==='chariot' ? '말이 끄는 전차와 활' :
    book==='ashurbanipal' && weapon==='strategist' ? '지휘봉과 점토판' :
    book==='sundiata' && u.officer==='sundiata' && step==='kirinaArrow' && weapon==='bow' ? '발톱 화살 · 전승' :
    book==='pachacuti' && weapon==='strategist' ? '지휘봉과 키푸' :
    book==='nelson' && weapon==='gunboat' ? '무장 보트' :
    book==='nelson' && weapon==='musket' ? '장총' :
    book==='nelson' && weapon==='aidShip' ? '함상 구호' :
    book==='nelson' && weapon==='commandShip' ? '함상 지휘' :
    book==='tranhungdao' && weapon==='towerShip' ? '큰 군선과 활' :
    book==='tranhungdao' && weapon==='cutter' ? '빠른 군선과 활' :
    book==='babur' && weapon==='fieldGun' && step==='panipat' ? '수레 뒤의 야전포' :
    book==='eulji' && u.side==='sui' && weapon==='bow' && u.type==='archer' ? '수나라 보병의 활' :
    (book==='ganggamchan'||book==='yanggyu') && u.side==='khitan' && u.type==='horsearcher' ? '거란 궁기병의 활' :
    book==='bolivar' && weapon==='lance' ? '야네로의 기병창' :
    book==='suleiman' && weapon==='fieldGun' ? (['mohacsCharge','mohacsKing'].includes(step)?'야전포':'화포') :
    book==='suleiman' && weapon==='musket' ? '화승총' :
    book==='suleiman' && weapon==='pike' ? '독일 보병의 장창' :
    book==='belisarius' && weapon==='stone' ? '지붕에서 던지는 돌' :
    book==='belisarius' && weapon==='sabre' ? '반달 기병의 검' :
    book==='belisarius' && weapon==='javelin' ? (u.type==='horsearcher'?'말 위에서 던지는 투창':'무어 보병의 투창') :
    book==='gimyusin' && weapon==='cross' ? '표하의 쇠뇌' :
    book==='gyebaek' && u.officer==='gwanchang' && weapon==='horse' ? '관창의 기창' :
    book==='xiangyu' && u.officer==='xiangyu' && weapon==='horse' ? '항우의 극' :
    book==='scipio' && u.type==='horsearcher' && weapon==='javelin' ? '말 위에서 던지는 투창' :
    book==='scipio' && weapon==='sling' ? '발레아레스 투석구' :
    (book==='vercingetorix'||book==='scipio') && u.side==='rome' && weapon==='sword' ? '군단병의 검과 방패' :
    book==='guanyu' && u.officer==='guanyu' && weapon==='horse' ? '관우의 장병도' :
    book==='guanyu' && step==='sevenArmies' && weapon==='cutter' ? '방덕의 작은 배' :
    book==='guanyu' && step==='sevenArmies' && weapon==='towerShip' ? '한수를 건너는 큰 배' :
    book==='zhugeliang' && u.officer==='zhugeliang' && weapon==='strategist' ? '지휘 부채' :
    book==='zhugeliang' && weapon==='cross' && /각노/.test(u.name) ? '각노 · 쇠뇌' :
    book==='richard' && weapon==='cog' ? '아크레로 가는 수송선' :
    book==='richard' && weapon==='galley' ? '노를 젓는 갤리선' :
    ['nobunaga','hashiba'].includes(book) && weapon==='musket' ? '화승식 철포' :
    ['liubei','wanggeon','gyeonhwon','guanyu','zhugeliang'].includes(book) && weapon==='cutter' ? '쾌선' :
    ['liubei','wanggeon','gyeonhwon','guanyu','zhugeliang'].includes(book) && weapon==='towerShip' ? '누선' :
    book==='jeanne' && !own && u.side==='england' && weapon==='bow' ? '잉글랜드 장궁' :
    book==='alexander' && u.type==='mountain' ? (own?'아그리아네스의 투창':'산지 보병의 짧은 창') :
    book==='leonidas' && u.type==='shield' ? (own ? (weapon==='sword'?'둥근 방패와 칼':'둥근 방패와 창') : '엮은 방패와 짧은 창') :
    book==='alexander' && weapon==='pike' ? '마케도니아의 장창' :
    book==='caesar' && u.corps==='legion' ? '군단병의 검과 방패' :
    book==='tecumseh' && weapon==='musket' ? '장총' :
    group==='frontier' && weapon==='musket' ? '화승식 조총' :
    group==='frontier' && u.type==='horsearcher' ? '말 위에서 쏘는 활' :
    group==='frontier' && weapon==='horse' ? '기병의 창' : labels[weapon];
  // 호표기 돌격과 랑가로스의 투창은 전용 병종이 정한 효과를 살린다.
  const effect=(book==='caocao'||book==='liubei'||book==='guanyu') && u.corps==='tiger' ? 'rush' :
    ['krishnadevaraya','charles5','hayreddinC5','doriaC5','cordobaAD','bayard','bayinnaung','gustav','sobieski','ismail','shershah','henriIV','charlesbold','jagiello','ranjit','ahmadshah'].includes(book) && weapon==='fieldGun' ? 'cannon' :
    book==='guanyu' && u.officer==='guanyu' && weapon==='horse' ? 'slash' :
    book==='alexander' && u.corps==='javelin' ? 'thrust' : effects[weapon];
  return {book,group,weapon,nation,napoleonic,label,effect,
    ...((book==='hayreddinC5'||book==='doriaC5') && u.afloat && {
      hull:['condHR','nefHR'].includes(u.officer)?'carrack':'galley',flagship:u.officer===book,
    }),
    ...((victory || (['koxinga','deruyter'].includes(book) && u.afloat && u.officer===book)) && {flagship:true}),
    ...(weapon==='cog' && {flagship:book==='richard'?u.officer==='bigShipEmir':u.officer===book}),
    ...(group==='frontier' && {chapter:step})};
}
