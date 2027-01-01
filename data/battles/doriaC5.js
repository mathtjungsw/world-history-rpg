import { fight } from './gyeonhwon/kit.js';
import { fields as opposite } from './hayreddinC5.js';
import { officers } from '../officers.js';
import { beat, come } from './army.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/doria-sources.js';

const hero='doriaC5';
const order=guideBy(hero);
const deckhands='lucaAD cordAD pikeAD shotAD surgeonAD';
const fleet=deckhands+' pilotAD';
const west=[[1,4],[1,6],[2,3],[2,7],[0,5]];
const south=[[5,8],[9,8],[6,9],[8,9],[7,10]];
const east=[[12,3],[12,5],[10,4],[11,6],[11,2]];
const start={west:[2,5,west],south:[7,8,south],east:[11,4,east]};
const hold=turns=>({hold:turns});
const reach=(to,...cells)=>({to,reach:cells});
const post=(turn,id,text)=>[turn,[come(id)],adapted(hero,text)];

// 구조 지점에서 행동을 마치면 예인줄이 걸린다. 프레베자에서는 코로니의 선택을 다시 묻는다.
function tow(id,x,y,name,to,cells,words) {
  return {
    win:reach(to,...cells),
    pickups:[{id,x,y,by:hero,label:'범선 구출',text:name+' · 도리아가 이 칸에서 행동을 마치면 예인줄을 겁니다.',talk:[adapted(null,words)]}],
    route:{kind:'rescue',label:'구출',unit:hero,leader:'도리아',
      brief:'도리아의 기함으로 '+name+' 칸에서 행동을 마쳐 줄을 건 뒤, '+to+' 칸까지 호위하세요.',
      stages:[
        {name,action:'구출',cells:[[x,y]],hold:0},
        {name:to,action:'호위',cells,hold:0},
      ]},
  };
}

// 노를 젓는 포격선과 가벼운 군선에는 기존 누선·쾌선의 이동과 사거리를 적용한다.
// 육지의 포대는 배에 올리지 않는다. 인원·배치·수심과 바람의 효과는 게임용 각색이다.
function battle(title,ref,context,sight,command,map,side,name,foe,options={}) {
  const {from='west',early=false,sea=false,allies=[],turns=[],win=foe[0][0],...more}=options;
  const [x,y,spots]=start[from];
  const me=[[hero,x,y],...allies];
  const targets=typeof win==='string' && win.includes(' ') ? win.split(' ') : null;
  const data=fight(title,side,map,{
    mine:'kaiser',name,us:sea?'도리아 함대':'도리아 부대',me,foe,spots,win:targets?foe[0][0]:win,
    choose:early?deckhands:fleet,size:[4,5],
    names:{musket:name+' 총병',cannon:name+' 포대',nuseon:name+' 포격선',kwaeseon:name+' 경비선'},
    turns:[[1,[],commentary(ref[0],null,context),adapted(null,sight),order(command)],...turns],
    ...more,
  });
  if(targets){
    const labels=targets.map(id=>{
      const u=data.units.find(o=>(o.id??o.officer)===id);
      return u.name??officers[u.officer].name;
    });
    data.win=beat(...targets);
    data.goal='목표: '+labels.join(' · ')+' 모두 격파 · 도리아가 퇴각하면 패배 · 도전: 장수 전원 생존';
  }
  if(sea){
    data.sea=true;
    data.ship='nuseon';
    for(const u of [...data.units,...data.muster.choose]){
      if(u.officer==='soldierCannon') u.ashore=true;
      if(['cordAD','pikeAD','turgutHR','leoneAD'].includes(u.officer)) u.ship='kwaeseon';
    }
  }
  if(data.route) data.goal='목표: 도리아가 '+data.route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 기함 퇴각 시 패배 · 도전: 장수 전원 생존';
  return data;
}

export const fields = {
  rocca: battle('성문에 새긴 금',sources.es,
    '에스파냐군이 리리강 근처의 요새를 노렸다. 델라 로베레는 이 성의 수비를 젊은 도리아에게 맡겼다.',
    '문짝에 그어 놓은 칼금이 빗장보다 한 뼘 높다. 공성추가 부딪힐 때마다 금이 내려온다.',
    '다섯 턴만 문을 받쳐라. 석궁병들이 시위를 다시 걸 시간은 내가 벌겠다.',`
    mmmmmmmm...mmm
    mmmmm......mmm
    ...c..ff......
    ...c....f.....
    ...cc.........
    .c............
    ...cc..f......
    ...c..........
    ...c.mmm..ff..
    ..mmmmmm......
    ..mmmmmm......`,'tercio','에스파냐',[
      ['cordobaAD',10,5,3],['spear',7,4],['spear',7,6],['infantry',8,7],
      ['archer',9,3],['infantry',6,5],['archer',10,7],['cavalry',11,6],
    ],{early:true,win:hold(5)}),

  corsica: battle('길잡이의 발자국',sources.dbi,
    '산 조르조 은행이 관리하는 섬에서 라누초 델라 로카가 들고일어났다. 도리아는 친족 니콜로의 부대를 따라왔다.',
    '산길에 새 발자국이 겹쳐 있다. 길잡이가 한쪽 무릎을 꿇고 말발굽 자국에 손을 얹는다.',
    '라누초를 찾아라. 기병이 돌아서는 순간을 기다렸다 길을 끊는다.',`
    ....mm.....mmm
    mmm.mm.....mmm
    ....mm.....mmm
    ....mmf...c...
    ...ff.f....c..
    ..........ff..
    .......ff...f.
    ...mmm...c....
    ..fmm...mmm...
    ...mm..fmmm...
    ...mm...mmm...`,'lily','로카군',[
      ['ranuccioAD',10,3,3],['spear',6,3],['infantry',7,7],['archer',8,4],
      ['infantry',8,6],['archer',10,7],['spear',9,5],
    ],{early:true}),

  ravine: battle('불탄 마을의 고갯길',sources.dbi,
    '이번에는 도리아가 직접 계약을 따냈다. 보병 이백과 기병 마흔이 라누초의 영지로 들어갔다.',
    '골짜기 아래 지붕에서 연기가 오른다. 산 위로 난 길을 따라 빈 지게가 버려져 있다.',
    '내가 고갯마루까지 올라간다. 포를 끌 수 있는 길을 골라라.',`
    .....mm.....mm
    ..fmmmm.....mm
    ...mmmm..cc.mm
    ............mm
    ......fmmm.fmm
    ...f....f.....
    ...c....f.m...
    ....mm...fm...
    mmmmmm....m...
    mmmmmm....m...
    mmmmmm........`,'lily','로카군',[
      ['ranuccioAD',11,6,3,'guard'],['infantry',6,3],['infantry',8,5],['archer',8,3],
      ['spear',5,6],['archer',10,4],['cavalry',9,8],['spear',7,7],
    ],{early:true,spots:[[1,4],[1,6],[1,3],[2,7],[0,5]],win:reach('고갯마루',[9,2],[10,2],[10,3])}),

  castelletto: battle('항구를 굽어보는 탑',sources.dbi,
    '프랑스 세력을 몰아내려는 자노 프레고소가 제노바로 들어왔다. 카스텔레토 요새가 시가를 내려다보고 있었다.',
    '골목 위로 뜬 탑에서 돌가루가 떨어진다. 양쪽 성문에 총구가 보인다.',
    '내가 두 문 사이에 포를 놓겠다. 백합기 대장을 꺾어라!',`
    mmm.......mmmm
    mmm..c.c.c..mm
    mmm.........mm
    cccc.cccc.cccc
    mmm.....f.....
    mmm.ff.....mmm
    mmm....m.f.mmm
    ..c........mmm
    ...c......c...
    ...........c..
    ..............`,'lily','프랑스',[
      ['captainAD',7,1,4,'guard'],['infantry',4,3],['spear',9,3],['archer',8,2],
      ['musket',5,4],['infantry',8,6],['infantry',6,6],['cannon',10,2,0,'hold'],
    ],{early:true,from:'south',turns:[post(3,'captainAD','대장이 탑을 비우고 나왔다. 두 문 사이로 나뉘어라!')]}),

  lantern: battle('등대 아래의 배',sources.dbi,
    '등대 곁 요새는 아직 프랑스가 지켰다. 카발로의 배들이 요새로 물자를 들이는 항로를 막으러 나갔다.',
    '기름 냄새를 실은 바람에 흰 돛 둘이 갈라진다. 한 척은 등대로, 한 척은 바깥 바다로 돈다.',
    '호위선 두 척을 모두 멈춰라. 등대 불빛에 눈을 빼앗기지 마라.',`
    mm.....c...mmm
    ssssw...c.....
    sssswssss..c..
    sssswsssssss..
    ssssswwsssssss
    ssssssswssssss
    ssssssswssssss
    ssssssswwwssss
    ssssssssssswss
    ssssssssssswss
    ssssssssssswss`,'lily','프랑스',[
      ['captainAD',9,5,4],['kwaeseon',7,4,0,'advance','등대 쪽 호위선'],['kwaeseon',6,7,0,'advance','바깥 호위선'],['nuseon',9,7],
      ['nuseon',7,6],['kwaeseon',11,4],['cannon',8,1,0,'hold'],['cannon',11,2,0,'hold'],
    ],{sea:true,win:'kwaeseon-1 kwaeseon-2'}),

  bizerte: battle('빈 노걸이',sources.dbi,
    '페데리코 프레고소가 쿠르토을루의 근거지 비제르테를 쳤다. 도리아의 갤리선도 원정에 나섰다.',
    '맞은편 선창에서 쇠붙이로 난간을 두드린다. 닻을 내리기에는 물이 너무 얕다.',
    '저 소리가 들리는 부두 앞 물길까지 내가 들어간다. 좌우 포대를 살펴라.',`
    mm...c.c...mmm
    mm..c....c.mmm
    mm...sssss....
    ...wsssssss...
    ssswssswssss..
    ssswssswssss..
    sssswwswwwws..
    ssssssssssswss
    ssssssssssswss
    ssssssssssswss
    ssssssssssswss`,'corsair','비제르테',[
      ['watchAD',8,3,3],['nuseon',8,5],['nuseon',4,4],['kwaeseon',6,5],
      ['kwaeseon',10,4],['kwaeseon',8,6],['cannon',4,1,0,'hold'],['cannon',9,1,0,'hold'],
    ],{sea:true,from:'south',win:reach('부두 앞 물길',[6,2],[7,2],[7,3])}),

  pianosa: battle('느린 배를 앞에',sources.piano,
    '남풍을 받은 카이드 알리의 선단이 뒤를 쫓았다. 도리아는 엘바섬 근처에서 배를 돌리려 했다.',
    '새로 뽑은 노잡이들의 박자가 늦다. 앞선 배에서 도르래가 달린 줄을 물에 늘어뜨린다.',
    '두 척씩 줄을 잡아라. 내 배가 북쪽 변침점에 닿으면 한꺼번에 돈다.',`
    mm...ssss..mmm
    ....sssss.....
    ..sswwssss...s
    ssssswsswsssss
    ssssswwwssssss
    ssssswssssssss
    ssssssssssssss
    ssssssssssssss
    sssss..swwwwss
    sss.....ssswss
    sss.mmm.ssswss`,'corsair','비제르테',[
      ['aliAD',10,4,4],['nuseon',8,4],['kwaeseon',8,6],['kwaeseon',6,3],
      ['nuseon',9,7],['kwaeseon',7,7],['kwaeseon',11,6],['nuseon',6,5],
    ],{sea:true,win:reach('섬을 도는 변침점',[7,1],[7,2],[8,2])}),

  board: battle('노 위의 발자국',sources.piano,
    '배들이 미처 돌아서기 전에 비제르테 선원들이 기함으로 건너왔다. 좁은 갑판 위에서 수적 열세를 견뎌야 했다.',
    '발밑에서 두 배의 노가 엇갈려 부러진다. 그 위로 사람이 달려온다.',
    '갑판 가운데를 비우지 마라. 카이드 알리를 겨누되 혼자 건너가지 마라!',`
    ssssssssssssss
    ssss.s.....sss
    ss.c.s..c...ss
    .....s........
    ..............
    .....s.....c..
    ..............
    .....s........
    ss.c.s..c...ss
    ssss.s....ssss
    ssssssssssssss`,'corsair','비제르테',[
      ['aliAD',10,5,4,'guard'],['infantry',6,4],['infantry',6,6],['archer',9,4],
      ['spear',8,7],['spear',9,6],['infantry',7,5],['musket',10,3],['infantry',8,3],
    ],{theme:'deck',allies:[['filipAD',3,7]],turns:[post(3,'aliAD','알리가 우리 쪽으로 건너온다. 뱃전에서 맞서라!')]}),

  port: battle('고향이 쏘는 포',sources.es,
    '제국군이 제노바에 들이닥쳤다. 갤리선과 함께 바다로 빠져나온 도리아는 항구를 되찾으려 했다.',
    '닻을 내릴 때마다 손을 흔들어 주던 방파제에서 오늘은 연기가 솟는다.',
    '내가 방파제 안쪽까지 가겠다. 배가 돌아설 폭을 남겨 두어라.',`
    mmm..cccc...mm
    mmm.c.....c.mm
    .....sssss..mm
    ..c.sssssss...
    ssswssswssss..
    ssswwwwwssssss
    ssswssswsswwss
    ssswssssssswss
    ssswssssssswss
    ssssssssssswss
    ssssssssssssss`,'tercio','제국군',[
      ['escortAD',7,2,4],['nuseon',8,4],['kwaeseon',6,3],['nuseon',5,6],
      ['nuseon',10,4],['kwaeseon',9,6],['kwaeseon',4,4],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:reach('방파제 안쪽',[6,2],[7,2],[8,2])}),

  marseille: battle('성 안으로 드는 밀',sources.it,
    '제국군이 마르세유를 포위했다. 모나코까지 물러났던 도리아는 프랑스 쪽에서 해상 방어를 맡았다.',
    '밀가루 자루 하나가 터져 젖은 널빤지에 흰 발자국이 찍힌다. 먼바다에 호위선이 늘어선다.',
    '다섯 턴 동안 버틴다. 자루를 부두로 내려놓을 때까지 내 배가 바깥을 맡겠다.',`
    ..........mmm.
    ...c..ssssssss
    .c..swssssssss
    ssssswssssssss
    ssssswwwssssss
    ssssssssssssss
    sssssswsssssss
    .csssswwwsssss
    ...c.swsswssss
    mmm...sssswwss
    mmm...ssssssss`,'tercio','제국군',[
      ['escortAD',10,5,5],['nuseon',7,4],['nuseon',7,6],['nuseon',10,3],
      ['kwaeseon',8,7],['kwaeseon',5,5],['kwaeseon',9,3],['nuseon',11,7],['kwaeseon',7,2],
    ],{sea:true,win:hold(5)}),

  civita: battle('흩어진 돛',sources.es,
    '도리아가 자기 선단을 이끌고 치비타베키아 앞바다에서 사략선들과 마주쳤다.',
    '낮게 드리운 돛 사이로 깃대 하나가 선다. 흩어진 작은 배들이 그 배의 신호를 기다린다.',
    '깃대 아래 경비장을 친다. 뱃머리의 포를 먼저 돌려라.',`
    ..ssssssssws..
    ..ssssssssws..
    sssssssssswssc
    ssssssssswwssc
    ssssssswwssssc
    ssssswwsssssss
    sssssswsssssss
    sssssswsssssc.
    sssssswsssss..
    ..sswwwssss.c.
    ..sssssssss...`,'corsair','사략선',[
      ['watchAD',10,7,4],['kwaeseon',5,6],['nuseon',6,3],['kwaeseon',9,2],
      ['nuseon',7,7],['kwaeseon',8,4],['nuseon',10,5],['nuseon',12,4],
    ],{sea:true}),

  channel: battle('섬 그림자',sources.en,
    '코냑 동맹이 카를 5세에 맞섰다. 도리아는 코르시카 근해에서 수가 많은 에스파냐 함대를 상대했다.',
    '섬 그림자가 물 위를 두 쪽으로 가른다. 포격선 두 척이 그 경계를 따라 다가온다.',
    '남쪽 배와 북쪽 배를 모두 친다. 한쪽을 돌 때 반대편에 등을 보이지 마라.',`
    mmm...c.ssssss
    mmm..sssssssss
    ..sswsssssssss
    sssswsssssswss
    sssswwwwssswss
    sssswsswssswss
    ssssssswwwwsss
    ssssssswssss..
    sssssssss.....
    ssssss..c.mmmm
    ssssss....mmmm`,'tercio','에스파냐',[
      ['escortAD',10,4,4],['kwaeseon',7,5],['kwaeseon',6,6],['nuseon',7,3,0,'advance','북쪽 포격선'],
      ['nuseon',10,6,0,'advance','남쪽 포격선'],['nuseon',9,5],['kwaeseon',11,7],['nuseon',8,7],['kwaeseon',5,3],
    ],{sea:true,win:'nuseon-1 nuseon-2'}),

  liguria: battle('한 번 더 고향으로',sources.it,
    '프랑스군이 이탈리아로 내려왔다. 프랑스 편으로 돌아온 도리아의 눈앞에 제국군이 차지한 제노바가 보였다.',
    '닻줄을 쥔 선원이 물속을 가리킨다. 예전 선창의 돌기둥이 그대로다.',
    '기둥을 돌아 안으로 붙는다. 입구를 지키는 황제군 선장을 물리쳐라.',`
    mmm..cccc...mm
    mmm..c...c....
    ..c..sssss.c..
    ....wwwsssss..
    ssssssswwsss..
    sssssssswwss..
    sswssswsssws..
    sswssssssswsss
    sswssssssswsss
    sswssssssswsss
    sswsssssssssss`,'tercio','제국군',[
      ['escortAD',7,2,4,'guard'],['nuseon',6,4],['nuseon',10,5],['kwaeseon',8,6],
      ['kwaeseon',5,6],['kwaeseon',9,3],['cannon',5,1,0,'hold'],['cannon',9,1,0,'hold'],['nuseon',4,4],
    ],{sea:true,from:'south',turns:[post(3,'escortAD','대장이 우리를 향해 뱃머리를 튼다. 양쪽으로 벌려라!')]}),

  cherchell: battle('부두의 사슬',sources.cher,
    '도리아는 하이렛딘의 전력이 나뉜 틈에 알제 서쪽 셰르셸로 향했다. 항구에는 군선과 포로들이 있었다.',
    '얕은 만에서 선원들이 자기 배 밑바닥에 구멍을 낸다. 두 척은 아직 물 위에 떠 있다.',
    '정박선 두 척부터 제압해라. 포로들이 있는 부두에는 포를 쏘지 마라.',`
    mm....ccc...mm
    mm..c.....c.mm
    mm..sssssc....
    ..swssssss....
    ssswwwwsssss..
    ssswsswsssssss
    ssswsswwwwssss
    ssswsssssswsss
    sssssssssswsss
    sssssssssswsss
    sssssssssswsss`,'corsair','셰르셸',[
      ['watchAD',6,3,4],['nuseon',8,3,0,'advance','서쪽 정박선'],['kwaeseon',6,5],['kwaeseon',3,5],
      ['kwaeseon',8,6],['nuseon',10,4,0,'advance','동쪽 정박선'],['nuseon',7,4],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:'nuseon-1 nuseon-2'}),

  signal: battle('세 번째 나팔',sources.doria,
    '상륙한 병사들이 약탈에 흩어졌다. 도리아가 배로 돌아오라는 신호를 올리자 내륙 쪽에서 기병이 나타났다.',
    '팔에 천을 감은 나팔수가 숨을 들이마신다. 골목 안쪽에서 그릇 깨지는 소리가 들린다.',
    '다섯 턴 동안 승선 자리를 지켜라. 나팔은 한 번 더 불어라!',`
    ssssss...mm...
    ssss.....mm...
    sss...c.......
    .........f.c..
    ...c..ff..c...
    ............c.
    ...c......c.c.
    .....c.f....c.
    sss.......ff..
    sssss.......mm
    sssss.......mm`,'corsair','셰르셸',[
      ['watchAD',10,3,4],['infantry',6,3],['musket',9,6],['archer',8,2],
      ['spear',8,6],['cavalry',7,8],['infantry',5,5],['spear',6,6],['infantry',10,7],
    ],{win:hold(5)}),

  coron: battle('반달 모양으로',sources.kor,
    '카를 5세가 그리스 남부로 보낸 도리아는 코로니 성벽 앞에 배를 반달 모양으로 늘어세웠다.',
    '선미끼리 묶인 두 갤리선이 한 쌍이다. 한쪽 포가 뜨거워질 때 다른 쪽 노가 물을 문다.',
    '여섯 턴을 버틴다. 앞배가 쏘는 대로 뒷배가 끌어당겨라!',`
    mm.........mmm
    mm..c.cccccmmm
    ....ssssss....
    ...ssswsswws..
    ..sssswwwsss..
    sswwsswsssww..
    sssswsssssswss
    sssswsssssswss
    sssswsssssswss
    ssssssssssssss
    ssssssssssssss`,'osman','오스만',[
      ['fortAD',7,2,4],['nuseon',6,4],['nuseon',9,4],['kwaeseon',5,6],
      ['kwaeseon',9,6],['kwaeseon',4,4],['nuseon',7,5],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:hold(6)}),

  ladder: battle('돛대에서 성가퀴까지',sources.kor,
    '코로니에서 함포 사격과 뭍의 공세가 이어졌다. 높은 성벽에 닿도록 배 사이에 다리를 놓았다.',
    '돛대에 걸린 밧줄이 팽팽해진다. 물결이 일 때마다 다리 끝이 성가퀴를 긁는다.',
    '저 끝이 낮아질 때 건너라. 내가 성 안 집결지에 닿을 때까지 길을 지켜라.',`
    mm..........mm
    mm....ccc...mm
    mm......c...mm
    cccc.cccc.cccc
    sss.c....c.sss
    sss........sss
    ssss.......sss
    ssss...c...sss
    ssss.......sss
    sssss.....ssss
    sssss.....ssss`,'osman','오스만',[
      ['fortAD',7,1,4,'guard'],['spear',4,3],['spear',9,3],['infantry',7,5],
      ['musket',5,4],['archer',9,2],['infantry',10,5],['infantry',5,6],['cannon',6,1,0,'hold'],
    ],{from:'south',win:reach('성 안 집결지',[6,2],[7,2],[8,2])}),

  gulf: battle('해협의 두 자물쇠',sources.kor,
    '코린토스만을 막은 두 요새 가운데 도리아는 아카이아 쪽을 맡았다. 함포를 뭍으로 옮겨 약한 곳을 노렸다.',
    '모래에 빠진 포차 바퀴를 나무판에 얹었다. 북쪽 비탈에서는 성벽의 접합부가 보인다.',
    '내가 비탈의 포대 자리까지 끌고 간다. 멈추면 바퀴 뒤에 돌을 받쳐라!',`
    sssssmmmm.....
    ssss.mmmm.....
    ss........c...
    .....mm.f.cc..
    ...f......c...
    .....f....cc..
    ........f.c.mm
    ............mm
    ssss.....mmmm.
    ssssss...mmmm.
    ssssss...mmmm.`,'osman','오스만',[
      ['fortAD',10,5,4,'guard'],['cannon',10,3,0,'hold'],['infantry',6,4],['infantry',9,7],
      ['musket',7,6],['archer',9,4],['cavalry',7,3],['infantry',6,7],['spear',10,6],
    ],{spots:[[0,4],[1,6],[2,3],[2,7],[0,5]],win:reach('포대 자리',[7,2],[8,2],[8,3])}),

  shield: battle('방패가 비운 자리',sources.relief,
    '뤼트피 파샤가 코로니를 바다에서 막았다. 구원 선단 앞에서 방패가 될 두 범선이 약속한 자리를 지나쳐 버렸다.',
    '넓은 뱃전이 사라진 자리에 갤리선이 서로 뒤엉킨다. 산 라파엘호의 포문이 열린다.',
    '다섯 턴 동안 대열을 붙들어라. 큰 배 뒤에 한 줄씩 들여보내겠다.',`
    mm...sssssssss
    mm.sssssssssss
    mm.ssssswsssss
    ssswsssswswwss
    ssswssssssssss
    sssswwwswwwsss
    sssssswsssssss
    .csssswsssssss
    .....swsssssss
    ..mm...sssssss
    ..mm...sssssss`,'osman','오스만',[
      ['lutfiAD',11,5,4],['nuseon',7,4],['nuseon',6,6],['nuseon',10,6],
      ['kwaeseon',5,4],['kwaeseon',9,2],['kwaeseon',7,7],['kwaeseon',9,5],['nuseon',9,8],
    ],{sea:true,win:hold(5)}),

  tow: battle('두 배 사이의 밧줄',sources.relief,
    '항구가 가까워지자 두 범선의 활대가 서로 걸렸다. 다른 배들을 들여보낸 도리아와 안토니오가 갤리선을 돌렸다.',
    '물속에 가라앉던 밧줄이 한 번 떠오른다. 높은 선미에서 사람이 칼을 휘두르며 버틴다.',
    '내가 얽힌 두 범선에 줄을 건 뒤 코로니 부두까지 끌겠다. 안토니오, 옆을 맡아 주게!',`
    mmmccc..ssssss
    .c.sssc.ssssss
    ..ssssssssssss
    ssswwsssssssss
    ssssswwsssssss
    sssssssssswsss
    sssssswssswsss
    sssssswwwswsss
    ...ssswsssswws
    .....sssssssss
    .....sssssssss`,'osman','오스만',[
      ['lutfiAD',11,5,4],['nuseon',7,3],['kwaeseon',7,6],['nuseon',9,6],
      ['kwaeseon',5,7],['kwaeseon',8,4],['nuseon',10,3],['nuseon',6,5],['kwaeseon',9,8],
    ],{sea:true,allies:[['antonioAD',3,5]],...tow('merchantAD',7,5,'얽힌 두 범선','코로니 부두',[[3,1],[4,1],[4,2]],'안토니오의 부하들이 서로 걸린 활대를 풀었다. 미끄러지던 줄이 말뚝에 걸린다.')}),

  goletta: battle('여덟 척씩 앞으로',sources.tunisBattle,
    '카를 5세의 원정군이 튀니스로 들어가는 골레타 요새를 에워쌌다. 도리아의 갤리선이 바다 쪽 포격을 맡았다.',
    '여덟 번째 배가 지나가자 첫 배의 포수가 손을 든다. 양쪽 포대에서 불꽃이 튄다.',
    '배를 여덟 척씩 돌린다. 서쪽과 동쪽 포대를 모두 잠재워라!',`
    ......ss......
    ....ccsscccs..
    ....sssssscs..
    ...sssssssss..
    sswsssssssss..
    sswsswwwwsss..
    sswwwssswwwsss
    sswsssssssswws
    sswsssssssssss
    ssssssssssssss
    ssssssssssssss`,'corsair','라굴레트',[
      ['sinanC5',7,2,5,'guard'],['nuseon',9,4],['nuseon',6,4],['kwaeseon',4,6],
      ['kwaeseon',8,6],['kwaeseon',5,3],['cannon',4,1,0,'hold','서쪽 포대'],['cannon',10,1,0,'hold','동쪽 포대'],['nuseon',8,3],
    ],{sea:true,from:'south',win:'cannon-1 cannon-2'}),

  provence: battle('어제의 항로',sources.en,
    '밀라노의 계승을 둘러싸고 전쟁이 다시 벌어졌다. 도리아와 바산의 함대는 프랑스 해안을 따라 움직였다.',
    '오래전 밀가루를 나르던 선창을 이제는 포구 너머로 본다. 백합기가 해안에서 멀어진다.',
    '백합기 대장을 친다. 저 선창 앞 물밑에는 큰 바위가 있다.',`
    mmm......mmmm.
    ..c.....c..c..
    ....wss..ss...
    sssswsssssss..
    sssswwwwssssss
    ssssssssssssss
    sssssswwssssws
    sssssssswsssws
    sssssssswwwwss
    sssssssswsssss
    ssssssssssssss`,'lily','프랑스',[
      ['captainAD',9,6,5],['nuseon',6,5],['kwaeseon',7,3],['kwaeseon',9,4],
      ['nuseon',8,6],['nuseon',10,3],['kwaeseon',6,7],['nuseon',11,7],['cannon',8,1,0,'hold'],
    ],{sea:true}),

  supply: battle('바다 위의 짐수레',sources.anti,
    '이탈리아 남부를 노리는 오스만 함대에 물자가 들어갔다. 메시나를 기지로 삼은 도리아가 수송로로 나섰다.',
    '물이 배 옆의 흰 줄에 닿는다. 무거운 짐을 실은 앞뒤 두 배가 나머지 배들보다 느리다.',
    '앞 수송선과 뒤 수송선을 다 잡아라. 짐을 바다에 버리기 전에 붙어야 한다.',`
    ....ssss...sss
    ...ssssss.ssss
    sssssswsssssss
    sssssswsssswss
    sssssswwssswss
    ssssssswssswss
    ssssswwwswwsss
    sssswsssssssss
    sssswsssssss..
    sssswssssss.mm
    sssswssssss.mm`,'osman','수송단',[
      ['fortAD',11,5,4],['kwaeseon',6,5],['nuseon',7,3,0,'advance','앞 수송선'],['nuseon',8,7,0,'advance','뒤 수송선'],
      ['nuseon',11,7],['kwaeseon',6,7],['kwaeseon',10,2],['nuseon',9,4],['nuseon',7,5],
    ],{sea:true,win:'nuseon-1 nuseon-2'}),

  antipaxos: battle('새벽의 세 갈래',sources.anti,
    '예니체리를 태운 알리 첼레비의 갤리선들을 밤새 따라갔다. 도리아는 날이 밝기 전에 함대를 세 갈래로 나눴다.',
    '첫 햇살이 물가에 닿기 전이다. 왼쪽에 안토니오, 오른쪽에 스트로치의 등불이 흔들린다.',
    '양쪽 날개를 접어라. 나는 가운데에서 알리 첼레비를 치겠다.',`
    mm..ssssss..mm
    mm..sssssss.mm
    mmsssswsssssmm
    mmsssswsssss..
    ..wwwsswwsss..
    ..sswsssswss..
    sssswsssswww..
    sssssssssssw..
    ssssssssssswss
    ssssssssssswss
    ssssssssssssss`,'osman','오스만',[
      ['celebiAD',7,1,5],['nuseon',6,3],['nuseon',9,4],['kwaeseon',4,4],
      ['kwaeseon',8,6],['kwaeseon',5,5],['nuseon',10,5],['nuseon',7,4],['kwaeseon',3,3],['nuseon',9,2],
    ],{sea:true,from:'south',allies:[['antonioAD',4,7],['leoneAD',10,7]]}),

  sound: battle('수심을 재는 줄',sources.strait,
    '프레베자 입구 안쪽에 하이렛딘이 함대를 모았다. 도리아는 갤리선 일부를 보내 입구를 시험했다.',
    '돌을 매단 줄이 바닥에 닿는다. 다음 매듭을 세기도 전에 양쪽 성벽에 포연이 오른다.',
    '선발대가 재는 수심을 따라 내가 입구의 측심점까지 붙는다. 포화가 겹치는 곳을 조심해라.',`
    sssss.....mmmm
    sssss.....mmmm
    sssssss.c.....
    sssswwwsss....
    ssssswssssswss
    ssssswssssswss
    ssssswsswwswss
    ssssswwwss....
    ssssssss..c...
    ssssss.....mmm
    ssssss.....mmm`,'osman','오스만',[
      ['fortAD',11,5,4],['nuseon',9,5],['nuseon',7,6],['kwaeseon',8,4],
      ['kwaeseon',6,5],['nuseon',10,4],['kwaeseon',9,7],['cannon',8,2,0,'hold'],['cannon',10,8,0,'hold'],
    ],{sea:true,win:reach('입구의 측심점',[7,4],[7,5],[8,5])}),

  rescue: battle('대답 없는 깃발',sources.islands,
    '신성동맹이 이동하는 사이 바람이 잦아들었다. 베네치아의 콘둘미에로가 지휘하는 대형 범선이 뒤에 남았다.',
    '여기서부터는 가정이다. 코로니에서 했던 것처럼, 지금 당장 기함이 돌아서서 줄을 던진다면 어떨까?',
    '내가 먼저 베네치아 범선에 줄을 걸겠다. 남쪽 항로까지 함께 빠져나가자!',opposite.carrack.rows.join('\n'),'corsair','오스만',[
      ['hayreddinC5',2,5,5],['nuseon',5,4],['nuseon',6,6],['kwaeseon',5,3],
      ['kwaeseon',7,5],['nuseon',6,3],['nuseon',4,7],['kwaeseon',7,7],['kwaeseon',5,8],['nuseon',4,5],
    ],{sea:true,from:'east',...tow('condHR',8,4,'베네치아 범선','남쪽 항로',[[10,7],[10,8],[11,8]],'콘둘미에로의 선원이 줄 끝을 받아 감는다. 축 늘어진 돛 아래로 물살이 생긴다.')}),

  preveza: battle('등불을 낮춰라',sources.battle,
    '프레베자 해전의 실제 대열로 돌아온다. 도리아의 갤리선과 범선이 벌어진 사이 하이렛딘이 전열을 펼쳤다.',
    '베네치아의 깃발이 신호를 보낸다. 같은 바다 위에서 작은 배와 큰 배의 뱃머리가 서로 다른 쪽을 본다.',
    '여섯 턴 동안 기함을 지킨다. 옆으로 도는 투르구트의 빠른 배를 살펴라!',opposite.preveza.rows.join('\n'),'corsair','오스만',[
      ['hayreddinC5',2,5,6],['salihHR',2,6,3],['turgutHR',3,5,3],['kwaeseon',6,4],
      ['nuseon',5,6],['nuseon',6,7],['kwaeseon',7,5],['nuseon',4,3],['kwaeseon',7,2],['nuseon',5,5],
    ],{sea:true,from:'east',win:hold(6)}),

  castel: battle('만 안의 겨울 항구',sources.castel,
    '신성동맹은 아드리아해의 카스텔누오보를 거점으로 삼으려 했다. 도리아가 함대를 이끌고 만 입구로 다가갔다.',
    '산 사이로 불어온 바람이 돛을 누른다. 물길은 안으로 갈수록 잔잔해 보인다.',
    '내가 만 안의 정박지에 닿아 닻을 내리겠다. 짧은 노로 갈아라.',`
    mmm...cc....mm
    mmm.c.....c.mm
    mmm..sssss..mm
    ...ssssssss...
    ..swsssswwss..
    ..swsswwwsss.m
    m.swwwssssws.m
    ..ssssssssws.m
    ssssssssssws..
    sssssssssswsss
    ssssssssssssss`,'osman','오스만',[
      ['fortAD',7,2,5],['kwaeseon',4,4],['kwaeseon',7,5],['kwaeseon',8,6],
      ['nuseon',8,3],['nuseon',10,5],['nuseon',6,4],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:reach('만 안의 정박지',[6,2],[7,2],[8,2])}),

  nice: battle('먼저 온 함대',sources.ville,
    '프랑스의 선발 함대가 사보이의 니스를 기습하려 했다. 도리아가 증원 함대를 이끌고 먼저 가로막았다.',
    '저쪽 수평선에 다른 돛은 보이지 않는다. 부두로 곧장 향하는 배 위에 백합기가 펄럭인다.',
    '저 배가 선창을 잡기 전에 백합기 대장을 꺾어라!',`
    mm..c.ss..cmmm
    ...swsssssss.c
    sssswsssssss..
    sssswsssssss..
    ssssswssssssss
    ssssswsswsssss
    sssssswwwsssss
    sssssssswwwwws
    ssssssssssswss
    ssssssssssswss
    ssssssssssssss`,'lily','프랑스',[
      ['captainAD',10,5,4],['nuseon',7,3],['kwaeseon',6,5],['kwaeseon',7,7],
      ['nuseon',9,6],['kwaeseon',10,4],['nuseon',10,8],['nuseon',8,4],['kwaeseon',6,2],
    ],{sea:true}),

  ville: battle('성채에 닿는 포성',sources.ville,
    '니스 시가가 함락된 뒤에도 성채가 버텼다. 하이렛딘이 떠난 무렵 도리아는 바스토 후작의 병력을 싣고 빌프랑슈에 이르렀다.',
    '폭풍에 젖은 화승을 갈아 끼운다. 해안 두 곳에서 불빛이 번갈아 오른다.',
    '두 포대를 모두 잠재워라. 후작의 병사들이 물가에서 대열을 갖춰야 한다!',`
    mm.........mmm
    mm..c.....cwmm
    mm.cw.sss..w..
    ....sssssssw..
    ssswssssssss..
    ssswwwsswwss..
    ssswsswwssws..
    ssswsssssswsss
    sssssssssswsss
    sssssssssswsss
    ssssssssssssss`,'lily','프랑스',[
      ['captainAD',7,3,5],['kwaeseon',9,5],['kwaeseon',5,4],['nuseon',6,5],
      ['nuseon',10,4],['nuseon',8,4],['kwaeseon',7,6],['cannon',4,1,0,'hold','서쪽 포대'],['cannon',10,1,0,'hold','동쪽 포대'],
    ],{sea:true,from:'south',allies:[['vastoC5',8,8]],win:'cannon-1 cannon-2'}),

  breach: battle('모래 위의 사다리',sources.dragut,
    '투르구트가 바다로 나간 사이 도리아의 원정군이 마흐디아를 둘러쌌다. 성 안에서는 히사르가 방어를 맡았다.',
    '모래에 사다리 발이 반 자 넘게 빠진다. 앞사람이 넘어간 자리에 또 다른 발이 올라선다.',
    '문 안까지 내가 올라간다. 모래 위에 널을 깔고 포를 밀어라!',`
    mmm....c....mm
    mmm.cc..cc..mm
    mmm.........mm
    cccc.cccc.cccc
    mmm....ff.....
    mmm........mmm
    mmmff......mmm
    ss.......ffmmm
    ss............
    ssss..........
    ssss..........`,'corsair','마흐디아',[
      ['hisarAD',6,1,4,'guard'],['spear',4,3],['infantry',9,3],['musket',5,4],
      ['infantry',7,5],['archer',9,2],['musket',10,5],['spear',6,6],['cannon',8,1,0,'hold'],
    ],{from:'south',win:reach('성문 안쪽',[4,2],[9,2])}),

  sally: battle('양쪽에서 들린 북',sources.dragut,
    '투르구트가 포위망을 풀러 돌아왔다. 성 안의 히사르도 바깥의 움직임을 살폈다.',
    '서로 다른 박자의 북이 울린다. 한쪽은 성벽 너머, 다른 한쪽은 모래 언덕 뒤다.',
    '다섯 턴 동안 두 방향을 견뎌라. 뒤를 막을 사람까지 앞으로 나가서는 안 된다.',`
    mm.........mmm
    mm...ccccccmmm
    ss.....c....mm
    ...f..........
    ......f.......
    ...c..c....f..
    ....c..ff.....
    ..............
    sss......f....
    sssssmm.......
    sssssmm.......`,'corsair','구원군',[
      ['turgutHR',11,7,4],['hisarAD',7,2,4],['spear',7,4,1,'guard'],['spear',6,4,1,'guard'],
      ['infantry',6,7],['archer',8,5],['cavalry',10,6],['infantry',5,5],['musket',8,3],['cavalry',8,8],
    ],{win:hold(5)}),

  mahdia: battle('다른 쪽 성벽',sources.dragut,
    '마흐디아 포위가 길어지자 원정군은 공격 지점을 옮겼다. 성벽을 넘더라도 좁은 시가지가 기다리고 있었다.',
    '어제까지 부서진 사다리만 쌓이던 곳이 비었다. 반대편 물가에서 작은 문이 보인다.',
    '이번에는 다른 문이다. 히사르가 대열을 돌리기 전에 그를 꺾어라!',`
    sss..cccc..sss
    sss....c...sss
    sss.c....c.sss
    cccc.cccc.cccc
    sss........sss
    sss.....f..sss
    sss.f......sss
    sss.......fsss
    sss........sss
    sssss......sss
    sssss......sss`,'corsair','마흐디아',[
      ['hisarAD',7,1,5,'guard'],['spear',4,3],['spear',9,3],['musket',8,4],
      ['infantry',6,5],['infantry',9,5],['musket',5,6],['archer',6,2],['cannon',10,2,0,'hold'],['infantry',7,4],
    ],{from:'south',turns:[post(3,'hisarAD','히사르가 시가지로 내려온다. 골목 어귀에서 맞서라!')]}),

  djerba: battle('닫힌 물길',sources.dragut,
    '배를 손질하던 투르구트가 제르바섬 안쪽 물길에 들었다. 도리아가 북쪽 출구에 함대를 놓았다.',
    '적의 토루에서 포가 울린다. 뱃전에 닿은 수심줄의 매듭은 겨우 두 개다.',
    '여섯 턴 동안 입구를 막는다. 바닥을 모르는 곳으로 따라 들어가지 마라.',`
    sssss.....mmmm
    sssss.....mmmm
    sssss..c......
    ssssswss......
    ssssswwssws...
    ssssswswsswsss
    ssssswswsswsss
    ssssswswww....
    sssssss..c..mm
    ssss........mm
    ssss........mm`,'corsair','투르구트군',[
      ['turgutHR',11,5,4,'guard'],['nuseon',8,5],['nuseon',7,4],['kwaeseon',6,6],
      ['nuseon',9,6],['kwaeseon',8,4],['nuseon',6,5],['cannon',7,2,0,'hold'],['cannon',9,8,0,'hold'],
    ],{sea:true,win:hold(6)}),

  ponza: battle('섬 사이의 복병',sources.pon,
    '병사와 보급품을 싣고 오스티아에서 나폴리로 향하던 도리아의 함대가 폰차섬 근처에서 투르구트와 마주쳤다.',
    '곡식 자루가 노 젓는 자리까지 밀려왔다. 섬 뒤에서 나온 배들이 돌아갈 길을 가른다.',
    '내 배를 따라 섬 남쪽 탈출로까지 가라. 짐을 버려서라도 노를 움직여라!',`
    mm..sss.mm.sss
    ....sss....sss
    ..sswssss..sss
    sssswsssssssss
    sssswssssswwss
    sssswsssswssss
    ssssswwsswssss
    sssssswwwsss..
    sss..ssswss...
    sss..ssssss.mm
    sss..ssssss.mm`,'corsair','오스만',[
      ['turgutHR',10,5,5],['nuseon',7,4],['nuseon',8,6],['kwaeseon',7,7],
      ['kwaeseon',6,3],['nuseon',5,5],['nuseon',11,7],['kwaeseon',11,4],['nuseon',9,3],['kwaeseon',6,8],
    ],{sea:true,win:reach('섬 남쪽 탈출로',[8,9],[9,9],[10,9])}),

  fiorenzo: battle('다시 코르시카',sources.invasion,
    '프랑스와 오스만의 공세로 코르시카가 흔들렸다. 오스만 함대가 겨울을 나러 떠나자 제노바는 도리아의 함대를 보냈다.',
    '반세기 전 산에서 내려다본 바다가 이제 눈높이에 있다. 물가를 짚는 노 끝에 흰 모래가 묻는다.',
    '생플로랑 안항으로 내가 먼저 들어간다. 뒤에 오는 배들이 설 곳을 남겨라.',`
    mmm..cccc..mmm
    mmm.c.....cmmm
    mmm..sssss.mmm
    ....sssswss...
    mm.wsswwwsss..
    mm.wsssswsss.m
    mm.wwwssswws.m
    ...wsssssssw.m
    sssssssssssw.m
    ssssssssssswss
    ssssssssssssss`,'lily','프랑스',[
      ['captainAD',7,2,5,'guard'],['kwaeseon',4,5],['nuseon',6,5],['nuseon',9,4],
      ['kwaeseon',8,6],['nuseon',10,6],['kwaeseon',5,3],['nuseon',7,4],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:reach('생플로랑 안항',[6,2],[7,2],[8,2])}),
};
