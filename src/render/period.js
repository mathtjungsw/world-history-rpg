import { equipment } from './equipment.js';
import { canoe } from './lake.js';
import { mediterraneanShip } from './mediterranean.js';
import { lookup } from '../../docs/c85/profiles.js';
import { pen, ink, wood, gold, shine } from '../../docs/c7/pen.js';
import { soldier } from '../../docs/c7/soldier.js';
import { vehicle } from '../../docs/c7/vehicles.js';
import { pose } from '../../docs/c6/motion.js';

// A campaign supplies the date. In mixed armies, faction-specific equipment takes priority.
const nile = {
  kemet:['linen','wig'], kadesh:['linen','braid'], canaan:['linen','braid'],
  hatti:['bronze','cone'], mitanni:['bronze','cone'], shasu:['cloth','wrap'],
  kaska:['leather','wrap'], hayasa:['quilt','cone'], arzawa:['leather','feather'], isuwa:['cloth','wrap'],
};
const hues = {
  linen:['#8f7054','#d9c49b','#fff4d5'], bronze:['#794127','#bc7436','#ffd077'],
  scale:['#332733','#654346','#d49a56'], mail:['#262434','#5f6270','#b4b5af'],
  plate:['#313342','#788798','#e7f1eb'], leather:['#4f3026','#96613b','#e6b877'],
  cotton:['#876e57','#d9bc83','#ffedae'], quilt:['#84522e','#c78746','#fdd882'],
};
const bySide = {
  greek:'alexander', pompey:'caesar', wa:'nobunaga', khwarezm:'saladin',
  byzantium:'basilII', steppe:'genghis', persia:'cyrus',
  rome:'caesar', carthage:'hannibal', macedon:'alexander', gaul:'vercingetorix',
  castile:'richard', vascon:'charlemagne', inca:'pachacuti', mexica:'itzcoatl', zulu:'shaka', ndwandwe:'shaka',
  mongol:'genghis', tang:'lishimin', goguryeo:'gwanggaeto', silla:'gimyusin',
  wu:'zhouyu', wei:'caocao', shu:'liubei', joseon:'yisunsin',
  oda:'nobunaga', tokugawa:'ieyasu', toyotomi:'hashiba',
};
const tones = {
  egypt:['#74311e','#b86235','#efac66'], south:['#402021','#743826','#bd7248'],
  warm:['#713a27','#c78150','#ffce88'], light:['#944632','#e49c64','#ffdc9d'],
};
const coats = {
  france:['#0e223c','#255092','#759bcd'], britain:['#691926','#bd3834','#f69770'],
  prussia:['#122236','#243953','#7186a0'], russia:['#102e2b','#23604e','#83ad8b'],
  austrianAlly:['#6b675c','#dcd6ba','#fff9e8'],
  redshirts:['#701d2b','#ba3630','#ec7647'],
};
// 상대 복식의 기본값. 진영 | 표본 | 옷 | 쓰개. 자료가 적은 군대가 많아 아군과 겉모습을 나누는 추정이다.
const foeDress = {
  // 전투의 세력 구분용으로 고른 옷과 쓰개. 키르기스의 흰 모전은 『신당서』 권217하에서 착안했다.
  kultegin:{tang:['lishimin','scale','cone'],oguz:['kultegin','quilt','cap'],kyrgyz:['kultegin','linen','cap'],turgesh:['kultegin','scale','cap'],karluk:['kultegin','leather','band'],azfolk:['kultegin','cloth','band']},
  seleukos:{india:['chandragupta','cotton','wrap'],macedon:['alexander','linen','crest'],greek:['alexander','bronze','cone'],carthage:['hannibal','quilt','cone'],steppe:['cyrus','leather','cap'],tribe:['seleukos','cloth','band']},
  rajendra:{kalyani:['rajendra','quilt','cap'],pandya:['rajendra','linen','band'],chera:['rajendra','linen','cap'],odra:['rajendra','cotton','band'],alupa:['rajendra','leather','band']},
  // 4.5단계 2묶음. 무장과 천의 조합은 서로 구별하기 위한 표본이다. 얼굴 가리개와 흰옷은 docs/yusuf.md, docs/abdrahman.md 참조.
  theodoric:{sarmatia:['theodoric','scale','cone'],byzantium:['belisarius','scale','cap'],bulgar:['theodoric','leather','cone'],gepid:['theodoric','quilt','band'],odoacer:['theodoric','mail','cap']},
  yusuf:{sus:['yusuf','cloth','band'],zenata:['yusuf','leather','wrap'],ghomara:['yusuf','quilt','cap'],castile:['richard','mail','cone']},
  abdrahman:{fihr:['abdrahman','leather','cap'],abbasid:['abdrahman','quilt','cone'],yaman:['abdrahman','linen','band'],ansar:['abdrahman','mail','wrap']},
  clovis:{syagrius:['belisarius','scale','cone'],goth:['theodoric','mail','cone'],burgund:['clovis','leather','cone'],thoring:['clovis','quilt','cap'],alaman:['clovis','leather','band'],salian:['clovis','cloth','band']},
  samudragupta:{naga:['samudragupta','linen','band'],kosala:['samudragupta','cotton','cap'],atavi:['samudragupta','leather','feather'],kalinga:['samudragupta','quilt','band'],vengi:['samudragupta','cloth','band'],pallava:['samudragupta','cloth','cap'],pushkara:['samudragupta','quilt','cap']},
  ezana:{agwezat:['ezana','leather','band'],sarane:['ezana','cloth','band'],noba:['ezana','leather','cap'],kush:['ezana','linen','band']},
  henriIV:{lily:['henriIV','quilt','cap'],ligue:['henriIV','leather','cone'],tercio:['charles5','plate','cone'],savoia:['henriIV','plate','cap']},
  shershah:{tribe:['shershah','leather','band'],india:['shershah','cotton','band'],rajput:['shershah','scale','cone'],babur:['akbar','mail','cone']},
  jagiello:{trakai:['jagiello','mail','cap'],ordensland:['guesclin','plate','visor'],opole:['zizka','mail','brim'],volhyn:['jagiello','scale','cone']},
  askia:{mossi:['sundiata','cloth','cap'],hillfolk:['sundiata','cloth','band'],baru:['askia','cotton','cap'],maga:['sundiata','quilt','cap'],fula:['askia','cloth','brim'],tuareg:['yusuf','linen','wrap'],mali:['sundiata','quilt','band'],borgu:['sundiata','leather','band'],hausa:['askia','mail','wrap'],kebbi:['askia','cotton','band']},
  trinring:{tang:['lishimin','scale','crest'],yanqi:['kultegin','quilt','wrap']},
  murongke:{houzhao:['tuobatao','quilt','cap'],yuwen:['murongke','leather','band'],goguryeo:['gwanggaeto','scale','crest'],buyeo:['gwanggaeto','leather','cone'],ranwei:['liuyu','scale','cap'],duankan:['murongke','quilt','band'],beifu:['liuyu','cloth','band']},
  ghorid:{iran:['ghorid','mail','cone'],oguz:['kultegin','leather','cap'],ghaznavid:['ghazniM','quilt','cone'],fatimid:['ghorid','linen','wrap'],chauhan:['samudragupta','quilt','cap'],solanki:['samudragupta','cotton','wrap'],gahadavala:['samudragupta','scale','wrap'],khwarezm:['ghorid','scale','cone'],nizari:['ghorid','cloth','wrap'],khitan:['xiuge','scale','cap'],khokhar:['ghorid','leather','band']},
  sonniali:{mossi:['sundiata','cloth','cap'],hillfolk:['sundiata','cloth','band'],diaghan:['sundiata','quilt','cap'],dogon:['sundiata','leather','band'],tuareg:['yusuf','linen','wrap'],jenne:['sonniali','linen','cap'],mali:['sundiata','quilt','band'],fula:['askia','cloth','brim'],kita:['sonniali','cotton','cap']},
  svyatoslav:{khazar:['kultegin','scale','cap'],alania:['kultegin','leather','cap'],vyatich:['svyatoslav','cloth','band'],preslav:['svyatoslav','leather','cone'],pecheneg:['kultegin','cloth','cap'],romaioi:['basilII','scale','cone']},
  davit:{kakheti:['davit','leather','cone'],turkmen:['saladin','leather','cap'],ganja:['saladin','mail','wrap'],tiflis:['saladin','quilt','wrap'],shirvan:['saladin','linen','wrap'],darband:['saladin','cloth','cap'],ilghazi:['saladin','scale','wrap']},
  afonso:{leones:['richard','quilt','cone'],gharb:['abdrahman','quilt','wrap'],muwahhid:['yusuf','cloth','wrap']},
  ranjit:{misl:['shivaji','quilt','wrap'],nawab:['akbar','cotton','wrap'],pahari:['shershah','leather','band'],gorkha:['tipu','cloth','cap'],barakzai:['nader','linen','wrap']},
  bela:{asenid:['kaloyan','scale','cone'],halych:['jagiello','leather','cone'],mongol:['genghis','leather','cap'],babenberg:['richard','mail','visor'],premysl:['zizka','quilt','brim']},
  cheok:{jurchen:['aguda','scale','cone'],warlord:['cheok','scale','cone']},
  ganning:{warlord:['ganning','scale','cap'],shu:['liubei','scale','cap'],wei:['caocao','scale','cap'],wu:['zhouyu','scale','cap']},
  masayuki:{hojo:['masayuki','scale','brim'],tokugawa:['ieyasu','scale','brim'],oda:['nobunaga','scale','brim'],warlord:['shingen','scale','brim']},
  deruyter:{
    spain:['charles5','coat','brim'],vasa:['gustav','coat','brim'],
    england:['deruyter','coat','brim'],france:['deruyter','coat','brim'],
    algiers:['suleiman','cloth','wrap'],
  },
  goseonji:{
    steppe:['kultegin','coat','cap'],turgesh:['kultegin','coat','cap'],
    sogd:['abumuslim','cloth','cap'],abbasid:['abumuslim','cloth','wrap'],
    tubo:['guoziyi','mail','wrap'],dayan:['guoziyi','scale','cone'],
  },
  aurelian:{
    alemanAU:['theodoric','leather','band'],goth:['theodoric','mail','cone'],
    vandal:['theodoric','leather','cap'],iuthAU:['theodoric','leather','cone'],
    carpiAU:['theodoric','cloth','cap'],gallicAU:['trajan','mail','crest'],
  },
  koxinga:{
    qingKX:['nurhaci','quilt','cone'],coastKX:['qijiguang','cloth','band'],
    vocKX:['gustav','coat','brim'],
  },
  bayezidY:{osman:['bayezidY','mail','wrap'],beylikBY:['timur','scale','cone'],palaiologos:['dusan','mail','cone'],
    nemanjic:['dusan','mail','cone'],wallachia:['vladIII','quilt','cap'],hungary:['skanderbeg','plate','visor'],
    mamluk:['baibars','mail','wrap'],timur:['timur','scale','cone']},
  xenophon:{greek:['alexander','bronze','crest'],sparta:['leonidas','bronze','crest'],persia:['cyrus','scale','wrap'],
    armenia:['cyrus','quilt','cap'],tribe:['cyrus','leather','cap']},
  philip:{greek:['alexander','bronze','crest'],steppe:['cyrus','leather','cap'],tribe:['cyrus','leather','cap']},
  lythuongkiet:{dasong:['yuefei','scale','brim'],cham:['jayavarman','cloth','wrap'],bandit:['lythuongkiet','quilt','band']},
  bayard:{
    tercio:['charles5','plate','brim'],kaiser:['charles5','cloth','cap'],
    swiss:['charles5','cloth','brim'],england:['jeanne','plate','visor'],
  },
  cordobaAD:{
    portugal:['jeanne','plate','visor'],saracen:['abdrahman','quilt','wrap'],
    lily:['jeanne','plate','brim'],kaiser:['charles5','cloth','cap'],osman:['suleiman','mail','wrap'],
  },
  doriaC5:{
    tercio:['charles5','plate','brim'],lily:['charles5','cloth','cap'],
    corsair:['suleiman','quilt','wrap'],osman:['suleiman','mail','wrap'],
  },
  hayreddinC5:{
    tercio:['charles5','plate','brim'],kaiser:['charles5','cloth','brim'],
    algiers:['suleiman','quilt','wrap'],tunis:['suleiman','mail','wrap'],
  },
  elcid:{
    leones:['richard','mail','cone'],aragon:['richard','mail','cone'],
    balansiya:['abdrahman','quilt','wrap'],gharb:['abdrahman','quilt','wrap'],
    murabit:['yusuf','quilt','wrap'],
  },
  yaqub:{
    bost:['yaqub','leather','band'], zunbil:['yaqub','scale','cap'], khariji:['yaqub','linen','wrap'],
    tahirid:['yaqub','quilt','cone'], abbasid:['yaqub','mail','cone'], banijur:['yaqub','leather','cap'],
    alids:['yaqub','quilt','band'], wasil:['yaqub','quilt','wrap'],
  },
  mumin:{murabit:['yusuf','quilt','wrap'],ghomara:['yusuf','leather','band'],zenata:['yusuf','leather','wrap'],sebta:['abdrahman','linen','cap'],sanhaja:['saladin','quilt','cap'],barghawata:['yusuf','leather','cap'],tunis:['saladin','linen','wrap'],normans:['richard','mail','cone']},
  eupator:{rome:['caesar','mail','crest'],kappadok:['cyrus','quilt','wrap'],karia:['alexander','bronze','crest'],rhodos:['alexander','linen','crest'],lykia:['alexander','leather','feather'],achaioi:['kultegin','leather','wrap'],kyzikos:['alexander','quilt','crest'],perinthos:['alexander','leather','band'],chotene:['cyrus','cloth','wrap']},
  ottokar:{vaclav:['bela','mail','cone'],wittel:['zizka','quilt','brim'],samb:['jagiello','leather','cap'],arpad:['bela','quilt','cone'],krain:['zizka','leather','brim'],rudolf:['richard','quilt','visor']},
  ahmadshah:{afshar:['nader','quilt','cone'],mughal:['akbar','quilt','cap'],khurasan:['nader','mail','cone'],jat:['shivaji','cotton','band'],baloch:['tipu','linen','cap'],maratha:['shivaji','quilt','cap'],misl:['akbar','cloth','band']},
  dusan:{asenid:['kaloyan','scale','cone'],raska:['kaloyan','quilt','cone'],bosnia:['bela','leather','brim'],palaiologos:['basilII','scale','brim'],anjou:['guesclin','plate','visor']},
  kaloyan:{romaioi:['basilII','scale','cone'],latinos:['richard','mail','visor']},
  alooma:{ngafata:['sundiata','cloth','band'],amsaka:['sundiata','leather','cap'],kano:['askia','cotton','cap'],tuareg:['yusuf','linen','wrap'],tubu:['yusuf','leather','wrap'],mandara:['sonniali','cloth','cap'],ngizim:['sundiata','linen','band'],makari:['sonniali','cotton','band'],bulala:['askia','mail','cone'],kenaniyya:['askia','cloth','brim']},
  jaume:{ricos:['jaume','mail','brim'],urgell:['jaume','quilt','cone'],empuries:['jaume','leather','cone'],mayurqa:['abdrahman','cloth','wrap'],balansiya:['abdrahman','quilt','wrap'],xateba:['abdrahman','linen','cap'],azraq:['yusuf','leather','wrap'],mursiya:['abdrahman','scale','wrap']},
  charlesbold:{ghent:['charlesbold','quilt','brim'],louisxi:['guesclin','plate','visor'],liege:['charlesbold','cloth','cap'],gelre:['charlesbold','mail','brim'],rheinland:['charlesbold','mail','cone'],lorraine:['charlesbold','leather','cone'],swiss:['charlesbold','quilt','cap']},
};
const traditionKey = {expedition:'cortesC5',mexico:'itzcoatl',maya:'itzcoatl',andes:'pachacuti',mapuche:'lautaro',kush:'piye'};
export function clothing(book,side,r,ally,general,kit=equipment(book,'',{type:r.type,side},ally)){
  const {group,weapon,nation}=kit??{};
  const egypt=group==='nile'||group==='kush';
  // 고정 소유 코드와 별개로 흑치상지의 지휘 대상은 시대에 따라 달라진다.
  const frontier=group==='frontier' && (ally
    ? book==='doriaC5' ? 'charles5' :
      book==='hayreddinC5' ? 'suleiman' :
      book==='bayard' ? 'jeanne' :
      book==='elcid' ? 'richard' :
      book==='gyeonhwon' && side==='goryeo' ? 'wanggeon' :
      book==='guanyu' && ['gyBaimaRide','baimaYan','yanjinBlade'].includes(kit.chapter) ? 'caocao' :
      book==='heukchi' && !['ep135x0','ep135x1'].includes(kit.chapter) ? 'lishimin' : book
    : side==='tang'||kit.chapter==='ep135x0'?'lishimin':side==='wa'?'nobunaga':
      side==='jurchen'||['ep135Liangjing','ep135x4'].includes(kit.chapter)?'aguda':
      kit.chapter==='ep135x1'?'heukchi':book);
  // 구판 진영은 저장에 남는다. 전투별로 상대 지역에 가까운 복식 표본을 고른다.
  const opponent=!ally && group==='frontier' && (
    book==='ismail' ? ({steppe:'uzunAq',uzbek:'babur'}[side]??'ismail') :
    book==='tuobatao' ? (['yan','juqu','beifu'].includes(side)?'liuyu':'tuobatao') :
    book==='licunxu' ? (side==='khitan'?'xiuge':kit.chapter==='xingjiao'?'licunxu':'guoziyi') :
    book==='baibars' ? (side==='ilkhan'?'genghis':side==='cairo'?'baibars':'richard') :
    book==='bayinnaung' ? (side==='ayutthaya'?'naresuan':'bayinnaung') :
    book==='ieyasu' ? ({oda:'nobunaga',toyotomi:'hashiba',takeda:'shingen'}[side]??'ieyasu') :
    book==='gustav' ? (side==='rzecz'?'sobieski':side==='tercio'?'charles5':'gustav') :
    book==='sobieski' ? (side==='vasa'?'gustav':side==='krym'?'uzunAq':'sobieski') :
    book==='surena' ? (side==='rome'?'caesar':'surena') :
    book==='abumuslim' ? (side==='sogd'?'abumuslim':'khalid') :
    book==='krishnadevaraya' ? (side==='bijapur'?'babur':'krishnadevaraya') :
    book==='charles5' ? (side==='algiers'||side==='corsair'?'suleiman':'charles5') :
    book==='guoziyi' ? ({turk:'kultegin',huihe:'kultegin',tubo:'guoziyi'}[nation]??'guoziyi') :
    book==='liyuanhao' ? ({khitan:'xiuge',dasong:'yuefei',huihe:'kultegin'}[side]??'liyuanhao') :
    book==='aguda' ? (side==='khitan'?'xiuge':'aguda') :
    book==='yangsu' ? ({turk:'kultegin',chen:'liuyu',beiqi:'tuobatao'}[side]??'yangsu') :
    book==='xiuge' ? (side==='dasong'?'yuefei':'xiuge') :
    book==='nurhaci' ? ({mongol:'genghis',daming:'qijiguang',jurchen:weapon==='musket'?'qijiguang':'nurhaci'}[side]??'nurhaci') :
    book==='huoqubing' ? (side==='hunnu'?'weiqing':'huoqubing') :
    book==='qijiguang' ? (side==='mongol'?'genghis':'qijiguang') :
    book==='liuyu' ? ({tuoba:'tuobatao',yan:'murongke'}[side]??'liuyu') :
    book==='deruyter' ? 'deruyter' :
    book==='philip' ? 'philip' :
    book==='lythuongkiet' ? 'lythuongkiet' :
    book==='goseonji' ? 'goseonji' :
    book==='aurelian' ? (side==='palmyra'?'shapur':'aurelian') :
    book==='shapur' ? (side==='rome'?'trajan':'shapur') :
    book==='yuefei' ? (side==='jin'?'aguda':'yuefei') :
    book==='timur' ? ({steppe:'genghis',jochi:'genghis',india:'babur',hospital:'richard'}[side]??'timur') :
    book==='tranhungdao' ? 'genghis' :
    book==='babur' ? ({uzbek:'genghis',steppe:'genghis',timur:'timur',rajput:'akbar'}[side]??'babur') :
    book==='hashiba' ? ({takeda:'shingen',oda:'nobunaga'}[side]??'hashiba') :
    book==='eulji' ? 'lishimin' :
    (book==='ganggamchan'||book==='yanggyu') ? 'xiuge' :
    book==='suleiman' ? (side==='safavid'?'ismail':'charles5') :
    book==='belisarius' ? ({sasan:'shapur',vandal:'theodoric',goth:'theodoric',steppe:'kultegin'}[side]??'belisarius') :
    book==='hanxin' ? (side==='chu'?'xiangyu':'liubang') :
    book==='gyebaek' ? 'gimyusin' :
    book==='gimyusin' ? ({baekje:'gyebaek',goguryeo:'gwanggaeto'}[side]??'gimyusin') :
    book==='gwanggaeto' ? (side==='baekje'?'gyebaek':'gwanggaeto') :
    book==='scipio' ? (side==='tribe'?'vercingetorix':'hannibal') :
    book==='gyeonhwon' ? ({goryeo:'wanggeon',silla:'gimyusin'}[side]??'gyeonhwon') :
    book==='vercingetorix' ? (side==='rome'?'caesar':'vercingetorix') :
    book==='guanyu'||book==='zhugeliang' ? ({wei:'caocao',lu:'lvbu',dong:'lvbu',wu:'zhouyu'}[side]??'liubei') :
    book==='richard' ? (side==='ayyubid'?'saladin':side==='cyprus'?'basilII':'richard') :
    book==='nobunaga' ? (side==='takeda'?'shingen':'nobunaga') :
    book==='liubei' ? ({wei:'caocao',lu:'lvbu',wu:'zhouyu'}[side]??'liubei') :
    book==='saladin' ? (['frank','crusader'].includes(side)?'richard':'saladin') :
    book==='jeanne' ? (side==='england'?'blackPrince':'jeanne') :
    book==='wanggeon' ? 'wanggeon' :
    book==='lishimin' ? ({turk:'genghis',goguryeo:'yeon'}[side]??'lishimin') :
    book==='genghis' ? (side==='khwarezm'?'saladin':side==='jin'?
      (/^gm(?:Lijili|First|Prince|Return|Flood|Black|Ling)$|^keyimen$|^alashai$|^lingzhou$/.test(kit.chapter)?'liyuanhao':'aguda'):'genghis') :
    book==='alexander' ? ({persia:'cyrus',carthage:'hannibal',india:'chandragupta'}[side]??'alexander') :
    book==='caesar' ? ({greek:'alexander',tribe:'vercingetorix',gaul:'vercingetorix',egypt:'seleukos',persia:'seleukos'}[side]??'caesar') :
    book==='yiseonggye' ? ({waegu:'yoshitsune',yuan:'genghis',jurchen:'aguda',redturban:'xuda'}[side]??'choiyeong') :
    book==='caocao' ? ({wu:'zhouyu',shu:'liubei',lu:'lvbu'}[side]??'caocao') :
    book==='liubang'||book==='xiangyu' ? ({qin:'wangjian',han:'liubang',chu:'xiangyu'}[side]??book) :
    book==='hannibal' ? (side==='rome'?'scipio':side==='tribe'?'vercingetorix':book) :
    book==='yeon' ? (side==='silla'?'gimyusin':'lishimin') :
    book==='zhouyu'||book==='sunce' ? (side==='wei'?'caocao':'sunce') :
    book==='guiscard' ? (side==='byzantium'?'basilII':/^rg(?:Enna|First|Chain|Sortie)$|^palermo$/.test(kit.chapter)?'alpArslan':'guiscard') :
    book==='basilII' ? (/^bs(?:Chrys|Georgia|George)$|^abydos$/.test(kit.chapter)?'basilII':'richard') :
    book==='alpArslan' ? (side==='byzantium'||kit.chapter==='aaUrf'?'basilII':/^aa(?:Geo|Akh|Sveri|Kartli|Kakheti)$/.test(kit.chapter)?'richard':'alpArslan') :
    book==='yoshitsune' ? 'yoshitsune' :
    book==='masamuneD' ? (side==='uesugi'||kit.chapter==='dmFuku'?'kenshin':'masamuneD') :
    book==='themistocles' ? (side==='persia'?'cyrus':'themistocles') :
    book==='shingen' ? (side==='uesugi'?'kenshin':'nobunaga') :
    book==='tecumseh' ? 'washington' :
    book==='weiqing' ? 'banchao' :
    book==='leonidas' ? (side==='persia'?'cyrus':'leonidas') :
    book==='bruce' ? (side==='england'?'edwardI':'bruce') :
    book==='lijingTang' ? (side==='turk'?'kultegin':'lijingTang') :
    book==='staufen' ? (/^fb(?:Dor|Dam|Road|Ico)$/.test(kit.chapter)?'saladin':'staufen') :
    book==='kenshin' ? (side==='takeda'?'shingen':side==='oda'?'nobunaga':'kenshin') :
    book==='zhangfei' ? (side==='wei'?'zhanghe':side==='lu'?'lvbu':'liubei') :
    book==='pompey' ? (side==='rome'?'caesar':/^gp(?:Uti|Num)$/.test(kit.chapter)?'hannibal':/^gp(?:Lyc|Ring|Jer|Aba|Cau|Amb|Sat|Pass)$/.test(kit.chapter)?'seleukos':'pompey') :
    book==='alfred' ? 'haraldIII' :
    book==='nader' ? (side==='babur'?'akbar':'nader') :
    book==='edwardI' ? (side==='bahri'?'baibars':/^ei(?:Berwick|Edinburgh|Falkirk|Caer|Bothwell|Brechin|Stirling)$/.test(kit.chapter)?'bruce':'edwardI') :
    book==='zizka' ? (side==='hungary'?'hunyadi':'zizka') :
    book==='marius' ? (side==='numidia'?'hannibal':/^gm(?:Num|Rhone|Aqu|Aix|Ver)$/.test(kit.chapter)?'vercingetorix':'marius') :
    book==='zhaoyun' ? (side==='wei'?'zhangliao':'lvbu') :
    book==='vladIII' ? (side==='osman'?'mehmedII':'vladIII') :
    book==='pyrrhus' ? (side==='rome'?'scipio':side==='carthage'?'hannibal':'alexander') :
    book==='mehmedII' ? (side==='byzantium'?'basilII':side==='wallachia'?'vladIII':side==='hungary'?'skanderbeg':/^mm(?:Koyul|Konya|East)$/.test(kit.chapter)?'uzunAq':'skanderbeg') :
    book==='yungwan' ? 'aguda' :
    book==='lvbu' ? ({wei:'zhangliao',wu:'sunjian',shu:'liubei'}[side]??'lvbu') :
    book==='naresuan' ? (side==='taungoo'?'bayinnaung':'naresuan') :
    book==='haraldIII' ? (side==='england'?'alfred':'haraldIII') :
    book==='khalid' ? ({sasan:'shapur',byzantium:'belisarius'}[side]??'khalid') :
    book==='choiyeong' ? (side==='wa'?'yoshitsune':/^ep131(?:x11|Field|East)$/.test(kit.chapter)?'genghis':
      /^ep131(?:x[245678]|Palli|Huai|Spear)$/.test(kit.chapter)?'xuda':'choiyeong') :
    book==='jiangwei' ? (side==='wei'?'dengai':'jiangwei') :
    book==='gimchunchu' ? 'gyebaek' :
    book==='luxun'||book==='simayi'||book==='zhangliao' ? ({shu:'liubei',wu:'sunce',wei:'zhangliao'}[side]??'lvbu') :
    book==='leloi' ? (side==='daming'?'xuda':side==='lanxang'?'naresuan':'leloi') :
    book==='spartacus' ? 'scipio' :
    book==='jeongji' ? 'yoshitsune' :
    book==='akbar' ? (/^ep122(?:x1|x9|Hajipur)$/.test(kit.chapter)?'shershah':'akbar') :
    book==='hamilcar' ? (side==='rome'?'scipio':'hannibal') :
    book==='quangTrung' ? (/^ep181x[45]$/.test(kit.chapter)?'nurhaci':kit.chapter==='ep181x1'?'naresuan':'quangTrung') :
    book==='alaung' ? (kit.chapter==='ep182x6'?'krishnadevaraya':/^ep182(?:x[78]|Talan)$/.test(kit.chapter)?'naresuan':'bayinnaung') :
    book==='jalal' ? (/^ep168(?:Irghiz|Nisa|x[0125]|Parvan|Center|Amid)$/.test(kit.chapter)?'genghis':
      /^ep168(?:Punjab|Balala|Pasrur|Multan|Uch)$/.test(kit.chapter)?'krishnadevaraya':
      /^ep168(?:x[34]|Pambak|Hunt|First|Ani|Lori|Bolnisi)$/.test(kit.chapter)?'richard':'saladin') :
    book==='ghazniM' ? (/^ep169(?:Herat|Nishapur|Tus|x0|Merv|Ispahbud|Taq|Uq|Balkh|Ghur|GhurPlain|GhurWest|Qusdar|Khwarazm)$/.test(kit.chapter)?'saladin':'krishnadevaraya') :
    book==='bajirao' ? 'shivaji' :
    book==='uzunAq' ? (/^ep172(?:Tiflis|Samtskhe|x3)$/.test(kit.chapter)?'richard':
      /^ep172(?:Center|x2)$/.test(kit.chapter)?'suleiman':'saladin') :
    book==='batu' ? 'richard' :
    book==='jebe' && /^ep166(?:Wusha|x0|x1|Second)$/.test(kit.chapter) ? 'aguda' :
    book==='jebe' && /^ep166(?:Winter|x4|x5)$/.test(kit.chapter) ? 'richard' :
    book==='jebe' && /^ep166(?:Zava|x3|Amol|Maragha|Hamadan|Ardabil|Ganja|Shamakhi)$/.test(kit.chapter) ? 'saladin' : null);
  const foe=!ally && (!kit || group==='frontier') && foeDress[book]?.[side];
  const key=foe?.[0] || opponent || frontier || (group==='regional' ? ({mamluk:'baibars',maratha:'shivaji',mysore:'tipu'}[side]??'suleiman')
    : traditionKey[group]??(ally||kit ? book : bySide[side]??book));
  const row = lookup.get(key);
  if(!row) return null;
  let [dress,hat] = egypt ? (nile[side]??['linen','band']) : [row.dress,row.hat];
  // 바이욘 부조의 머리 모양·배와 코끼리. 진영마다 다르게 단순화한 표식이다.
  // https://etheses.whiterose.ac.uk/id/eprint/8907/2/Wolfarth_Faces%20of%20Cambodia_%202014_Redacted.pdf#page=74
  if(book==='jayavarman'){
    dress=r.type==='elephant' && general && !ally?'scale':'cloth';
    hat=ally?'band':'lotus';
  }
  // 샤푸르 1세 카메오의 비늘형 갑주. 궁기병과 투석병은 가볍게 입힌다.
  // https://www.iranicaonline.org/articles/armor/
  // 조시모스 1권의 팔미라 중기병과 에메사의 팔레스타인 보병. 색과 투구는 구별을 위한 각색이다.
  if(book==='aurelian'){
    if(side==='palmyra'){
      dress=r.type==='cavalry'?'scale':'cloth';
      hat=r.type==='cavalry'?'cone':'wrap';
    } else if(ally && (r.type==='archer'||r.type==='strategist'||weapon==='club')){
      dress='cloth';hat='band';
    }
  }
  if(book==='shapur'){
    const heavy=r.type==='cavalry'||r.type==='spear';
    dress=heavy?(side==='rome'||side==='parthia'?'mail':'scale'):'cloth';
    hat=heavy?(side==='rome'?'crest':'cone'):(ally?'cap':'band');
    if(side==='hatra'||side==='palmyra')hat=heavy?'wrap':'band';
    if(side==='saka'||side==='media'){hat='cap';dress='leather';}
    if(kit?.chapter==='emesaSlingers' && !ally){dress='cloth';hat='wrap';}
  }
  if(book==='yuefei'){
    const heavy=['cavalry','spear','infantry'].includes(r.type);
    dress=heavy?'scale':r.type==='archer'?'quilt':'cloth';
    hat=heavy?'cone':'cap';
    if(!ally && (side==='bandit'||side==='dongting')){hat='band';dress='cloth';}
    if(side==='jin' && r.type==='horsearcher'){hat='cap';dress='leather';}
    if(side==='daqi' && !general){hat='brim';dress='quilt';}
  }
  // 군역 규정에 등장하는 창·방패와 일부의 사슬 갑옷. 일괄 지급으로 보지 않는다.
  // https://deremilitari.org/2014/02/carolingian-arms-and-armor-in-the-ninth-century/
  if(book==='charlemagne'){
    if(r.type==='horsearcher'){dress='leather';hat='cap';}
    else if(r.type==='cavalry'||general && r.type==='infantry'){dress='mail';hat='cone';}
    else {dress='cloth';hat=ally && r.type==='spear'?'cone':'cap';}
    if(!ally && ['saxon','wilzi'].includes(side) && !general){dress='cloth';hat='band';}
    if(!ally && side==='avar'){dress=r.type==='cavalry'?'scale':'leather';hat='cap';}
  }
  if(book==='zhuyuanzhang'){
    if(!ally && side==='yuan'){hat='cone';dress=r.type==='horsearcher'?'leather':'scale';}
    else if(r.type==='archer'||r.afloat){dress='quilt';hat='band';}
    else if(!general && r.type==='infantry'){dress='quilt';hat='brim';}
  }
  if(book==='pachacuti' && !general){
    if(weapon==='sling')dress='cloth';
    if(!ally && ['colla','soras'].includes(side))hat='cap';
  }
  // 반초의 서역 상대는 후대 몽골 장비를 쓰지 않고 천옷과 모자로 단순화한다.
  // 출토 복식의 복제보다 병종의 구별을 우선한다. https://www.metmuseum.org/essays/islamic-arms-and-armor
  if(book==='timur'||book==='babur'){
    if(r.type==='cavalry'){dress='mail';hat='cone';}
    if(r.type==='horsearcher' && !general){dress='leather';hat='cap';}
    if(['musket','cannon'].includes(r.type)){dress='cloth';hat='wrap';}
    if(weapon==='stone'){dress='cloth';hat='band';}
  }
  if(book==='lythuongkiet'){
    if(ally && !general){dress='quilt';hat='cap';}
    if(weapon==='cross'){dress='quilt';hat='brim';}
    if(r.type==='healer'){dress='cloth';hat='cap';}
  }
  if(book==='tranhungdao'){
    if(!ally && r.type==='horsearcher'){dress='scale';hat='cone';}
    if(weapon==='cross'){dress='quilt';hat='cap';}
  }
  if(book==='hashiba'){
    dress='scale';
    hat=general||r.type==='cavalry'?'cone':'brim';
  }
  // 30묶음. 수나라와 동로마 변경의 복식은 C8.5의 가까운 시대·지역 표본을 쓴다.
  if(book==='eulji' && !ally && r.type==='archer'){dress='quilt';hat='cap';}
  if(book==='ganggamchan'||book==='yanggyu'){
    if(ally && ['cavalry','horsearcher'].includes(r.type)){dress='scale';hat='cone';}
    if(!ally && r.type==='horsearcher')hat='cap';
  }
  if(book==='suleiman'||book==='hayreddinC5'){
    // 사슬 갑옷, 금속 보강과 서유럽 판금의 구별 https://www.metmuseum.org/essays/islamic-arms-and-armor
    if(ally && ['musket','cannon'].includes(r.type)){dress='cloth';hat='cap';}
    if(!ally && ['hospital','hungary','habsburg'].includes(side)){
      const armored=side==='hospital' && general && r.type==='infantry' ||
        side==='hungary' && r.type==='cavalry' && ['mohacsCharge','mohacsKing'].includes(kit?.chapter);
      if(armored){dress='plate';hat='visor';}
      else if(r.type==='spear'){dress='plate';hat='brim';}
      else {dress='cloth';hat='brim';}
    }
  }
  if(book==='belisarius' && !ally){
    if(side==='vandal' && weapon==='javelin'){dress='cloth';hat='band';}
    if(side==='sasan' && r.type==='cavalry'){dress='scale';hat='cone';}
    if(side==='steppe'){dress='leather';hat='cap';}
    if(kit?.chapter==='nikaGate' && (weapon==='stone'||(!general && r.type==='infantry'))){dress='cloth';hat='band';}
  }
  if(!ally && ((book==='alexander' && side==='steppe') ||
    (book==='caocao' && (side==='wuhuan'||(kit?.chapter==='neihuang' && r.type==='horsearcher'))))){dress='cloth';hat='cap';}
  if(!ally && (((book==='caocao'||book==='liubei'||book==='guanyu') && side==='yellow')||(book==='yiseonggye' && side==='redturban'))){dress='cloth';hat='band';}
  if(!ally && (book==='marius'||book==='scipio') && side==='numidia'){dress='cloth';hat='cap';}
  if(book==='scipio' && (r.type==='horsearcher'||weapon==='sling')){dress='cloth';hat='band';}
  if(book==='zhugeliang' && !ally && side==='nanzhong'){
    // 소설 재현의 등갑병은 일반 남중 군사와 구별한다.
    dress=kit?.chapter==='rattanArmor'?'quilt':'cloth';hat='band';
  }
  if(book==='gyeonhwon' && !ally && (side==='bandit'||side==='warlord')){dress='cloth';hat='band';}
  if(!ally && (book==='banchao'||book==='weiqing')){dress='cloth';hat='cap';}
  // 같은 진영 코드를 쓰는 연군·한왕 신의 군대·진희군과 백등산의 흉노를 구분한다.
  if(!ally && book==='liubang' && kit?.chapter==='baideng'){dress='cloth';hat='cap';}
  if(!ally && book==='akbar' && kit?.chapter==='ep122Thanesar')dress='cloth';
  if(foe)[,dress,hat]=foe;
  if(book==='goseonji'){
    if(ally && (r.type==='archer'||r.type==='strategist')){
      dress='cloth';hat='cap';
    }
    // 탈라스 후방의 두 기병대만 카를루크다. 당군과 다른 편으로 한데 묶어 전진 명령을 준다.
    if(side==='abbasid' && r.type==='cavalry'){
      dress='coat';hat='cap';
    }
  }
  const south = key==='shaka', native = ['mexico','maya','andes','mapuche'].includes(group)||['itzcoatl','pachacuti'].includes(key);
  if(group==='maya')hat='band';
  if(group==='regional'){dress='cloth';hat='wrap';}
  if(group==='line'){
    dress='coat';
    if(weapon==='cuirass'){dress='cuirass';hat='dragoon';}
    else if(book==='bolivar' && weapon==='lance')hat='brim';
    else if(kit.napoleonic)hat='shako';
    else if(['samori','menelikII','garibaldi'].includes(book))hat='cap';
    else if(book==='tipu')hat='tricorne';
  }
  if(south) dress='leather';
  if(key==='sundiata' && book!=='askia' && !foe)hat='wrap';
  if(book==='sundiata'){
    dress=r.type==='cavalry'?'quilt':'cloth';
    hat=ally?(general?'wrap':'band'):side==='sosso'?'cap':'band';
    if(!ally && side==='kita')dress='leather';
  }
  // 18세기 군복색은 표본이다. 포병·연대별 차이를 전부 재현하지 않는다.
  // https://museum-mb.si/wp-content/uploads/2022/09/MuseoEurope_2018_vse-3.pdf#page=9
  if(book==='suvorov' && group==='line'){
    hat=weapon==='scythe'||side==='poland'||side==='france'&&!general?'cap':'tricorne';
    if(weapon==='scythe')dress='cloth';
  }
  if(key==='nelson')hat=general?'tricorne':'brim';
  if(key==='washington' && side==='hessian')hat='brim';
  if(key==='guanyiwu')dress='bronze';
  // 4.5단계 7묶음. docs/c85/profiles.js의 시기별 차림은 복식 추정이며 장비 수치와 무관하다.
  if(ally && (book==='dusan'||book==='ottokar')){
    dress=r.type==='archer'?'quilt':'mail';
    hat=r.type==='archer'?'cap':book==='ottokar'?'visor':'cone';
  }
  if(ally && book==='ahmadshah'){
    dress=r.type==='cavalry'?'leather':'cotton';hat='wrap';
  }
  if(ally && book==='eupator'){
    dress=r.type==='archer'||r.type==='horsearcher'?'cloth':'scale';hat='cap';
  }
  if(ally && book==='elcid'){
    const scout=['imanEC','yaraEC'].includes(r.officer);
    dress=scout?'quilt':r.type==='cavalry'?'mail':'cloth';
    hat=scout?'wrap':'cone';
  }
  if(ally && (book==='mumin' || book==='yaqub')){
    dress=r.type==='cavalry'?'mail':'cloth';hat='wrap';
  }
  // 4.5단계 6묶음. docs/c85/profiles.js의 차림을 병종별로 나눈 추정이다.
  if(ally && book==='alooma'){
    dress=r.type==='cavalry'?'quilt':'cloth';hat='wrap';
  }
  if(ally && ['kaloyan','afonso','bela'].includes(book)){
    dress=r.type==='horsearcher'?'leather':r.type==='archer'?'quilt':'mail';
    hat=r.type==='horsearcher'||r.type==='archer'?'cap':'cone';
  }
  if(ally && book==='ranjit'){
    dress=r.type==='cavalry'?'mail':'cloth';hat='wrap';
  }
  // 4.5단계 5묶음. 기병과 보행 사수를 구별하고 송가이는 손니 알리 편과 같은 차림으로 잇는다.
  if(ally && book==='charlesbold'){
    dress=r.type==='cavalry'?'plate':r.type==='archer'||r.type==='cannon'?'quilt':'mail';
    hat=r.type==='cavalry'||dress==='quilt'?'cone':'visor';
  }
  if(ally && (book==='jagiello'||book==='jaume')){
    dress=r.type==='archer'?'quilt':'mail';
    hat=r.type==='archer'?'brim':'cone';
  }
  if(ally && book==='askia'){
    dress=r.type==='cavalry'?'quilt':'cloth';hat='wrap';
  }
  if(ally && book==='davit'){
    dress=r.type==='archer'?'quilt':r.type==='horsearcher'?'leather':'scale';
    hat=r.type==='horsearcher'?'band':'cone';
  }
  // 4.5단계 4묶음. docs/c85/profiles.js의 무장 표본을 병종에 맞춰 나눈다.
  if(ally && book==='trinring'){
    dress=r.type==='archer'?'leather':'scale';hat='cone';
  }
  if(ally && book==='murongke'){
    dress=r.type==='archer'?'cloth':r.type==='horsearcher'?'leather':'scale';
    hat=r.type==='archer'||r.type==='horsearcher'?'cap':'cone';
  }
  if(ally && book==='ghorid'){
    dress=r.type==='cavalry'?'mail':r.type==='horsearcher'?'leather':'quilt';hat='wrap';
  }
  if(ally && book==='sonniali'){
    dress=r.type==='cavalry'?'quilt':'cloth';hat='wrap';
  }
  if(ally && book==='svyatoslav'){
    dress=r.type==='archer'||r.type==='horsearcher'?'quilt':'mail';
    hat=dress==='mail'?'cone':'cap';
  }
  // 4.5단계 3묶음. 각 시대·병종별 도트 표본과 진영 구분을 맞추되 출전 규칙은 그대로 쓴다.
  if(ally && book==='samudragupta'){
    dress=r.type==='cavalry'?'scale':r.type==='archer'?'cotton':'quilt';
    hat='wrap';
  }
  if(ally && book==='ezana'){
    dress=r.type==='archer'?'linen':'leather';hat='wrap';
  }
  if(ally && book==='henriIV'){
    dress=r.type==='cavalry'?'plate':r.type==='musket'?'leather':'quilt';
    hat=r.type==='cavalry'?'visor':'brim';
  }
  if(ally && book==='seleukos'){
    dress=r.type==='archer'||r.type==='horsearcher'?'cloth':'bronze';
    hat=dress==='bronze'?'crest':'cap';
  }
  if(ally && book==='kultegin'){
    dress=r.type==='cavalry'?'scale':'leather';
    hat=r.type==='cavalry'?'wrap':'cone';
  }
  // 4.5단계 1묶음. 복식 표본과 한계는 docs/c85/profiles.js. 활을 쓰는 기병과 중무장한 기병을 구분한다.
  if(book==='theodoric' && ally){
    dress=r.type==='cavalry'?'mail':r.type==='archer'?'cloth':'leather';
    hat=r.type==='cavalry'?'cone':'cap';
  }
  if(book==='clovis' && ally){
    dress=r.type==='cavalry'?'mail':r.type==='archer'?'cloth':'quilt';
    hat=r.type==='cavalry'||r.type==='archer'?'cap':'band';
  }
  if(book==='yusuf' && ally){
    dress=r.type==='archer'?'linen':'quilt';hat='wrap';
  }
  if(book==='abdrahman' && ally){
    dress=r.type==='cavalry'?'quilt':'cloth';hat='wrap';
  }
  if(book==='suppiluliuma'){
    // 청동색 금속 팔레트는 기존 nile을 유지한다. 전차병과 보조 인력의 옷을 구분한다.
    if(ally){
      dress=r.type==='chariot'?'bronze':r.type==='spear'?'leather':'linen';
      hat=r.type==='chariot'||r.type==='spear'?'cone':'cap';
    }else if(side==='mitanni'){
      dress=r.type==='chariot'?'bronze':'quilt';hat='wrap';
    }else if(side==='kadesh'){
      dress=r.type==='chariot'?'bronze':'cloth';hat='braid';
    }else if(side==='canaan'){
      dress=r.type==='chariot'?'leather':'linen';hat='band';
    }
  }
  if(book==='ismail'){
    const heavy=r.type==='cavalry';
    dress=heavy?'mail':r.type==='horsearcher'?'leather':'quilt';
    hat=ally?'wrap':side==='steppe'||side==='uzbek'?'cap':'cone';
    if(side==='osman'){hat=heavy?'cone':'wrap';if(!heavy)dress='cloth';}
    if(weapon==='fieldGun'){dress='cloth';hat='cap';}
  }
  if(book==='shershah'){
    if(ally){
      dress=r.type==='cavalry'||general && r.type==='infantry'?'mail':r.type==='archer'||r.type==='musket'?'cloth':'quilt';
      hat='wrap';
    }
    // 벵골 진영에는 배에서 대포를 내린 포르투갈 부대가 섞여 있다. 캄포스 37~41쪽, docs/shershah.md
    if(!ally && kit?.chapter==='garhiPass' && (weapon==='musket'||weapon==='fieldGun')){
      dress='cloth';hat='brim';
    }else if(!ally && side==='babur' && r.type!=='cavalry'){
      dress=r.type==='archer'||r.type==='musket'||weapon==='fieldGun'?'cloth':'quilt';hat='cap';
    }
    if(!ally && side==='rajput' && r.type==='archer'){dress='cotton';hat='cap';}
  }
  if(book==='tuobatao'){
    const light=r.type==='horsearcher'||r.type==='archer';
    dress=light?'leather':r.type==='cavalry'||r.type==='spear'?'scale':'quilt';
    hat=light?'cap':'cone';
    if(side==='rouran'){dress='leather';hat='cap';}
    if(side==='helian'||side==='juqu')hat='cap';
    if(side==='tribe'){dress='cloth';hat='band';}
    if(side==='beifu' && light){dress='cloth';hat='band';}
  }
  if(book==='licunxu'){
    const light=r.type==='horsearcher'||r.type==='archer';
    dress=light?'leather':'scale';
    hat=light||side==='khitan'?'cap':'cone';
    if(side==='houliang'){dress=light?'quilt':'scale';hat=light?'band':'cap';}
    if(weapon==='axe'){dress='quilt';hat=ally?'cap':'band';}
  }
  if(book==='rajendra' && ally){
    dress=r.type==='cavalry'?'quilt':'cloth';
    hat=r.type==='archer'?'band':'wrap';
  }
  // 38묶음. 갑옷과 쓰개는 지역과 병종을 나타내는 표본이며 개인 유물의 복원은 아니다.
  if(book==='baibars'){
    const horse=r.type==='cavalry';
    dress=horse?'mail':'quilt';hat=ally||side==='cairo'?'wrap':horse?'visor':'brim';
    if(side==='ilkhan'){dress=horse?'scale':'leather';hat=horse?'cone':'cap';}
    if(weapon==='catapult'){dress='cloth';hat=ally?'wrap':'cap';}
  }
  if(book==='bayinnaung'){
    dress=r.type==='elephant'||r.type==='cavalry'?'quilt':'cloth';
    hat=ally?'band':side==='ayutthaya'?'cone':'cap';
    if(weapon==='musket'||weapon==='fieldGun')hat=ally?'brim':'band';
  }
  if(book==='ieyasu'){
    dress=general||r.type==='cavalry'||r.type==='spear'?'scale':'quilt';
    hat=general||r.type==='cavalry'?'cone':'brim';
    if(side==='ikko'||side==='bandit'){dress='cloth';hat=side==='ikko'?'wrap':'band';}
  }
  if(book==='gustav'){
    dress=r.type==='spear'||r.type==='cavalry'?'plate':'cloth';
    hat=ally?'brim':r.type==='cavalry'?'visor':'cap';
    if(side==='rzecz'||side==='muscovy'){dress=r.type==='cavalry'?'mail':'cloth';hat=r.type==='cavalry'?'cone':'cap';}
    if(r.type==='horsearcher'){dress='leather';hat='cap';}
  }
  if(book==='sobieski'){
    dress=r.type==='cavalry'?'plate':'cloth';hat=r.type==='cavalry'?'cone':'cap';
    if(side==='vasa')hat='brim';
    if(side==='krym'||side==='kozak'){dress=r.type==='cavalry'?'mail':'cloth';hat='cap';}
    if(side==='osman'){dress=r.type==='cavalry'?'mail':'cloth';hat='wrap';}
  }
  // 기병의 갑옷과 궁기병을 나눈다. https://www.iranicaonline.org/articles/asb-pre-islamic-iran/
  if(book==='surena'){
    const heavy=r.type==='cavalry';
    dress=heavy?'scale':r.type==='horsearcher'?'leather':'cloth';
    hat=heavy?'cone':'cap';
    if(side==='rome'){
      dress=r.type==='archer'?'cloth':'mail';
      hat=r.type==='archer'?'band':'crest';
    }else if(!ally)hat=heavy?'cap':'band';
  }
  // 타바리 『역사』 7권 356·477쪽의 검은 옷과 시리아군 기병. 쓰개와 갑옷은 전장 구분을 위한 표본이다.
  // https://shamela.ws/book/9783/4052 · https://shamela.ws/book/9783/4173
  if(book==='abumuslim'){
    const horse=r.type==='cavalry';
    dress=horse?'leather':'cloth';hat='wrap';
    if(side==='umayyad'){dress=horse?'mail':'leather';hat='cap';}
    if(side==='syria'){dress=horse?'mail':'quilt';hat=horse?'cone':'band';}
    if(side==='sogd'){dress='leather';hat=kit?.chapter==='oxusCrossing'?'wrap':'cap';}
  }
  if(book==='krishnadevaraya'){
    dress=r.type==='cavalry'?'mail':'cloth';hat='wrap';
    if(side==='gajapati'){dress=r.type==='archer'?'cloth':'quilt';hat='band';}
    if(side==='ummattur'){dress='cotton';hat='cap';}
    if(side==='bijapur'){dress=r.type==='cavalry'?'mail':'quilt';hat=r.type==='cavalry'?'cone':'wrap';}
    if(weapon==='musket'||weapon==='catapult'||weapon==='fieldGun'){dress='cloth';hat=ally?'brim':'cap';}
  }
  // 메시카와 이웃 도시의 병사 모두 면갑·천옷을 입고 호수에서는 카누를 사용한다. 깃과 띠는 식별용이다.
  if(book==='itzcoatl'){
    dress=r.afloat||r.type==='archer'?'cloth':'cotton';
    hat=ally||general && !r.afloat?'feather':'band';
    if(side==='xochimilca')hat=general?'feather':'cap';
    if(side==='tlalhuica')dress='cloth';
  }
  if(book==='charles5'){
    dress=r.type==='cavalry'||r.type==='spear'?'plate':'cloth';
    hat=r.type==='cavalry'?'visor':'brim';
    if(side==='corsair'||side==='algiers'){dress=r.type==='cavalry'?'mail':'cloth';hat=side==='corsair'?'wrap':'band';}
    else if(!ally)hat=r.type==='cavalry'?'cone':'cap';
    else if(r.type==='horsearcher'){dress='leather';hat='cap';}
  }
  // 경양의 회흘과 토번이 같은 편으로 오는 대목. 수비대와 지원 기병을 시각적으로 구분한다.
  // https://zh.wikisource.org/wiki/舊唐書/卷120
  if(book==='guoziyi'){
    const light=r.type==='archer'||r.type==='horsearcher';
    dress=light?'quilt':'scale';hat=light?'cap':ally?'cone':'band';
    if(nation==='tubo'){dress=light?'cloth':'scale';hat='wrap';}
    if(nation==='huihe'||side==='turk'){dress='leather';hat='cap';}
  }
  // 요사 권34 병위지·권115 서하외기, 송사 권485 하국전. 활·창·철기를 병종별 표본으로 나눈다.
  // https://zh.wikisource.org/wiki/遼史/卷34 · https://zh.wikisource.org/wiki/遼史/卷115
  // https://zh.wikisource.org/wiki/宋史/卷485 · https://zh.wikisource.org/wiki/金史/卷2
  if(book==='aguda'||book==='liyuanhao'||book==='xiuge'){
    const heavy=r.type==='cavalry'||r.type==='spear'||r.type==='infantry';
    dress=heavy?'scale':'leather';hat=heavy?'cone':'cap';
    if(side==='khitan'){dress=r.type==='archer'?'leather':'scale';hat=r.type==='horsearcher'?'cap':'cone';}
    if(side==='dasong'){dress=heavy?'scale':'quilt';hat=heavy?'brim':'cap';}
    if(side==='jurchen'||side==='wugu'){dress=heavy?'leather':'cloth';hat='band';}
    if(side==='tangut' && !heavy){dress='quilt';hat='wrap';}
    if(side==='tubo'){hat='wrap';dress=heavy?'scale':'cloth';}
    if(side==='huihe'){dress='leather';hat='cap';}
  }
  if(book==='yangsu'){
    const light=r.type==='archer'||r.type==='horsearcher';
    dress=light?'cloth':'scale';hat=light?'cap':'cone';
    if(side==='chen'||side==='hanwang')hat='band';
    if(side==='beiqi'){hat='cap';dress=light?'leather':'scale';}
    if(side==='jiangnan'){dress=general?'leather':'cloth';hat='wrap';}
    if(side==='turk'){dress='leather';hat='cap';}
  }
  // 진시황릉 병마용의 작은 갑편을 참고했다. 백기 이후의 표본으로 전국 칠국의 재질·색까지 추정하지 않는다.
  // https://www.metmuseum.org/perspectives/terracotta-warriors-age-of-empires
  if(book==='baiqi'){
    const light=r.type==='archer'||r.type==='horsearcher';
    dress=light?'cloth':'scale';
    hat=ally?'cap':'band';
    if(side==='hanguo'){dress=light?'cloth':'leather';hat='cap';}
    if(side==='weiguo'){dress=light?'quilt':'scale';hat='band';}
    if(side==='chuguo'){dress=light?'cloth':'leather';hat='band';}
    if(side==='zhaoguo'){dress=light?'leather':'scale';hat=light?'cap':'cone';}
  }
  // 만주실록 권2의 철갑·솜갑옷과 권6의 총포. 예허에 파견된 명 사수는 여진 쪽에서 싸운다.
  // https://zh.wikisource.org/wiki/清實錄/滿洲實錄/卷二
  if(book==='nurhaci'){
    const gun=weapon==='musket'||weapon==='fieldGun';
    const heavy=r.type==='cavalry'||r.type==='spear';
    dress=heavy?'scale':'quilt';hat=heavy?'cone':'cap';
    if(side==='jurchen'){dress=heavy?'quilt':'leather';hat=heavy?'cap':'band';}
    if(side==='daming'||gun){dress=gun?'cloth':'scale';hat=gun?'cap':'cone';}
    if(side==='mongol'){dress='leather';hat='cap';}
  }
  // 흉노 열전의 마상 궁술과 한의 기병을 구분한다. 색과 쓰개는 게임에서 알아보는 표식이다.
  // https://zh.wikisource.org/wiki/史記/卷110
  if(book==='huoqubing'){
    dress=ally?(r.type==='archer'?'cloth':'scale'):'leather';
    hat=ally?(r.type==='cavalry'?'cone':'cap'):(r.type==='horsearcher'?'cap':'band');
  }
  // 왜구는 단일한 군복을 가정하지 않는다. 명의 장창수와 낭선수를 무기와 차림으로도 구분했다.
  if(book==='qijiguang'){
    dress=['spear','infantry','cavalry'].includes(r.type)?'scale':'cloth';hat=dress==='scale'?'cone':'cap';
    if(weapon==='langxian'){dress='quilt';hat='cap';}
    if(side==='wokou'){dress=['spear','infantry'].includes(r.type)?'leather':'cloth';hat='band';}
    if(side==='haidao'){dress='cloth';hat='wrap';}
    if(side==='mongol'){dress='leather';hat='cap';}
  }
  // 송서 무제기 상. 해염에서는 결사대가 갑옷을 벗고 짧은 병기를 들었다.
  // https://zh.wikisource.org/wiki/宋書/卷1
  if(book==='liuyu'){
    const light=r.type==='archer'||r.type==='horsearcher';
    dress=light?'cloth':'scale';hat=light?'cap':'cone';
    if(ally && kit?.chapter==='haiyanSortie' && r.type==='infantry'){dress='cloth';hat='band';}
    if(side==='wudou'){dress='cloth';hat='wrap';}
    if(side==='huanchu'){dress=light?'cloth':'leather';hat='cap';}
    if(side==='tuoba'||side==='yan'){dress=light?'leather':'scale';hat=light?'cap':'cone';}
  }
  if(key==='alexander' && side==='tribe'){dress='cloth';hat='cap';}
  if(book==='alexander' && r.type==='mountain'){dress='cloth';hat=ally?'cap':'band';}
  if(key==='ashurbanipal' && !ally){dress='linen';hat='band';}
  if(r.id==='janissary')hat='wrap';
  if(r.id==='samurai')hat='cone';
  if(key==='ashurbanipal' && r.type==='archer')dress='cloth';
  // 아시리아 궁전 부조의 궁수와 비늘형 갑옷을 단순화했다. 엘람·바빌론까지 같은 군복으로 칠하지 않는다.
  // https://www.eltereader.hu/media/2014/02/Assyrian_Army_I_1.pdf#page=103
  if(book==='ashurbanipal' && !ally){
    if(side==='babylon'){dress=r.type==='chariot'?'scale':'cloth';hat='cap';}
    if(side==='elam'){dress='linen';hat=r.type==='archer'?'band':'cap';}
    if(side==='mannai'){dress='leather';hat='cone';}
    if(side==='arab'){dress='cloth';hat='wrap';}
  }
  const support = ['healer','strategist'].includes(r.type);
  if(support && !egypt && !native && !south) {
    dress='cloth';
    if(['cone','visor','crest'].includes(hat))hat='cap';
  }
  const cloth=ally?['#102e54','#23589a','#72bfe7']:['#561922','#a6382c','#ff9663'];
  const skin=key==='suppiluliuma'?tones.warm:group==='kush'||group==='rifle'||book==='ashurbanipal' && side==='kush'?tones.south:egypt?tones.egypt:south||key==='sundiata'||key==='askia'||key==='alooma'||key==='sonniali'||key==='ezana'||(key==='nzinga' && weapon!=='musket')?tones.south:
    ['coat','plate','mail'].includes(dress)||(foe && ['henriIV','charlesbold','svyatoslav','kaloyan'].includes(key))?tones.light:tones.warm;
  const metal=egypt||dress==='bronze'||['baiqi','guanyiwu','pachacuti'].includes(key)?hues.bronze:
    native?['#261b25','#48352c','#a9784b']:hues.plate;
  // 넬슨 제독의 푸른 군복을 장교 표본으로 삼는다. https://www.rmg.co.uk/collections/objects/rmgc-object-71237
  const body=book==='abumuslim' && ally && dress==='cloth' ? ['#171421','#343143','#79788e'] : key==='nelson' && ally && general ? ['#101e35','#1c3859','#5a83a5'] : group==='line' ? (coats[nation]??cloth) : hues[dress]??cloth;
  return {key,side,dress,hat,cloth,skin,metal,body,general,egypt,native,south,group,weapon,flagship:kit?.flagship,...(kit?.hull && {hull:kit.hull})};
}

function head(c,x,y,p){
  const {oval,line,dot,poly}=pen(c);
  const {hat,cloth,skin,metal,general}=p;
  const hair='#281c25', trim=general?gold:cloth[2];
  oval(ink,x,y-11,15,16); oval(skin[0],x,y-11,13,14);
  oval(skin[1],x+2,y-12,11,13);
  line(skin[2],x+10,y-15,x+11,y-10,3);
  dot(skin[1],x+12,y-11,3,4);dot(ink,x+5,y-12,4,4);
  line(ink,x+2,y-15,x+11,y-13,2);line(skin[0],x+5,y-4,x+11,y-4,2);
  oval(hair,x-1,y-23,15,9);
  if(hat==='wig'||hat==='braid'){
    poly(hair,[x-16,y-22],[x-3,y-21],[x-1,y+1],[x-19,y+2]);
    for(let j=-15;j<-3;j+=4)for(let k=-20;k<1;k+=4)dot('#674238',x+j,y+k,2,2);
    if(hat==='braid')poly(hair,[x-1,y-5],[x+11,y],[x+7,y+11],[x+1,y+6]);
  }else if(['cone','visor','crest'].includes(hat)){
    const m=p.dress==='scale'?p.body:metal;
    poly(m[1],[x-17,y-17],[x-13,y-28],[x,y-37],[x+13,y-27],[x+17,y-17]);
    line(m[2],x-12,y-23,x-1,y-33,3);
    poly(m[0],[x-16,y-18],[x-6,y-17],[x-4,y+1],[x-16,y+3]);
    for(let i=0;i<4;i++)line(m[1],x-14,y-15+i*4,x-7,y-14+i*4,2);
    if(hat==='crest')for(let j=-14;j<=10;j+=2)line('#ae3426',x+j,y-31,x+j-3,y-40+Math.round(j*j/28),3);
    if(hat==='visor')line(m[1],x,y-6,x+13,y-6,8);
  }else if(hat==='dragoon'){
    oval(ink,x,y-21,17,13);oval(metal[1],x,y-21,15,11);
    line(shine,x-6,y-27,x+9,y-23,3);
    line(ink,x+6,y-20,x+20,y-19,4);
    for(let j=0;j<4;j++)line(hair,x-13-j,y-31,x-21-j,y+5-j,4);
    line(gold,x-14,y-32,x+6,y-30,5);
    line(shine,x-12,y-33,x+3,y-32,2);
  }else if(hat==='lotus'){
    // 참파 전사의 꽃잎처럼 겹치는 쓰개를 도트로 줄였다.
    poly(ink,[x-17,y-17],[x-14,y-30],[x,y-40],[x+14,y-30],[x+17,y-17]);
    for(const offset of [-9,9,0]){
      const u=x+offset,top=y-(offset?30:38);
      poly(offset?cloth[1]:cloth[0],[u-7,y-19],[u,top],[u+7,y-19]);
      line(trim,u-5,y-20,u,top+2,2);
    }
  }else if(hat==='wrap'){
    // 키질바시의 두건 위로 솟은 붉은 부분만 표시해 아군 파란색을 유지한다.
    if(p.key==='ismail' && p.side==='safavid'){
      line(ink,x-3,y-31,x-4,y-43,8);
      line('#ce3834',x-3,y-31,x-4,y-43,5);
    }
    oval(ink,x,y-24,18,12);oval(cloth[1],x,y-24,16,10);
    for(let j=0;j<3;j++)line(shine,x-14,y-26+4*j,x+14,y-32+4*j,2);
    line(cloth[1],x-14,y-17,x-20,y+6,6);
  }else if(hat==='brim'||hat==='tricorne'){
    poly(ink,[x-22,y-20],[x-17,y-30],[x-8,y-25],[x+1,y-36],[x+10,y-25],[x+21,y-29],[x+19,y-19]);
  }else if(hat==='shako'||hat==='cap'){
    const top=y-(hat==='cap'?31:40);
    const shako=hat==='shako';
    poly(shako?ink:cloth[0],[x-14,y-19],[x-16,top],[x+14,top],[x+14,y-19]);
    line(shako?'#706774':cloth[2],x-12,top+2,x+10,top+2,2);
    if(shako){
      dot(ink,x+7,y-20,14,4);dot(gold,x+3,y-32,6,8);dot(shine,x+4,y-31,2,4);
      oval('#af3433',x-10,top,4,3);
    }
  }
  if(hat==='cone'||hat==='visor'||hat==='crest'){
    const tone=p.dress==='scale'?p.body:metal;
    for(let j=0;j<7;j++)dot(tone[2],x-12+j*4,y-21,2,2);
    line(tone[2],x,y-35,x+2,y-21,2);
  }
  if(p.key==='genghis'||p.key==='subutai'||p.key==='timur'){
    for(let j=-16;j<=14;j+=3)line(j%2?'#906044':'#d1aa70',x+j,y-19,x+j,y-26+(j%3),4);
  }
  line(ink,x-16,y-18,x+15,y-18,6);
  line(general?gold:cloth[1],x-15,y-19,x+14,y-19,3);
  dot(trim,x+5,y-21,5,5);
  if(hat==='feather'||p.south||(general && p.group!=='line' && p.key!=='jayavarman')){
    for(let j=0;j<(hat==='feather'?4:1);j++){
      const u=x-10-j*5;
      line(ink,x-8,y-20,u-6,y-38+j*3,6);
      line(j%2?cloth[2]:shine,x-8,y-20,u-6,y-38+j*3,3);
    }
  }
}

function body(c,x,y,p,m,mounted){
  const {rod,line,poly,dot,oval}=pen(c);
  const {cloth,skin,dress,egypt,south}=p;
  const bare=(egypt && (p.side==='kemet'||p.side==='kush'))||south;
  const light=bare||dress==='linen'||p.native;
  const [shade,base,lit]=bare?skin:p.body;
  const hem=mounted?30:46;
  if(!mounted)for(const s of [-1,1]){
    const u=x+s*(14+(m.step||0)*.8),v=111-Math.max(0,s*(m.lift||0));
    rod(x+s*9,y+34,u,v,11,light?skin[1]:'#493635');
    line(light?skin[2]:'#8d6753',x+s*9,y+35,u,v-4,2);
    if(!light)for(let j=0;j<3;j++)line(shade,u-5,v-6-j*4,u+5,v-8-j*4,2);
    line(ink,u-5,v,u+10,v,8);line(light?wood:'#462830',u-4,v,u+8,v,4);
    if(light)line('#6b402c',u-4,v-6,u+5,v-5,2);
  }
  poly(base,[x-18,y+5],[x-7,y-2],[x+9,y-2],[x+18,y+4],[x+13,y+28],[x-14,y+28]);
  for(let j=0;j<4;j++)line(shade,x-16+j,y+7,x-13+j,y+26,2);
  line(lit,x+13,y+7,x+10,y+25,2);
  if(dress==='cuirass'){
    poly('#8794a4',[x-15,y+4],[x+14,y+4],[x+16,y+16],[x+10,y+26],[x-10,y+26],[x-16,y+14]);
    line('#485167',x-10,y+9,x-7,y+23,6);line('#f3f3da',x+7,y+8,x+12,y+14,4);
    line('#f4d392',x+1,y+6,x+2,y+23,2);
  }else if(['bronze','mail','scale','quilt','cotton'].includes(dress)){
    const step=dress==='mail'?4:7;
    for(let v=0;v<4;v++)for(let j=-12;j<11;j+=step){
      const u=x+j+(v%2)*2;
      line(shade,u,y+7+5*v,u+step-1,y+7+5*v,2);
      dot(lit,u+1,y+5+5*v,step-2,2);
    }
  }else if(dress==='coat'){
    line('#fff5d9',x+13,y+4,x-12,y+24,4);
    for(let j=0;j<4;j++)dot(gold,x+6,y+7+j*5,2,2);
  }else if(bare){
    line(skin[0],x-5,y+18,x+8,y+19,2);
    line(cloth[1],x-13,y+3,x+12,y+25,4);
  }
  const skirt=bare&&!south?hues.linen:p.body;
  poly(skirt[1],[x-14,y+25],[x+14,y+25],[x+20,y+hem],[x-21,y+hem]);
  for(let j=-13;j<14;j+=6)line(skirt[0],x+j,y+29,x+j*1.3,y+hem-1,2);
  if(egypt&&!mounted)poly(skirt[2],[x-5,y+26],[x+14,y+26],[x+22,y+43],[x+1,y+49]);
  if(!mounted){
    line(skirt[0],x-17,y+hem-4,x+17,y+hem-4,2);
    for(let j=-16;j<17;j+=4)dot(skirt[2],x+j,y+hem-3,2,2);
    if(egypt)for(let j=0;j<4;j++)line('#c7a270',x+12-j*4,y+30,x+19-j*5,y+42,1);
  }
  line(ink,x-15,y+26,x+15,y+26,8);line(cloth[1],x-15,y+26,x+15,y+26,5);
  line(cloth[2],x-15,y+24,x+14,y+24,2);dot(gold,x+2,y+23,6,6);
  for(const s of [-1,1]){
    line(cloth[0],x+s*14,y+3,x,y+10,6);
    line(cloth[2],x+s*14,y+2,x,y+9,3);
    if(p.general)line(gold,x+s*13,y+7,x,y+14,2);
    if(dress==='coat')line(shine,x+s*14,y+3,x-s*10,y+23,3);
  }
  if(mounted)oval(ink,x+4,y+33,7,3);
}


function shield(c,x,y,p,large){
  const {dot,oval,poly,line}=pen(c);
  const {cloth,metal}=p;
  const w=large?21:16,h=large?28:21;
  if(large && p.key==='leonidas'){
    // 볼록한 원형 방패의 테와 반사광. 현대의 부대 표식은 넣지 않는다.
    oval(ink,x,y,24,25);oval('#975226',x,y,22,23);
    oval('#f6cf75',x,y-1,21,21);oval('#603720',x,y,18,18);
    oval('#b67732',x,y,16,16);oval('#d69642',x-2,y-3,13,12);
    oval('#efb959',x-4,y-5,9,8);oval('#ffe699',x-7,y-8,4,3);
  }else if(large && p.key==='cyrus'){
    // 페르시아 방패병의 엮은 방패. 크기와 엮임은 축약했다.
    dot(ink,x-20,y-26,41,53);dot('#80411f',x-18,y-24,37,49);
    for(let j=0;j<10;j++)for(let k=0;k<4;k++){
      dot((j+k)%2?'#c88a45':'#e9b965',x-16+k*8,y-22+j*5,8,3);
    }
    for(const dx of [-16,0,16])line('#643b24',x+dx,y-24,x+dx,y+24,2);
    for(const dy of [-22,22])line('#ffd282',x-17,y+dy,x+17,y+dy,2);
  }else if(p.egypt){
    // Hide stretched over a timber frame, curved at the top.
    for(const [j,k] of [[0,ink],[2,'#7d4226'],[4,'#dca565']]){
      oval(k,x,y-h+12,w-j,13-j);dot(k,x-w+j,y-h+12,2*(w-j)+1,h*2-11-j);
    }
    for(let j=0;j<5;j++)oval('#875239',x+(j%2?7:-6),y-12+j*6,j%3+2,3);
    line('#ffdc94',x-w+4,y-h+11,x-w+4,y+h-5,2);
    line(cloth[1],x-w+2,y+h-6,x+w-2,y+h-6,4);
    for(let j=-1;j<=1;j++)for(let k=-8;k<17;k+=6)dot('#ffe4a2',x+j*(w-2),y+k,2,2);
    dot(ink,x-3,y-h+6,7,4);
  }else if(p.native){
    if(p.group==='andes'){
      poly('#7d462b',[x-w,y-h],[x+w,y-h],[x+w-2,y+h-5],[x,y+h],[x-w+1,y+h-5]);
      for(let j=-1;j<2;j++)for(let k=-2;k<2;k++)dot((k+j)%2?shine:cloth[1],x+j*8-4,y+k*8,8,8);
    }else{
      oval(ink,x,y,19,20);oval(wood,x,y,17,18);oval('#e3af53',x,y,15,16);
      for(const s of [-1,1]){
        line(cloth[1],x+s*12,y,x,y-10,4);line(cloth[1],x+s*12,y,x,y+10,4);
      }
      oval(ink,x,y,5);oval(cloth[2],x,y,3);
      if(p.group==='mexico')for(let j=-2;j<=2;j++)line(j%2?cloth[1]:shine,x+j*5,y+17-Math.abs(j)*2,x+j*6,y+27-Math.abs(j)*3,4);
    }
  }else if(p.south){
    oval(ink,x,y,15,30);oval('#f4deb2',x,y,13,28);
    for(let j=-3;j<=3;j++)line('#603e30',x-9,y+j*5,x+9,y+j*5,3);
    line(wood,x,y-34,x,y+34,3);
  }else{
    if(large||p.key==='caesar'||p.key==='scipio'){
      poly(cloth[1],[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]);
    }else{
      oval(ink,x,y,w+2,h+2);oval(metal[1],x,y,w,h);oval(cloth[1],x,y,w-3,h-3);
    }
    for(const s of [-1,1])line(p.native?shine:gold,x+s*(w-5),y-10,x,y+4,3);
    oval(ink,x,y,6);oval(p.native?wood:metal[2],x,y,4);
  }
}

export function foot(r,p,d,a,i,m,portrait){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,rod,dot,poly}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.11;
  const x=56+(m.lean||0),y=43+(m.bob||0),go=m.reach||0;
  const {cloth,skin,metal,weapon}=p;
  const arm=(s,u,v)=>{
    rod(x+s*15,y+8,x+s*21,y+19,10,p.egypt||p.south?skin[1]:p.group==='line'?p.body[1]:cloth[1]);
    rod(x+s*21,y+19,u,v,7,skin[1]);
    oval(ink,u,v,5);oval(skin[1],u,v,4);
  };
  oval('#241c2b55',57,114,35,4);
  if(weapon==='square'||weapon==='guard'){
    // 보병 방진의 옆줄을 총검과 군모로 나타낸다. 실제 이동을 막는 지형은 아니다.
    for(let j=0;j<2;j++){
      const xx=x-27-j*10,yy=y+10+j*10;
      rod(xx,yy+26,xx+16,yy-14,4);
      rod(xx+16,yy-14,xx+21,yy-28,2,metal[2]);
      oval(ink,xx,yy-3,9,9);oval(skin[1],xx+2,yy-3,6,6);
      dot(ink,xx-9,yy-23,18,17);dot(gold,xx+3,yy-17,3,5);
      poly(p.body[1],[xx-9,yy+3],[xx+5,yy+3],[xx+11,yy+26],[xx-8,yy+30]);
      line(shine,xx+5,yy+6,xx-7,yy+20,3);
    }
  }
  if(r.type==='archer' && (!weapon||weapon==='bow')){
    rod(x-15,y+20,x-29,y-17,9,wood);
    for(let j=0;j<3;j++)line(shine,x-30+j*4,y-16,x-35+j*4,y-28,2);
  }
  if(r.id==='phalanx'||r.id==='javelin'||weapon==='javelin')for(let j=0;j<3;j++){
    const a=x-20-j*8;
    rod(a-2,y+44,a+13,13+j*4,3);
    poly(metal[1],[a+10,15+j*4],[a+16,5+j*4],[a+17,16+j*4]);
  }
  body(c,x,y,p,m,false);
  if(portrait)portrait(c,x+4,y);
  else head(c,x+4,y,p);
  if(r.id==='white')line(shine,x-12,y+6,x+12,y+20,4);
  if(r.id==='samurai')for(const s of [-1,1])line(gold,x+4+s*8,y-25,x+4+s*21,y-38,4);
  const u=x+25+go*6,v=y+21-(m.cheer||0)*17;
  if(weapon==='javelin'||weapon==='stone'){
    const launch=m.windup||0, sx=x+13+go*26-launch*21,sy=y+7+go*5-launch*13;
    arm(1,sx,sy);arm(-1,x-17,y+23);
    if(weapon==='javelin'){
      shield(c,x-16,y+26,p,false);
      if(!m.release){
        rod(sx-22,sy+12,sx+21,sy-10,3);
        poly(metal[2],[sx+18,sy-13],[sx+31,sy-16],[sx+22,sy-6]);
      }
    }else if(!m.release){
      oval(ink,sx,sy-6,8,7);oval('#93989f',sx,sy-7,6,5);dot(shine,sx-3,sy-11,4,3);
    }
  }else if(weapon==='scythe'){
    // 농기구의 날을 자루와 나란히 고쳐 세웠다. https://wystawa.bronibarwa.org.pl/en/podpisy/showcase-24/
    const tx=x+13+go*32,ty=y-14+go*24,bx=x-14,by=y+43;
    rod(bx,by,tx,ty,4);
    const ex=tx+9+go*5,ey=ty-17+go*12;
    poly(ink,[tx-4,ty+2],[tx-2,ty-12+go*5],[ex,ey],[tx+4,ty+3]);
    line(metal[2],tx+2,ty,ex-1,ey+2,3);
    arm(-1,bx+(tx-bx)*.27,by+(ty-by)*.27);
    arm(1,bx+(tx-bx)*.70,by+(ty-by)*.70);
  }else if(weapon==='sling'){
    // 한 손에 돌을 쥐고 뒷손으로 끈을 놓는다.
    const sx=x+18+go*16,sy=y+6-go*7,tx=sx-38+go*67,ty=sy-33+go*30;
    arm(1,sx,sy);arm(-1,x-21,y+21);
    for(const n of [-1,1]){
      line(ink,sx,sy,tx,ty+3*n,4);
      line('#ffe0a4',sx,sy,tx,ty+3*n,2);
    }
    oval(ink,tx,ty,7,5);oval(wood,tx,ty,5,3);
    if(!m.release)oval('#959aa3',tx,ty-2,4,4);
    poly('#aa6038',[x-29,y+23],[x-13,y+21],[x-12,y+37],[x-28,y+38]);
  }else if(['musket','bayonet','guard','square','cross'].includes(weapon)){
    const cross=weapon==='cross',blade=weapon==='square'||weapon==='bayonet';
    const end=x+39+go*8,z=v-(cross?9:25)+go*(cross?7:23),sx=x-21+go*6,sy=v+11-go*9;
    arm(-1,x-7,sy-5);arm(1,x+18,z+7);
    rod(sx,sy,end,z,7);
    if(cross){
      for(const s of [-1,1]){
        rod(end,z,end-9+3*s,z+18*s,3);
        line(shine,end-9+3*s,z+18*s,x+6,v+1);
      }
      if(!m.release)rod(x+6,v+1,end+5,z-2,2);
    }else{
      rod(x+4,sy+(z-sy)*.46-3,end+5,z-5,4,metal[1]);
      dot(gold,x+4,sy+(z-sy)*.46,5,4);
      if(blade){
        rod(end+1,z-2,end+14,z-15+go*12,3,metal[2]);
        line(shine,end+2,z-3,end+15,z-16+go*12,2);
      }
      if(r.id==='guard')dot(gold,x+7,y-37,5,6);
    }
    m.origin?.(c,end+5,z-5);
  }else if(r.type==='archer' && r.id!=='cross'){
    const pull=18*(m.pull||0);
    arm(1,u,v);arm(-1,u-16-pull,v);
    for(const s of [-1,1]){
      rod(u,v,u-3,v+s*19,3);rod(u-3,v+s*19,u-13,v+s*30,3);
      line(shine,u-13,v+s*30,u-16-pull,v);
    }
    if(!m.release){line(wood,u-17-pull,v,u+20-pull,v,2);dot(metal[1],u+19-pull,v-2,4,4);}
  }else if(r.type==='musket'||r.id==='cross'){
    arm(-1,x-8,v+7);arm(1,u,v);
    const z=v-17+16*go;
    rod(x-16,v+12,u+22,z,7);
    if(r.id==='cross')for(const s of [-1,1]){
      rod(u+22,z,u+10,z+21*s,3);line(shine,u+10,z+21*s,x+4,v+6);
    }else{
      rod(u,v-10+go*11,u+30,z-3,4,metal[1]);
      if(r.id==='guard')dot(gold,x+7,y-37,5,6);
    }
  }else if(['healer','strategist'].includes(r.type)){
    arm(1,u,v);arm(-1,x-17,y+29);
    const k=r.type==='healer'?'#448059':cloth[1];
    poly(k,[x-30,y+18],[x-11,y+18],[x-9,y+36],[x-31,y+36]);
    line(shine,x-28,y+21,x-13,y+21,2);
    rod(u-3,v+34,u+4,v-31,4);
    if(r.type==='healer'){
      for(let j=-1;j<=1;j++)oval('#78bc59',u+4+j*5,v-29-Math.abs(j)*3,4,6);
    }else{
      line(gold,u+4,v-31,u+20,v-29,6);
      line('#fff0c3',x-23,y+23,x-14,y+32,5);
    }
  }else{
    const spear=r.type==='spear'||r.id==='javelin'||p.south||['scout','pike','spear'].includes(weapon);
    const tip=Math.min(119,u+10+19*go-(m.windup||0)*14),top=v-(spear?46:36)+go*32;
    m.origin?.(c,tip,top);
    arm(1,u,v);
    if(weapon==='axe'){
      // 덕승 나루에서 휘두르는 도끼. 창병으로 저장한 이건급도 같은 도끼를 쥔다.
      rod(u-4,v+8,tip,top,4);
      poly(ink,[tip-3,top-4],[tip+11,top-8],[tip+15,top+8],[tip-3,top+4]);
      poly(metal[1],[tip-2,top-3],[tip+10,top-6],[tip+13,top+6],[tip-2,top+3]);
      line(metal[2],tip+10,top-6,tip+13,top+6,2);
    }else if(spear){
      rod(u-9,v+29,tip,top,3);
      if(weapon==='langxian'){
        // 기효신서 권6의 죽지와 끝날. 찌르는 자세에 맞춰 가지도 자루와 함께 기울인다.
        const dx=tip-u,dy=top-v,len=Math.hypot(dx,dy)||1;
        line('#89954b',u,v,tip,top,3);
        for(let n=0;n<4;n++){
          const k=.23+n*.14,px=u+k*dx,py=v+k*dy;
          const span=13-n*2;
          for(const sign of [-1,1]){
            const tx=px+(9*dx-sign*span*dy)/len,ty=py+(9*dy+sign*span*dx)/len;
            rod(px,py,tx,ty,2,'#a8a35c');
            line('#eee0a1',tx-1,ty+1,tx+1,ty-1,2);
          }
        }
      }
      poly(p.native?'#4a3531':metal[1],[tip-6,top+6],[tip+3,top-9],[tip+5,top+6]);
      if(['phalanx','white','javelin'].includes(r.id))line(r.id==='white'?shine:cloth[1],tip,top+8,tip-16,top+4,4);
    }else if(p.native){
      rod(u,v,tip,top,8);
      if(weapon==='mac')for(let j=0;j<5;j++){
        const px=tip+(u-tip)*j/6,py=top+(v-top)*j/6;
        for(const s of [-1,1])dot('#16212b',px+s*6-2,py,5,4);
      }else if(weapon==='mace'){
        for(let j=0;j<6;j++)rod(tip,top,tip+10*Math.sin(j*Math.PI/3),top+10*Math.cos(j*Math.PI/3),4,'#bc7536');
        oval('#fcc460',tip,top,6);
      }else oval('#884526',tip,top,9);
    }else{
      rod(u,v,tip,top,6,metal[1]);line(metal[2],u,v-4,tip,top,2);
      if(r.type==='mountain')poly(metal[1],[tip-5,top],[tip+9,top-6],[tip+12,top+9],[tip,top+12]);
      else line(gold,u-5,v-10,u+10,v-4,3);
    }
    const sx=x-18+Math.round((m.guardUp||0)*16),sy=y+28-(m.guardUp||0)*12;
    arm(-1,sx,sy);
    if(!['pike','langxian','scout'].includes(weapon)&&(p.dress!=='coat'||r.type==='shield'))shield(c,sx,sy,p,r.type==='shield'||r.id==='legion');
  }
  return canvas;
}

// 윈첼시의 외돛배. 높은 선수·선미에 궁수 자리를 두고 포문은 그리지 않는다.
function cog(r,p,d,a,i,m){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,rod,poly,dot}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.12;
  const [dark,paint,light]=p.cloth, low=r.type==='kwaeseon';
  const wind=m.wind||0, advance=m.lean||0;
  c.translate(advance,(m.bob||0)-(m.cheer||0)*3);
  for(let x=12;x<110;x+=17){
    const y=102+Math.round(2*Math.sin(x+(a===1?i:0)));
    oval('#5ab7ca',x,y,12,3);line('#d3f8f5',x-8,y,x+5,y,2);
  }
  c.save();
  if(low)c.translate(0,10);
  rod(60,78,60,7,4);
  poly(p.flagship?gold:paint,[58,7],[25+wind,10],[37,14],[26+wind,17],[58,15]);
  line(p.flagship?shine:light,37,10,56,9,2);
  line(ink,60,15,14,64,2);line(ink,60,15,113,72,2);
  rod(29,23,94,20,3);
  poly('#c09159',[33,25],[91,22],[96+wind,42],[89,69],[57,66],[32,70],[38,46]);
  poly('#f9e9bd',[33,25],[91,22],[96+wind,42],[89,62],[61,60],[36,64],[38,46]);
  for(let x=44;x<=84;x+=10){
    line('#d9bd8c',x,25,x+4+wind,43,2);line('#d9bd8c',x+4+wind,43,x,60,2);
  }
  // 돛과 방패의 색은 게임의 양군 식별색이다.
  poly(paint,[54,32],[76,31],[76,45],[70,54],[66,56],[56,49]);
  line(light,56,34,74,33,2);
  if(p.flagship){
    poly(gold,[57,38],[62,42],[65,36],[68,42],[74,37],[71,47],[60,47]);
    line(shine,61,44,70,44,2);
  }else if(p.general){line(shine,65,35,65,49,3);line(shine,59,40,71,40,3);}
  else line(shine,58,36,72,47,3);
  c.restore();
  rod(36,91,18,55,5);rod(94,87,106,61,5);
  poly('#542725',[7,66],[35,78],[86,78],[118,65],[109,88],[94,101],[32,101],[17,89]);
  for(let j=0;j<3;j++){
    const x=11+j*6,y=72+9*j,k=j===0?gold:'#bb7544';
    line(k,x,y,39,y+9-j*2,3);line(k,39,y+9-j*2,86,y+9-j*2,3);
    line(k,86,y+9-j*2,115-j*6,y-1,3);
  }
  for(const [x,y] of [[8,low?62:55],[91,62]]){
    oval(ink,x+12,y-4,6,7);oval('#e9b97b',x+13,y-3,4);
    dot('#8598aa',x+7,y-10,10,5);line('#ebf4f4',x+6,y-6,x+18,y-6,2);
    poly(dark,[x,y],[x+26,y],[x+24,y+14],[x+3,y+14]);
    for(let j=0;j<26;j+=10)dot(paint,x+j,y-3,6,12);
    line(gold,x+1,y+10,x+25,y+10,2);
  }
  for(const x of [39,56,73]){
    poly(paint,[x,76],[x+13,76],[x+12,85],[x+7,91],[x+1,85]);
    line(light,x+2,78,x+11,78,2);
    dot(shine,x+5,80,3,5);
  }
  return canvas;
}

// 물에 잠긴 병사의 위치를 게임에서 뗏목으로 표시한다. 쾌선의 사거리와 이동은 유지한다.
function raft(p,d,a,i,m){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,rod,poly,dot}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.115;
  const step=a===1?Math.round(3*Math.sin(i*Math.PI/4)):0;
  c.translate(m.lean||0,step+(m.bob||0));
  for(let x=14;x<=106;x+=16){
    const y=101+Math.round(3*Math.sin(x+step));
    oval('#59a2bd',x,y,11,3);line('#d5f6e7',x-7,y,x+3,y,2);
  }
  for(let n=0;n<5;n++){
    const y=75+n*7,x=29-n*3;
    rod(x,y,x+77,y-6,9,n%2?'#a46938':'#774431');
    line('#e9b672',x,y-2,x+77,y-8,2);
    oval(ink,x,y,5,5);oval('#db9653',x,y,4,3);dot(wood,x-2,y-1,3,2);
  }
  for(const x of [32,83]){
    rod(x+13,70,x,103,5,wood);
    for(let n=0;n<5;n++)line('#edd083',x+10-n*3,72+n*7,x+15-n*3,74+n*7,2);
  }
  for(const [x,y] of [[41,72],[69,83]]){
    const [dark,base,light]=p.cloth;
    poly(ink,[x-12,y-23],[x+9,y-22],[x+14,y],[x-12,y+3]);
    poly(base,[x-10,y-21],[x+8,y-20],[x+10,y-2],[x-10,y]);
    line(light,x-8,y-19,x+7,y-9,3);line(dark,x-10,y-5,x+10,y-6,4);
    oval(ink,x,y-29,10,10);oval(p.skin[1],x+1,y-28,8,7);dot(ink,x+4,y-30,2,3);
    oval('#3d3d51',x,y-35,11,7);line('#9c9bae',x-6,y-39,x+4,y-38,2);
    line(light,x-10,y-33,x+11,y-34,2);
  }
  rod(42+step,63,19+step,105,4,wood);
  const x=92+(m.reach||0)*6,y=65;
  rod(78,66,x,y,6,p.cloth[1]);oval(p.skin[1],x,y,4);
  for(const h of [-1,1]){
    rod(x,y,x-6,y+h*18,3);line(shine,x-6,y+h*18,x-19,y,2);
  }
  if(!m.release)rod(x-18,y,x+14,y,2);
  return canvas;
}

// 갈대밭의 사냥 재현. 움직임 규칙을 빌린 기병·보병에게 사람과 말의 그림을 씌우지 않는다.
function reedLion(p,d,a,i){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,dot,poly}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  const stride=a===1?Math.sin(i*Math.PI/4):0;
  const reach=a===2?[0,0,-2,2,9,8,4,1][i]:0;
  const y=75+Math.round(a===5?i*3:a===4?4-i*.5:Math.cos(i*Math.PI/4)*2-reach*.6);
  const fur='#d98e39', shade='#935122', light='#f9c465', pale='#ffdda3';
  const mane=p.weapon==='lion', dark=p.general?'#271c26':'#582f20';
  if(a===5)c.globalAlpha=1-i*.115;
  oval('#231c2377',62,109,42,5);
  c.translate(reach,0);
  const tail=47+Math.round(Math.sin(i*Math.PI/4)*4);
  for(const [col,w] of [[ink,5],[shade,3]]){
    line(col,33,y,16,y-4,w);line(col,16,y-4,11,tail,w);line(col,11,tail,18,tail-4,w);
  }
  oval(dark,20,tail-4,5,4);
  function leg(x,sign,front,near){
    const dx=Math.round(stride*sign*10)+(front?reach:0),h=105-Math.abs(dx);
    const mid=x+(front?-5:7)+Math.round(dx/2);
    for(const [col,w] of [[ink,10],[near?fur:shade,7]]){
      line(col,x,y,mid,y+13,w);line(col,mid,y+13,x+dx,h,w-1);
      line(col,x+dx,h,x+dx+6,h,w);
    }
  }
  leg(43,-1,false,false);leg(69,1,true,false);
  oval(ink,54,y,33,15);oval(fur,54,y-1,32,13);oval(light,53,y-9,25,4);
  oval(pale,52,y+9,20,4);
  leg(33,1,false,true);leg(78,-1,true,true);
  oval(fur,35,y,11,12);oval(light,34,y-6,7,5);
  const h=y-16;
  if(mane){
    oval(ink,82,h+6,22,25);oval(dark,82,h+5,21,23);
    for(let x=65;x<85;x+=6)line('#84421e',x,h+2,x-2,h+13,3);
  }
  oval(ink,91,h,16,14);oval(fur,91,h,15,13);
  oval(ink,82,h-11,6,6);oval(shade,82,h-11,4,4);
  oval(light,96,h-6,8,4);
  oval(ink,102,h+7,10,7);oval(pale,102,h+7,9,6);
  poly(ink,[104,h+2],[112,h+2],[108,h+7]);dot(ink,96,h-3,4,4);dot(shine,97,h-3);
  line(ink,108,h+7,99,h+8,2);
  if(reach>2)poly(shine,[104,h+8],[108,h+8],[106,h+14]);
  return canvas;
}

// 『서하서사』 권12. 낙타 안장의 선풍포를 나타낸다. 받침과 회전각은 작은 화면을 위한 각색이다.
// https://zh.wikisource.org/wiki/西夏書事/12
function camelThrower(p,d,a,i,m){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,poly,dot,rod}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.12;
  const dark='#754332',coat='#b16d3a',light='#e4a35d';
  const phase=i*Math.PI/4, walking=a===1||a===5;
  const rise=walking?Math.round(2*Math.abs(Math.sin(phase))):0;
  c.translate(m.lean||0,(m.bob||0)-rise);
  function leg(x,front,near){
    const cycle=phase+(near?0:Math.PI)+(front ? .55 : 0);
    const stride=walking?Math.round(8*Math.cos(cycle)):0;
    const lift=walking?Math.max(0,Math.round(7*Math.sin(cycle))):0;
    const knee=x+(front?3:-5)+Math.round(stride*.5),foot=x+stride;
    const y=(near?113:109)+rise-lift, kneeY=92-lift;
    line(ink,x,71,knee,kneeY,10);line(ink,knee,kneeY,foot,y,7);
    line(near?coat:dark,x,71,knee,kneeY,8);line(near?light:dark,knee,kneeY,foot,y,4);
    oval(ink,foot+1,y,5,2);dot(near?coat:dark,foot-2,y-2,6,2);
  }
  leg(39,false,false);leg(83,true,false);
  line(ink,24,65,14,89,5);line(dark,24,65,14,88,3);oval(ink,13,89,3,5);
  poly(coat,[19,63],[29,45],[40,53],[58,54],[73,45],[83,57],[91,60],[98,50],[96,31],[105,33],[109,55],[104,71],[95,78],[79,80],[56,85],[34,82],[20,76]);
  poly(dark,[21,70],[51,77],[83,72],[93,74],[74,81],[54,84],[32,81],[23,77]);
  leg(29,false,true);leg(76,true,true);
  line(light,81,58,94,65,3);line(light,95,64,101,51,3);line(light,101,51,99,35,3);
  poly(coat,[97,33],[92,23],[99,26],[107,26],[120,34],[120,40],[109,41],[99,37]);
  dot(ink,103,30,4,4);dot(shine,104,30,2,1);dot(ink,117,34,2,2);line(ink,112,38,119,38);
  line(p.cloth[1],110,30,108,40,3);line(dark,108,40,67,57,2);
  poly(p.cloth[1],[31,55],[76,54],[75,74],[64,79],[31,75]);
  for(let j=34;j<74;j+=7)dot(gold,j,71,3,3);
  rod(29,54,78,54,5);rod(43,51,58,36,5);rod(71,52,58,36,4);
  // 뒷다리 곁에서 줄을 잡은 포수와 돌을 놓는 투석 팔.
  c.save();c.translate(15,61);c.scale(.50,.50);
  body(c,0,0,p,m,false);head(c,0,0,p);c.restore();
  const angle=-.28-(m.windup||0)*.34+(m.reach||0)*2.34;
  const ax=Math.cos(angle),ay=Math.sin(angle);
  const x=58-29*ax,y=36-29*ay;
  rod(x,y,58+15*ax,36+15*ay,4);
  line(ink,58+15*ax,36+15*ay,29,70,2);
  line(gold,58+15*ax,36+15*ay,30,70);
  rod(10,65,30,70,4,p.body[1]);oval(p.skin[1],30,70,3);
  oval(ink,58,36,5);oval(gold,58,36,3);
  if(a!==2||i<4||i===7){oval(ink,x,y-1,6,5);oval('#848797',x,y-2,4,3);dot(shine,x-2,y-4,3,1);}
  return canvas;
}

// 라이추르 성의 투석기. 누니스는 대포와 투석기를 구분하지만 받침과 팔 모양은 게임용이다.
function stoneThrower(p,d,a,i,m){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{rod,line,oval,poly,dot}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.12;
  c.translate(m.lean||0,m.bob||0);
  for(const x of [38,92]){
    oval(ink,x,102,13);oval(wood,x,102,10);oval(gold,x,102,4);
  }
  rod(18,92,112,92,8);rod(33,89,68,48,7);rod(99,92,68,48,7);
  rod(48,73,84,73,4);rod(68,49,68,91,4);
  c.save();c.translate(13,59);c.scale(.52,.52);
  body(c,0,0,p,m,false);head(c,0,0,p);
  rod(7,5,21,31,7,p.body[1]);oval(p.skin[1],21,31,4);c.restore();
  const angle=-.34+(m.reach||0)*2.42-(m.windup||0)*.3;
  const dx=Math.cos(angle),dy=Math.sin(angle);
  const x=68-37*dx,y=48-37*dy,bx=68+22*dx,by=48+22*dy;
  rod(x,y,bx,by,6);oval(ink,68,48,7);oval(gold,68,48,4);
  line(ink,bx,by,bx-9,by+15,2);line(ink,bx,by,bx+9,by+15,2);
  poly('#654633',[bx-11,by+12],[bx+11,by+12],[bx+8,by+24],[bx-8,by+24]);
  line(gold,bx-10,by+13,bx+10,by+13,2);
  if(a!==2||i<4||i===7){oval(ink,x,y,10);oval('#787990',x,y,8);dot(shine,x-5,y-5,6,2);}
  return canvas;
}

export function periodFrame(r,p,d,a,i){
  if(p.weapon==='lion'||p.weapon==='lioness')return reedLion(p,d,a,i);
  const mounted=p.weapon!=='scout' && ['cavalry','horsearcher'].includes(r.type);
  const m=pose(a,i,mounted?1:0);
  if(r.afloat && p.hull)return mediterraneanShip(p,d,a,i,m);
  if(p.weapon==='catapult')return stoneThrower(p,d,a,i,m);
  if(p.weapon==='camelThrower')return camelThrower(p,d,a,i,m);
  if(p.weapon==='rocket')return vehicle(r,d,a,i,m);
  // 원래 선체의 갑판·노·덮개와 지원선 표시를 그대로 쓴다.
  if(r.afloat && ['nelson','deruyter'].includes(p.key) && ['commandShip','aidShip'].includes(p.weapon)){
    return vehicle({type:'frigate',id:'sea-frigate',afloat:true,standard:p.weapon==='aidShip'?'#36845b':gold},d,a,i,m);
  }
  if(r.afloat && ['panok','turtle','atake','seki','commandShip','aidShip','quinquereme'].includes(p.weapon)){
    return vehicle({...r,standard:p.cloth[1],sailBand:p.cloth[1]},d,a,i,m);
  }
  if(p.weapon==='raft')return raft(p,d,a,i,m);
  if(p.weapon==='canoe')return canoe(p,d,a,i,m);
  if(p.weapon==='cog')return cog(r,p,d,a,i,m);
  if(p.weapon==='towerShip'){
    return vehicle({type:'nuseon',id:'sea-nuseon',afloat:true,standard:p.cloth[1],archers:true},d,a,i,m);
  }
  if(p.weapon==='trireme'||p.weapon==='galley'){
    return vehicle({type:'trireme',id:'sea-trireme',afloat:true,standard:p.cloth[1],sailBand:p.cloth[1],archers:p.weapon==='galley'},d,a,i,m);
  }
  if(p.weapon==='warship'||p.weapon==='cutter'){
    const type=p.weapon==='warship'?'nuseon':'kwaeseon';
    return vehicle({type,id:'sea-'+type,afloat:true,standard:p.cloth[1]},d,a,i,m);
  }
  if(p.weapon==='gunboat'||p.weapon==='frigate'||p.weapon==='liner'){
    const type=p.weapon;
    return vehicle({type,id:'sea-'+type,afloat:true,standard:p.flagship?gold:p.cloth[1]},d,a,i,m);
  }
  if(p.weapon==='brig')return vehicle({type:'gunboat',id:'sea-gunboat',afloat:true,standard:p.cloth[1]},d,a,i,m);
  if(r.type==='cannon'){
    return vehicle({type:'cannon',id:'cannon',hub:p.cloth[1]},d,a,i,m,(c,x,y)=>{
      c.save();c.translate(x,y);c.scale(d===6?-.65:.65,.65);
      body(c,0,-22,p,m,true);head(c,2,-22,p);
      const {rod,oval}=pen(c);
      rod(-14,2,-23,-45,3);oval(ink,-23,-45,6);
      c.restore();
    });
  }
  if(r.type==='chariot'||r.type==='elephant'){
    if(p.side==='herd')return vehicle({...r,wild:true},d,a,i,m,()=>{});
    return vehicle({...r,standard:p.cloth[1],hub:p.metal[1]},d,a,i,m,(c,x,y)=>{
      c.save();c.translate(x,y);c.scale(d===6?-.55:.55,.55);
      body(c,0,-24,p,m,true);head(c,2,-24,p);
      if(r.type==='chariot'){
        const {rod,line}=pen(c);
        for(const s of [-1,1]){
          rod(25,-11,16,-11+s*17,3);line(shine,16,-11+s*17,4,-11);
        }
      }
      c.restore();
    });
  }
  if(mounted)return soldier(r,d,a,i,m,style=>{
    style.heavy=p.group!=='line' && (p.key==='surena' && p.dress==='scale'||['heavy','gaema','tiger'].includes(r.id)||p.dress==='plate');
    if(p.weapon==='javelin'){
      style.weapon=(c,x,y)=>{
        const {rod,poly,oval,line}=pen(c);
        const u=x+17+(m.reach||0)*19-(m.windup||0)*17,v=y+2-(m.windup||0)*10;
        rod(x-12,y+10,x-9,y+22,8,p.body[1]);
        rod(x-9,y+22,x+12,y+26,5,p.skin[1]);
        rod(x+9,y+9,u,v,7,p.body[1]);
        if(!m.release){
          rod(u-29,v+9,u+22,v-6,3);
          poly(p.metal[1],[u+18,v-9],[u+29,v-8],[u+20,v-3]);
          line(shine,u+19,v-8,u+26,v-8,2);
        }
        oval(ink,u,v,5);oval(p.skin[1],u,v,4);
      };
    }
    if(['sabre','cuirass','lance','horse'].includes(p.weapon)){
      style.weapon=(c,x,y)=>{
        const {line,rod,oval}=pen(c);
        const go=m.reach||0;
        const u=x+23-go*2,v=y+19-go*9-(m.cheer||0)*13;
        const tip=Math.min(123,u+13+go*25),top=Math.max(5,v-44+go*47);
        // 총기 시대의 기병은 방패로 가슴과 고삐를 가리지 않는다.
        rod(x-14,y+6,x-18,y+23,8,p.body[1]);
        rod(x-18,y+23,x+12,y+29,5,p.body[0]);
        rod(x+12,y+8,u,v,7,p.body[1]);
        if(p.weapon==='lance'||p.weapon==='horse'){
          rod(u-14,v+32,tip,top,3);
          rod(tip-2,top+7,tip,top,4,p.metal[2]);
          if(p.weapon==='lance')line('#bc4335',tip-2,top+10,tip-19,top+6,5);
        }else{
          rod(u,v,tip,top,4,p.metal[1]);
          line(shine,u+1,v-3,tip+1,top,2);
          line(gold,u-6,v-6,u+6,v-3,3);
        }
        oval(ink,u,v,5);oval('#edc490',u,v,3);
      };
    }
    style.body=(c,t,v,x,y)=>body(c,x,y,p,m,true);
    style.face=(c,x,y)=>head(c,x,y,p);
    if(!r.branch||p.group==='line')style.helmet=null;
    style.plume=false;style.lightKit=true;
  });
  return foot(r,p,d,a,i,m);
}
