import { prepareMissions } from './group24-missions.js';

// 카르하이의 두 시기와 니시비스 재포위. 두 포위군을 직접 오간 순서와 성문의 위치는 각색이다.
export function prepareFrontier(steps){
  prepareMissions(steps,id=>({
    name:'샤푸르',foe:'rome',
    deploy(line,names,rows){
      if(id==='shHarran'){
        rows[0]='mm......c....';
        rows[1]='mmm.....c...m';
        rows[2]='....f..fc....';
        rows[7]='.....ff.c....';
        rows[8]='mm......c...m';
        line[2][1]=11;
        line[5][0]='spear';
      }
      if(id==='shNisibis'){
        rows[0]='rrr.....c....';
        rows[1]='..rrr...c....';
        rows[2]='....rr..c....';
        rows[4]='...m..m.c...m';
        rows[7]='..f.....c....';
        rows[8]='...ff...c...m';
        line[4][0]='archer';
      }
      if(id==='shCarrhae'){
        rows[0]='mm..mm...mm..';
        rows[1]='..ff...f.....';
        rows[4]='....ff...f...';
        rows[7]='mm.....ff....';
        rows[8]='mmm.......mmm';
        line[1][0]='cavalry';
        line[4][0]='cavalry';
      }
    }
  }));
}
