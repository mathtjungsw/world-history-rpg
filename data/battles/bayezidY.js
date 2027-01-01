import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/bayezidY-sources.js';

const lead = 'bayezidY';
const order = guideBy(lead);
const starts = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
  north:[[7,2],[5,2],[9,2],[6,1],[8,1]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
};
const column = 'shoeYZ1 bowYZ1 roadYZ1 careYZ1 rideYZ1';
const stage = (name,action,cells,hold=0) => ({name,action,cells,hold});
const path = (kind,label,brief,...stages) => ({kind,label,brief,unit:lead,leader:'바예지드 1세',stages});

function field(title,ref,history,sight,signal,map,foe,opts) {
  const {from='west',side='beylikBY',name,ally,route,reserve,choose=reserve ? column+' relayYZ1' : column,
    build='islam',region='highland',theme='',win=foe[0][0],names}=opts;
  const [[x,y],...spots]=starts[from];
  const me=[[lead,x,y]];
  if(ally) me.push([ally,...spots.shift()]);
  const last=route?.stages.at(-1);
  const data=fight(title,side,map,{
    mine:'osman',us:'오스만군',name,names,build,region,theme,me,foe,choose,size:reserve?[5,6]:[4,5],spots:reserve?[...spots,reserve]:spots,
    win:last ? {to:last.name,reach:last.cells} : win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,sight),order(signal)]],
  });
  // 일부 전장에서는 추천 다섯 명에서 한 명을 더 데려갈 수 있다.
  if(reserve) data.muster.suggest=choose.split(' ').slice(0,spots.length);
  if(route) {
    data.route=route;
    data.goal='목표: 바예지드 1세가 '+route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 바예지드 1세 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  frenk:field('왕자의 첫 박차','tr',
    '무라드 1세가 카라만의 알라에딘 알리와 맞섰다. 콘야 앞에서 바예지드는 부왕의 기병을 맡았다.',
    '낮은 둔덕 뒤에서 깃대가 솟는다. 아직 말의 귀는 보이지 않는다.',
    '저 깃대 아래가 적장이다. 말들이 흩어져 풀을 뜯을 때 쳐라!',`
    mm............
    .mmm....f.....
    ..f...........
    ..............
    .....f........
    ..............
    ............f.
    ....f.........
    ..ff..........
    ...f....mm....
    .......mmmm...`,[
      ['aliYZ1',11,5,2],['cavalry',7,2],['horsearcher',9,6],['spear',9,4],
      ['archer',10,3],['cavalry',8,7],['infantry',7,5],['horsearcher',10,7],
      ['infantry',11,4],
    ],{
      name:'카라만',
    }),
  kosovo:field('왕의 오른편','kos',
    '라자르 공의 군대가 코소보에 모였다. 무라드가 중앙을, 두 왕자가 양 날개를 맡았다.',
    '한쪽에서 말발굽이 땅을 울린다. 반대쪽의 야쿠브가 투구를 벗어 한 번 흔든다.',
    '우익이 먼저 돌아 들어간다! 저 숲 끝에서 중앙 쪽으로 꺾어라!',`
    rr............
    .r...fff......
    .r............
    .r.........f..
    .r............
    .r.......f....
    .r............
    .r...f......f.
    .rr...........
    ..r...........
    ..rr.....ff...`,[
      ['lazarYZ1',6,2,2],['cavalry',4,4],['cavalry',8,4],['cavalry',10,3],
      ['spear',7,3],['spear',5,2],['archer',11,4],['infantry',9,3],
      ['archer',3,4],['cavalry',6,5],
    ],{
      build:'west',region:'europe',from:'south',side:'nemanjic',name:'세르비아',
    }),
  treaty:field('성문보다 먼저','kirk',
    '서부 토후국을 장악한 바예지드가 콘야를 포위했다. 카라만에서는 동쪽의 카디 부르하네딘에게 원군을 청했다.',
    '성벽의 불빛에 맞춰 바깥 망루에서도 횃불을 올린다.',
    '두 횃불 사이의 길목을 막아라. 협상할 시간부터 벌자.',`
    ..........mm..
    ...........mm.
    .......c......
    ....f.......c.
    ..........c.c.
    ............c.
    ..........c.c.
    ....ff......c.
    ...........f..
    .....m........
    ....mmm.......`,[
      ['aliYZ1',12,5,2],['cavalry',7,2],['archer',11,3],['archer',10,6],
      ['infantry',8,6],['spear',7,5],['cavalry',9,8],['spear',11,5],
      ['archer',9,4],['infantry',6,7],
    ],{
      name:'카라만',win:{hold:5},reserve:[1,5],
    }),
  kastamonu:field('옛 길잡이의 성','can',
    '아나톨리아 원정 때 오스만을 돕던 잔다르의 쉴레이만이 돌아섰다. 바예지드는 북쪽 카스타모누로 군대를 이끌었다.',
    '잣나무 밑동에 칼금이 보인다. 지난번에 저쪽 군대가 길을 알려 준 표시다.',
    '옛날 표식만 좇다간 포위된다. 넓은 길로 돌아 성 아래에 모여라!',`
    m.....f..ff...
    mm.cc....f....
    .mm.c.....f...
    ..f....f......
    .....ff.......
    ..............
    ...ff.........
    .....f..ff....
    ....fm..f.....
    .....mm.......
    ......mm......`,[
      ['candarYZ1',4,1,2],['archer',3,3],['spear',5,4],['infantry',7,4],
      ['cavalry',10,4],['horsearcher',9,3],['archer',6,2],['cavalry',8,3],
      ['infantry',2,7],['spear',8,5],
    ],{
      from:'east',region:'europe',name:'잔다르',reserve:[12,5],
      route:path('flank','우회','남쪽 공터에 들렀다가 북서쪽 성 밑으로 돌아가세요.',
        stage('남쪽 공터','경유',[[7,7],[7,8],[7,9]]),stage('산성 아래','집결',[[3,2],[4,2],[4,3]])),
    }),
  walls:field('성보다 긴 길','city',
    '오스만군이 동로마의 수도로 드나드는 길을 막았다. 육지로는 들판을 잃은 도시가 바다와 맞닿아 있었다.',
    '해 뜨기 전인데 수레 그림자가 성문 밖으로 길게 뻗는다.',
    '수레가 다니는 길을 잡아라. 성벽을 올려다보다 등을 보이지 말고.',`
    rrrrrrrrrrrrrr
    ..............
    ......f....cc.
    ..........c.c.
    ....f.......c.
    ............c.
    ...........cc.
    ...f..f.....c.
    .....ff....cc.
    ..............
    rrr..rrrrrrrrr`,[
      ['gateYZ1',11,4,2],['archer',11,6],['archer',10,3],['infantry',8,5],
      ['cavalry',7,7],['infantry',7,3],['spear',9,3],['spear',9,7],
      ['archer',10,5],['cavalry',8,1],
    ],{
      build:'west',region:'europe',side:'palaiologos',name:'동로마',win:{hold:6},
    }),
  rovine:field('늪에 빠진 발굽','rovine',
    '다뉴브를 건너온 바예지드 앞을 왈라키아의 미르체아가 가로막았다. 세르비아의 스테판도 술탄을 따라왔다.',
    '숲에서 짧은 휘파람이 난다. 말굽이 진흙을 떠 올릴 때마다 화살이 날아든다.',
    '스테판! 나와 함께 여울을 붙듭시다. 뒤가 다 건너면 그때 말머리를 돌리시오!',`
    fff........rrr
    ..f......ff.rr
    ..f.....ff...r
    ....f....f....
    .f.....r......
    ......r.......
    ..ff....r.....
    .....f...r....
    ..ff......rr..
    ..f........rr.
    ffffff......rr`,[
      ['mirceaYZ1',2,5,2],['archer',5,3,0,'guard'],['archer',4,6,0,'guard'],['spear',5,5],
      ['infantry',3,5],['archer',7,3],['horsearcher',6,8],['cavalry',4,2],
      ['spear',3,6],['archer',4,8],
    ],{
      build:'west',region:'europe',side:'wallachia',name:'왈라키아',from:'east',ally:'stefanL',
      route:path('retreat','철수','여울에서 적 차례를 한 번 넘기고 북동쪽 숲 밖으로 물러나세요.',
        stage('여울','방어',[[7,5],[7,6],[6,6]],1),stage('강둑','철수',[[11,2],[12,2],[12,3]])),
    }),
  nicopolis:field('언덕 너머의 말들','prof',
    '지기스문트의 원정군이 니코폴리스를 포위했다. 바예지드는 포위망을 풀기 위해 예비대와 세르비아 병력을 데려왔다.',
    '언덕 너머로 기사들의 창 끝이 솟는다. 뒤의 왕기는 아직 강가에 있다.',
    '스테판, 저 사이가 벌어지면 옆을 치시오. 나는 왕기를 향해 곧장 간다!',`
    rrrrrrrrrrrrrr
    ..cc..........
    ..c...........
    ...........f..
    ...f..........
    .........f....
    ....f.........
    ..............
    ............ff
    ...........fff
    .ff........ff.`,[
      ['sigYZ1',8,1,3],['cavalry',6,5,1,'advance'],['cavalry',8,5,1,'advance'],['cavalry',4,5],
      ['cavalry',10,4],['infantry',6,3],['spear',7,2],['archer',9,3],
      ['archer',5,3],['spear',3,3],['cavalry',11,2],
    ],{
      build:'west',region:'europe',side:'hungary',name:'원정군',names:{cavalry:'서유럽 기사대'},from:'south',ally:'stefanL',
    }),
  akcay:field('목소리 없는 새벽','karaman',
    '카라만군과 두 번 맞붙고 밤이 왔다. 실트베르거는 술탄이 불을 끄게 하고 적의 뒤로 군대를 보냈다고 썼다.',
    '어둠 속에서 북이 울린다. 잠시 뒤 멀리서 새 한 마리가 날아오른다.',
    '앞에서 먼저 소리를 내라. 저들이 이리로 돌아설 때까지 뒤는 기다려!',`
    ...m..........
    ..mm.......f..
    ..............
    ......f.......
    ...f..........
    ..............
    ..............
    .....f.....f..
    ...........ff.
    ..............
    ..........mm..`,[
      ['aliYZ1',3,4,3],['cavalry',7,5],['cavalry',6,7],['archer',4,3],
      ['infantry',6,4],['horsearcher',5,6],['horsearcher',8,2],['spear',4,5],
      ['spear',6,6],['archer',3,8],
    ],{
      from:'east',name:'카라만',
    }),
  konya:field('벽 위의 등잔','karaman',
    '알라에딘 알리가 콘야로 들어갔다. 성을 포위한 지 여러 날이 지나자 주민들이 목숨과 재산을 보장해 달라며 사람을 보냈다.',
    '성벽 너머에서 밧줄 끝에 매단 등잔이 내려온다.',
    '등잔 밑을 비워라. 사람을 만나러 가는 길이다. 내가 먼저 간다.',`
    .mm..........m
    .......ccc....
    .....cc...c...
    ..f..c..c.c...
    .....c....c...
    ..f...........
    ....f......ff.
    ..............
    ...........f..
    ..f...........
    ..ff..........`,[
      ['aliYZ1',8,1,3],['spear',6,5],['spear',9,5],['infantry',10,3],
      ['archer',8,3],['archer',5,4],['horsearcher',11,4],['cavalry',3,5],
      ['infantry',7,3],['archer',6,2],
    ],{
      name:'카라만',from:'south',win:{to:'등잔 아래',reach:[[7,2],[8,2],[9,2]]},
    }),
  larende:field('성 아래의 빈자리','larende',
    '알라에딘 알리의 두 아들이 라렌데에 있다. 시민들은 두 아들 중 한 사람에게 통치를 맡기면 성문을 열겠다고 청했다.',
    '성 위에 아이들 키에 맞춘 발판 두 개가 나란히 놓여 있다.',
    '누가 저 발판에 서든 활을 쏘지 마라. 성 밖의 길부터 지켜!',`
    .......mm.....
    .....mmm..c...
    .....m....cc..
    ...........c..
    ....f....c.c..
    ...........c..
    .........c.c..
    .....f....cc..
    .....ff...c...
    ..m.......f...
    ..mm......ff..`,[
      ['towerYZ1',11,5,2],['archer',10,7],['archer',10,2],['spear',8,4],
      ['infantry',7,5],['spear',8,6],['infantry',9,3],['cavalry',6,3],
      ['cavalry',6,7],['archer',10,5],
    ],{
      name:'라렌데',reserve:[1,5],win:{hold:5},
    }),
  samsun:field('검은 바다의 흰 돛','samsun',
    '바예지드가 흑해로 나아가 자니크의 중심지 삼순을 에워쌌다. 항구와 내륙 산길이 가까이 붙어 있다.',
    '바람을 받은 흰 돛이 팽팽해진다. 산길에서 달려 내려온 기병이 해안을 가로지른다.',
    '두 갈래 길이 만나는 부두로 가자. 산에서 내려온 자들이 먼저 닿지 못하게!',`
    rrrrrrrrrrrrrr
    rrrr..r...rrrr
    .r...c.cc..rrr
    ....cc........
    .f......f.....
    ...f......f...
    .mmf.......mm.
    .m..........mm
    ..............
    ..............
    mmm...........`,[
      ['pierYZ1',9,3,3],['cavalry',7,5],['horsearcher',4,5],['horsearcher',11,4],
      ['archer',6,2],['archer',5,3],['infantry',7,3],['spear',5,4],
      ['spear',9,4],['cavalry',9,5],
    ],{
      name:'자니크',region:'europe',reserve:[7,9],from:'south',win:{to:'안쪽 부두',reach:[[7,1],[8,1],[9,1]]},
    }),
  malatya:field('해자를 메운 자루','malatya',
    '맘루크령 말라티아를 요구하던 바예지드가 군대를 끌고 왔다. 실트베르거는 포위가 길어지자 해자를 메웠다고 전한다.',
    '창 대신 마대 자루를 든 사람들이 물 가로 줄지어 내려온다.',
    '자루를 놓고 떠나는 자와 들어오는 자가 부딪치지 않도록 길을 둘로 나눠라.',`
    m........r...m
    mm.......r....
    ....f....r.cc.
    .........r.c..
    .......f...c..
    ...........c..
    ...........c..
    ....f....r.cc.
    .........r....
    ...ff....r....
    ........rr....`,[
      ['ditchYZ1',11,5,3],['archer',11,3],['archer',11,7],['spear',9,4],
      ['spear',9,6],['infantry',8,5],['cavalry',7,2],['horsearcher',7,7],
      ['archer',10,5],['infantry',7,4],['infantry',6,5],
    ],{
      name:'맘루크',region:'arid',
      route:path('flank','우회','해자를 메우는 곳에서 적 차례를 한 번 넘기고 성문 아래에 도착하세요.',
        stage('둑','방어',[[8,4],[8,5],[8,6]],1),stage('성문','돌파',[[11,4],[11,5],[11,6]])),
    }),
  ankara:field('마지막 물 한 모금','battle',
    '티무르가 앙카라 부근에서 오스만군을 맞았다. 실트베르거는 오스만 측 타타르 기병이 선두에 배치되었다고 썼다.',
    '갑옷에 가려 보이지 않던 말의 갈비뼈가 숨을 쉴 때마다 드러난다.',
    '스테판! 선두가 돌아올 때까지 중앙을 지키고 언덕에 모입시다. 물은 말부터!',`
    ..f.......mm..
    ...........m..
    ....f.........
    ..............
    .........f....
    ..............
    ....f.........
    ...........f..
    rr............
    .rrr......mm..
    ...rrr.....mm.`,[
      ['timur',1,4,4],['muhammadSultanT',3,4,2],['horsearcher',4,5,0,'guard'],['horsearcher',4,3,0,'guard'],
      ['cavalry',5,1],['cavalry',5,6],['cavalry',6,7],['archer',2,5],
      ['infantry',3,5],['spear',5,3],['archer',3,2],['horsearcher',3,7],
    ],{
      side:'timur',region:'steppe',name:'티무르군',reserve:[12,5],from:'east',ally:'stefanL',
      choose:'janissaryC suleymanCh mehmedCh shoeYZ1 bowYZ1 careYZ1',
      route:path('retreat','철수','중앙 기치에서 적 차례를 두 번 넘긴 뒤 동남쪽 언덕에 집결하세요.',
        stage('중앙 기치','방어',[[7,4],[7,5],[7,6]],2),stage('언덕','집결',[[10,8],[11,8],[12,8]])),
    }),
};
