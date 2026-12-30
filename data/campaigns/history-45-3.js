import { reviseFormation } from './revise-formation.js';

// 수치는 추천 편성의 연속 전투 결과를 토대로 미리 정한다.
const settings={
  'samudragupta/ahichhatra':[84],
  'samudragupta/kaurala':[117],
  'samudragupta/eranda':[104],
  'samudragupta/palakka':[68,3],
  'samudragupta/matila':[92],
  'samudragupta/susunia':[114],
  'ezana/kemalke':[117],
  'henriIV/mirande':[205],
  'henriIV/beaumont':[126],
  'henriIV/masVerdun':[143],
  'henriIV/marmande':[117],
  'henriIV/cahors':[60],
  'henriIV/montdemarsan':[112],
  'henriIV/fontenay':[92],
  'henriIV/pontoise':[80],
  'henriIV/meulan':[96],
  'henriIV/ivry':[92],
  'henriIV/chartres':[92],
  'henriIV/noyon':[88],
  'henriIV/aumale':[88,3],
  'henriIV/bures':[152],
  'henriIV/yvetot':[117],
  'henriIV/epernay':[111],
  'henriIV/dreux':[128],
  'henriIV/fontaine':[109],
  'henriIV/lafere':[108],
  'henriIV/amiens':[92],
  'henriIV/charbonnieres':[92],
  'seleukos/babylon':[103],
  'seleukos/media':[108],
  'seleukos/dawn':[108],
  'seleukos/indus':[102],
  'seleukos/shieldBearer':[112],
  'seleukos/kilikia':[100,3],
  'seleukos/kyrrhestike':[96],
  'seleukos/koroupedion':[92],
  'kultegin/koshu':[104],
  'kultegin/az':[104],
  'kultegin/izgil':[68],
  'kultegin/bo':[91],
  'kultegin/chush':[102],
  'kultegin/ezginti':[108],
  'kultegin/amga':[68,3],
};
// 출처는 사건의 단서다. 부대별 행동과 수치는 게임의 각색이다.
const moments={
  'samudragupta/ahichhatra':{
    title:'제 팔의 힘으로',source:['하리셰나의 알라하바드 기둥비 13~14행 · 플리트 영역 12~13쪽','https://archive.org/stream/in.ernet.dli.2015.180677/2015.180677.Corpus-Inscriptionum-Indicarum--Vol-3_djvu.txt'],
    text:'두 깃발을 잇던 보병들 사이로 왕의 활에서 날아간 화살이 꽂힌다. 선두에 선 병사가 방패를 치켜들자 뒤따르던 병사들도 일제히 발을 멈춘다.',
    detail:'깃발에서 떨어진 적 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'ezana/kemalke':{
    title:'여울을 건넌 발자국',source:['에자나의 노바 원정 비문 RIÉ 189, 8~9·15~16행 · 버지 영역 11번','https://archive.org/stream/in.ernet.dli.2015.499166/2015.499166.history-of_djvu.txt'],
    text:'노바의 궁수들은 건너편에서 나룻배를 찾고 있었다. 활을 멘 병사 한 명이 문득 발밑을 본다. 여울에서부터 젖은 발자국이 곧장 이쪽으로 이어졌다.',
    detail:'상륙 지점을 놓친 적 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'henriIV/arques':{
    title:'안개 속의 참호',source:['윌러트 『나바라의 앙리와 위그노』 199~200쪽 · 아르크의 아침','https://archive.org/details/henryofnavarrehu00will/page/198/mode/2up'],
    text:'성의 포수들은 짙은 안개에 가려 포구를 어느 쪽으로 돌릴지 모른다. 안개를 타고 다가오던 동맹군 총병들도 화승을 감싼 손에 힘을 준다. 바로 앞에서 들린 기척은 누구의 것일까?',
    detail:'참호 앞에서 사격을 망설인 적 총병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['musket-1','musket-2']}
  },
  'seleukos/ipsos':{
    title:'기병이 떠난 자리',source:['플루타르코스 『데메트리오스전』 29장 · 입소스','https://www.gutenberg.org/ebooks/674'],
    text:'먼지가 들판 끝으로 길게 뻗는다. 데메트리오스가 적을 뒤쫓느라 아군 보병에게서 멀어지고 있다. 기병이 지키던 쪽의 창끝들이 허공을 가르며 방향을 바꾼다.',
    detail:'측면을 지킬 기병을 잃은 적 창병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['spear-1','spear-2'],rate:0.9}
  },
  'kultegin/mingsha':{
    title:'잿빛 말을 탄 기수',source:['퀼 테긴 비문 동면 33~34행 · 로스 영역','https://archive.org/stream/orkhoninscriptions/Orkhon%20inscriptions_djvu.txt'],
    text:'화살이 갑옷에 맞고 튀어 나간다. 잿빛 말 위에 몸을 낮췄던 기수가 고삐를 당긴다. 쇠뇌에 다음 살을 걸던 병사들이 눈앞에 다가온 말발굽을 보고 뒤로 엉켜 넘어졌다.',
    detail:'돌격에 놀란 적 쇠뇌병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  }
};
const books=new Set(['samudragupta','ezana','henriIV','seleukos','kultegin']);
const archives=new Set(['samudragupta/atavika','seleukos/baktria','seleukos/sardeis','kultegin/bayirku']);

export function history45ThirdField(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
