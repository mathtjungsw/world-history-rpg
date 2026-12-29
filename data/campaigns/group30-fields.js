import { fieldStrength } from './field-strength.js';
import { relief } from './relief.js';

// 추천 명단으로 각 편 처음부터 쌓은 패배 경험치를 반영해 출전 전에 정한 수치다.
const settings={
  'eulji/yaluBoat':[100],
  'eulji/firstRetreat':[100],
  'eulji/ejDust':[167],
  'eulji/ejFork':[192,3],
  'eulji/ejDrum':[100],
  'eulji/ejFord':[235,43],
  'eulji/ejReed':[213,25],
  'eulji/seventhLoss':[187,35],
  'eulji/squareMarch':[187,35],
  'eulji/salsu':[187,36],
  'ganggamchan/heunghwa':[100],
  'ganggamchan/yeonwi':[100],
  'ganggamchan/gujuField':[100],
  'ganggamchan/southWind':[106],
  'ganggamchan/stoneStream':[107],
  'bolivar/bvValencia':[181],
  'bolivar/bvCabello':[195],
  'bolivar/bvGuamal':[202],
  'bolivar/bvBanco':[202],
  'bolivar/chiriguana':[128,3],
  'bolivar/bvTamalameque':[213,3],
  'bolivar/bvAguada':[187,3],
  'bolivar/cucuta':[181],
  'bolivar/taguanes':[171],
  'bolivar/bvSolano':[187,3],
  'bolivar/barbula':[112,7],
  'bolivar/bvBarquisimeto':[198],
  'bolivar/vigirima':[154],
  'bolivar/araure':[178],
  'bolivar/sanMateo':[127],
  'bolivar/ingenio':[140],
  'bolivar/carabobo1814':[113],
  'bolivar/laPuerta':[127],
  'bolivar/bvAragua':[154],
  'bolivar/bvBogota':[143],
  'bolivar/bvCarupano':[127],
  'bolivar/bvAguacates':[172],
  'bolivar/bvClarines':[167],
  'bolivar/bvBarcelona':[195],
  'bolivar/bvAngostura':[195],
  'bolivar/casacoima':[155,18],
  'bolivar/calabozo':[205],
  'bolivar/bvSombrero':[186],
  'bolivar/semen':[205,7],
  'bolivar/bvOrtiz':[116],
  'bolivar/rincon':[202],
  'bolivar/bvGamarra':[198,3],
  'bolivar/gameza':[203,3],
  'bolivar/vargas':[195],
  'bolivar/boyaca':[165,-3],
  'bolivar/carabobo':[174],
  'bolivar/bombona':[154],
  'bolivar/ibarra':[144,-3],
  'bolivar/junin':[127],
  'suleiman/lowerTown':[100],
  'suleiman/greatTower':[100],
  'suleiman/englishBastion':[92],
  'suleiman/flagOnWall':[122],
  'suleiman/sgRhodes':[160],
  'suleiman/lastBastion':[123,3],
  'suleiman/mohacsCharge':[133],
  'suleiman/mohacsKing':[127],
  'suleiman/buda1529':[113],
  'suleiman/sgScots':[100],
  'suleiman/viennaSortie':[203,-3],
  'suleiman/sgBreach':[127],
  'suleiman/sgStuben':[177],
  'suleiman/sgCloth':[154],
  'suleiman/viennaGate':[187,12],
  'suleiman/sgMines':[154],
  'suleiman/koszeg':[203,3],
  'suleiman/sgSiklos':[100],
  'suleiman/esztergom':[181],
  'suleiman/fehervar':[205],
  'suleiman/van':[207,3],
  'suleiman/sgSziget':[113],
  'suleiman/twoTowns':[203,18],
  'suleiman/causeway':[206,12],
  'belisarius/blSecondRaid':[174],
  'belisarius/mindouos':[100],
  'belisarius/blDaraDusk':[154],
  'belisarius/daraFirstDay':[140],
  'belisarius/daraHill':[136],
  'belisarius/daraImmortals':[113],
  'belisarius/callinicum':[100],
  'belisarius/decimum':[100],
  'belisarius/tricamarum':[106],
  'belisarius/panormus':[100],
  'belisarius/membresa':[100],
  'belisarius/naples':[100],
  'belisarius/whiteFace':[92],
  'belisarius/oxTowers':[92],
  'belisarius/vivarium':[100],
  'belisarius/blQuiver':[127],
  'belisarius/blFiveHundred':[154],
  'belisarius/plainBattle':[207,3],
  'belisarius/blFlaminia':[167],
  'belisarius/lastBridge':[206,3],
  'belisarius/blRidge':[100],
  'belisarius/blAuxEast':[140],
  'belisarius/twoTrumpets':[187,24],
  'belisarius/cistern':[213],
  'belisarius/nisibis':[163,23],
  'belisarius/sisauranon':[198,7],
  'belisarius/riverTower':[208],
  'belisarius/blPortus':[100],
  'belisarius/caltrops':[155,31],
  'belisarius/blRescue':[127],
  'belisarius/goldBracelet':[176,33],
  'belisarius/chettos':[203,3],
};

const moments={
  'eulji/salsu':{
    title:'여울에 끊긴 대열',source:['『삼국사기』 권44 을지문덕전','https://contents.history.go.kr/front/hm/view.do?levelId=hm_014_0010'],
    text:'앞선 병사들은 물 건너편에, 뒤에 남은 병사들은 강기슭에 있었다. 을지문덕이 노린 것은 양쪽이 서로 돕기 힘든 바로 이때였다.',
    detail:'수나라 후군의 창병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['spear-1','spear-2']}
  },
  'ganggamchan/gujuField':{
    title:'두 내 사이에 묶인 말발굽',source:['『고금도서집성』에 인용한 야율팔가전','https://zh.wikisource.org/wiki/欽定古今圖書集成/明倫彙編/官常典/第498卷'],
    text:'거란 장수 야율팔가는 고려군이 두 내를 다 건너면 물러설 곳이 없어 결사적으로 싸울 것이라 보았다. 그가 제안한 싸움터는 두 내 사이였다.',
    detail:'좁은 들에서 속도를 내기 어려운 거란 기병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['cavalry-1','cavalry-2'],rate:0.9}
  },
  'bolivar/boyaca':{
    title:'다리 너머로 벌어진 간격',source:['폴라르 재단 · 보야카 전투','https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/boyaca-batalla-de/'],
    text:'다리에 가까운 왕당파 선봉과 뒤따르는 본대 사이가 벌어졌다. 볼리바르의 군대는 서로 떨어진 두 부대를 따로 상대할 기회를 잡았다.',
    detail:'서로 돕기 어려워진 왕당파 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'suleiman/viennaSortie':{
    title:'성문 밖에서 맞은 새벽',source:['카를 쉼머 · 빈 포위 제6장','https://www.gutenberg.org/cache/epub/54731/pg54731-images.html'],
    text:'수비대는 어둠이 걷히기 전에 병력을 성 밖으로 내보내려 했다. 좁은 출구로 많은 인원이 빠져나오는 동안 날이 밝았다.',
    detail:'기습 기회를 잃은 빈 수비대의 창병 두 부대는 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  },
  'belisarius/whiteFace':{
    title:'얼굴만 흰 말을 찾아라',source:['프로코피우스 『전쟁사』 제5권 18장','https://www.gutenberg.org/cache/epub/20298/pg20298-images.html#V_xviii_1'],
    text:'짙은 털에 얼굴만 흰 말. 로마군을 떠난 병사들이 그 말에 탄 사람을 알아보았다. 고트군의 창끝이 벨리사리우스에게 쏠렸다.',
    detail:'한 곳에 몰려 측면이 드러난 고트 기병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['cavalry-1','cavalry-2'],rate:0.9}
  }
};

const books=new Set(['eulji','ganggamchan','bolivar','suleiman','belisarius']);
const archives=new Set(['eulji/burningCamp','eulji/nightChase','ganggamchan/banryeong','suleiman/snowPass','suleiman/riverNight','belisarius/firstRaid','belisarius/nikaGate']);

// 전장 버전을 올린 뒤에만 고정 장수와 선택 후보를 함께 바꾼다. 예전 저장의 부대와 성장치는 그대로 남긴다.
function formation(book,step,original){
  const ids=new Map(relief.filter(r=>r.book===book && (r.only ? !r.only.includes(step):r.except.includes(step))).map(r=>[r.model,r.id]));
  if(!ids.size)return original;
  const replace=u=>ids.has(u.officer)?{...u,officer:ids.get(u.officer)}:u;
  const speaker=line=>ids.has(line.by)?{...line,by:ids.get(line.by)}:line;
  return {...original,units:original.units.map(replace),
    muster:{...original.muster,choose:original.muster.choose.map(replace)},
    turns:original.turns.map(t=>t.talk?{...t,talk:t.talk.map(speaker)}:t)};
}

export function group30Field(key,previous,officers){
  const [book,step]=key.split('/');
  if(!books.has(book)||archives.has(key))return previous;
  const data=formation(book,step,previous);
  const next=settings[key]?fieldStrength(data,officers,settings[key]):data;
  const battle={...next,fieldVersion:(previous.fieldVersion??0)+1};
  const moment=moments[key];
  if(moment){
    const {title,source,text,detail,effect}=moment;
    if(data.turns.some(t=>t.turn===2))throw Error('2턴 사건 중복 '+key);
    const change={turn:2,title,source,detail,effects:[effect],talk:[{by:null,text,from:['해설',source[0]]}]};
    battle.turns=[...data.turns,change].sort((a,b)=>a.turn-b.turn);
  }
  Object.defineProperty(battle,'priorField',{value:previous});
  if(previous.priorRoute)Object.defineProperty(battle,'priorRoute',{value:previous.priorRoute});
  return battle;
}
