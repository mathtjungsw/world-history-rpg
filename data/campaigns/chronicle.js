import { at, own, foes, pick, beat, fall, within, alive, weaken } from '../battles/army.js';
import { adapted, commentary, disputed, oral, record, note } from '../stories/lines.js';
import { jianglingRear } from '../battles/liubei/jing.js';
import { portugueseGunners } from './group9-armies.js';
import { historicalFormation } from './relief.js';

// 추천 편성으로 처음부터 이어서 진행할 때의 적 레벨 가산값. 아군 성장에는 적용하지 않는다.
const enemyBonus = {
  ep182x0: 0, ep182x1: -1, ep182x2: 2.25, ep182x3: 0, ep182x4: 0.5, ep182x5: -1, ep182x6: 0, ep182x7: -3, ep182x8: 0.5,
  ep181x0: 0.5, ep181x1: 0, ep181x2: -1, ep181x3: 0.5, ep181x4: 1.75, ep181x5: -2,
  ep180x0: 0, ep180x1: 0, ep180x2: -1, ep180x3: 8, ep180x4: 11.75,
  ep179x0: 8, ep179x1: 6, ep179x2: 6, ep179x3: 10,
  ep178x0: 6, ep178x1: 4.75, ep178x2: 3, ep178x3: 4.5, ep178x4: 10, ep178x5: 8.5, ep178x6: 8.5,
  ep177x0: 5, ep177x1: 2, ep177x2: 5, ep177x3: 2,
  ep176x0: 1.75, ep176x1: 11.75, ep176x2: 8.75, ep176x3: 9.75,
  ep175x0: 1.75, ep175x1: 5.75, ep175x2: 7, ep175x3: 7.25,
  ep174x0: 2.75, ep174x1: 2, ep174x2: 2.25, ep174x3: 3.75,
  ep173x0: 3.25, ep173x1: 8.75, ep173x2: 6.5,
  ep172x0: 0.75, ep172x1: 2, ep172x2: 1.5, ep172x3: 0.75,
  ep171x0: 5, ep171x1: 3.75, ep171x2: 9, ep171x3: 8, ep171x4: 2.5, ep171x5: 4.75, ep171x6: 6.5, ep171x7: 4, ep171x8: 4,
  ep170x0: 3.5, ep170x1: 1.25, ep170x2: 1.25, ep170x3: 1.25, ep170x4: 2.5, ep170x5: 0.5,
  ep169x0: 0.75, ep169x1: 0, ep169x2: 0, ep169x3: 0.5, ep169x4: 0, ep169x5: 0.25, ep169x6: 0.75,
  ep168x0: 0, ep168x1: -2, ep168x2: -5, ep168x3: -5, ep168x4: -2.5, ep168x5: -3, ep168x6: -6, ep168x7: -7,
  ep167x0: 3, ep167x1: 4.5, ep167x2: 3.5, ep167x3: 11, ep167x4: 7.5, ep167x5: 9,
  ep166x0: -1, ep166x1: 0.5, ep166x2: 0, ep166x3: 0.5, ep166x4: 1.5, ep166x5: 0,
  ep165x0: 4, ep165x1: 1, ep165x2: 1.25, ep165x3: 2.75, ep165x4: 1.5, ep165x5: -2, ep165x6: 0, ep165x7: 1.75, ep165x8: -0.25, ep165x9: -3, ep165x10: 6, ep165x11: 10,
  ep164x0: 0.75, ep164x1: 0.5, ep164x2: 2.5, ep164x3: 1.5, ep164x4: 1.25, ep164x5: 2.5, ep164x6: 0.75, ep164x7: 0, ep164x8: 0.25, ep164x9: 0.75, ep164x10: 2.5,
  ep163x0: 0.5, ep163x1: 0.5, ep163x2: 0, ep163x3: 0, ep163x4: 2, ep163x5: 1.5, ep163x6: 1.5, ep163x7: 0,
  ep162x0: 6, ep162x1: 3.75, ep162x2: 3, ep162x3: 2, ep162x4: 10, ep162x5: 5.5, ep162x6: 3.5, ep162x7: 7,
  ep161x0: 1.75, ep161x1: 1.75, ep161x2: 3, ep161x3: 3.75, ep161x4: 2.5, ep161x5: 0.5, ep161x6: 2.5,
  ep160x0: 1.75, ep160x1: 0.5, ep160x2: 1.25, ep160x3: 1.5, ep160x4: 0.5, ep160x5: 0.25, ep160x6: 0.5,
  ep159x0: 0, ep159x1: 2.75, ep159x2: 1, ep159x3: 2.5, ep159x4: 0.5, ep159x5: 0.75,
  ep158x0: 3, ep158x1: 0, ep158x2: -1, ep158x3: 9, ep158x4: 4, ep158x5: 3.5,
  ep157x0: 0.5, ep157x1: 0, ep157x2: -2, ep157x3: -0.75, ep157x4: -1, ep157x5: 4.5, ep157x6: 0, ep157x7: 0.5,
  ep156x0: -2, ep156x1: -1, ep156x2: -3, ep156x3: -3, ep156x4: -5, ep156x5: -4, ep156x6: -4, ep156x7: -3.25, ep156x8: -1, ep156x9: -3,
  ep155x0: 0.75, ep155x1: 0, ep155x2: 0.5, ep155x3: 0.25,
  ep154x0: 5.75, ep154x1: 7.5, ep154x2: 4, ep154x3: 2.5, ep154x4: 2.5, ep154x5: 6.5,
  ep153x0: 1, ep153x1: 1, ep153x2: 0.75, ep153x3: 1, ep153x4: -1, ep153x5: -4, ep153x6: -2,
  ep152x0: -0.5, ep152x1: -0.5, ep152x2: -0.5, ep152x3: -0.5, ep152x4: 0.5, ep152x5: -3,
  ep151x0: 0, ep151x1: 1, ep151x2: 0, ep151x3: 0.5,
  ep150x0: 1.75, ep150x1: 0.5, ep150x2: 1.5, ep150x3: 4.5, ep150x4: 0.25, ep150x5: 1.5, ep150x6: 2, ep150x7: 0.75, ep150x8: 0.75, ep150x9: 0,
  ep149x0: 2, ep149x1: 0.5, ep149x2: 0.75, ep149x3: 0, ep149x4: 0.5, ep149x5: 2.5, ep149x6: -1, ep149x7: 0.5,
  ep148x0: 0.75, ep148x1: 0, ep148x2: 0, ep148x3: 0.5, ep148x4: 0.5, ep148x5: 0,
  ep147x0: 3, ep147x1: 0.5, ep147x2: 0.75, ep147x3: 0, ep147x4: 1, ep147x5: 1, ep147x6: -0.5,
  ep146x0: 2.75, ep146x1: 0, ep146x2: 1, ep146x3: 2.5, ep146x4: 1.5, ep146x5: 6.5, ep146x6: 5.5, ep146x7: 3, ep146x8: 3, ep146x9: 10.5,
  ep145x0: -1, ep145x1: -2, ep145x2: 0, ep145x3: 0, ep145x4: -3, ep145x5: -1.5, ep145x6: -4.5, ep145x7: -4.5, ep145x8: -4,
  ep144x0: 0.75, ep144x1: 2.5, ep144x2: 2.5, ep144x3: 1, ep144x4: 0.75, ep144x5: 0.5, ep144x6: 1.5, ep144x7: 0.5, ep144x8: 1,
  ep143x0: 1.75, ep143x1: 0, ep143x2: 1, ep143x3: 0, ep143x4: 1, ep143x5: -1, ep143x6: 0, ep143x7: 2, ep143x8: 1,
  ep142x0: 1, ep142x1: -1, ep142x2: -0.25, ep142x3: -0.25, ep142x4: 0.5, ep142x5: -2, ep142x6: 1, ep142x7: 0, ep142x8: -1, ep142x9: 0,
  ep141x0: 2, ep141x1: 0.5, ep141x2: 1.5, ep141x3: 1.5, ep141x4: 2.25, ep141x5: 2.5, ep141x6: 2.5, ep141x7: 0.5, ep141x8: 2.5,
  ep140x0: 2.5, ep140x1: 6.25,
  ep139x0: 1.75, ep139x1: 1.5, ep139x2: 1.25, ep139x3: 0.5, ep139x4: 0.5,
  ep138x0: 1, ep138x1: 0, ep138x2: -1,
  ep134night: 0, ep135Qinghai: 0, ep135Liangjing: 0, ep137gw: 0, ep137sam: 0, ep137js: 0,
  ep137x0: 3, ep137x1: 4, ep137x2: 2.5,
  ep136x0: 0.75, ep136x1: 0,
  ep135x0: 0, ep135x1: 0, ep135x2: -3, ep135x3: -0.5, ep135x4: 0,
  ep134x0: 2, ep134x1: 1.5, ep134x2: 2.5,
  ep132x0: 3, ep132x1: 0.5, ep132x2: -2, ep132x3: 0, ep132x4: -0.5, ep132x5: 4, ep132x6: -0.5, ep132x7: 0, ep132x8: -1, ep132x9: 0, ep132x10: 2.75, ep132x11: -0.5, ep132x12: -4, ep132x13: 1, ep132x14: -2,
  ep131x0: 1.75, ep131x1: 0, ep131x2: 6.5, ep131x3: 3.5, ep131x4: 3, ep131x5: 2, ep131x6: 1.5, ep131x7: 0, ep131x8: -0.5, ep131x9: 1.75, ep131x10: 1.25, ep131x11: -0.5, ep131x12: -1.25, ep131x13: -1, ep131x14: 6.25, ep131x15: 3.75,
  ep130x0: 0.75, ep130x1: 0.5, ep130x2: 0.5, ep130x3: 1.5, ep130x4: 1.5, ep130x5: 1.5, ep130x6: 0.25, ep130x7: 2.5, ep130x8: 1.75, ep130x9: 0.5, ep130x10: 2.25, ep130x11: 0.5, ep130x12: 0.5, ep130x13: 0.75, ep130x14: 0,
  ep129x0: 0.75, ep129x1: 0, ep129x2: -1, ep129x3: -2, ep129x4: 0, ep129x5: 0, ep129x6: 7.75,
  ep127x0: 1.5, ep127x1: 2.5, ep127x2: 2.5, ep127x3: 3, ep127x4: 2.5, ep127x5: 3, ep127x6: 0.5, ep127x7: 0.75, ep127x8: 6, ep127x9: 0.75, ep127x10: 2, ep127x11: 6, ep127x12: 1.5, ep127x13: 3.5,
  ep126x0: 4.5, ep126x1: 5.25, ep126x2: 7, ep126x3: 6.5, ep126x4: 5, ep126x5: 5.5, ep126x6: 6.5, ep126x7: 4.75, ep126x8: 6.5, ep126x9: 5.75, ep126x10: 7.5, ep126x11: 3.5,
  ep125x0: 1, ep125x1: 3, ep125x2: 0.5, ep125x3: 1, ep125x4: 0.5, ep125x5: 0, ep125x6: 7.75,
  ep124x0: 5.25, ep124x1: 4, ep124x2: 9, ep124x3: 8.75, ep124x4: 5.25, ep124x5: 7, ep124x6: 5.5, ep124x7: 4, ep124x8: 4.25, ep124x9: 4, ep124x10: 1.5, ep124x11: 5.5, ep124x12: 4, ep124x13: 1, ep124x14: 2, ep124x15: 2.5,
  ep123x0: 1.5, ep123x1: 2, ep123x2: 1.5, ep123x3: 0.5, ep123x4: 1.5, ep123x5: 2.75, ep123x6: 2.5, ep123x7: 2.5,
  ep122x0: 0.75, ep122x1: 0.5, ep122x3: 2.25, ep122x4: 1.5, ep122x5: 0.5, ep122x6: 0.75, ep122x7: 3.25, ep122x8: 0, ep122x9: 2.25, ep122x10: 2,
  ep121x0: 1, ep121x1: -1, ep121x2: 2.25, ep121x3: 1.5, ep121x4: 0, ep121x5: 0.5, ep121x6: 0.5,
  ep120x0: 2, ep120x1: 0.5, ep120x2: 0, ep120x3: -1.5, ep120x4: -0.5, ep120x5: -2, ep120x6: -4.5, ep120x7: -5, ep120x8: -6.5, ep120x9: -6, ep120x10: -8.5,
  ep119x0: 1, ep119x1: 0, ep119x2: 0, ep119x3: -2.5, ep119x4: -1, ep119x5: -0.75, ep119x6: 0, ep119x7: 0,
  ep118x0: 0.75, ep118x1: 0.5, ep118x2: 2.5, ep118x3: 0.75, ep118x4: 1.5, ep118x5: 1.5, ep118x6: 1.5, ep118x7: 0, ep118x8: 1.25,
  ep117x0: 5.5, ep117x1: 4.5, ep117x2: 5, ep117x3: 4.5, ep117x4: 1.5, ep117x5: 3.75, ep117x6: 1, ep117x7: 0.25, ep117x8: -1,
  ep116x0: 4.75, ep116x1: 5.25, ep116x2: 3.25, ep116x3: 4.25, ep116x4: 9.5, ep116x5: 9.75, ep116x6: 8.25, ep116x7: 3.5, ep116x8: 7.5,
  rrSher: 4.75, rrCamp: 9, rrTurn: 7.5, rrJer: 10.5, rrDap: 9, rrAgain: 9.5,
  tmMar: 4.75, tmOne: 3.5, tmTwo: 0, tmThree: 0.75, tmSal: -0.75, tmAnd: 9.5,
  dmSoma: 0.5, dmOde: 0.75, dmNih: 0.75, dmBridge: 0.5, dmKori: 1.5, dmSuri: 0.5, dmSuka: 0.5, dmShiro: 1, dmMatsu: 2.5, dmDom: 0.75, dmTen: 1.5,
  myUji: 3.5, myMiku: 1.25, myIchi: 0.75, myYashi: 0.75, myDan: 3, myHome: 2.5,
  aaEast: 4, aaKar: 2.5, aaGha: 2.75, aaRey: 4.75, aaGeo: 3.75, aaAkh: 2.5, aaAni: 2, aaVan: 3.75, aaUrf: 7, aaAle: 9, aaMan: 5, aaBar: 6,
  gyYong: 7.25, gyIchi: 4, gyDok: 9, gyTrail: 7, gyWood: 9, gyFire: 7, gyUl: 5.25,
  wqLong: 3.5, wqYan: 2, wqHe: 6.25, wqYou: 4, wqFirst: 3.5, wqAgain: 9.5, wqRing: 8.5, wqNight: 9.5,
  ksNorth: 5.5, ksSa: 3.5, ksTen: 4.5, ksGeo: 5.5, ksHae: 5.75, ksJin: 10.5, ksLast: 8.75,
  tcBuc: 1.5, tcRec: 8, tcMau: 6.75, tcFall: 7, tcBrown: 4.75, tcMag: 4.5, tcDet: 7.75, tcMei: 4.75, tcThames: 6.5,
  tsSu: 0.5, tsAn: 0.25, tsNag: 1.5, tsUchi: 5, tsOda: 3, tsShi: 2.5, tsUe: 3, tsSalt: 4, tsFuka: 3, tsTo: 5.25, tsKat: 3, tsOne: 5, tsTwo: 5, tsThree: 2, tsFour: 3.5, tsMin: -0.5, tsSur: 1, tsHoj: -3, tsOdaw: 1.25, tsMi: 0, tsMika: -1, tsNoda: -3,
  tyQ: 1.75, tyAng: 3.5, tyXau: 1.5, tyHua: 3, tyCha: 0, tyPal: -2, tyChi: -1, tyCan: 0.25, tyFor: -2, tyCol: 0.5,
  leGate: 5.25, leChange: 2.5, leLast: 3,
  rbMet: 3, rbDal: 1, rbTur: 0.5, rbTro: 3, rbLou: 2.75, rbInv: 0, rbElg: -1, rbBal: 1.25, rbUry: 0.75, rbAber: -1, rbBrand: 0, rbDun: -1.5, rbPer: -1.75, rbBan: 2, rbDay: 0.5, rbCar: -0.75, rbBy: -2,
  ljWang: 6.5, ljJin: 6, ljKui: 7.75, ljAmb: 5.25, ljQing: 0.25, ljJiang: 6, ljDang: 4.75, ljGu: 0.25, ljDing: 4, ljYin: 2.25, ljWest: 1.75,
  afNot: 1, afRead: 1.75, afAsh: 0.5, afBas: 1, afMer: 1, afWil: 1, afSeven: 1, afWare: 1, afExe: -0.75, afChip: 0, afMarsh: 0.25, afEdi: -2, afFour: 8, afRoch: 1.5, afDev: 1, afLea: 9,
  gpAes: 3.25, gpSen: 2.25, gpSpo: 0, gpPra: 0.5, gpUti: -1, gpLau: -1, gpVal: -1.75, gpSuc: 0.75, gpMem: 0, gpClu: -2, gpOsc: -3, gpKor: 0, gpLyc: 0, gpCau: -3, gpAba: 0, gpJer: -1, gpBru: -0.5, gpDyr: -3.5, gpPha: 0,
  zfFall: 0, zfBack: 0, zfBridge: 0.5, zfBai: -1, zfYan: -0.5, zfRoad: -3, zfQu: -4, zfGu: 0,
  ukJin: 1.5, ukToc: 3.5, ukOne: 4, ukTwo: 2.25, ukThree: 1.5, ukNum: 1, ukUma: 0, ukOda: 7, ukFour: 5, ukKar: 4.75, ukUsu: 5, ukMat: 4.5, ukToy: 0.75, ukNan: 7.75, ukTed: 7.25,
  fbDor: 0.25, fbDam: 2.5, fbTor: 1.5, fbRome: 1.25, fbMil: 1.5, fbCre: 5.5, fbMilTwo: 2.5, fbAnc: 6.5, fbAlex: 9, fbLeg: 6.75, fbIco: 3.5,
  gmNum: 1, gmMut: 1, gmSic: 4, gmZam: 1.5, gmCap: 0, gmMol: 1.25, gmDusk: 2, gmDawn: 1, gmCir: -1, gmAqu: 6.5, gmAix: 2, gmVer: 0.75, gmTol: 1.75, gmOst: 1.75,
  jzNek: 4, jzSud: 4, jzMla: 2, jzPor: 2, jzVit: 3, jzPra: 0, jzRab: 1, jzKut: -2, jzNeb: -1, jzBrod: 0, jzHor: 0, jzStr: -0.75, jzMal: -1, jzPri: -1,
  eiNorth: 1, eiLewes: 0.5, eiDawn: 0.25, eiEvesham: -1, eiMarsh: 1.5, eiPort: 0, eiGurdon: 0.25, eiSiege: 3, eiQaqun: 2.5, eiBerwick: 0.5, eiFalkirk: 0, eiCaer: 2, eiStirling: 0,
  nsMash: 2.5, nsHer: 1.75, nsDam: 1, nsMur: 1, nsZar: 2.5, nsWest: 0, nsHer2: 1, nsBag: 0, nsSam: 0, nsKirk: 0, nsGanja: 0.5, nsYeg: -1, nsQand: -3, nsKhy: 0, nsKarnal: -3, nsKhiva: -1, nsMos: 0, nsSiege: 0.25, nsLast: -2,
  frMoll: 8.75, frChot: 6.75, frPrag44: 10, frHohen: 14.75, frSoor: 13, frPirna: 14.25, frLobo: 15.75, frPrag57: 19.5, frKolin: 18, frRoss: 16.75, frLeuth: 17.5, frOlm: 24, frZorn: 21, frHoch: 19.75, frKun: 17, frDres: 16.75, frLieg: 16.25, frTorg: 16.5, frBurk: 14.5,
  mmCity: 1, mmMorava: 0, mmSilver: 0.5, mmBelgrade: 7, mmNight: 7.25, mmLesbos: 5.5, mmJajce: 6.5, mmEuboea: 3.5, mmEast: 3, mmMoldavia: 3, mmShkoder: 4,
  pyIpsus: 0.75, pyPant: 0, pyHer: 0, pyAsc: 0.5, pyEryx: 3, pyFleet: 5.5, pyMam: 3.25, pyBen: 4.25, pyGal: 2.75, pySpa: 3.5, pyArg: 3,
  vlReturn: 1.75, vlFagaras: 0.5, vlDanube: 2.25, vlNight: 1.75, vlBosnia: 1, vlLast: 0.75,
  zyTian: 0.25, zyBo: 0, zyChang: 0, zyWest: -1, zyHan: 0, zyJi: 1.5,
  lbYang: 1.5, lbChang: 3, lbYan: 3.5, lbPu: 2.75, lbDing: 3.75, lbJu: 3, lbAmbush: 4.5, lbXiapi: 3.5, lbHao: 4.5, lbXun: 4.5, lbZang: 6, lbFinal: 5.5,
  nrSittaung: 6.5, nrCapital: 15.25, nrSarai: 8, nrLongvek: 9, nrPegu: 12, nrToungoo: 7.25,
  ykRetreat: 1.75, ykWinter: 0.5, ykPath: 3.25, ykGate: 3.5,
  crossing: 2.75, moling: 2, huShu: 7.75, jiangCheng: 10.5, wan: 9.75, xunyang: 13.25, shaXian: 20, maBao: 25.75, dengLong: 24.5, jiangxia: 23.5, chibi: 26, yiling: 27.5, jiangling: 25.75,
  sasu: 2,
  civitate: 0.75, reggio: 1, bari: 1.75, palermo: 3.25, salerno: 2.5, dyrrhachium: 1.5, corfu: 1.5,
  zuLang: 3.75, luKang: 1.5, hengDang: 0, niuzhu: 3.25, zeSouth: 2.5, xueLi: 8.25, niuBack: 4.75, zeArrow: 4.5, shen: 6.5, quA: 4, kuaiji: 4.5, jingCi: 2.5, wanRaid: 6, xiSai: 2.5, huanzu: 2.5,
  serdica: 1, trajan: -2, abydos: 0, vidin: -2, vardar: 0.5, kleidion: 1.25,
  pratapgad: 0.75, panhala: 2, pune: 0.5, surat: 6.25, suratAgain: 2.5, dindori: 3,
  valDunes: 0.75, domfront: 2, alencon: 2.25, varaville: 3.5, hastings: 1.75, exeter: 0.5, yorkRelief: 0.5, gerberoi: 1.5, mantes: 0.5,
  huanzhou: -1, chanHe: -1.5, yuYu: 0, georgia: -2, buZu: -2, kalka: -4.75, tongPass: -4, sanFeng: -5, bianSiege: -0.5, huangLong: -3.5, bachman: -6, mohi: 0,
  cheonghae: 3, convoy: 3,
  gqokli: 2.5, mhlatuze: 8.25,
};

const maps = {
  plain:'..ff......ff ...f....ff.. .......f.... .........f.. .....f...... ...f........ ......f..... ....f....ff. .ff....ff...',
  hotGate:'mmmmmmmmmmmm mmmmmmmmmmmm ..mmmmmm.... ....m....... ............ ............ ...sssss.... ssssssssssss ssssssssssss',
  hotRidge:'mmmmmmmmmmmm mmmmmm..mmmm .f.mmm...... ....m....... ............ ....s....... ..sss......s ssssssssssss ssssssssssss',
  hotBeach:'mmmmmmmmmmmm mm...mmmmmmm .......mm... ....f....... ............ ............ ....ss.....s ssssssssssss ssssssssssss',
  pass: 'mmm...mmm.mm mm...mmm...m m..f...f..mm ...m........ ......f..... .f...m...... m...ff..m... mmm....mm..m m..mmm...mmm',
  grove:'ff..f..ff... .f...ff...ff ...f..ff.... .f..f....ff. ......f....f ...f....f... f....f...... ..fff..ff..f ff...ff...ff',
  hill:'mm...f...mmm .mm....f.... .....mm...f. ...f......f. .....f...... f..m....f... .....ff..... m...m.....mm mm..ff..f..m',
  ridge:'....ff..mmmm ..ff....mm.. ....m....f.. ..f....f.... ....f....... ..f...ff.... ...mm....... .ff.....m..f m....f...mmm',
  coast:'..f...m..f.. ....m....ff. .f....f..... .....f...f.. ............ ...f....f... ............ ..sss....sss ssssssssssss',
  fort:'mm..f...ff.. .......cccc. ..f....c.... ....f....... .......c.... ....f....... .f.....c.... .......cccc. .mmm..f...ff',
  sasuBank:'m...ff..rrrr ..f....rr... .....f...rrr .......f..rr ..f........r ....f..f...r .......f..rr ...f....rrr. mm...f.rr...',
  snow:'m...ff.....m ..f....f.... .....f....f. .......f.... ..f......... ....f..f.... .......f.... ...f....ff.. mm...f....mm',
  river:'....rr...ff. .f...rr..... .....r...ff. ..f.....f... .....rr..... ...f..r..... ............ ..ff.rr..ff. ....rr...f..',
  ford:'...rr....m.. ..f.rr....ff .....rr..... ............ ...f...r.... ......rr.... ..f......... ....rr...ff. m..rr.....m.',
  sea:'..sssssss... .ssssssssss. ssssssssssss ssssssssssss ssssssssssss ssssssssssss ssssssssssss .ssssssssss. ..sssssssss.',
  fire:'.sssssss.... sssssssssss. ssssssssssss ssssssssssss ssssssssssss ssssssssssss ssssssssssss ..ssssssssss ...ssssssss.',
  strait:'...ssssss... ..ssssssss.. ssssssssssss ssssssssssss ssssssssssss ssssssssssss ssssssssssss ..ssssssss.. ....ssss....',
};
const scenes = { plain:'frontier', hotGate:'cliff', hotRidge:'cliff', hotBeach:'sea', sea:'sea', strait:'moonSea', fire:'fireSea', pass:'cliff', hill:'frontier', sasuBank:'snow', snow:'snow', coast:'sea', river:'river', ford:'river', wall:'night', fort:'night', ridge:'cliff', grove:'village' };

// 같은 전역을 다른 인물의 시점에서 볼 때도 이미 등록된 장수를 쓴다.
const allies = {
  ksSa:'gwakjaeu',
  crossing:'sunce', moling:'sunce', wan:'sunce', xunyang:'sunce',
  jiangxia:'huanggai', chibi:'huanggai', jiangling:'ganning',
  niuzhu:'zhouyu', quA:'zhouyu', huanzu:'zhouyu', georgia:'jebe', kalka:'jebe',
};
const titles = {
  gpDyr:'포위군 본진', gpPha:'카이사르 본대', gpLyc:'왕의 호위대',
  zfYan:'엄안의 본진', zfQu:'장합의 본진', zfBack:'여포의 본진',
  sasu:'방효태 본진', shen:'태사자 일행', jiangling:'조인의 본진', chibi:'조조의 기함',
  hastings:'해럴드의 군기', kalka:'선발대 본진', kleidion:'목책 수비대', pune:'숙소 경비대',
  pratapgad:'비자푸르 본진', dyrrhachium:'황제의 본진', cheonghae:'두목의 배',
};
// 시기별 후보로 추천 출전하는 경우의 적 레벨. 기존 전투를 이어갈 때의 병력은 위 값으로 재현한다.
const adjustedBonus = {
  lbDing:4.75, lbJu:4.75, lbAmbush:6.25, lbXiapi:6, lbHao:6.5, lbXun:5.75, lbZang:7,
  zyWest:-2, zyHan:-1, zyJi:5.25,
  zfBack:-0.5, zfBridge:0.75, zfBai:0, zfYan:-0.75, zfRoad:-0.75, zfQu:-2.75,
  gpSuc:2, gpMem:0.25, gpOsc:-2.25, gpLyc:-0.25, gpCau:-2.25, gpAba:-0.75, gpJer:-1.25, gpBru:-1.25, gpDyr:-4.25, gpPha:-1.25,
  ljQing:-0.5, ljDang:5.75, ljDing:4.25, ljYin:1.25, ljWest:2,
  tsShi:3, tsUe:4, tsTo:5.5, tsKat:4, tsOne:5.5, tsTwo:6, tsThree:4.5, tsFour:5.5, tsMin:0.5, tsSur:1.25, tsHoj:-2.25, tsOdaw:2, tsMi:0.5, tsMika:-2.25, tsNoda:-3.5,
  ep117x6:0.5, ep117x7:-0.5,
  ep120x7:-4, ep120x8:-6.25, ep120x9:-6.75, ep120x10:-8.25,
  ep131x11:-1.5, ep131x12:-2, ep131x14:6.5, ep131x15:4,
  ep132x6:-0.25, ep132x7:-0.25, ep132x10:3, ep132x11:0.25, ep132x13:2, ep132x14:-1,
};

// 구판의 편성 및 레벨 기준을 지킨다.
const originalSlots={
  shivaji:['pratapgad','panhala','pune','surat','suratAgain','dindori'],
  williamI:['valDunes','domfront','alencon','varaville','hastings','exeter','yorkRelief','gerberoi','mantes'],
  subutai:['huanzhou','chanHe','yuYu','georgia','buZu','kalka','tongPass','sanFeng','bianSiege','huangLong','bachman','mohi'],
  jangbogo:['cheonghae','convoy'],
  shaka:['gqokli','mhlatuze'],
  zhouyu:['crossing','moling','huShu','jiangCheng','wan','xunyang','shaXian','maBao','dengLong','jiangxia','chibi','yiling','jiangling'],
  yeon:['sasu'],
  guiscard:['civitate','reggio','bari','palermo','salerno','dyrrhachium','corfu'],
  sunce:['zuLang','luKang','hengDang','niuzhu','zeSouth','xueLi','niuBack','zeArrow','shen','quA','kuaiji','jingCi','wanRaid','xiSai','huanzu'],
  basilII:['serdica','trajan','abydos','vidin','vardar','kleidion'],
  alpArslan:['aaEast','aaKar','aaGha','aaRey','aaGeo','aaAkh','aaAni','aaVan','aaUrf','aaAle','aaMan','aaBar'],
  yoshitsune:['myUji','myMiku','myIchi','myYashi','myDan','myHome'],
  masamuneD:['dmSoma','dmOde','dmNih','dmBridge','dmKori','dmSuri','dmSuka','dmShiro','dmMatsu','dmDom','dmTen'],
  themistocles:['tmMar','tmOne','tmTwo','tmThree','tmSal','tmAnd'],
  ramesses:['rrSher','rrCamp','rrTurn','rrJer','rrDap','rrAgain'],
  shingen:['tsSu','tsAn','tsNag','tsUchi','tsOda','tsShi','tsUe','tsSalt','tsFuka','tsTo','tsKat','tsOne','tsTwo','tsThree','tsFour','tsMin','tsSur','tsHoj','tsOdaw','tsMi','tsMika','tsNoda'],
  tecumseh:['tcBuc','tcRec','tcMau','tcFall','tcBrown','tcMag','tcDet','tcMei','tcThames'],
  kimsimin:['ksNorth','ksSa','ksTen','ksGeo','ksHae','ksJin','ksLast'],
  weiqing:['wqLong','wqYan','wqHe','wqYou','wqFirst','wqAgain','wqRing','wqNight'],
  gwonyul:['gyYong','gyIchi','gyDok','gyTrail','gyWood','gyFire','gyUl'],
  lijingTang:['ljWang','ljJin','ljKui','ljAmb','ljQing','ljJiang','ljDang','ljGu','ljDing','ljYin','ljWest'],
  bruce:['rbMet','rbDal','rbTur','rbTro','rbLou','rbInv','rbElg','rbBal','rbUry','rbAber','rbBrand','rbDun','rbPer','rbBan','rbDay','rbCar','rbBy'],
  leonidas:['leGate','leChange','leLast'],
  tupacInca:['tyQ','tyAng','tyXau','tyHua','tyCha','tyPal','tyChi','tyCan','tyFor','tyCol'],
  staufen:['fbDor','fbDam','fbTor','fbRome','fbMil','fbCre','fbMilTwo','fbAnc','fbAlex','fbLeg','fbIco'],
  kenshin:['ukToc','ukOne','ukTwo','ukThree','ukJin','ukNum','ukUma','ukOda','ukFour','ukKar','ukUsu','ukMat','ukToy','ukNan','ukTed'],
  zhangfei:['zfFall','zfBack','zfBridge','zfBai','zfYan','zfRoad','zfQu','zfGu'],
  pompey:['gpAes','gpSen','gpSpo','gpPra','gpUti','gpLau','gpVal','gpSuc','gpMem','gpClu','gpOsc','gpKor','gpLyc','gpCau','gpAba','gpJer','gpBru','gpDyr','gpPha'],
  alfred:['afNot','afRead','afAsh','afBas','afMer','afWil','afSeven','afWare','afExe','afChip','afMarsh','afEdi','afFour','afRoch','afDev','afLea'],
  nader:['nsMash','nsHer','nsDam','nsMur','nsZar','nsWest','nsHer2','nsBag','nsSam','nsKirk','nsGanja','nsYeg','nsQand','nsKhy','nsKarnal','nsKhiva','nsMos','nsSiege','nsLast'],
  edwardI:['eiNorth','eiLewes','eiDawn','eiEvesham','eiMarsh','eiPort','eiGurdon','eiSiege','eiQaqun','eiBerwick','eiFalkirk','eiCaer','eiStirling'],
  zizka:['jzNek','jzSud','jzMla','jzPor','jzVit','jzPra','jzRab','jzKut','jzNeb','jzBrod','jzHor','jzStr','jzMal','jzPri'],
  marius:['gmNum','gmMut','gmSic','gmZam','gmCap','gmMol','gmDusk','gmDawn','gmCir','gmAqu','gmAix','gmVer','gmTol','gmOst'],
  zhaoyun:['zyTian','zyBo','zyChang','zyWest','zyHan','zyJi'],
  vladIII:['vlReturn','vlFagaras','vlDanube','vlNight','vlBosnia','vlLast'],
  pyrrhus:['pyIpsus','pyPant','pyHer','pyAsc','pyEryx','pyFleet','pyMam','pyBen','pyGal','pySpa','pyArg'],
  mehmedII:['mmCity','mmMorava','mmSilver','mmBelgrade','mmNight','mmLesbos','mmJajce','mmEuboea','mmEast','mmMoldavia','mmShkoder'],
  frederick:['frMoll','frChot','frPrag44','frHohen','frSoor','frPirna','frLobo','frPrag57','frKolin','frRoss','frLeuth','frOlm','frZorn','frHoch','frKun','frDres','frLieg','frTorg','frBurk'],
  yungwan:['ykRetreat','ykWinter','ykPath','ykGate'],
  naresuan:['nrSittaung','nrCapital','nrSarai','nrLongvek','nrPegu','nrToungoo'],
  lvbu:['lbYang','lbChang','lbYan','lbPu','lbDing','lbJu','lbAmbush','lbXiapi','lbHao','lbXun','lbZang','lbFinal']
};

function field({id,side,name,era}, [key,title,map,task,enemy,,cry,order], index) {
  // 중간에 새 임무가 생겨도 기존 편성의 기준 순번은 보존한다. 이전 저장의 첫 출전 명단도 같다.
  if (/^ep(?:11[6-9]|12[0-9]|13[0-245789]|1[45]\d|16\d|17\d|18[0-2])x\d+$/.test(key)) index=Number(key.split('x')[1]);
  // 아크바르의 x2는 처음부터 전투가 없는 이야기였다.
  if (id==='akbar' && /^ep122x\d+$/.test(key) && index>2) index--;
  const slot=originalSlots[id]?.indexOf(key);
  if(slot>=0)index=slot;
  if (key==='ep137gw') index=0;
  const jinju = ['ksJin','ksShield','ksNight','ksTower','ksLast'].includes(key);
  const rows = ['gyWood','gyHigh','gyInner','gyFire','gyAsh','gyStones'].includes(key) ? [
    'mmmmm...mm..','..mm.....f..','...mf.......','...f........','............',
    '...f........','...mf.......','..mmm.......','dddddddddddd',
  ] : jinju ? [
    '...c.....mm.', '...c..ff....', '...c.......f', '............', '...c........',
    '...c........', '...c...f....', 'rrrcrrrrrrrr', 'dddddddddddd',
  ] : key==='ksTen' ? [
    '...f.rr.....','.....rr.....','..f..rr.....','.....bb.....','.....bb.....',
    '.....rr.....','.....rr.....','..f..rr..f..','.....rr.....',
  ] : map==='wall' ? [...jianglingRear.rows] : maps[map].split(' ');
  // 두 신규 협곡전의 기병 출발 칸은 전장 보정 전에도 길로 둔다.
  if (['ep126Wagons','ep126Dike'].includes(key)) rows[5]='.f..........';
  const sea = ['sea','fire','strait'].includes(map);
  const ship = id==='shimazu'?'seki':id==='antonius'?'quinquereme':id==='cuauhtemoc'?'kwaeseon':id==='cortesC5'?'gunboat':id==='haraldIII'?'kwaeseon':['peterI','garibaldi'].includes(id)?'gunboat':id==='themistocles'?'trireme':['alfred','yoshitsune'].includes(id)?'kwaeseon':['pyrrhus','pompey'].includes(id)?'quinquereme':id==='jangbogo'?'kwaeseon':'nuseon';
  const laterFoes = {
    ...(key==='ygTwo' && {yeon:'silla'}),
    ...(['gpHill','gpForts','gpOld'].includes(key) && {pompey:'rome'}),
    ...(key==='zfStand' && {zhangfei:'wei'}),
    ...(['ukFuse','ukYaw','ukAsahi','ukKosa','ukIchi'].includes(key) && {kenshin:'takeda'}),
    ...(key==='jzGate' && {zizka:'hungary'}),
    ...(['gmWall','gmRecruits','gmGaet','gmDesert'].includes(key) && {marius:'numidia'}),
    ...(key==='eiGalilee' && {edwardI:'bahri'}),
    ...(['mmKosovo','mmSmederevo'].includes(key) && {mehmedII:'hungary'}),
    ...(['mmCorinth','mmMorea'].includes(key) && {mehmedII:'byzantium'}),
    ...(key==='frHenn' && {frederick:'opposition'}),
    ...(/^nr(?:Khang|Sawankhalok|PaMok|SaKet|Jantu)$/.test(key) && {naresuan:'opposition'}),
    ...(/^nr(?:Chai|Boribun)$/.test(key) && {naresuan:'khmer'}),
    ...(key==='lbLuo' && {lvbu:'wu'}),
    ...(key==='lbPei' && {lvbu:'shu'}),
    ...(/^lb(?:Dun|Cart|Juan|West|Intercept|Night)$/.test(key) && {lvbu:'wei'}),
    ...(id==='haraldIII' && /^ep129(Zealand|Funen|Jutland|Kalf|Lim)$/.test(key) && {haraldIII:'danes'}),
    ...(key==='ep132Ping' && {jiangwei:'opposition'}),
    leloi:key==='ep125Lao'?'lanxang':['ep125Thach','ep125Da'].includes(key)?'opposition':'daming',
    ...(key==='ep126Utemish' && {peterI:'opposition'}),
    zhangliao:key==='ep120Pei'?'shu':/^ep120(?:x(?:7|8|9|10)|Hefei|Ruxu)$/.test(key)?'wu':'opposition',
    gimchunchu:'baekje',
    luxun:/^ep116(?:x[3456]|Probe|Zigui)$/.test(key)?'shu':/^ep116(?:x[78]|Jiashi)$/.test(key)?'wei':'opposition',
    simayi:/^ep117(?:x[08]|Ruxu|Qikou)$/.test(key)?'wu':/^ep117(?:x[345]|Mian)$/.test(key)?'shu':'opposition',
    hamilcar:/^ep118(?:x[01]|Climb)$/.test(key)?'rome':'opposition',
    // 기존 전투는 이전 진영을 유지한다. 새 전투에서 확인된 상대만 별도 지정한다.
    honda:/^ep153(Kami|Nagasawa|Ushikubo|Yoshida|Kake)$/.test(key)?'imagawa':
      /^ep153(FirstNaga|Koyama|Mochi|Outer|Sortie)$/.test(key)?'takeda':
      /^ep153(Iwa|Hachi)$/.test(key)?'hojo':'opposition',
    sulla:/^ep157(Spring|Cirta)$/.test(key)?'numidia':'opposition',
    ansiLord:'tang',daejo:'tang',sinrip:key==='ep137x2'?'wa':'jurchen',gwakjaeu:'wa',giryong:'wa',eungha:'jurchen',
    zhanghe:['ep142Jiangling','ep142Qikou'].includes(key)?'wu':
      /^ep142(x[5-9]|Guangshi|Lucheng)$/.test(key)?'shu':'opposition',dengai:key==='ep144Lejia'?'opposition':'shu',
    lvmeng:['ep143x1','ep143x2','ep143x3','ep143x4','ep143Xieqi','ep143Ruxu'].includes(key)?'wei':'opposition',
    xuhuang:key==='ep146Xiangyang'?'wu':['ep146Yangping','ep146Shangyong','ep146Hanjin','ep146Xuzhou'].includes(key)?'shu':'opposition',
    limu:/^ep148x[345]$/.test(key)?'qin':'opposition',sanadaN:key==='ep151Matsuida'?'hojo':'tokugawa',
    xuerengui:['ep149Cheonseong','ep149Gibeol'].includes(key)?'silla':
      /^ep149(Rescue|Chifeng|Hengshan|Shicheng|Xincheng|Three)$/.test(key)?'goguryeo':'opposition',
    shimazu:['ep152Jinju','ep152Geumhwa','ep152Geoje','ep152Namwon'].includes(key)?'joseon':'opposition',
    skanderbeg:/^ep160(Danja|Tivar|Apulia)$/.test(key)?'opposition':'osman',hunyadi:['ep163Bata','ep163Zvolen','ep163Losonc'].includes(key)?'opposition':'osman',jalal:/^ep168(?:x\d+|Irghiz|Nisa|Parvan|Center|Amid)$/.test(key)?'mongol':'opposition',
    tipu:/^ep171(?:Mel|Sortie|Road|Convoy|Sira|Madhu|Hos|Dhar|Sav|Gun|Flank|Kalk|Benda)$/.test(key)?'maratha':
      /^ep171(?:Bel|Chit|Coorg|Adoni|Crang|Arc)$/.test(key)?'opposition':'england',
    cuauhtemoc:'kaiser',lautaro:'kaiser',
  };
  const foe = laterFoes[id]??(id==='haraldIII'&&enemy.includes('잉글랜드')?'england':id==='khalid'?(enemy.includes('동로마')?'byzantium':enemy.includes('사산')?'sasan':'opposition'):id==='peterI'?(enemy.includes('오스만')?'osman':'vasa'):id==='charlesXII'&&enemy.includes('러시아')?'russia':id==='jiangwei'?'wei':id==='choiyeong'&&enemy.includes('왜구')?'wa':id==='jeongji'?'wa':id==='spartacus'?'rome':id==='ramesses'?(key==='rrSher'?'opposition':['rrJer','rrGate'].includes(key)?'canaan':'hatti'):id==='themistocles'?(key==='tmAnd'?'opposition':'persia'):['dmShiro','dmMatsu'].includes(key)?'uesugi':['dmDom','dmTen'].includes(key)?'toyotomi':id==='yoshitsune'?(['myUji','myHome','myRoku','myKawa'].includes(key)?'wa':'heike'):id==='gwonyul'?'wa':id==='weiqing'?'hunnu':id==='kimsimin'?(key==='ksNorth'?'jurchen':'wa'):id==='tecumseh'?'continental':['tsOne','tsTwo','tsThree','tsFour','tsTurn','tsIiya'].includes(key)?'uesugi':['tsSur','tsHana','tsToku'].includes(key)?'imagawa':['tsHoj','tsOdaw','tsMi','tsSatta','tsHachi','tsKam','tsFukaza'].includes(key)?'hojo':['tsMika','tsNoda','tsFuta'].includes(key)?'tokugawa':id==='tupacInca'?(['tyCol','tyCoa'].includes(key)?'colla':'sinchi'):id==='leonidas'?'persia':id==='bruce'?(enemy.includes('잉글랜드')||enemy.includes('펨브로크')||key==='rbCar'||key==='rbBy'?'england':'opposition'):key==='ljWang'?'zheng':['ljGu','ljDing','ljYin','ljXia','ljScout'].includes(key)?'turk':id==='alfred'?'danes':['gpBru','gpDyr','gpPha'].includes(key)?'rome':['zfFall','zfBack'].includes(key)?'lu':['zfBridge','zfQu','zfGu'].includes(key)?'wei':['ukOne','ukTwo','ukThree','ukFour'].includes(key)?'takeda':['ukNum','ukUma','ukOda'].includes(key)?'hojo':key==='ukTed'?'oda':['gmMut','gmSic','gmZam','gmCap','gmMol','gmDusk','gmDawn','gmCir'].includes(key)?'numidia':['jzKut','jzNeb','jzBrod'].includes(key)?'hungary':key==='eiQaqun'?'bahri':id==='nader'&&enemy.includes('무굴')?'babur':id==='frederick'?(key==='frRoss'?'newfrance':['frKun','frZorn'].includes(key)?'catherine':key==='frPirna'?'opposition':'austria'):key==='mmNight'?'wallachia':['mmBelgrade','mmJajce'].includes(key)?'hungary':id==='pyrrhus'?(enemy.includes('로마')?'rome':enemy.includes('카르타고')?'carthage':enemy.includes('마케도니아')?'macedon':'greek'):enemy.includes('오스만')?'osman':key==='zyTian'?'hebei':key==='zyJi'?'wei':key==='lbXiapi'?'shu':key==='lbYang'?'wu':id==='naresuan'?(key==='nrLongvek'?'khmer':'taungoo'):id==='shaka'?'ndwandwe':enemy.includes('조인')||enemy.includes('조조')?'wei':id==='yeon'?'tang':enemy.includes('동로마')?'byzantium':'opposition');
  const level = index*2+2;
  const leader = key==='ep137gw'?'백마 탄 지휘대':titles[key] ?? (sea?'기함':'지휘대');
  const count = ['ksLast','gyFire'].includes(key)?5:key==='abydos'||key==='convoy'?3:4;
  const target = sea?(id==='antonius'?'trireme':id==='cuauhtemoc'?'gunboat':id==='cortesC5'?'kwaeseon':id==='haraldIII'?'kwaeseon':['peterI','garibaldi'].includes(id)?'frigate':id==='jeongji'?'kwaeseon':['alfred','yoshitsune'].includes(id)?'kwaeseon':['pyrrhus','pompey'].includes(id)?'quinquereme':'nuseon'):'infantry';
  const flank = sea && id==='antonius' && key!=='ep156x8'?'trireme':['frederick','nader'].includes(id)?'cavalry':sea?(['peterI','garibaldi'].includes(id)?'gunboat':['pyrrhus','pompey','themistocles'].includes(id)?'trireme':'kwaeseon'):'spear';
  const bow = ['frederick','nader','tecumseh'].includes(id)?'musket':sea?target:'archer';
  const guards = [[target,9,4,1,key==='kalka'?'advance':'hold',leader],[flank,7,3,0,'advance','선봉대'],[bow,8,6],[flank,5,3],[target,6,5]];
  if (key==='ep137gw') guards[0][0]='cavalry';
  if (key==='ep137js' || key==='ep135Liangjing') guards[1][0]='cavalry';
  if (id==='frederick' && index>=12) guards.push(['cavalry',4,5],['musket',8,4]);
  if(['jzNek','jzSud','jzMla'].includes(key)) guards[1][0]='cavalry';
  if(id==='marius' && foe==='numidia' && map!=='fort') guards[1][0]='cavalry';
  if(['fbIco','fbDor'].includes(key)) guards[1][0]='horsearcher';
  if(['ukToy','ukNan','ukTed'].includes(key)) guards[2][0]='musket';
  if(key==='zfBridge') guards[1][0]='cavalry';
  if(['gpSen','gpPha','gpSuc'].includes(key)) guards[1][0]='cavalry';
  if(['gpAes','gpSen','gpSpo','gpCau'].includes(key)) guards.push(['archer',5,5]);
  if(key==='gpClu'||key==='gpPha') guards.pop();
  if(key==='afSeven') guards.push(['kwaeseon',5,5],['kwaeseon',9,2]);
  if(key==='afFour') guards.pop();
  if(['afRoch','afDev','afLea'].includes(key)) guards.push(['archer',5,5]);
  if(['ljDing','ljYin','ljGu','ljWest','ljScout','ljXia','ljRed','ljOx'].includes(key)) guards[1][0]='horsearcher';
  if(id==='lijingTang') {
    if(key==='ljQing') guards.push(['kwaeseon',4,5],['nuseon',8,4]);
    else guards.push(['archer',4,5],['spear',8,4]);
  }
  if(['rbMet','rbLou','rbBan','rbDay'].includes(key)) guards[1][0]='cavalry';
  if(['rbTur','rbBal','rbUry','rbAber'].includes(key)) guards.pop();
  if(key==='rbUry') guards.splice(2,1);
  if(key==='leLast') guards.push(['archer',10,5]);
  if(id==='shingen' && (slot>=0 ? index>=15 : ['tsIiya','tsSatta','tsOmi','tsHachi','tsKam','tsHana','tsToku','tsFukaza','tsFuta'].includes(key))) guards[2][0]='musket';
  if(['tsOne','tsTwo','tsFour','tsMin','tsNoda'].includes(key)) guards.push(['archer',5,5]);
  if(key==='tsHoj') guards.push(['spear',4,5]);
  if(id==='tecumseh') {
    for(const unit of guards) if(unit[0]!=='infantry') unit[0]='musket';
    guards.push(['musket',4,5],['musket',8,4]);
    if(index>=3) guards.push(['musket',5,5],['infantry',7,5]);
    if(key==='tcThames') guards[1][0]='cavalry';
  }
  if(id==='kimsimin' && key!=='ksNorth') guards[2][0]='musket';
  if(id==='kimsimin') {
    const ranged=key==='ksNorth'?'archer':'musket';
    guards.push([ranged,4,5],[ranged,8,4],['infantry',6,3]);
  }
  if(jinju) guards.push(['musket',4,2],['infantry',5,4]);
  if(id==='weiqing') {
    guards[1][0]='cavalry';
    guards[2][0]='horsearcher';
    if(map==='pass') guards[2][1]=7;
  }
  if(id==='gwonyul') {
    guards[2][0]='musket';
    guards.push(['musket',4,5]);
    if(index) guards.push(['musket',8,4],['infantry',5,5]);
    if(key==='gyFire') guards.push(['infantry',5,4]);
  }
  if(id==='alpArslan') {
    guards.push(['archer',4,5],['infantry',8,4]);
    guards.push(['archer',5,5],['archer',6,3]);
    if(key==='aaMan'||key==='aaKar') guards[1][0]='cavalry';
  }
  if(['dmDom','dmTen','dmShiro'].includes(key)) guards[2][0]='musket';
  if(id==='ramesses'){
    if(index>0) guards.push(['archer',6,4],['spear',5,5]);
    if(foe==='hatti') guards[1][0]='chariot';
    if(['rrCamp','rrRally','rrTurn','rrWing'].includes(key)) guards[0][0]='chariot';
    guards.push(['archer',4,5],['spear',8,4]);
  }
  if(id==='luxun'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='simayi'&&index>=3) guards.push(['archer',6,4],['spear',5,5],['cavalry',9,5]);
  if(id==='simayi'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='zhangliao') guards.pop();
  if(id==='zhangliao' && index===0) guards.splice(2,1);
  if(id==='zhangliao' && index>1) guards[1][0]='infantry';
  // The Bairam Khan interlude does not advance combat levels.
  if(['garibaldi','peterI','charlesXII'].includes(id)&&!sea){
    guards[1][0]='cavalry';
    guards[2][0]='musket';
    guards[0][0]='musket';
  }
  if(id==='garibaldi'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(['peterI','charlesXII'].includes(id)&&index>2&&!sea) guards.push(['musket',6,4],['cavalry',5,5]);
  if(id==='garibaldi'&&!sea&&index>=2) guards.push(['musket',6,4],['musket',5,5],['cavalry',9,5]);
  if(id==='leloi'&&index===3) guards[2][0]='spear';
  if(id==='peterI'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='charlesXII'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='haraldIII'&&index===2) guards[2][0]='infantry';
  if(id==='jiangwei' && [2,12,14].includes(index)) guards[2][0]='infantry';
  if(id==='jiangwei'&&[2,12].includes(index)) guards.splice(3,1);
  if(id==='jiangwei'&&[8,12].includes(index)) guards[1][0]='infantry';
  if(id==='jiangwei'&&index===13) guards[2][0]='cavalry';
  if(id==='eungha'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='gwakjaeu'&&index===0) guards.splice(2,1);
  if(['ansiLord','eungha'].includes(id)) guards.push(['archer',6,4],['infantry',5,5],['archer',9,5]);
  if(key==='ep142x5') guards.push(['archer',10,5]);
  if(key==='ep143x0') guards.splice(2,1);
  if(key==='ep143x2') guards.splice(2,1);
  if(key==='ep143x3') guards.splice(2,1);
  if(key==='ep145x5') guards.splice(2,1);
  if(key==='ep145x6') guards.splice(2,1);
  if(key==='ep146x4') guards.splice(2,1);
  if(key==='ep142x8') guards.splice(2,1);
  if(key==='ep142x9') guards.splice(2,1);
  if(key==='ep145x8') guards.splice(2,1);
  if(key==='ep152x4') guards.splice(2,1);
  if(key==='ep153x2') guards.splice(2,1);
  if(key==='ep156x2') guards.splice(2,1);
  if(key==='ep156x6') guards.splice(2,1);
  if(id==='jebe'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='piye'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='ahmoseI'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='samori'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(id==='menelikII'&&!sea) guards.push(['archer',4,5],['infantry',8,4]);
  if(key==='ep165x7') guards.splice(2,1);
  if(key==='ep165x9') guards.push(['archer',10,5]);
  if(key==='ep168x0') guards.splice(2,1);
  if(key==='ep168x2') guards.splice(2,1);
  if(key==='ep171x4') guards.push(['archer',10,5]);
  if(key==='ep171x7') guards.splice(2,1);
  if(['piye','ahmoseI','samori','menelikII'].includes(id)) guards.push(['archer',6,4],['spear',5,5],['infantry',9,5]);
  if(id==='tipu'&&index>=5) guards.push(['musket',6,4],['cavalry',5,5]);
  if(['ep165x8','ep168x2','ep171x4','ep178x5'].includes(key)) guards.push(['infantry',10,4]);
  if(key==='ep168x7') guards.splice(2,1);
  if(key==='ep168x5') guards[2][0]='infantry';
  if(sea) for (const unit of guards) if(['infantry','spear','archer','cavalry'].includes(unit[0])) unit[0]=flank;
  if(key==='ep142x3') guards.splice(2,1);
  if(key==='ep142x5') guards[1][0]='infantry';
  if(key==='ep142x9') guards[1][0]='infantry';
  if(key==='ep152x5') guards.splice(2,1);
  if(key==='ep156x8') guards.splice(2,1);
  if(/^ep156(Crescent|Camp|Dike|Gallus|Shields|Bitter)$/.test(key)){
    guards[1][0]='cavalry';
    guards[3][0]='cavalry';
  }
  if(key==='ep181x5') guards.push(['archer',10,5]);
  if(key==='ep142x5') guards.splice(2,1);
  if(key==='ep142x9') guards.splice(2,1);
  if(key==='eiFalkirk') guards.push(['spear',4,5]);
  if (id==='nader') {
    guards[3][0]='musket';
    if (key==='nsKarnal') guards.push(['elephant',10,5]);
    if (index>=2) guards.push(['cavalry',4,5],['musket',8,4]);
  }
  if (id==='frederick') { guards[3][0]='musket';guards[4][0]=['frPrag44','frHoch','frBurk'].includes(key)?'cannon':'infantry'; }
  if (id==='subutai' || key==='kleidion') guards.pop();
  if (['mohi','buZu','tongPass','bachman'].includes(key)) guards.splice(2,1);
  if ((index && task!=='hold' && !['kalka','mohi','eiCaer','afSeven','afFour'].includes(key)) || key==='exeter') guards.push([bow,9,2]);
  if (task==='hold' && key==='exeter') guards.push([target,8,5]);
  if (key==='sasu'||key==='hastings') guards.push(['cavalry',10,5]);
  if (['pune','surat','suratAgain','dindori'].includes(key)) guards[2][0]='musket';
  if (['lbYang','lbPu','lbDing','lbXun','lbFinal'].includes(key)) guards.push(['cavalry',10,5]);
  if (key==='zyChang'||key==='zyHan') guards.push(['cavalry',10,5]);
  if (id==='vladIII' && foe==='osman') guards[2][0]='musket';
  if (key==='mmNight') guards.push(['cavalry',10,5],['cavalry',4,5]);
  if (id==='naresuan' && !sea) {
    guards[2][0]='musket';
    if (key==='nrLongvek') guards.push(['spear',8,4]);
    if (key==='nrSarai') guards.push(['elephant',9,5]);
  }
  if (key==='georgia'||key==='mohi') guards.at(-1)[0]='cavalry';
  if (['wan','xunyang','yiling','jiangling'].includes(key)) guards.push(['archer',8,4],['spear',4,5]);
  if (key==='crossing') guards.push(['archer',8,4],['cavalry',4,5]);
  if (key==='kalka') guards.push(['spear',8,5]);
  if (key==='convoy') guards.push(['kwaeseon',5,5]);
  // 규칙용 병과는 유지하며 일반 부대의 화면 이름을 실제 장비와 맞춘다.
  const firearm = ['ney','peterI','charlesXII','garibaldi','savoyE','samori','menelikII','tipu'].includes(id) && foe!=='osman';
  const crossbow = ['cuauhtemoc','lautaro'].includes(id) || key==='ep178x2';
  const archerName = id==='tupacInca'?'돌팔매병':portugueseGunners.has(key)?'조총병':firearm?'총병':crossbow?'석궁병':'궁병';
  const enemyUnits = foes(foe,level,{frigate:'프리깃',gunboat:'포함',chariot:'전차',cannon:'포병',quinquereme:'오단노선',trireme:'삼단노선',cavalry:'기병',horsearcher:'궁기병',musket:'총병',infantry:'보병',spear:firearm&&!['charlesXII','peterI','menelikII','samori'].includes(id)?'총검 보병':'창병',archer:archerName,nuseon:'전선',kwaeseon:'쾌선'},guards);
  const [{id:first},{id:second}] = enemyUnits;
  const goals = {
    pair:[leader+' 및 선봉대 격파',beat(first,second)],
    strike:[leader+' 격파',beat(first)],
    reach:['동쪽 끝 표시 칸 도착',[{type:'reach',unit:id,cells:[[11,3],[11,4],[11,5]]}]],
    hold:[count+'턴 버티거나 적 전멸',[{type:'after',turn:count},{type:'rout',side:foe}]],
  };
  const [objective,win] = goals[task];
  const bonus = task==='hold'?alive(side):within(task==='reach'?6:8);
  const help = task==='reach'?name+' 부대가 동쪽 끝의 표시 칸에서 행동을 마치면 됩니다.':objective;
  const team = id==='gimchunchu'?['beopmin','heumsun','cheonjon','gimyusin']:id==='jiangwei'?['liaohua', 'zhangyiBogong', 'zhangyiBoqi', 'wangping']:id==='choiyeong'?['anu', 'gimgwi', 'gimdeukbae', 'yibangsil']:id==='zhangliao'?['yuejin', 'lidian', 'xuhuang', 'caoren']:id==='simayi'?['simashi', 'simazhao', 'zhanghe', 'feiyao']:id==='luxun'?['zhuran', 'panzhang', 'handang', 'xusheng']:id==='weiqing'?['gongsunao','gongsunhe','sujian','liju']:id==='shingen'?['yamagata','baba','katsuyori','okabe']:id==='tupacInca'?['amaruTupac','paucarUsnu','lloqueYupanqui','villacUma']:id==='lijingTang'?['lishiji','zhanggongjin','lishimin','yuchijingde']:id==='pompey'?['afranius','petreius','ahenobarbus','scipioMetellus']:id==='zhangfei'?['liubei','guanyu','zhaoyun','zhugeliang']:id==='zhaoyun'?['liubei','zhangfei','zhugeliang','huangzhong']:id==='lvbu'?['gaoshun','chengong','chenglian','zhangliao']:['Guard','Bow','Scout','Aid'].map(s=>id+s);
  if (['pyHer','pyAsc','pyBen'].includes(key)) team.unshift('pyrrhusElephant');
  if (allies[key]) team.unshift(allies[key]);
  const fieldData = {
    build:({ramesses:'levant',alpArslan:'islam',weiqing:'yurt',tecumseh:'west',tupacInca:'inca',bruce:'west',alfred:'west',pompey:key==='gpJer'?'levant':'classic',staufen:'west',marius:'classic',zizka:'west',edwardI:key==='eiQaqun'?'islam':'west',nader:'islam',frederick:'west',mehmedII:'west',pyrrhus:'classic',vladIII:'west',guiscard:'west',williamI:'west',basilII:'classic',shaka:'mud',shivaji:'indic',subutai:'yurt'})[id],
    ...(id==='shivaji' && {region:'india'}),
    ...(jinju && {siege:{version:1,walls:[3,15,27,63,75,87],
      passages:[{name:'동쪽 성문',cells:[[3,3],[3,4]],turn:key==='ksJin'?2:1}]}}),
    title, rows, sides:[side,foe], sideNames:{[side]:key==='ep120Pei'?'여포군':era,[foe]:enemy}, focus:id,
    ...(sea && {sea,ship}), ...((map==='snow'||map==='sasuBank')&&{theme:'snow'}),
    goal:'목표: '+objective+' · '+name+' 퇴각 시 패배 · 도전: '+bonus[0].text,
    units:[...own(side,1,[id,1,4]),...enemyUnits],
    muster:{size:[3,4],spots:[[2,3],[2,5],[1,6]],choose:pick(team.join(' '))},
    win,lose:fall(id),bonus,
    ...(['hold','reach'].includes(task)&&{victory:{title:task==='hold'?'방어 성공':'목적지 도착',verb:task==='hold'?'지켜 냄':'돌파'}}),
    turns:[{turn:1,talk:[{...note(help),by:id}]},{turn:map==='fire'?3:2,talk:[adapted(id,order || cry)],
      effects:map==='fire'?[weaken(.65,first,second)]:key==='gyFire'?[weaken(.8,second)]:key==='ljQing'?[weaken(.8,first,second)]:key==='zfBridge'?[weaken(.9,second)]:key==='zyHan'?[weaken(.75,second)]:key==='kleidion'?[weaken(.8,first)]:[]}],
  };
  const ownLevel = Math.max(1,level-3);
  const battle = at(fieldData,ownLevel,adjustedBonus[key] ?? enemyBonus[key]);
  if (Object.hasOwn(adjustedBonus,key)) battle.formerUnits = at(fieldData,ownLevel,enemyBonus[key]).units;
  return battle;
}

// 전투 전 막사의 대화는 각색이며 실제 출전 명단을 강제하지 않는다.
const exchanges = {
  rrCamp:['ramessesScout','라 군단의 깃발이 쓰러졌습니다. 강 건너에 적의 본대가 보입니다!'],
  rrAgain:['ramessesGuard','지난번에 허물었던 자리가 새 벽돌로 메워져 있습니다.'],
  tmSal:['themistoclesGuard','아리스테이데스가 포위망을 지나왔습니다. 이제 물러날 길은 없습니다.'],
  tmThree:['themistoclesBow','저쪽 배의 왼쪽 노가 절반이나 부러졌습니다. 우리 배로 끌겠습니다.'],
  dmBridge:['masamuneDGuard','노장의 깃발이 보이지 않습니다. 다리를 건넌 병사들이 주군을 찾습니다.'],
  dmTen:['masamuneDBow','연기가 짙습니다. 앞선 아군이 사선에서 빠질 때까지 기다리겠습니다.'],
  myDan:['yoshitsuneBow','배가 서로 뒤섞입니다. 돛 아래 깃발을 살피십시오!'],
  myHome:['yoshitsuneGuard','마당으로 들어온 자들도 우리와 같은 말을 씁니다.'],
  aaRey:['alpArslanScout','마른 들판이 어제부터 늪이 됐습니다. 물이 얕은 곳을 따라가겠습니다.'],
  aaMan:['alpArslanBow','같은 곳에 작년에 왔습니다만 이번엔 성에서 들판 쪽으로 적의 깃발이 옮겨 갔습니다.'],
  aaBar:[null,'접견을 청하는 말이 전해졌다. 장막 안에 남은 이들이 술탄의 자리를 마련했다.'],
  gyYong:['gwonyulGuard','명부는 젖었지만 광주에서 따라온 얼굴은 기억합니다. 지나가는 이들을 불러 세우겠습니다.'],
  gyTrail:['gwonyulScout','나무 울타리가 타고 있습니다. 돌아갈 때 쓰려던 솥까지 버리고 떠났습니다.'],
  gyFire:[null,'물동이가 손에서 손으로 건너왔다. 불씨를 쫓던 병사가 빈 동이를 반대편으로 넘겼다.'],
  wqLong:[null,'출발할 때 네 곳에서 피어오른 먼지 가운데 이제는 한 줄기만 보였다.'],
  wqHe:['sujian','성을 쌓으려면 사람들이 오래 머물 물길부터 살펴야겠습니다.'],
  wqYou:['gongsunhe','말을 갈아타지 않고 왔습니다. 안장을 푸는 소리도 날까 두려워 그대로 기다렸습니다.'],
  wqNight:[null,'포로가 북서쪽을 가리켰다. 선우가 노새 여섯 마리가 끄는 수레를 타고 떠났다고 했다.'],
  ksSa:['gwakjaeu','의령에서 온 우리 군사가 샛길을 맡겠소. 붉은 옷이 보이거든 우리 편인 줄 아시오.',
    ['현장','의병장 곽재우와 김시민','진주판관 김시민은 사천에 집결하던 일본군을 맞아 곤양군수 이광악과 의병장 이달·곽재우 등과 힘을 합쳤다.', ['한국민족문화대백과사전 · 김시민','https://encykorea.aks.ac.kr/Article/E0009658']]],
  ksJin:['kimsiminBow','성첩마다 화살을 나눴습니다. 새로 오신 분들은 빈 화살통을 걷어 주고 계십니다.'],
  ksLast:[null,'한 바퀴를 다 돌아온 목사가 방금 떠났던 자리에서 여전히 같은 얼굴을 보았다.'],
  tcBrown:['tecumsehScout','먼저 오는 건 수레 소리가 아닙니다. 장화를 신은 사람들입니다.'],
  tcThames:['tecumsehGuard','늪 건너로 가는 무리가 아직 보입니다. 마지막 사람이 사라질 때까지 여기 남겠습니다.'],
  tsUe:[null,'전령 하나가 두 사람의 이름을 불렀다. 대답 대신 빈 말 두 필이 진영으로 돌아왔다.'],
  tsTo:['baba','성문 쪽에서 추격대가 나왔습니다. 뒤에서 물러나는 자들이 먼저 길을 쓰게 하십시오.'],
  tsFour:['yamagata','산을 돌아간 군대가 빈 진을 발견하더라도 강을 건너오려면 시간이 걸립니다.'],
  tsMika:['katsuyori','하마마쓰 쪽에서 새 깃발이 올라옵니다. 이번에는 저들이 우리 뒤를 따라오는군요.'],
  tsNoda:[null,'가마 밖으로 접힌 지도가 나왔다. 우물 가까이에 작은 먹점이 찍혀 있었다.'],
  tyQ:['amaruTupac','담 너머의 산이 어떻게 생겼느냐고 물었지. 하나를 다 오르면 다음 봉우리가 나오는구나.'],
  tyChi:[null,'산지에서 물을 담아 온 그릇마다 소금기가 말라붙었다. 길잡이가 먼 물길을 손으로 가리켰다.'],
  tyFor:[null,'숲 사이로 우투룬쿠 아차치 일행의 신호가 들렸다. 며칠 만에 처음으로 돌아오는 대답이었다.'],
  leGate:['leonidasGuard','아까 도착한 테스피아이 사람들도 돌담을 쌓고 있습니다.'],
  leChange:['leonidasScout','산길에서 포키스 병사들이 보낸 연락입니다. 해가 지면 다시 올라가겠습니다.'],
  leLast:[null,'부러진 창 끝이 바닥에서 발에 채였다. 병사들은 허리춤에 손을 댔다.'],
  rbMet:['bruceGuard','주군, 미처 말에 안장을 얹지 못했습니다. 제 말을 타십시오.'],
  rbLou:['bruceScout','메스번에서 우리를 덮쳤던 그 깃발입니다. 이번에는 아직 도랑 너머에 있습니다.'],
  rbDay:['bruceGuard','어제 부러진 도끼 자루는 맡아 두었습니다. 오늘은 긴 창을 여기 두겠습니다.'],
  rbBy:['bruceScout','바위 아래에서 길 하나를 찾았습니다. 기병은 못 가도 걸어서라면 오를 수 있습니다.'],
  ljQing:[null,'강물에 떠내려오는 깃발이 보였다. 이효공이 출전할 때 앞세웠던 깃발이었다.'],
  ljDang:['lishiji','적의 쇠사슬을 그대로 두고 단양에 먼저 이르면 뒤에서 올라오는 군량이 저기에 걸리겠군요.'],
  ljYin:['zhanggongjin','조정은 이미 항복을 허락했습니다. 저 장막에 들어간 우리 사신에게는 무슨 말을 하시겠습니까?'],
  afRead:['alfredGuard','방패 두 장이 떨어져 있습니다. 하나에 왕의 표식이 있습니다.'],
  afChip:[null,'부엌문 하나가 열려 있었다. 왕이 지나는 동안 문을 받쳐 든 손은 떨리지 않았다.'],
  afEdi:['alfredGuard','제 곁의 두 사람은 치펀햄에서 헤어진 형제입니다. 오늘 저 돌 앞에서 만났답니다.'],
  afLea:['alfredScout','상류에 정박한 배들의 돛대가 보입니다. 노를 저어 빠져나갈 길은 이 물길뿐입니다.'],
  gpLau:[null,'구원하러 온 폼페이우스의 뒤편에서 적의 군기가 하나 더 올라갔다.'],
  gpOsc:[null,'페르페르나가 로마에서 온 편지들을 갖고 있다는 전갈이 도착했다.'],
  gpDyr:[null,'포위군 진영을 빠져나온 두 사람이 해안의 미완성 방벽을 모래 위에 그렸다.'],
  gpPha:['scipioMetellus','우리 기병 뒤로 보병이 보입니다. 저 병력은 처음부터 저곳에 있었습니까?'],
  zfFall:[null,'성 밖에서 발굽 소리가 났다. 여포의 이름을 처음 외친 쪽은 성안의 병사였다.'],
  zfBridge:['liubei','익덕, 내 자네에게 스무 기밖에 못 주네. 뒤를 맡아 주게.',
    ['현장','퇴로를 맡긴 유비','익덕은 장비의 자다. 장판에서 조조군의 추격을 받은 유비는 장비에게 기병 스무 명을 맡겨 뒤를 막게 했다.', ['삼국지 · 장비전','https://zh.wikisource.org/wiki/三國志/卷36']]],
  zfYan:[null,'성벽 위의 병사가 외쳤다. 우리 태수께서는 명을 받으실 분이 이미 계시오!'],
  zfQu:[null,'정찰병이 흙바닥에 작은 돌을 줄지어 놓았다. 산길 모퉁이를 짚은 손가락 하나가 앞뒤를 갈랐다.'],
  ukFour:['kenshinScout','강 저편 부대가 돌아오고 있습니다. 본진에 닿아도 퇴로가 끊기면 끝입니다.'],
  ukUsu:['kenshinGuard','비탈을 내려간 자들이 다시 올라오지 못합니다. 병사들이 깃발을 찾습니다.'],
  ukToy:['kenshinBow','예전에 진보의 깃발이 있던 곳에 잇코잇키의 무리가 모였습니다.'],
  fbAnc:['staufenScout','몬테포르치오에서 우리 군이 이겼습니다! 로마로 향하는 길이 열렸습니다.'],
  fbLeg:['staufenGuard','황제의 말이 쓰러졌다! 주군을 찾는 동안 이 길로 부상자를 보내라.'],
  fbIco:['staufenBow','공작의 깃발이 성문에 닿았습니다. 들판에서 먼지가 다시 일어납니다.'],
  gmMut:['mariusScout','우리가 따라잡은 부대마다 물부터 찾습니다. 강은 적의 말발굽 너머에 있습니다.'],
  gmMol:['mariusGuard','달팽이를 찾다가 바위 뒤로 길이 이어지는 걸 봤답니다. 제가 먼저 가 보겠습니다.'],
  gmCir:['mariusBow','유구르타가 피 묻은 칼을 내보이며 우리 장군을 베었다고 외칩니다!'],
  gmOst:['mariusScout','저 곡물선에서 마중 나온 배를 찾고 있습니다. 항구 안에서 우리 편이 신호를 보냅니다.'],
  jzKut:['zizkaScout','길이 열렸습니다. 앞 수레의 쇠사슬이 끌리는 소리가 저만큼 멀어졌습니다.'],
  jzMal:['zizkaScout','앞줄이 여울을 지났습니다. 뒷줄은 아직 비탈 위에 있습니다.'],
  eiLewes:['edwardIScout','추격대만 여기까지 왔습니다. 뒤따르던 왕의 깃발은 언덕에서 사라졌습니다.'],
  eiEvesham:['edwardIGuard','루이스에서 헤어진 자들까지 모두 돌아왔습니다. 다음 명령은 여기서 기다리겠습니다.'],
  eiFalkirk:['edwardIBow','말이 들어갈 틈도 없이 긴 창을 세웠습니다. 사격할 자리를 비워 주십시오.'],
  nsDam:['naderGuard','사격 신호를 기다리느라 손이 굳었습니다. 말의 눈이 보일 만큼 가까워졌습니다.'],
  nsSam:['naderAid','수통은 비었습니다. 강까지 갈 수 있는 길도 적이 막았습니다.'],
  nsKarnal:['naderBow','코끼리들이 다가옵니다. 먼저 쏘면 연기에 가려 다음 줄을 볼 수 없습니다.'],
  nsMos:['naderScout','성벽 위에서 밤새 흙을 나릅니다. 어제 무너뜨렸던 자리를 벌써 메우고 있습니다.'],
  frMoll:['frederickScout','슈베린 원수의 전갈입니다. 기병을 따라 이곳을 떠나시랍니다!'],
  frChot:['frederickGuard','몰비츠에서 돌아온 병사들입니다. 오늘은 폐하의 말을 바로 뒤에서 볼 수 있겠군요.'],
  frRoss:['frederickBow','포차가 언덕 뒤에 도착했습니다. 적은 아직 행군 대형입니다.'],
  frLeuth:['frederickScout','기병이 언덕을 따라 움직여도 건너편에서는 모자 하나 보이지 않습니다.'],
  frKun:['frederickAid','들것이 모자랍니다. 총을 두 자루씩 내주시면 외투를 꿰어 나르겠습니다.'],
  frBurk:['frederickGuard','몰비츠에서 돌아온 병사 중 아직 소집에 응할 수 있는 사람은 제가 마지막입니다.'],
  mmNight:['mehmedIIScout','우리말로 길을 묻던 기병들이 갑자기 칼을 뽑았습니다. 천막 사이로 들어왔습니다!'],
  mmCity:['mehmedIIBow','장전이 끝났습니다. 포성이 멎으면 성벽 아래로 전진할까요?'],
  mmBelgrade:['mehmedIIGuard','장막은 그대로 두겠습니다. 마지막 수레가 진을 벗어나고 있습니다.'],
  pyHer:['pyrrhusElephant','강에서 올라온 말들이 코끼리 냄새를 맡고 고삐를 잡아당깁니다. 우리 기병도 길을 비워야 합니다.'],
  pyAsc:['pyrrhusGuard','고향에서 함께 온 병사들이 전부 이 방패 한 장 그늘에 앉을 만큼 남았습니다.'],
  pyArg:['pyrrhusScout','들어오는 병사도 나가는 수레도 한 문에서 얽혔습니다. 전령이 반대로 알아들었습니다!'],
  vlNight:['vladIIIScout','횃불이 옮겨 갔습니다. 저 천막도 비어 있습니다!'],
  vlLast:['vladIIIGuard','숲으로 들어간 병사들이 길을 잃었습니다. 조금만 더 깃발을 세워 두십시오.'],
  zyTian:['liubei','우리 말들이 달리는 동안 보병은 저 언덕 하나 넘기도 벅차네. 자네가 그 간격을 메워 주게.'],
  zyWest:['zhangfei','자룡, 배를 따로 묶어 뒀네. 강주에서 갈라지면 누가 성도에 먼저 닿나 내기나 할까?',
    ['현장','물길을 나눠 맡은 동료','조운과 장비는 제갈량을 따라 강을 거슬러 올랐다. 강주에 이르러 조운이 별도로 강양 쪽으로 나아갔다.', ['삼국지 · 조운전','https://zh.wikisource.org/wiki/三國志/卷36']]],
  zyJi:[null,'군량을 실은 수레가 하나씩 고개를 넘었다. 한참을 기다려도 마지막 수레에서는 바퀴 소리가 나지 않았다.'],
  lbYan:['chenglian','장군의 말이 워낙 빨라 발굽 소리를 놓치면 흙먼지를 따라가야 합니다.'],
  lbAmbush:['chengong','길가에 버린 곡식이 너무 많습니다. 조조가 그토록 넉넉할 리 없어요.'],
  lbZang:['gaoshun','장군께서 직접 나서셨다가 빈손으로 돌아오시면 세상이 어떻게 보겠습니까.'],
  lbFinal:['chengong','성문 열쇠를 제게 주십시오. 장군이 밖에서 적을 끌어내시면, 제가 안에서 나가 그 뒤를 치겠습니다.',
    ['현장','여포에게 계책을 낸 진궁','『위씨춘추』는 진궁이 여포에게 성 안팎으로 나뉘어 서로 돕자고 권했다고 전한다. 성 밖에 따로 진을 치자는 계책과 여포의 출격은 구별해야 한다.', ['삼국지 · 여포전 주 위씨춘추','https://zh.wikisource.org/wiki/三國志/卷07']]],
  nrSarai:['naresuanScout','앞서 달린 코끼리들이 먼지에 가려졌습니다! 양산 아래로 모일까요?'],
  nrPegu:['naresuanGuard','북쪽에도 횃불입니다. 저들이 길을 닫으면 우린 성과 구원군 사이에 갇힙니다.'],
  ykPath:['yungwanScout','원수님! 숲 너머에서 우리 말을 들었습니다. 척준경이 이쪽으로 오고 있습니다!'],
  ykGate:['yungwanGuard','남쪽에 군사가 끝없이 모입니다. 말을 달려 나가자는 병사도 있습니다.'],
  crossing:['sunce','공근, 자네는 늘 이런 식이야. 묵을 방 한 칸이 필요하면 집을 내주더니, 이번엔 배를 몇 척이나 끌고 왔나?',
    ['현장','손책과 주유의 오랜 우정','동갑인 두 사람은 젊을 적부터 가깝게 지냈다. 주유는 손책의 가족에게 집을 내주었고, 손책의 편지를 받자 병사를 이끌고 합류했다.', ['삼국지 · 주유전','https://zh.wikisource.org/wiki/三國志/卷54']]],
  chibi:['huanggai','조조에게 항복을 청하는 글을 보냈소. 불붙인 배를 몰고 가는 일도 내가 맡겠소.'],
  jiangling:['ganning','이릉에서 날 구하러 왔던 사람이오. 오늘은 내가 그대 앞에 서겠소.'],
  sasu:['yeonScout','강굽이에 배들이 붙었습니다. 물가에서 짐을 지고 오르는 병사들과 본진 사이가 벌어졌습니다!'],
  bari:['guiscardGuard','바다로 눈을 돌릴 때마다 수평선에서 돛이 하나씩 더 솟습니다.'],
  niuzhu:['zhouyu','백부, 우리 둘이야 쌀독 바닥을 같이 긁어도 좋네만, 저 배에 탄 사람들 몫은 어쩔 텐가?',
    ['현장','손책을 돕는 벗 주유','백부는 손책의 자다. 주유는 손책의 집안과 가진 것을 나누었고, 강을 건널 때 병력과 배, 군량을 보탰다. 우저에서의 문답은 각색이다.', ['삼국지 · 주유전과 주 강표전','https://zh.wikisource.org/wiki/三國志/卷54']]],
  trajan:['basilIIScout','마차가 바위 틈에 끼었습니다. 뒤에서는 벌써 화살이 날아옵니다!'],
  panhala:['shivajiGuard','저희가 뒤를 맡겠습니다. 성에 닿거든 포성으로 알려 주십시오.'],
  hastings:['williamIGuard','공작님! 뒤쪽에서 벌써 바닷가로 말을 돌립니다. 공작님이 쓰러졌답니다!'],
  kalka:['jebe','정찰대가 마지막 깃발까지 세고 왔다. 저들이 건너온 길이 꼬박 하루 거리야.'],
};
// 각 장은 ID, 제목, 지형, 임무, 상대, 사료 요약, 주인공의 답, 전장 지시, 답에 앞선 대화 순서다.
// 대화는 [화자 ID 또는 null, 본문, 선택 사항인 발화 맥락] 배열이다.
const dialogueLine = ([speaker, words, voice]) => adapted(speaker, words, voice && { voice });
// 구판 재현 전장은 본편의 같은 ID를 가진 이야기와 별도로 불러온다.
export function exercise(info,label,chapter){
  const [id,title]=chapter;
  return {id,name:label+' · '+title,battle:historicalFormation(info.id,id,field(info,chapter,0))};
}

export function chronicle(info, source, intro, chapters, ending) {
  const say = text=>adapted(info.id,text);
  // 자료명 대신 붙였던 인물별 종합 요약은 해설로 내보낸다. 개별 장면의 전승·이설이 우선이다.
  const summaryOfLife = source === info.name + ' 생애와 전쟁 기록' || info.id==='tupacInca';
  const explain = summaryOfLife ? commentary : record;
  const titleOfSource = summaryOfLife && info.id!=='tupacInca' ? info.name + ' 편' : source;
  const [name,text,voice,question,a,yes,b,no] = intro;
  const steps = [{id:'opening',name,lines:[
    explain(titleOfSource,null,text,{scene:({jangbogo:'moonSea',guiscard:'sea',zhouyu:'river',yeon:'night',williamI:'night',sunce:'river',subutai:'frontier',shivaji:'cliff',basilII:'alps'})[info.id]??'village'}),say(voice),
    adapted(null,question,{choices:[{text:a,reply:[say(yes)]},{text:b,reply:[say(no)]}]}),
  ]}];
  let index = 0;
  for (const chapter of chapters){
    const [id,title,map,,,summary,line,,dialogue=[]] = chapter;
    const conversation = dialogue.map(dialogueLine);
    if(map==='story'){
      const first = ['gqokliStory','skForestTale','ep127Gate','ep129Bird','ep129Gold','ep129Cargo','ep129Portage'].includes(id)
        ? oral(titleOfSource,null,summary,{scene:'night'}) : /^ep128(?:x[012]|Promise)$/.test(id)
        ? oral('삼국사기 고구려본기 · 호동 설화',null,summary,{scene:'river'})
        : (['svBaskets','wcOath','wcArrow','suGanja','suJebe','suBian','suBridge','jbLi','jbDate','gqokli','skSpear','skGrief','ygAnsi','ygHeirs','zyCouncil','zyReport','zyTwo','rgDuchess','rgRansom','scNorth','scLetter','bsPrisoners','bsCousin','myOar','myShip','myLetter','dmSeal','dmBrother','dmFace','dmCurrent','tmBridge','tmKing','rrScroll','rrTwo','tcWabash','tcHouse','tcSash','ksExam','ksDoor','ksRoll','gyReport','gyCloth','tsDuel','tsSaltGift','tsWill','leShade','leGo','ljOrder','ljDeath','rbWash','rbFire','tySea','tySouth','tyHeir','zfKnot','zfBoat','afBread','ukDuel','ukSalt','gpMut','fbKnee','jzPortrait','jzWitness','jzStones','nsSon','eiKnife','gmTrophy','gmMarsh','mmBosnia','vlCount','nrKhraeng','nrPrachin','nrDuel','lbGuests','lbWife','ep128Other','ep129Serk','ep129Palace','ep129Farms','ep129Scar',
          'ep130Badr','ep130Desert','ep130Malik','ep130Order','ep130Recall','ep132Home','ep132Ambition',
          'ep125Robe','ep125Pretender','ep126Leave','ep126Legend','ep126Son','ep115Wa','ep119Pyre','ep119Turn','ep121East','ep123Captive','ep163Guns','ep166Last','ep167Ice','ep171Lines','ep178Cholula','ep178Acalan','ep179Paddle','ep180Fate'].includes(id)?disputed:explain)(titleOfSource,null,summary,{scene:'river'});
      steps.push({id,name:title,lines:[first,...conversation,say(line)]});
      continue;
    }
    const tell = id==='skForest' ? oral : ['svJavli','pratapgad','svRustam','svDilir','domfront','varaville','wcSuzanne','mantes','chanHe','suTorch','suNakh','suKhunan','kalka','suTorzhok','suDanube','mhlatuze','skSikh','reggio','corfu','shen','jingCi','bsChrys','bsTriad','abydos','bsRescue','vidin','vardar','bsOhrid','bsGeorgia','aaEast','aaGha','aaSag','aaKhuttal','aaHerat','aaMang','aaFeint','myRoku','myIchi','myAwa','myShido','myWave','myKawa','dmAwa','dmWind','dmSuri','dmMatsu','dmTen','tmMar','tmSal','rrSher','rrJer','rrGate','rrAgain','tcMad','tcCane','tcCreek','tcBuc','tcMau','tcDet','ksGeo','ksLast','wqLong','gyHigh','gyInner','gyAsh','gyStones','tsFour','tsTurn','ljQing','ljWater','ljGu','ljDing','rbTro','rbElg','rbUry','rbGlou','rbBrand','rbDun','tyChi','tyXau','tyPuna','zfCamp','zfFall','zfQu','afMer','afChip','afLea','afSeven','afRoch','ukFour','ukTed','ukHit','ukToy','gpLyc','gpMem','gpAes','gpClu','gpKor','gpCal','fbCastle','fbAdr','fbCar','fbAlex','jzNek','jzRab','jzKut','jzHor','jzPri','nsZohab','nsAndalal','eiEvesham','eiGurdon','eiGalilee','gmVer','gmCapitol','gmTol','vlFagaras','vlLast','pyAsc','pyLastStand','pyArg','frReich','lbYan','lbYang','nrKhang','nrClimb','nrSarai','nrSittaung','nrLongvek','nrThaKhoi',
      'ep129Rus','ep129Pirates','ep129x3','ep129Kalf',
      'ep130x7','ep130x9','ep130x11','ep130x12','ep130x13','ep130Anbar','ep130Bosra','ep130Fihl','ep130Homs','ep130Zafar','ep130Madhar','ep130Zand','ep130Sandauda','ep130Qinnasrin',
      'ep132x4','ep132x8','ep124Boyada','ep126Helsinki','ep125Nga','ep125Do','ep125Da','ep119Pincer','ep119Picenum','ep119Coast','ep119x6','ep120Ruxu','ep123x5','ep115South','ep116x8','ep117x3','ep117Mian','ep118Italium','ep118x8','ep130x13','frZorn','ep132x4','ep117x4','ep141x8','ep147x6','ep148x2','ep148Fangcheng','ep149Cheonseong','ep149Gibeol','ep151Matsuida','ep153Nagasawa','ep153Yoshida','ep154Saru','ep154Oshiki','ep155x0','ep156x0','ep156Hyria','ep157Cappadocia','ep157Tifata','ep159x1','ep159Horse','ep159Wood','ep159x2','ep159x3','ep160x0','ep160x1','ep160Otonete','ep162x0','ep163x0','ep163x1','ep163x2','ep163Wallachia','ep163Vidin','ep166Second','ep166Kipchak','ep167Moscow','ep167x2','ep167Halych','ep168Irghiz','ep168Punjab','ep168Uch','ep168Daquq','ep168x5','ep168Lori','ep168Bolnisi','ep170x5','ep172x3','ep178Chila','ep178Xochi','ep178Bridges','ep182x8','ep174x3','ep175Sobidu','ep175x1','ep175Dwe','ep176Gosa','ep176Dodota','ep176Haro','ep176Camp','ep176Rescue','ep135x3','ep136x0','ep136x1'].includes(id) ? disputed : explain;
    const first = tell(titleOfSource,null,summary,{scene:['nsHerNight','gmDusk','vlNight','mmNight','gpLyc','ljKui','tcCane','tcCreek','tcWatch','myMiku','myHome','myAwa','ksNight','wqYou','wqNight'].includes(id)?'night':scenes[map]});
    // 위청의 구판 저장은 실제 출전 장수를 유지하도록 전장 개정 단계에서 직책을 적용한다.
    const battle=field(info,chapter,index++);
    steps.push({id:id+'Story',name:title+' · 배경',lines:[first,...(exchanges[id]?[dialogueLine(exchanges[id])]:[]),...conversation,say(line)]},
      {id,name:title,battle:info.id==='weiqing'?battle:historicalFormation(info.id,id,battle)});
  }
  // 결말의 둘째 줄은 기본적으로 주인공 대사다. 사후 장면 등은 [화자 ID 또는 null, 본문]으로 지정한다.
  const closing = Array.isArray(ending[2]) ? dialogueLine(ending[2]) : say(ending[2]);
  steps.push({id:'farewell',name:ending[0],lines:[adapted(null,ending[3] || ending[0],{scene:'night'}),closing,explain(titleOfSource,null,ending[1])]});
  return {...info,steps};
}
