import { fieldStrength } from './field-strength.js';

// 추천 편성, 초빙 없이 전투 경험치를 이어받는 조건에서 정한 초기 병력.
const settings={
  'hanxin/jingAndSuo':[92],
  'hanxin/dongzhang':[92],
  'hanxin/anyiRaid':[120],
  'hanxin/hxQuyang':[127],
  'hanxin/weiKing':[167],
  'hanxin/yanyuPass':[140],
  'hanxin/hxJingGate':[181],
  'hanxin/backToRiver':[151],
  'hanxin/redFlags':[127],
  'hanxin/hxXiangguo':[195],
  'hanxin/riverRaiders':[167],
  'hanxin/hxZhaoReinforce':[140],
  'hanxin/lixiaRaid':[202],
  'hanxin/hxWeiLure':[181],
  'hanxin/sandbags':[213,3],
  'hanxin/chengyangChase':[187,3],
  'hanxin/hxQiSouth':[167],
  'hanxin/hxGaixiaFront':[195],
  'hanxin/thirtyMyriad':[198,12],
  'gwanggaeto/seokhyeon':[100],
  'gwanggaeto/gwanmi':[84],
  'gwanggaeto/sugok':[92],
  'gwanggaeto/yeomsu':[92],
  'gwanggaeto/paesu':[92],
  'gwanggaeto/ggYeongpal':[154],
  'gwanggaeto/adan':[207],
  'gwanggaeto/ggGucheon':[181],
  'gwanggaeto/ggSortie':[198,3],
  'gwanggaeto/arisu':[203,3],
  'gwanggaeto/royalBanner':[161],
  'gimyusin/nangbi':[100],
  'gimyusin/gahye':[100],
  'gimyusin/kySeongyeol':[195],
  'gimyusin/kyDonghwa':[187,3],
  'gimyusin/maeripo':[127],
  'gimyusin/myeonghwal':[113],
  'gimyusin/musan':[120],
  'gimyusin/yogeo':[90,3],
  'gimyusin/kyYogeo':[154],
  'gimyusin/kyDaeryang':[127],
  'gimyusin/okmun':[160],
  'gimyusin/akseong':[154],
  'gimyusin/jinrye':[127],
  'gimyusin/kySeokto':[100],
  'gimyusin/dosal':[176,7],
  'gimyusin/dobicheon':[198,3],
  'gimyusin/kyHwangLine':[181],
  'gimyusin/hwangsan':[213,-3],
  'gimyusin/sabi':[166,7],
  'gimyusin/ongsan':[207],
  'gimyusin/kyOngFence':[140],
  'gimyusin/ihyeon':[213,-3],
  'gimyusin/pyoha':[166,7],
  'gimyusin/kyPyoTurn':[127],
  'gimyusin/kyDureung':[154],
  'gimyusin/juryu':[198,20],
  'gimyusin/kyImjon':[181],
  'gyebaek/leftCamp':[100],
  'gyebaek/rightValley':[100],
  'gyebaek/middleCamp':[100],
  'gyebaek/fourVictories':[100],
  'gyebaek/twoYouths':[100],
  'gyebaek/gbRider':[154],
  'gyebaek/lastStand':[121],
};

const moments={
  'hanxin/redFlags':{
    title:'돌아갈 진영에 꽂힌 붉은 깃발',source:['『사기』 권92 회음후열전','https://zh.wikisource.org/wiki/史記/卷092'],
    text:'조군이 한군을 좇는 사이 한신이 숨겨 둔 기병이 깃발을 바꿔 꽂았다. 돌아가려던 조군은 자기네 왕과 장수가 이미 잡혔다고 여겼다.',
    detail:'돌아갈 곳을 잃은 조군 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.90}
  },
  'gwanggaeto/gwanmi':{
    title:'일곱 길로 갈라진 군대',source:['『삼국사기』 권18 광개토왕 즉위년 겨울','https://zh.wikisource.org/wiki/三國史記/卷18'],
    text:'절벽 아래로 바닷물이 둘러 흐르는 관미성. 왕은 한 길에 군사를 모으지 않고 일곱 길로 나누어 성을 공격했다.',
    detail:'여러 방향을 살피는 백제 궁병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['archer-1','archer-2'],rate:0.90}
  },
  'gimyusin/pyoha':{
    title:'표하를 건넌 뒤의 쇠뇌',source:['『삼국사기』 권42 김유신 중','https://zh.wikisource.org/wiki/三國史記/卷42'],
    text:'군량을 전하고 돌아오던 신라군이 밤을 틈타 표하를 건넜다. 뒤쫓던 고구려군을 향해 김유신이 일제히 쇠뇌를 쏘게 했다.',
    detail:'쇠뇌를 맞닥뜨린 고구려 기병 한 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1']}
  },
  'gyebaek/fourVictories':{
    title:'세 진영 앞에서 지친 군사들',source:['『삼국사기』 권5 태종무열왕 7년 7월 9일','https://db.history.go.kr/id/sg_005r_0040_0290'],
    text:'계백은 험한 곳에 세 진영을 세워 기다렸다. 세 길로 나뉜 신라군은 거듭 싸우는 사이 기력이 다해 갔다.',
    detail:'비탈을 거듭 오른 신라 보병 두 부대의 공격력과 방어력이 15% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.85}
  }
};

export function group29Field(key,previous,officers){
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
