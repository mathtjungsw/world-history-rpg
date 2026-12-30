import { reviseFormation } from './revise-formation.js';

// 수치는 추천 편성의 연속 전투 결과를 토대로 미리 정한다.
const settings={
  'charlesbold/poucques':[108],
  'charlesbold/montlhery':[108],
  'charlesbold/moret':[117],
  'charlesbold/dinant':[96],
  'charlesbold/brustem':[92],
  'charlesbold/picquigny':[108],
  'charlesbold/neussField':[94],
  'charlesbold/nancy1':[92],
  'charlesbold/grandsonCastle':[92],
  'charlesbold/moratStorm':[108],
  'charlesbold/morat':[60,3],
  'charlesbold/nancy2':[106],
  'charlesbold/nancy5':[92],
  'jagiello/trakai82':[110],
  'jagiello/wilkenberg':[104],
  'jagiello/grodno':[99],
  'jagiello/opole':[84],
  'jagiello/bydgoszcz':[92],
  'jagiello/dabrowno':[96],
  'jagiello/grunwald':[84],
  'jagiello/malbork':[92],
  'jagiello/radzyn':[108],
  'jagiello/nidzica':[108],
  'jagiello/heilsberg':[109],
  'jagiello/holland':[117],
  'jagiello/bischofswerder':[126],
  'jagiello/brodnica':[117],
  'jagiello/drweca':[104],
  'jagiello/golub':[108],
  'jagiello/kowalewo':[98],
  'askia/borgu':[92],
  'askia/kilanbut':[104],
  'askia/agadez':[84],
  'jaume/cervello':[232],
  'jaume/montcada':[232],
  'jaume/peniscola':[177,3],
  'jaume/ahones':[121],
  'jaume/ponsano':[177,3],
  'jaume/cellas':[151,6],
  'jaume/albelda':[143],
  'jaume/linyola':[126],
  'jaume/balaguer':[117],
  'jaume/santaponsa':[117],
  'jaume/portopi':[117],
  'jaume/mallorca':[92],
  'jaume/russafa':[92],
  'jaume/boatella':[108],
  'jaume/rugat':[86],
  'jaume/brigola':[108],
  'jaume/calabuig':[96],
  'davit/ertsukhi':[84],
  'davit/agarani':[76],
  'davit/avchala':[92],
  'davit/botora':[92],
  'davit/ashorni':[117],
  'davit/sevgel':[126],
  'davit/barda':[108],
  'davit/didgori':[108],
  'davit/tbilisi':[101,3],
  'davit/shamakhi':[117],
  'davit/shaburan':[92],
  'davit/oltisi':[76],
};
// 출처는 사건의 단서다. 부대별 행동과 수치는 게임의 각색이다.
const moments={
  'charlesbold/moret':{
    title:'포도 덩굴에 걸린 말굽',source:['코민 『회고록』 1권 42~43쪽 · 센강 도하','https://archive.org/details/memoirsphilipde01scobgoog'],
    text:'말들이 비탈을 오르다 포도나무 사이에서 머리를 돌린다. 앞줄이 멈추자 뒷줄까지 엉켜 버렸다. 강을 건넌 샤를의 궁수들이 숨을 고를 틈이 생긴다.',
    detail:'가파른 포도밭에 막힌 적 기병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1','cavalry-2']}
  },
  'jagiello/grunwald':{
    title:'두 번의 포성',source:['『1410년 분쟁의 연대기』 25쪽 · 그룬발트','https://archive.org/details/cronicaconflictu00celi'],
    text:'첫 포성이 들판을 울린다. 두 번째 굉음에 말이 몸을 떤다. 연기 너머를 살피던 기사단 포수가 눈을 비볐다. 저쪽 깃발들은 여전히 같은 간격으로 다가오고 있다.',
    detail:'두 차례 사격으로도 전열을 흐트러뜨리지 못한 적 포병의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['cannon-1'],rate:0.9}
  },
  'askia/borgu':{
    title:'아들들이 만든 원',source:['『타리크 알파타시』 6장 171쪽 · 보르구 패전 전승','https://archive.org/details/FattashAll/page/n171/mode/2up'],
    text:'뒤에 서라는 아버지의 손짓에도 아들들은 오히려 고삐를 당겨 왕을 에워쌌다. 말머리가 한쪽으로 향한다. 포위망이 닫히기 전에 온 힘을 모아 한 곳을 뚫을 참이다.',
    detail:'돌파를 막으려다 대열이 흐트러진 적 기병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['cavalry-1','cavalry-2'],rate:0.9}
  },
  'jaume/portopi':{
    title:'물러나는 깃발',source:['하이메 1세 『행적의 책』 포스터 영역 1권 132~134쪽 · 포르토피','https://archive.org/details/chronicleofjames01jame'],
    text:'돌팔매가 쏟아지자 누뇨의 깃발이 비탈을 내려온다. 왕은 하스페르트의 기병을 이끌고 그 자리를 향해 올라간다. 돌을 주우려 허리를 굽히던 이들이 일제히 고개를 든다.',
    detail:'기병을 피해 흩어진 적 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'davit/khunan':{
    title:'눈 속에 낸 길',source:['『조지아사』 브로세 역 1부 365쪽 · 후난 원정','https://archive.org/details/histoiredelagor01fgoog'],
    text:'눈을 파낸 자리에 말 한 필이 겨우 지나갈 길이 생긴다. 고갯마루에 도착한 앞사람이 뒤를 향해 손짓한다. 건너편에서는 아직도 겨울이 길을 막아 주리라 믿고 있다.',
    detail:'고개 너머에서 갑자기 나타난 군대에 놀란 적 궁기병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['horsearcher-1','horsearcher-2'],rate:0.9}
  }
};
const books=new Set(['charlesbold','jagiello','askia','jaume','davit']);
const archives=new Set(['charlesbold/charmes','jagiello/wielun','askia/air','askia/zara','askia/katsina','askia/leka','davit/zeda','davit/gishi','davit/lore','davit/qabala','davit/gulistan','davit/dmanisi','davit/gagi','davit/bigrit']);

export function history45FifthField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
