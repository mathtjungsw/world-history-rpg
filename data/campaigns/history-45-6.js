import { reviseFormation } from './revise-formation.js';

// 수치는 추천 편성의 연속 전투 결과를 토대로 미리 정한다.
const settings={
  'alooma/sansana':[121],
  'alooma/mamuka':[209],
  'alooma/amsaka':[103],
  'alooma/majia':[117],
  'alooma/bitukur':[92],
  'alooma/dankir':[112],
  'alooma/mawa':[60],
  'alooma/agham':[88],
  'alooma/bani':[96],
  'alooma/ngajim':[92],
  'alooma/sabal':[84],
  'alooma/tusu':[84],
  'alooma/aghafi':[88],
  'alooma/sima':[92],
  'alooma/kewal':[92],
  'alooma/delih':[89],
  'alooma/gharkuwa':[84],
  'alooma/milimilih':[75,3],
  'alooma/kenaniyya':[102],
  'kaloyan/breach':[96],
  'afonso/sixty':[90],
  'afonso/sails':[234,3],
  'afonso/tide':[240,3],
  'afonso/alcacer':[108],
  'afonso/tui':[88],
  'afonso/badajoz':[92],
  'ranjit/jassarwal':[183,3],
  'ranjit/dilawar':[205],
  'ranjit/gujratFirst':[223],
  'ranjit/akalgarh':[117],
  'ranjit/gujrat':[108],
  'ranjit/sujanpur':[183,6],
  'ranjit/bandFort':[190,6],
  'ranjit/chiniot':[135],
  'ranjit/kasur':[114],
  'ranjit/amritsar':[135],
  'ranjit/kasurAgain':[228,3],
  'ranjit/jhang':[126],
  'ranjit/doladhi':[135,9],
  'ranjit/mansurpur':[156],
  'ranjit/dipalpur':[167,9],
  'ranjit/multanTown':[190,9],
  'ranjit/naraingarh':[126],
  'ranjit/sialkot':[202,9],
  'ranjit/kangra':[110],
  'ranjit/sahiwal':[121],
  'ranjit/multan':[117],
  'ranjit/daska':[139],
  'ranjit/rajauri':[135],
  'ranjit/tosha':[152],
  'ranjit/mankera':[108],
  'ranjit/naushera':[117],
  'bela/luck':[108],
  'bela/dniester':[108],
  'bela/jaroslav':[92],
  'bela/hoflein':[190,3],
  'bela/mohi':[117],
  'bela/sopron':[84],
  'bela/vidin':[96],
};
// 출처는 사건의 단서다. 부대별 행동과 수치는 게임의 각색이다.
const moments={
  'alooma/milimilih':{
    title:'왕을 스쳐 간 사람들',source:['이맘 아흐마드 『카넴 원정기』 레드하우스 영역 100쪽 · 밀리밀리흐','https://archive.org/details/jstor-25228715'],
    text:'먼지를 뒤집어쓴 병사 몇이 왕 곁을 스쳐 달아난다. 그 뒤를 쫓던 창잡이들의 간격이 벌어졌다. 바로 그 틈을 향해 보르누 기병의 말머리가 돌아간다.',
    detail:'역습을 맞은 적 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  },
  'kaloyan/didymo':{
    title:'열여섯 번째 투석기',source:['빌라르두앵 『콘스탄티노폴리스 정복기』 마셜스 영역 · 데모티카 포위','https://www.gutenberg.org/ebooks/6032'],
    text:'성 위의 궁수가 손가락을 접어 가며 투석기를 센다. 열다섯, 열여섯. 마지막 한 대를 세는 사이 맞은편에서 먼저 날아온 돌이 흉벽을 때렸다. 활을 당길 틈이 없다.',
    detail:'돌을 피해 몸을 숨긴 적 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'afonso/lisboa':{
    title:'성벽 아래 번지는 불길',source:['아르눌푸스가 밀로 주교에게 보낸 편지 · 『포르투갈 옛 문서집』 3분책 406~407쪽','https://archive.org/details/portugaliae-monumenta-historica-scriptores-vol-1-fasc-3_202407'],
    text:'한밤중에 성벽 아래 굴을 받치던 나무에 불이 붙었다. 돌이 무너져 내리자 수비대가 비탈 위에 창을 세운다. 그때 반대편에서 나무 탑이 다가온다는 외침이 들린다.',
    detail:'두 곳에 나뉘어 맞서야 하는 적 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  },
  'ranjit/mankera':{
    title:'모래 아래 첫 물',source:['프린셉 『펀자브 시크 세력의 기원』 1834년판 130쪽 · 만케라 포위','https://archive.org/details/originofsikhpowe00prinuoft'],
    text:'밤새 파낸 모래가 우물 옆에 산처럼 쌓였다. 두레박을 끌어 올리는 줄이 처음으로 팽팽해진다. 목마른 포위군이 떠날 날만 세던 성안에서 물을 나르는 행렬이 보인다.',
    detail:'우물로 향하던 적 기병 두 부대가 진로를 다시 잡느라 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1','cavalry-2']}
  },
  'bela/mohi':{
    title:'다리에서 밀려난 선발대',source:['파울레르 『아르파드 왕조 시대 헝가리사』 2권 160~161쪽 · 모히 전투','https://archive.org/details/magyarnemzettr02paul'],
    text:'새벽빛에 다리 위의 부러진 창들이 드러난다. 한밤중에 콜로만과 우그린이 이곳에서 적 선발대를 밀어냈다. 맞은편 강둑에서는 흩어졌던 기병들이 다시 말고삐를 챙긴다.',
    detail:'밤사이 다리에서 밀려난 적 기병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['cavalry-1','cavalry-2']}
  }
};
const books=new Set(['alooma','kaloyan','afonso','ranjit','bela']);
const archives=new Set(['alooma/ahanama','alooma/kerawa','alooma/kusuri','alooma/kirsila','alooma/ikrima','kaloyan/relief','afonso/moura','bela/rakos','bela/lajta','bela/morva']);

export function history45SixthField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
