import { prepareMissions as buildFields } from './group24-missions.js';
export { mission } from './group24-missions.js';

const leaders={bolivar:'시몬 볼리바르',suleiman:'술레이만',belisarius:'벨리사리우스'};
const beforeRibas=['ribas','briceno'];
const reliefRome=['cononI','antoninaB','bessasB','procopiusC','martinusB','valerianB'];
const ridge=['ennesI','peranius','antoninaB'];
const omit={
  bvValencia:beforeRibas,bvCabello:beforeRibas,bvGuamal:['briceno'],bvBanco:['briceno'],bvTamalameque:['briceno'],bvBogota:['marino'],
  blPortus:reliefRome,blRescue:reliefRome,blRidge:ridge,blAuxEast:ridge,
  sgMines:['baliBey','behramP']
};
// 주공 방향을 바꿔도 성문 두 곳과 여울을 비운다. 나무는 엄폐물이며 숲으로 통행할 수 있다.
const cover={
  bvValencia:[[3,4],[4,6],[5,2]],bvCabello:[[6,3],[4,2],[7,6]],
  bvGuamal:[[4,5],[8,3],[9,2]],bvBanco:[[5,3],[6,5],[8,6]],bvTamalameque:[[4,6],[5,3],[7,4]],
  bvAguada:[[4,4],[6,2],[9,3]],bvSolano:[[4,3],[6,5],[7,2]],bvBarquisimeto:[[5,3],[6,6],[7,5]],
  bvAragua:[[3,3],[5,5],[9,3]],bvBogota:[[4,2],[4,5],[6,4],[7,6]],
  bvCarupano:[[4,3],[5,5],[7,6]],bvAguacates:[[4,3],[5,6],[7,2]],bvClarines:[[3,5],[6,2],[7,4]],
  bvBarcelona:[[3,6],[4,3],[7,4]],bvAngostura:[[4,2],[6,3],[10,6]],
  bvSombrero:[[4,3],[5,6],[8,4]],bvOrtiz:[[5,4],[7,3],[8,5]],bvGamarra:[[3,2],[6,3],[9,5]],
  sgRhodes:[[4,4],[5,6],[7,2]],sgScots:[[4,3],[6,2],[9,5]],sgBreach:[[4,2],[6,4],[7,6]],
  sgStuben:[[5,4],[6,2],[7,5]],sgCloth:[[3,5],[6,4],[7,2]],sgMines:[[4,6],[5,3],[6,2]],
  sgSiklos:[[3,4],[6,3],[7,5]],sgSziget:[[5,5],[6,3],[9,3]],
  blSecondRaid:[[3,3],[5,5],[9,2]],blDaraDusk:[[4,4],[6,2],[7,6]],blQuiver:[[4,4],[7,2],[7,5]],
  blFiveHundred:[[4,6],[5,4],[9,3]],blFlaminia:[[3,4],[5,5],[7,6]],blRidge:[[4,3],[6,5],[9,4]],
  blAuxEast:[[4,2],[5,6],[6,4]],blPortus:[[5,2],[6,5],[7,4]],blRescue:[[4,4],[6,6],[7,5]]
};
export function prepareMissions(steps) {
  buildFields(steps,(id,plan,base)=>({
    name:leaders[base.focus],tiles:cover[id],omit:omit[id],
    deploy(line,names){
      if(base.focus==='bolivar'){
        names.musket='소총병';
        names.cannon='포병';
        for(const row of line){
          if(row[0]==='spear'||row[0]==='archer')row[0]='musket';
        }
        if(['bvSolano','bvValencia','bvBogota','bvAragua','bvCabello'].includes(id))line[2][0]='cannon';
        if(['bvOrtiz','bvGamarra','bvSombrero','bvAguacates'].includes(id))line[0][0]='cavalry';
      }else if(base.focus==='suleiman'){
        names.musket='총병';
        for(const row of line)if(row[0]==='archer')row[0]='musket';
        if(['sgMines','sgSiklos','sgBreach'].includes(id))line[0][0]='spear';
      }else if(['blDaraDusk','blSecondRaid','blQuiver','blFiveHundred','blPortus','blRescue'].includes(id)){
        line[0][0]='cavalry';
        if(id==='blSecondRaid'||id==='blDaraDusk'){
          names.horsearcher='궁기병';
          line[2][0]='horsearcher';
        }
      }
      if(['bvGuamal','bvSolano','bvClarines','sgStuben','sgCloth','blRidge','blQuiver','blPortus'].includes(id))line[0][2]=3;
      if(['bvBanco','bvAragua','bvBogota','sgSiklos','sgBreach','blAuxEast','blFiveHundred'].includes(id))line[0][2]=5;
    }
  }));
  // 로마 성 밖에서 출격을 지휘한 두 장수를 추천 명단 앞으로 옮긴다.
  const sortie=steps.find(s=>s.id==='blFiveHundred');
  if(sortie){
    const {choose,level}=sortie.battle.muster;
    choose.splice(0,2,{officer:'martinusB',level},{officer:'valerianB',level});
  }
}
