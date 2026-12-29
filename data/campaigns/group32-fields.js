import { group32Events } from '../history/group32.js';
import { fieldStrength } from './field-strength.js';

// 새로 들어간 원정·재현에 맞춘 고정 편성. 진행 중인 구판은 조정 직전의 전력으로 재개한다.
const strength={
  'thutmose/megiddoField':[116],
  'thutmose/megiddoSiege':[113],
  'thutmose/brokenName':[154],
  'thutmose/kadeshFirst':[154],
  'thutmose/arvadReturn':[166,3],
  'thutmose/ullaza':[140],
  'thutmose/naharin':[133],
  'thutmose/hillOfWan':[145],
  'thutmose/carchemish':[154],
  'thutmose/tikhsi':[202],
  'thutmose/twoTowns':[181],
  'thutmose/erkatu':[125],
  'thutmose/tunip':[108],
  'thutmose/kadeshTowns':[177],
  'thutmose/mareOfKadesh':[154],
  'lakshmibai/streetByStreet':[120],
  'lakshmibai/morar':[113],
  'guanyiwu/guzhuCity':[127],
  'cyrus/opisBank':[100],
  'cyrus/tomyrisField':[154],
  'chandragupta/twoKings':[127],
};
const moments={
  'thutmose/megiddoField':['중앙에 선 파라오','카르나크 연대기에서 두 날개 사이에 왕의 전차가 선다. 적 전차의 옆을 노리는 명령은 각색이다.','적 전차 두 부대의 공격력과 방어력이 10% 줄어요.'],
  'lakshmibai/streetByStreet':['궁전으로 통하는 골목','잔시에서 라니가 반격을 이끌었다. 두 갈래 길로 부대를 나누는 장면은 각색이다.','궁전으로 향하는 두 장교를 막으세요. 골목에서 적 보병 한 부대가 한 차례 쉬어요.'],
  'guanyiwu/juRoad':['포숙이 쥔 고삐','사기는 관중이 길을 막아 소백에게 활을 쏘았다고 전한다. 벗이 수레를 모는 모습은 각색이다.','적 전차 한 부대가 다가오기 시작해요.'],
  'cyrus/pteriaDusk':[],
  'chandragupta/guardedRear':[],
};

export function group32Field(key,previous,officers) {
  const setting=strength[key], moment=moments[key];
  if (!setting && !moment) return previous;
  // 이전 전장 버전도 연결해 두어 첫 개편 전의 저장까지 따라간다.
  const base=previous.priorField??previous;
  const data=setting ? fieldStrength(base,officers,setting) : previous;
  const battle={...data,fieldVersion:(previous.fieldVersion??0)+1};
  if (moment) {
    const [title,intro,detail]=moment;
    const [book,id]=key.split('/');
    const source=group32Events[book][id][4];
    battle.turns=data.turns.map(t=>t.turn!==2||!title?t:{...t,title,source,detail,
      effects:id==='streetByStreet'?[{type:'confuse',units:['infantry-1']}]:t.effects,
      talk:intro?[{by:null,text:intro,from:['해설',source[0]]},...t.talk]:t.talk});
    // 새로 추가한 2턴 사건을 이미 시작한 구판 임무에 끼워 넣지 않는다.
    const original=previous.turns.filter(t=>t.turn!==2);
    const earlier=previous.priorField;
    previous={...previous,turns:original};
    if (earlier) Object.defineProperty(previous,'priorField',{value:{...earlier,turns:original}});
    if (data.priorRoute) Object.defineProperty(previous,'priorRoute',{value:data.priorRoute});
  }
  Object.defineProperty(battle,'priorField',{value:previous});
  if (previous.priorRoute) Object.defineProperty(battle,'priorRoute',{value:previous.priorRoute});
  return battle;
}
