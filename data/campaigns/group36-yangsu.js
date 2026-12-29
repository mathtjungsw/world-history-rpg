import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'양소',
    ...(id==='ysWater' && {omit:['laihuer']}),
    deploy(line,names,rows){
      if(id==='ysQiting'){
        // 기정의 물가. 서쪽에 배를 대고 두 비탈 사이의 좁은 땅을 지킨다.
        rows[1]='mm..mm..mmmmm'; rows[2]='...ff.m....mm';
        rows[5]='...f...m.....'; rows[6]='.......ff..mm';
        rows[7]='rrr...mmm..mm'; rows[8]='rrrrrrr...mmm';
        line[3][0]='spear'; line[7][0]='infantry';
      }else if(id==='ysWater'){
        // 절강 본대의 봉쇄선. 강 건너에 따로 상륙한 내호아는 후속전에서 합류한다.
        rows[1]='....ffff...ss'; rows[2]='sssssssssssss';
        rows[4]='sssssswwsssss'; rows[5]='ssssssswwssss';
        rows[6]='sssssssssssss'; rows[7]='sss...ff....s';
        names.nuseon='누선'; names.kwaeseon='쾌선';
        for(const vessel of line)vessel[0]=vessel[0]==='atake'?'nuseon':'kwaeseon';
      }
    }
  }));
}
