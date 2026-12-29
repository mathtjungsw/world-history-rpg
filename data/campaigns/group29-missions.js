import { prepareMissions as buildFields } from './group24-missions.js';
export { mission } from './group24-missions.js';

const leaders={hanxin:'한신',gwanggaeto:'광개토대왕',gimyusin:'김유신',gyebaek:'계백'};
const omit={
  hxQiSouth:['guanying','caocan','kuaitong'], hxWeiLure:['kuaitong','fukuan'],
  hxJingGate:['guanying'],hxXiangguo:['guanying'],hxZhaoReinforce:['guanying'],
  kyDaeryang:['gimchunchu'],kyDureung:['wonhyo'],kyImjon:['wonhyo'],
  gbRider:['heungsu'],
};
// 성문 두 곳과 여울을 비워 두고 매복하는 산길, 성 밖 엄호선과 돌격로를 따로 잡는다.
const cover={
  hxQuyang:[[4,2],[6,5],[7,6]],hxJingGate:[[3,3],[5,5],[8,3]],hxXiangguo:[[4,4],[6,5],[9,5]],
  hxZhaoReinforce:[[3,2],[6,3],[7,4]],hxWeiLure:[[5,3],[8,4],[9,5]],hxGaixiaFront:[[5,6],[7,5],[9,2]],hxQiSouth:[[4,3],[5,4],[8,6]],
  ggYeongpal:[[3,3],[5,2],[6,5]],ggGucheon:[[4,5],[5,6],[7,5]],ggSortie:[[3,5],[5,3],[6,2],[7,4]],
  kySeongyeol:[[3,2],[4,3],[6,4]],kyDonghwa:[[3,3],[6,5],[7,6]],kyYogeo:[[4,4],[7,3],[8,3]],
  kyDaeryang:[[4,3],[5,3],[6,6]],kySeokto:[[4,4],[5,6],[7,2]],kyHwangLine:[[3,4],[5,6],[6,3]],
  kyOngFence:[[4,2],[7,2],[7,4]],kyPyoTurn:[[5,4],[8,6],[9,2]],kyDureung:[[3,4],[6,2],[7,3]],
  kyImjon:[[4,4],[5,2],[6,5]],gbRider:[[3,2],[3,6],[7,5],[9,3]]
};
export function prepareMissions(steps) {
  buildFields(steps,(id,plan,base)=>({
    name:leaders[base.focus],tiles:cover[id],omit:omit[id],foe:id==='hxQiSouth'?'chu':undefined,
    deploy(line,names,rows){
      if(['hxQuyang','hxXiangguo','hxGaixiaFront','ggSortie','kyYogeo','kyPyoTurn'].includes(id))line[0][0]='cavalry';
      if(['ggGucheon','kyImjon','kyOngFence','hxZhaoReinforce'].includes(id))line[0][0]='archer';
      if(['hxWeiLure','kySeongyeol','kyDaeryang','ggYeongpal'].includes(id))line[0][2]=3;
      if(['hxXiangguo','kyDureung','kyDonghwa','ggGucheon'].includes(id))line[0][2]=5;
      if(id==='gbRider')line[0]=['gwanchang',9,4,2,'advance'];
    }
  }));
}
