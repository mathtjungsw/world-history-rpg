import { reviseFormation } from './revise-formation.js';

// 추천 편성, 초빙 없음, 패배 경험치 누적 조건으로 조정한 고정값이다.
const settings={
  'charlemagne/eresburg':[84],
  'charlemagne/paviaSiege':[90],
  'charlemagne/sigiburg':[92],
  'charlemagne/weserCrossing':[100],
  'charlemagne/lidbachRescue':[100],
  'charlemagne/friuliRevolt':[92],
  'charlemagne/cmPamplona':[113],
  'charlemagne/cmZaragoza':[154],
  'charlemagne/bocholt':[140],
  'charlemagne/detmold':[140],
  'charlemagne/haseRiver':[113],
  'charlemagne/cmWinter':[100],
  'charlemagne/cmWilzi':[112],
  'zhuyuanzhang/haozhou':[100],
  'zhuyuanzhang/hengjian':[100],
  'zhuyuanzhang/chuzhou':[100],
  'zhuyuanzhang/waliang':[100],
  'zhuyuanzhang/chuAmbush':[100],
  'zhuyuanzhang/zNorth':[127],
  'zhuyuanzhang/zHeYang':[160],
  'zhuyuanzhang/hezhou':[206,3],
  'zhuyuanzhang/yuxikou':[164],
  'zhuyuanzhang/niuzhu':[127],
  'zhuyuanzhang/zTaiPing':[147],
  'zhuyuanzhang/taiping':[195],
  'zhuyuanzhang/caishiFleet':[196],
  'zhuyuanzhang/fangshan':[155],
  'zhuyuanzhang/jiqing':[140],
  'zhuyuanzhang/ningguo':[113],
  'zhuyuanzhang/meihuamen':[92],
  'zhuyuanzhang/zWu':[127],
  'zhuyuanzhang/longwan':[213,-3],
  'zhuyuanzhang/zAnqing':[127],
  'zhuyuanzhang/zHukou':[140],
  'zhuyuanzhang/jiangzhou':[187,29],
  'zhuyuanzhang/anfeng':[166,32],
  'zhuyuanzhang/kanglang':[176,29],
  'zhuyuanzhang/northeast':[208,23],
  'zhuyuanzhang/zSix':[113],
  'zhuyuanzhang/jingjiang':[192,34],
  'zhuyuanzhang/zRing':[149],
  'zhuyuanzhang/wuchang':[198,29],
  'zhuyuanzhang/zGuan':[167],
  'sundiata/kirinaMorning':[64],
  'sundiata/kirinaArrow':[90],
  'sundiata/sdKumbi':[184],
  'pachacuti/caytoTown':[100],
  'pachacuti/paSocma':[154],
  'pachacuti/carmencaHill':[98],
  'pachacuti/uscovilcaStatue':[100],
  'pachacuti/dryGrass':[100],
  'pachacuti/ichupampa':[116],
  'pachacuti/pacaRiver':[100],
  'pachacuti/huanancancha':[100],
  'pachacuti/ollantayTampu':[106],
  'pachacuti/huataTowns':[100],
  'pachacuti/huancaraTown':[92],
  'pachacuti/paCurampa':[202],
  'pachacuti/sorasField':[100],
  'pachacuti/vilcasRock':[100],
  'pachacuti/acosSling':[109],
  'pachacuti/condesuyoGorge':[109],
  'pachacuti/paOmasuyo':[127],
  'pachacuti/hatunColla':[106],
  'pachacuti/lampaPlain':[100],
  'ashurbanipal/babylonGate':[100],
  'ashurbanipal/susaLast':[100],
};

const moments={
  'charlemagne/weserCrossing':{
    title:'두 기슭의 발판',source:['프랑크 왕국 연대기 · 775년','https://la.wikisource.org/wiki/Annales_regni_Francorum'],
    text:'브루니스베르크에서 작센군은 프랑크군의 도하를 막으려 했다. 왕의 군대가 강 양쪽에 발을 붙이자 한쪽 기슭에만 힘을 모으기 어려워졌다.',
    detail:'도하를 저지하던 작센 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'zhuyuanzhang/kanglang':{
    title:'모래톱에서 일어난 물결',source:['『명사』 권1 태조본기 · 지정 23년 7월 무자','https://zh.wikisource.org/wiki/明史/卷1'],
    text:'모래톱에 걸린 주원장의 배를 향해 장정변이 파고들었다. 상우춘이 장정변을 활로 맞혔다. 유통해가 배를 급히 몰고 오며 일으킨 물결에 주원장의 배가 떠올랐다.',
    detail:'추격하던 한의 쾌선 두 척이 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['kwaeseon-1','kwaeseon-2']}
  },
  'sundiata/kirinaMorning':{
    title:'왼쪽을 향한 말머리',source:['UC 버클리 ORIAS · 순자타 서사시의 키리나 전승','https://orias.berkeley.edu/sundiata-plot-summary'],
    text:'그리오의 노래에서 만딩 보리는 왼쪽이 밀린다고 형에게 외친다. 순디아타가 기병을 이끌고 달려가 겨우 수마오로의 공격을 막는다.',
    detail:'맞부딪힌 소소 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'pachacuti/uscovilcaStatue':{
    title:'마을이 나서다',source:['사르미엔토 『잉카의 역사』 27장','https://www.gutenberg.org/cache/epub/20218/pg20218-images.html#id00464'],
    text:'사르미엔토가 들은 이야기에서 초코스차코나의 차냔 쿠리 코카와 주민들이 찬카군을 몰아낸다. 이를 본 찬카의 군사들이 술렁였다.',
    detail:'흔들리는 찬카 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'ashurbanipal/babylonGate':{
    title:'성문을 막은 포위선',source:['아슈르바니팔 11호 비문 · 바빌로니아의 내전','https://oracc.museum.upenn.edu/rinap/rinap5/Q003710'],
    text:'아시리아군은 바빌론과 주변 도시들을 함께 에워쌌다. 한 성에서 다른 성으로 병력과 식량을 보낼 길도 막혀 갔다.',
    detail:'구원을 기다리는 바빌론 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  }
};

const books=new Set(["charlemagne","zhuyuanzhang","sundiata","pachacuti","ashurbanipal"]);
const archives=new Set(["charlemagne/hunaldChase","charlemagne/alpineWall","charlemagne/twoEmperors","charlemagne/elbeBridges","charlemagne/avarWall","charlemagne/hadeln","sundiata/memaHills","sundiata/tabonValley","sundiata/negueboria","sundiata/kankigne","sundiata/koulikoro","sundiata/sossoCity","sundiata/diaghanNight","sundiata/kitaMountain","ashurbanipal/reedLions","ashurbanipal/karbanitiField","ashurbanipal/thebesRoad","ashurbanipal/tyreEarthwork","ashurbanipal/nightCamp","ashurbanipal/izirtuWalls","ashurbanipal/urtakuSwarm","ashurbanipal/tilTuba","ashurbanipal/shapiBel","ashurbanipal/undashiRevenge","ashurbanipal/bitImbi","ashurbanipal/ididaTorrent","ashurbanipal/kurasitiWells","ashurbanipal/hukkurinaPeak"]);

export function group33Field(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
