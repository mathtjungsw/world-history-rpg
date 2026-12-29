import { rampart } from './group4-fields.js';

// 기록의 순서와 별개로 2턴에 일어나도록 구성했다. 수치와 대상 부대는 각색이다.
const moments={
  ykPath:['골짜기에서 온 구원군',['고려사 권96 · 윤관전','https://db.history.go.kr/id/kr_096r_0010_0030_0060'],
    '척준경이 포위를 뚫고 들어간 뒤 최홍정과 이관진 등이 골짜기를 따라 군사들을 이끌고 왔다.',
    '윤관을 포위하던 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 남은 턴까지 윤관을 지키세요.',
    {type:'weaken',units:['spear-1'],rate:.8}],
  nrSarai:['엇갈린 전투 코끼리',['테르빌 · 농사라이 전투 기록 비교와 재구성','https://thesiamsociety.org/wp-content/uploads/2013/04/JSS_101_0c_Terwiel_WhatHappenedAtNongSaraiComparingIndigenousAndEuropeanSources.pdf#page=14'],
    '버마군의 코끼리가 같은 편 왕세자의 코끼리를 들이받았다는 설명이 있다. 아유타야와 버마 쪽 기록이 엇갈리는 대목을 연구자가 재구성한 장면이다.',
    '적 코끼리 부대가 한 차례 행동하지 못해요. 그 사이에 지휘대와 선봉대를 노려 보세요.',
    {type:'confuse',units:['elephant-1']}],
  lbXun:['백 보 앞에서 돌아선 군사들',['삼국지 권7 여포전 주석 · 구주춘추','https://zh.wikisource.org/wiki/三國志/卷07'],
    '여포가 장훈의 진영에서 백 보 떨어진 곳까지 이르자 한섬과 양봉의 군사도 일제히 장훈 쪽을 공격했다.',
    '양쪽에서 공격받은 적 선봉대가 최대 병력의 20%를 잃어요. 이 효과만으로 부대가 퇴각하지는 않아요.',
    {type:'hurt',unit:'spear-1',rate:.2}]
};

const terrain={
  ykWinter:['mm......mmmm','..f....ccccc','...f...c....','....f.......','.......c....','...f........','.......c....','..f...fccccc','f...fff..mmm'],
  ykStone:['mmmmm.mmmmmm','mmm....ccccc','..mm...c....','....f.......','.......c....','............','.f...m.c....','..f.mmmccccc','m..mmmmmmmmm'],
  ykPath:['mmm....mmmmm','mm...f..mmmm','...fm....fmm','...m.....f.m','....f..f....','...ff.....ff','..f..m....ff','m..mmm.f..mm','mmmmmm...mmm'],
  ykGate:['cccc..f...ff','...c....fff.','...c....f..f','......f.....','...c........','............','...c.f......','cccc...fff..','ff...ff...ff'],
  nrJantu:['ffff..ssss..','ff..sssssss.','..ssssssssss','ssssssssssss','ssssssssssss','ssssssssssss','ssssssssssss','..ssssssss..','f..sssss..ff'],
  nrCapital:['..rrr...ff..','...rrr...ff.','...rr....ff.','...bb.......','...rr.......','...bb.......','...rr..f....','..rrr..ff...','.rrr...f....'],
  nrSarai:['fff...ff....','ff....ff..f.','.....f.....f','............','............','....f.......','..fff.....ff','..ff....ffff','...f..ffffff'],
  lbStreet:['cccc...ccccc','...c...c....','.......c....','............','...c...c....','............','...c........','...c...c....','cccc...ccccc'],
  lbXun:['..ff..ffff..','..f.....ff..','...f........','............','...ff.......','...f........','......f...f.','rrr...rrr...','rrrrrrrrrrrr'],
  lbNight:['mmmm...fff..','mm....ff..ff','m...fff.....','....f.......','.......f....','....f.......','...fff....ff','ff..f....ff.','fff....fff..']
};

export function fifteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['yungwan','naresuan','lvbu'].includes(book)||id==='lbHao')return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c'))){
    const siege=rampart(rows,id==='ykGate'?3:7);
    if(id==='lbStreet')siege.passages=[
      {name:'서북 골목',cells:[[3,2]]},{name:'서쪽 큰길',cells:[[3,3]]},{name:'서남 골목',cells:[[3,5]]},
      {name:'동북 골목',cells:[[7,3]]},{name:'동쪽 큰길',cells:[[7,5]]},{name:'동남 골목',cells:[[7,6]]}
    ];
    data={...data,siege};
  }
  if(['lbNight','nrClimb'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
