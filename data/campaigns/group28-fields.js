import { fieldStrength } from './field-strength.js';

// 추천 편성, 초빙 없이 전투 경험치를 이어받는 조건에서 정한 초기 병력.
const settings={
  'guanyu/gyXiapiWall':[100],
  'guanyu/xiapiHill':[85,3],
  'guanyu/gyBaimaRide':[100],
  'guanyu/baimaYan':[155,12],
  'guanyu/cutRoad':[92],
  'guanyu/gyHanjin':[100],
  'guanyu/qingni':[203,7],
  'guanyu/gyPangArrow':[92],
  'guanyu/gyDike':[202],
  'guanyu/sevenArmies':[187,38],
  'guanyu/fancheng':[207,32],
  'guanyu/gyXiangyang':[167],
  'guanyu/sizhong':[187,33],
  'guanyu/gyRetreat':[207],
  'guanyu/maicheng':[208,38],
  'gyeonhwon/southwestTowns':[100],
  'gyeonhwon/mujinju':[100],
  'gyeonhwon/daeya901':[76],
  'gyeonhwon/geumseongSouth':[86],
  'gyeonhwon/sahwajinFirst':[92],
  'gyeonhwon/sahwajinRetreat':[92],
  'gyeonhwon/ilseon':[100],
  'gyeonhwon/tenForts':[100],
  'gyeonhwon/ghMokpo':[100],
  'gyeonhwon/burningSea':[160],
  'gyeonhwon/geumseongSiege':[203,3],
  'gyeonhwon/ghNajuRear':[166,-3],
  'gyeonhwon/daeya916':[192,12],
  'gyeonhwon/ghGusa':[127],
  'gyeonhwon/daeya920':[166,18],
  'gyeonhwon/gusa':[176,12],
  'gyeonhwon/ghBak':[68],
  'gyeonhwon/oddTrick':[203,18],
  'gyeonhwon/ghJomul':[100],
  'gyeonhwon/jomul925':[208,24],
  'gyeonhwon/geochang':[189,18],
  'gyeonhwon/lastPass':[166,24],
  'gyeonhwon/geunpumBurn':[200,12],
  'gyeonhwon/goulbu':[213,12],
  'gyeonhwon/ghGongsan':[127],
  'gyeonhwon/gongsanNet':[187,31],
  'gyeonhwon/mirisa':[193,25],
  'gyeonhwon/daemok':[180,29],
  'gyeonhwon/oeogok':[171,27],
  'gyeonhwon/uiseongStorm':[198,12],
  'gyeonhwon/sunjuNight':[203,12],
  'gyeonhwon/hometown':[206,18],
  'gyeonhwon/gochangRing':[192,3],
  'gyeonhwon/seoksanDusk':[176,7],
  'gyeonhwon/beforeCamp':[207],
  'gyeonhwon/sonsCamp':[188],
  'scipio/ticinusSon':[96],
  'scipio/cannaeRiver':[100],
  'scipio/novaGate':[100],
  'scipio/novaLagoon':[100],
  'scipio/novaCitadel':[127],
  'scipio/baeculaRidge':[106],
  'scipio/baeculaTop':[106],
  'scipio/ilipaAmbush':[100],
  'scipio/ilipa':[100],
  'scipio/baetisChase':[103],
  'scipio/iliturgiStorm':[100],
  'scipio/cattleBait':[92],
  'scipio/narrowVale':[92],
  'scipio/locriHannibal':[88],
  'scipio/fairCape':[96],
  'scipio/locha':[100],
  'scipio/salaeca':[92],
  'scipio/scSalaecaRoad':[127],
  'scipio/backToBack':[206,20],
  'scipio/uticaTower':[213,-3],
  'scipio/hasdrubalCamp':[198,12],
  'scipio/scUticaAgain':[154],
  'scipio/scPlainHorse':[195],
  'scipio/greatPlains':[187,37],
  'scipio/scTunisRoad':[181],
  'scipio/transportWall':[195,34],
  'scipio/scTruceBreach':[127],
  'scipio/zama':[213,37],
  'scipio/zamaVeterans':[206,34],
  'scipio/scZamaCamp':[167],
  'vercingetorix/retakeGergovia':[100],
  'vercingetorix/gorgobina':[100],
  'vercingetorix/hungryLegions':[84],
  'vercingetorix/dailyRiders':[84],
  'vercingetorix/gergoviaWall':[84],
  'vercingetorix/tenthLegion':[92],
  'vercingetorix/vgRefusal':[127],
  'vercingetorix/threeColumns':[195],
  'vercingetorix/vgBank':[170],
  'vercingetorix/roadToAlesia':[176,7],
  'vercingetorix/plainRiders':[187,7],
  'vercingetorix/wallBuilders':[213,3],
  'vercingetorix/reliefArrives':[202],
  'vercingetorix/midnightHorn':[181],
  'vercingetorix/vgFlat':[100],
  'vercingetorix/steepWall':[166,31],
  'vercingetorix/vgBack':[127],
  'zhugeliang/upriver':[100],
  'zhugeliang/yuexiForts':[100],
  'zhugeliang/zlGaoding':[154],
  'zhugeliang/zlLushui':[181],
  'zhugeliang/zlMeng':[181],
  'zhugeliang/zlAgain':[154],
  'zhugeliang/zlQishan':[127],
  'zhugeliang/chencangSiege':[113],
  'zhugeliang/zlTunnel':[154],
  'zhugeliang/wangshuangChase':[207],
  'zhugeliang/zlWood':[154],
  'zhugeliang/shangguiBarley':[192,12],
  'zhugeliang/luchengHills':[168,7],
  'zhugeliang/mumenArrows':[203,-3],
  'zhugeliang/northPlain':[196],
  'zhugeliang/zlYang':[181],
  'zhugeliang/bambooBridge':[167],
};

const moments={
  'scipio/ilipa':{
    title:'거꾸로 선 전열',source:['리비우스 『로마사』 28.14','https://reader.humanitext.ai/en/read/urn%3Acts%3AlatinLit%3Aphi0914.phi001.humanitext-lat2%3A28.14.1-28.14.20'],
    text:'스키피오는 늘 중앙에 세우던 로마 보병을 양 날개로 보냈다. 며칠 동안 같은 대열을 보아 온 상대는 평소처럼 진을 쳤다.',
    detail:'갑자기 측면을 공격받은 카르타고 보병 한 부대가 한 차례 움직이지 못해요.',
    effect:{"type":"confuse","units":["infantry-1"]}
  },
  'gyeonhwon/gongsanNet':{
    title:'공산에 갇힌 기병',source:['『삼국사기』 권50 견훤전','https://db.history.go.kr/ancient/level.do?levelId=sg_050r_0030_0250'],
    text:'왕건은 정예 기병을 이끌고 공산 동수에서 견훤을 기다렸다. 치열한 싸움 끝에 왕건 자신이 포위될 위기에 빠졌다.',
    detail:'고려 기병 한 부대의 공격력과 방어력이 15% 낮아져요.',
    effect:{"type":"weaken","units":["cavalry-1"],"rate":0.85}
  },
  'vercingetorix/gergoviaWall':{
    title:'비탈 너머로 사라진 나팔 소리',source:['카이사르 『갈리아 전기』 7.47~51','https://classics.mit.edu/Caesar/gallic.7.7.html'],
    text:'카이사르는 철수 나팔을 불게 했다. 골짜기 너머에서 소리를 듣지 못한 군단이 계속 성벽 쪽으로 올라왔다는 것이 그의 설명이다.',
    detail:'고립된 로마 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{"type":"weaken","units":["infantry-1","infantry-2"],"rate":0.9}
  },
  'guanyu/baimaYan':{
    title:'두 장수가 앞장선 길',source:['『삼국지』 권1 무제기','https://zh.wikisource.org/wiki/三國志/卷01'],
    text:'안량이 급히 군사를 돌렸다. 조조는 장료와 관우를 앞세워 백마의 포위를 풀러 보냈다.',
    detail:'선봉에 밀린 원소군 창병 한 부대가 한 차례 움직이지 못해요.',
    effect:{"type":"confuse","units":["spear-1"]}
  },
  'zhugeliang/luchengHills':{
    title:'노성의 두 공격로',source:['『삼국지』 권35 주석 『한진춘추』','https://zh.wikisource.org/wiki/三國志/卷35'],
    text:'장합이 남쪽을 치는 동안 사마의는 가운데로 향했다. 제갈량은 위연과 고상, 오반을 보내 맞섰다고 전한다.',
    detail:'반격을 만난 위군 기병 한 부대가 한 차례 움직이지 못해요.',
    effect:{"type":"confuse","units":["cavalry-1"]}
  }
};

export function group28Field(key,previous,officers){
  const adjustment=settings[key], moment=moments[key];
  if(!adjustment && !moment)return previous;
  const data=adjustment ? fieldStrength(previous,officers,adjustment) : previous;
  const battle={...data,fieldVersion:(previous.fieldVersion??0)+1};
  if(moment){
    const {title,source,text,detail,effect}=moment;
    if(data.turns.some(t=>t.turn===2))throw Error('2턴 사건 중복 '+key);
    const changes={turn:2,title,source,detail,effects:[effect],talk:[{by:null,text,from:['해설',source[0]]}]};
    battle.turns=[...data.turns,changes].sort((a,b)=>a.turn-b.turn);
  }
  Object.defineProperty(battle,'priorField',{value:previous});
  if(previous.priorRoute)Object.defineProperty(battle,'priorRoute',{value:previous.priorRoute});
  return battle;
}
