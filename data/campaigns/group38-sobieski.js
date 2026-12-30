import { prepareMissions } from './group24-missions.js';

// 같은 전역 안에서도 엄폐물과 전위가 접근하는 길을 바꾼다. 앞 두 숫자는 선봉대의 칸이다.
const fields={
  soZborow:[6,3,[4,3],[6,6]],soZwaniec:[6,4,[4,3],[5,4],[5,5]],
  soOchmatow:[7,4,[5,3],[7,3]],soZarnow:[7,2,[5,4],[6,6]],
  soWojnicz:[7,5,[6,4],[6,2]],soGolab:[7,6,[4,4],[4,6]],
  soWarka:[6,3,[6,4],[4,5]],soOstrow:[8,4,[5,6],[6,3],[7,3]],
  soSztum:[7,3,[4,2],[4,4],[5,5]],soDzierzgon:[7,5,[6,3],[6,5],[6,6]],
  soLubar:[6,4,[5,4],[7,6]],soCudnow:[7,3,[5,2],[7,6]],
  soBoryspol:[7,5,[4,3],[5,2],[5,6]],soRomny:[6,6,[3,3],[5,5]],
  soPryluky:[8,5,[5,2],[5,6]],soHlukhiv:[6,3,[4,4],[6,2],[6,6]],
  soSosnytsia:[6,5,[6,4],[5,5]],soKopys:[6,2,[4,2],[4,5],[4,6]],
  soNovgorod:[6,4,[5,3],[5,4],[5,6]],soMatwy:[6,3,[5,3],[6,4],[4,5]],
  soKrasno:[6,6,[5,2],[6,4],[7,6]],soNarol:[7,3,[4,3],[5,6],[6,5]],
  soHoryniec:[7,6,[4,5],[5,3],[6,3]],soProbe:[6,2,[7,2],[5,3],[4,5]],
  soRamp:[7,4,[4,4],[4,6],[6,4]],soJanow:[6,3,[5,3],[6,4],[6,5]],
  soVienna:[8,4,[4,5],[5,6],[7,3]],soRoman:[7,4,[5,4],[4,3],[4,6]]
};
const enemies={
  soZwaniec:'kozak',soOchmatow:'muscovy',soGolab:'poland',soOstrow:'hungary',
  soMatwy:'poland',soNovgorod:'kozak'
};

export function prepareCampaign(steps){
  prepareMissions(steps,(id,{map})=>{
    const [x,y,...tiles]=fields[id];
    const raid=['soKrasno','soNarol','soHoryniec','soJanow','soRoman'].includes(id);
    return {
      name:'얀 소비에스키',foe:enemies[id],tiles,
      // 마레크는 즈바라시 성에 고립돼 있었다.
      omit:id==='soZborow'?['marekSO']:[],
      deploy(line,names,rows){
        names.musket='총병';names.horsearcher='기마궁수';
        if(map==='river')rows[5]=rows[5].slice(0,6)+'.'+rows[5].slice(7);
        line[1].splice(1,2,x,y);
        line[2][0]=line[5][0]=raid?'horsearcher':'musket';
        if(raid||map==='plain'||map==='river')line[0][0]=line[1][0]='cavalry';
        if(raid)line[4][0]='cavalry';
        if(id==='soSosnytsia')line[4][1]=5;
        if(id==='soMatwy')line[3][0]='cavalry';
      }
    };
  });
  // 고웡프에서는 소비에스키가 스웨덴 왕의 편이었다. 내전 양편도 명칭을 구분한다.
  steps.find(s=>s.id==='soGolab').battle.sideNames.rzecz='스웨덴 왕 측 폴란드 기병';
  steps.find(s=>s.id==='soMatwy').battle.sideNames.rzecz='폴란드 왕당군';
}
