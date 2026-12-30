import { prepareMissions } from './group24-missions.js';

// 군대의 행로를 바탕으로 만든 전술 지도다. 이 지역에 없던 기병은 쓰지 않는다.
const terrain={
  izTepano:[[4,3],[6,4],[7,5]],izToltitlan:[[5,2],[6,3],[6,6]],
  izCuauhtitlan:[[5,4],[6,6],[3,5]],izXaltocan:[[4,4],[5,5],[7,3]],
  izTexcoco:[[6,3],[7,5],[5,6]],izCoatlichan:[[3,2],[5,5],[6,6]],
  izSecond:[[6,2],[4,4],[7,4]],izAcolman:[[5,4],[6,6],[7,4]],
  izNortheast:[[4,6],[7,4],[5,4]]
};

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'이츠코아틀',tiles:terrain[id],
    deploy(line,names,r){
      line[3][0]='spear';
      line[7][0]='infantry';
      if(id==='izTepano'){r[1]='..fff..c..ff.';r[6]='...rr.....rr.';line[4][0]='archer';}
      if(id==='izToltitlan'){r[2]='....fff..ff..';r[7]='...rrr...rrrr';line[3][1]=6;}
      if(id==='izCuauhtitlan'){r[1]='.ff..rrr..ff.';r[7]='ff.....rrr...';line[4][1]=5;line[0][0]='spear';}
      if(id==='izXaltocan'){r[1]='.rrrr..rrrrr.';r[6]='....rrr....rr';r[8]='.rrrr....rrr.';line[4][1]=8;line[1][0]='archer';}
      if(id==='izTexcoco'){r[1]='..rr....c..cc';r[7]='...rr...c....';line[4][0]='spear';}
      if(id==='izCoatlichan'){r[1]='.fffff..rrr..';r[7]='...fff...ff..';line[0][0]='archer';}
      if(id==='izSecond'){r[2]='....m.....fmm';r[6]='...f..ff....m';line[5][1]=9;}
      if(id==='izAcolman'){r[1]='mmm...f.c..mm';r[7]='..f...f.c..ff';line[7][0]='spear';}
      if(id==='izNortheast'){r[1]='..mm....mm...';r[7]='...ff....mmmm';line[4][1]=7;}
    }
  }));
}
