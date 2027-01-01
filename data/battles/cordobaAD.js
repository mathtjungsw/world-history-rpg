import { fight, same } from './gyeonhwon/kit.js';
import { fields as doria } from './doriaC5.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources as ref } from '../history/cordoba-sources.js';

const hero='cordobaAD';
const order=guideBy(hero);
const house='lanceGC crossGC rodGC pikeGC aidGC';
const siege='gunGC crossGC pikeGC rodGC aidGC lanceGC';
const column='pikeGC lanceGC crossGC rodGC aidGC gunGC';
const company='pikeGC shotGC rodGC lanceGC aidGC gunGC';
const start={
  west:[[2,5],[1,4],[1,6],[2,3],[2,7],[0,5]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9],[7,10]],
  east:[[10,5],[11,6],[11,4],[10,7],[10,3],[12,5]],
};
const sides={portugal:'포르투갈',saracen:'나스르 왕조',lily:'프랑스',osman:'오스만',kaiser:'델라 로베레'};
const reach=(to,...cells)=>({to,reach:cells});
const stage=(name,action,cells,hold=0)=>({name,action,cells,hold});
const route=(kind,label,brief,...stages)=>({kind,label,unit:hero,leader:'곤살로',brief,stages});
const gates=(a,b)=>({
  version:1,walls:Array.from({length:14},(_,i)=>i+42).filter(i=>i!==42+a&&i!==42+b),
  passages:[{name:'서문',cells:[[a,3]]},{name:'동문',cells:[[b,3]]}],
});

// 출전 후보는 그 시기에 쓸 수 있는 가상 지휘관이다. 동행이 확인된 실명 장수만 ally로 고정한다.
function field(title,source,context,sight,command,map,foe,options={}) {
  const {side='lily',name=sides[side],from='west',choose=company,ally=[],win=foe[0][0],route,turns=[],...rest}=options;
  const [[x,y],...spaces]=start[from];
  const me=[[hero,x,y],...ally.map((id,i)=>[id,...spaces[i]])];
  const finish=route?.stages.at(-1);
  const data=fight(title,side,map,{
    build:side==='saracen'?'islam':'west',
    mine:'tercio',us:side==='saracen'||side==='portugal'?'카스티야':'곤살로 부대',name,me,foe,choose,
    size:[4,5],spots:spaces.slice(ally.length),win:finish?reach(finish.name,...finish.cells):win,
    names:{cannon:name+' 포대',musket:name+' 총병'},
    turns:[[1,[],commentary(source[0],null,context),adapted(null,sight),order(command)],...turns],
    ...rest,
  });
  if(route){
    data.route=route;
    data.goal='목표: 곤살로가 '+route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 곤살로 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  albuera:field('반짝이는 갑옷',ref.albuera,
    '이사벨을 지지하는 카르데나스가 메리다로 향하는 포르투갈 원군을 막으러 왔다. 곤살로도 창기병을 거느리고 그 아래 섰다.',
    '안개 너머에서 누군가 번뜩이는 흉갑을 가리킨다. 곤살로가 내려다본 제 가슴에 물방울이 맺혔다.',
    '저 기병장을 안개 밖으로 끌어내자. 내 갑옷이 보이는 데까지만 따라오라!',`
    .....f.....mmm
    ...ff.....m...
    ..............
    ..........ff..
    ..f...f.......
    ..............
    .....f.....c..
    ....ff...f....
    ..rrr.........
    rrr.....m..ff.
    ......mmm.....`,[
    ['evoraGC',10,5,2],['cavalry',7,4],['cavalry',9,6],['spear',9,3],
    ['archer',8,5],['infantry',6,6],['infantry',11,4],['spear',8,7],
  ],{side:'portugal',theme:'fog',choose:house}),

  tajara:field('경첩이 달린 방패',ref.es,
    '알아마로 가는 보급로 가까이에 타하라가 버틴다. 곤살로가 집 문짝을 엮어 사수의 화살을 막을 덮개로 썼다는 이야기가 남았다.',
    '경첩 하나가 덜컹거린다. 문 뒤에 웅크린 네 사람이 한꺼번에 왼발을 든다.',
    '서문이든 동문이든 가까운 데로 들어가라. 안쪽 마당에 덮개를 세우자.',`
    .mmm.......mmm
    ...cccccccc...
    ...cc....cc...
    cccc.cccc.cccc
    ..............
    ...ff.....f...
    .......f......
    .ff........rrr
    ..............
    ...f.......f..
    ..............`,[
    ['wallGC',7,1,2],['archer',4,2],['archer',9,2],['spear',5,4],
    ['infantry',6,5],['spear',10,4],['infantry',9,6],['cavalry',3,5],
  ],{side:'saracen',from:'south',choose:house,siege:gates(4,9),win:reach('안뜰',[6,2],[7,2])}),

  loja:field('헤닐강의 굽이',ref.granada,
    '카스티야가 그라나다로 들어가는 관문 로하를 다시 에워쌌다. 강 건너 언덕에 나스르 왕조의 군대가 모였다.',
    '포 한 문이 강가에서 한쪽 바퀴를 잃었다. 말 탄 무리가 물살을 가르며 다가온다.',
    '두 여울을 살펴라. 말머리가 뭍으로 올라오기 전에 기병장을 잡아야 한다.',`
    mmm....dd...mm
    ...f...dd..m..
    .......nn.....
    .......nn...cc
    .....f.dd..cc.
    ......dd....c.
    ......dd......
    ......nn...ff.
    ....f.nn......
    ..f...dd....mm
    mmm...dd...mmm`,[
    ['vegaGC',10,5,2],['cavalry',8,3],['spear',9,6],['archer',9,4],
    ['infantry',8,7],['archer',11,5],['spear',5,2],['infantry',5,7],
  ],{side:'saracen',choose:siege}),

  illora:field('성 안에서 본 평야',ref.early,
    '로하에서 나온 군대가 그라나다 서북쪽의 이요라로 방향을 튼다. 베가 평야로 내려가는 길을 감시할 수 있는 성이다.',
    '성벽 위에서 뿔나팔이 울린다. 왼쪽 길과 오른쪽 길에서 한 소리씩 되돌아온다.',
    '이쪽에서 걸음을 멈춰도 맞은편 대열은 움직인다. 성문장과 궁병장을 함께 몰아내라.',`
    ...mm...mmm...
    ..ccc...cccc..
    ..cc.....ccc..
    ccc.cccccc.ccc
    .f......f.....
    ....mm....ff..
    ....m.........
    ......f...m...
    ..ff..........
    ...........mm.
    mmm..........m`,[
    ['wallGC',3,2,2],['bowGC',10,2,1],['archer',6,2],['infantry',4,4],['spear',10,4],
    ['cavalry',8,6],['infantry',3,6],['spear',6,5],
  ],{side:'saracen',from:'south',choose:siege,siege:gates(3,10),win:'wallGC bowGC'}),

  montefrio:field('사다리의 맨 윗칸',ref.early,
    '이요라에 이어 높은 바위 위의 몬테프리오가 길을 막았다. 곤살로가 성벽을 오를 돌격대를 맡았다.',
    '바람이 불 때마다 나무 끝이 돌에 부딪힌다. 밑에 있는 사람은 벽 너머를 볼 수 없다.',
    '나부터 올라가마. 산등성이를 돌아 궁병장의 옆을 쳐라.',`
    mmmmm.....mmmm
    mmm.....ccc..m
    .mm..m..cccc..
    .....m..c.....
    .....mm....c..
    ..............
    ..........mm..
    ......f..mmm..
    ...f...f....mm
    mmm.....mmmmmm
    mmmm...mmmmmmm`,[
    ['bowGC',10,2,3],['archer',11,3],['spear',9,4],['infantry',8,6],
    ['spear',4,3],['archer',7,5],['cavalry',6,7],['infantry',9,1],
  ],{side:'saracen',choose:siege}),

  vega:field('주인을 바꾼 말',ref.early,
    '전쟁 막바지, 그라나다 앞에서 밤중에 접전이 벌어졌다. 곤살로가 수렁에 빠졌다.',
    '등자에서 발을 빼자 진흙이 허벅지까지 찬다. 저만치서 손 하나가 고삐를 뻗는다.',
    '불빛이 비치는 둑까지 간다. 말발굽이 빠지는 곳은 돌아가라!',`
    ....ff..rr..mm
    ..rr.....r....
    .rr...f...f...
    .r....rrr.....
    .......r....f.
    ...rr.......cc
    .....f..rr..cc
    ..f....rr.....
    ....rr.....f..
    rrr.....f.....
    .....f...mm...`,[
    ['vegaGC',9,5,2],['cavalry',7,6],['archer',9,3],['spear',6,2],
    ['infantry',5,4],['cavalry',6,8],['spear',10,6],['infantry',11,4],
  ],{side:'saracen',theme:'night',choose:house,win:reach('횃불 둑',[12,5],[12,6])}),

  road:field('성문보다 먼저',ref.early,
    '산타가타가 나폴리 왕에게 문을 열었다. 함께 북상하던 곤살로의 앞에 세미나라로 증원 가는 프랑스 부대가 나타났다.',
    '두 길이 포도밭 끝에서 하나로 만난다. 그 위로 창날이 물결치듯 올라간다.',
    '지팡이를 든 안내인은 뒤로 빠지시오. 보병장을 지나치면 저 대열이 먼저 성안으로 든다.',`
    ...mmmm......m
    ......mm...f..
    .fff......f...
    .......f...f..
    .....ff.....f.
    ..............
    ...ff...f..ff.
    ..........f...
    ..mm..f.......
    ......mmm...mm
    ..ff...mmmmmmm`,[
    ['guardGC',10,5,2],['spear',8,4],['infantry',6,5],['spear',8,6],
    ['archer',9,3],['cavalry',11,5],['infantry',7,7],['archer',10,6],
  ],{choose:house}),

  seminara:field('돌아설 자리',ref.early,
    '오비니 경의 중기병과 스위스 장창병이 가까워진다. 나폴리 왕은 정찰을 더 하자는 곤살로의 만류를 물리치고 들판으로 나갔다.',
    '말을 돌리는 아군 경기병을 보고 뒤의 보병들이 창을 놓는다. 도랑과 산등성이 사이에 한 줄만 빠져나갈 틈이 남았다.',
    '낮은 둑에서 두 번 버틴 뒤 내 쪽으로 돌아온다. 뒤처진 이가 먼저 가게 비켜라!',`
    .....mmm....mm
    ...f....r.....
    .m......r.....
    .......rr.....
    .......r......
    ..............
    ........r.....
    ..f.....r.....
    .......rr...ff
    .mmm...r...ff.
    ....mmrr......`,[
    ['aubignyGC',11,5,3],['cavalry',8,5],['cavalry',9,3],['cavalry',10,7],
    ['spear',8,4],['spear',9,6],['spear',10,4],['archer',12,6],['infantry',10,2],
  ],{choose:house,route:route('retreat','철수','곤살로로 낮은 둑에서 적 차례를 두 번 연속 버티고, 왼쪽 고갯길로 돌아오세요.',
    stage('낮은 둑','방어',[[5,4],[5,5],[5,6]],2),stage('고갯길','귀환',[[0,3],[0,4],[0,5]]))}),

  morano:field('샛길에서 본 등',ref.firstMarch,
    '아텔라를 에워싼 나폴리 왕이 지원을 청했다. 모라노 골짜기를 살피던 정찰병들이 앙주파의 매복을 알아차렸다.',
    '산길 왼쪽에 풀을 베어 누인 자리가 있다. 고개 너머에서는 보이지 않던 발뒤꿈치들이 줄지어 보인다.',
    '알아챈 티를 내지 마라. 양옆으로 돌아 저 창병장의 뒤를 덮친다.',`
    mmmmm......mmm
    ....mm.ff....m
    ..f....ff..m..
    ...f..mm...mm.
    .....ff...f...
    ..............
    .....mm..ff...
    ......f...mm..
    .m..ff...m....
    .mmm....mmm...
    mmmmm..mmmmm..`,[
    ['bannerGC',10,5,2],['archer',7,2],['archer',8,7],['infantry',6,4],['infantry',8,6],
    ['spear',9,3],['spear',6,7],['cavalry',11,5],
  ],{name:'앙주파',choose:column}),

  laino:field('잠든 다리',ref.early,
    '길을 막던 매복을 걷어 내자 라이노가 보인다. 정면의 다리로 가면 성에서 훤히 내려다볼 수 있다.',
    '곁가지에 젖은 털이 걸려 있다. 밤에 짐승이 물을 건넌 흔적이다. 곤살로가 장갑을 벗고 물속에 손을 넣는다.',
    '상류 여울에 발을 디딘 뒤 건너편으로 돌아라. 성 쪽 다릿목을 먼저 막아야 한다.',`
    mmm...dd..mmmm
    ......dd......
    ......nn....f.
    ....f.nn......
    ..f...dd..cc..
    ...c..dd..cc..
    ..cc..bb......
    ...c..bb......
    ....f.dd..ff..
    ......dd......
    .mmm..dd...mmm`,[
    ['sanGC',11,5,2],['archer',10,4],['spear',8,6],['infantry',9,3],
    ['cavalry',9,7],['spear',9,2],['archer',12,6],['infantry',5,7],
  ],{name:'앙주파',choose:column,spots:[[1,4],[1,6],[1,3],[2,7],[0,5]],
    route:route('flank','우회','곤살로가 위쪽 여울에서 행동을 마친 뒤, 아래쪽 다리 건너편 길목을 선점하세요.',
    stage('상류 여울','도하',[[6,2],[6,3]]),stage('다릿목','봉쇄',[[8,6],[8,7]]))}),

  atella:field('돌아가는 맷돌',ref.early,
    '아텔라에 도착한 곤살로는 포위선 밖 개울에서 밀가루 자루가 옮겨지는 것을 보았다. 프랑스군은 물레방앗간마다 호위를 붙였다.',
    '지붕에 앉았던 새들이 한꺼번에 흩어진다. 물레가 삐걱일 때마다 기병들이 창을 옮겨 쥔다.',
    '위쪽 물레를 멈추고 아래 방앗간까지 가자. 밀을 실은 수레가 지나가면 늦는다.',`
    ..fff....r....
    .......ccr....
    ...f....cr....
    .........rr...
    ......f...r..c
    .........rr..c
    .....f...r...c
    .......ccr....
    ..f....ccr....
    .....ff..r....
    ..m.....rr..mm`,[
    ['guardGC',11,5,2],['cavalry',10,3,0,'guard'],['cavalry',11,7,0,'guard'],['archer',7,4],
    ['spear',8,2],['infantry',8,7],['spear',6,6],['infantry',5,3],['archer',9,6],
  ],{choose:column,route:route('raid','기습','곤살로로 위쪽 물레, 아래 방앗간 순으로 각 장소에서 행동을 마쳐 제분을 멈추세요.',
    stage('위쪽 물레','정지',[[7,1],[8,2]]),stage('아래 방앗간','점거',[[7,7],[8,7]]))}),

  ripa:field('산을 넘는 밀가루',ref.early,
    '물레가 멎은 지 사흘. 아텔라와 내륙을 잇는 리파칸디다로 나폴리군이 공격을 시작했다. 곤살로도 그곳으로 달려간다.',
    '바위 사이로 올라온 손이 방패 가장자리를 붙든다. 곤살로가 방패를 제 가슴으로 잡아당겨 한 사람을 더 끌어 올린다.',
    '나폴리군과 어깨를 나란히 해라. 창병장과 보병장을 둘 다 몰아내야 길을 끊을 수 있다.',`
    ....mm..mmmmmm
    ...f.....cc...
    ..mm....cccc..
    ..mm.fm.....mm
    .....mm..f....
    .........f....
    ...f.mm....m..
    .....mm...mm..
    ..ff....f...ff
    ..............
    .mmmm....mmmmm`,[
    ['bannerGC',9,2,2],['guardGC',11,5,2],['spear',6,5],['archer',8,4],
    ['infantry',4,3],['archer',10,6],['cavalry',8,7],['spear',3,7],
  ],{name:'프랑스 측',choose:column,from:'south',win:'bannerGC guardGC'}),

  // 도리아가 막은 바로 그 성의 바깥에서 시작한다. 1497년 재공격은 별개 전투로 세지 않는다.
  rocca:field('문밖에서 들은 소리',ref.doria,
    '리리강 근처 로카굴리엘마에 조반니 델라 로베레의 군대가 있다. 젊은 안드레아 도리아가 성을 지킨다.',
    '공성추가 부딪힐 때마다 안에서 망치가 따라 운다. 한 번, 두 번. 어느 쪽에서 내는 소리가 더 빠른지 알 수 없다.',
    '저 망치 소리를 따라가라. 문을 지키는 도리아의 대열을 무너뜨린다.',same(doria.rocca),[
    ['doriaC5',2,5,3],['archer',3,3],['archer',3,7],['spear',4,4],['spear',4,6],
    ['infantry',6,5],['infantry',5,3],['cavalry',6,7],['archer',1,5],
  ],{choose:column,side:'kaiser',from:'east'}),

  ostia:field('강어귀의 두 얼굴',ref.ostia,
    '교황의 요청으로 리리강을 떠나 오스티아에 왔다. 게리의 부대가 티베르강 하구에서 로마로 올라가는 곡물선을 막는다.',
    '한쪽 성벽에서 돌가루가 흐른다. 저쪽 사다리를 멘 사람들이 손바닥을 펴 신호를 기다린다.',
    '틈으로 방패를 들이밀어라. 놈들이 돌아보는 사이 게리를 붙잡자.',`
    dd.........ddd
    dd....ccc...dd
    d...cccccc...d
    ccc.cccccc.ccc
    d.............
    d...f....ff...
    dd.........f..
    dd....f.......
    d...........dd
    d.........f..d
    d............d`,[
    ['guerriGC',7,1,3],['spear',3,2],['spear',10,2],['infantry',4,4],['infantry',9,4],
    ['archer',6,2],['cannon',8,2],['archer',11,5],['infantry',5,6],
  ],{choose:column,from:'south',siege:gates(3,10)}),

  ceph:field('서로 보이지 않는 두 깃발',ref.island,
    '오스만 함대에 기지를 잃은 베네치아가 지원을 청했다. 케팔로니아의 성 게오르기오스 요새 앞에서 곤살로가 베네치아의 페사로와 공격 시각을 맞춘다.',
    '바위 너머의 동맹군은 보이지 않는다. 아래 항구에서 날아오른 갈매기 떼가 산 뒤로 사라진다.',
    '약속한 시각이다! 우리 쪽 문으로 올라가 요새장의 방어를 뚫어라.',`
    mmm...ccc..mmm
    m...cc...cc..m
    ..m....cc...m.
    ccccc.ccc.cccc
    m..m.......mm.
    m....f..ff...m
    .....f.....m..
    .mmm...f......
    ..........f.dd
    dd.........ddd
    dddd......dddd`,[
    ['watchGC',8,1,3],['archer',5,2],['musket',9,2],['infantry',5,4],['spear',9,4],
    ['archer',7,4],['musket',10,5],['infantry',6,6],['cannon',7,2],
  ],{side:'osman',from:'south',spots:[[5,8],[9,9],[6,9],[8,9],[7,10]],siege:gates(5,9)}),

  ruvo:field('돌가루가 가라앉기 전에',ref.ruvo,
    '느무르 공작이 자리를 비웠다. 곤살로는 바를레타를 빠져나와 라 팔리스가 지키는 루보로 밤새 행군했다.',
    '벽이 내려앉는다. 먼지 사이로 기다란 창끝이 먼저 솟고, 그 밑에 낡은 지붕들이 드러난다.',
    '구원군이 돌아오기 전에 내가 무너진 쪽을 맡겠다. 라 팔리스를 놓치지 마라.',`
    m...cccccc....
    ...cc....cc...
    ..cc......cc..
    cccc.ccccc.ccc
    ..............
    .f.....f....f.
    ......ff......
    ....f......m..
    ..f...........
    .....f......ff
    mmm...........`,[
    ['paliceGC',6,1,3],['infantry',4,2],['spear',10,2],['musket',7,2],
    ['infantry',4,5],['spear',8,4],['archer',5,4],['infantry',9,6],['cavalry',3,6],
  ],{from:'south',siege:gates(4,10)}),

  cerignola:field('포도밭 앞의 도랑',ref.ditch,
    '바를레타에서 나온 보병이 체리뇰라에 닿았다. 지친 병사들이 포도밭 앞의 도랑을 파내는 동안 프랑스 기병이 평지를 가로지른다.',
    '붉은 흙이 장화 안에 가득하다. 곤살로는 도랑 너머 말의 눈이 보일 때까지 기다리라고 손을 들었다.',
    '여섯 턴을 지켜라. 창을 앞으로, 화승총은 그 사이로! 기병이 나갈 틈은 남겨 둬라.',`
    ..........mmmm
    ..ff..f...m...
    .f.f..f.......
    ....c.c.......
    ....c.c.......
    ..............
    ....c.c.......
    ....c.c.......
    .f..f.......f.
    .....ff.......
    mm....f.......`,[
    ['nemoursGC',9,5,3],['cavalry',8,3],['cavalry',8,7],['cavalry',10,6],['cavalry',10,4],
    ['spear',11,3],['spear',11,7],['spear',12,5],['cannon',12,4],['infantry',12,6],
  ],{theme:'earthwork',win:{hold:6},ally:['navarroGC','prosperoGC'],choose:'pikeGC shotGC rodGC gunGC aidGC'}),

  nuovo:field('해자 밑의 천둥',ref.ditch,
    '나폴리 시내로 들어왔으나 두 성채는 아직 프랑스군의 수중에 있다. 나바로의 공병이 카스텔 누오보의 바깥 방어선 밑을 팠다.',
    '나바로가 주먹에서 젖은 흙을 털어 낸다. 한 손가락씩 접는다. 마지막 손가락이 사라지자 땅이 들썩인다.',
    '저들이 다리를 걷기 전에 뛰어라. 나와 나바로가 먼저 안뜰로 들어간다!',`
    ...cc...cc..dd
    ..c..ccc..c.dd
    ..c.......c.dd
    ccc.ccc.cccccc
    dddBdddBdddddd
    ...........ddd
    ....ff......dd
    .........f..dd
    ..f.........dd
    ............dd
    ..........dddd`,[
    ['guardGC',6,1,3],['spear',3,2],['infantry',7,2],['cannon',9,2],
    ['musket',5,2],['musket',8,2],['spear',4,5],['infantry',8,5],['infantry',10,6],
  ],{from:'south',siege:gates(3,7),ally:['navarroGC'],win:reach('성채 안뜰',[5,1],[6,1],[7,1])}),

  gaeta:field('포가 내려다보는 들',ref.bank,
    '살루초 후작이 가에타에 증원군을 들였다. 성과 오를란도산 사이의 평지는 성포의 사정거리 안에 든다.',
    '옆에서 이야기하던 우고가 갑자기 무릎을 꺾는다. 곤살로의 어깨에는 조금 전까지 얹혀 있던 손의 무게가 남았다.',
    '포대와 거리를 벌려라. 다섯 턴을 버텨 남은 부대가 물러날 시간을 벌자.',`
    mmm.......cccc
    mmm....m...ccc
    .mm.f...m...cc
    ...f.......ccc
    ............cc
    ..........f.cc
    .....f....f...
    .......f......
    ..f........ddd
    .........ddddd
    ......dddddddd`,[
    ['saluzzoGC',10,4,3],['cannon',9,3],['cannon',10,6],['musket',8,4],['musket',9,6],
    ['cavalry',7,5],['spear',6,3],['infantry',6,7],['cavalry',9,7],
  ],{win:{hold:5}}),

  bridge:field('다리 위의 역류',ref.bank,
    '프랑스군이 가릴리아노강에 배다리를 놓고 높은 둑에서 포를 쏜다. 먼저 맞선 부대가 본대 쪽으로 밀려온다.',
    '달아나는 병사 하나가 말고삐를 붙잡았다. 곤살로는 말을 옆으로 돌려 그 병사와 같은 방향을 보았다.',
    '다리 입구에 서서 적의 차례를 두 번 넘겨라. 뒤에서 오는 보병이 앞줄을 메울 때까지!',`
    .......dd...mm
    .ff....dd.....
    .....f.dd.....
    .......dd...cc
    .......bb.....
    .......bb.....
    ...f...dd.....
    ..f....dd...cc
    ...rr..dd.....
    ..rr...dd...ff
    rrr....dd.....`,[
    ['guardGC',10,4,3],['spear',8,4],['spear',8,5],['cavalry',9,4],['cavalry',9,5],
    ['infantry',10,6],['infantry',11,3],['musket',10,5],['cannon',11,6],['cannon',11,4],
  ],{ally:['navarroGC'],spots:[[1,6],[3,3],[2,7],[0,5]],
    route:route('defend','다리 방어','곤살로가 아군 쪽 다리 입구 두 칸 중 하나에서 적 차례를 두 번 연속 버티세요. 밖에서 행동을 마치면 처음부터 다시 셉니다.',
    stage('다리 입구','방어',[[6,4],[6,5]],2))}),

  garigliano:field('비에 젖은 나무다리',ref.river,
    '두 달 가까이 비가 쏟아졌다. 적이 지키는 옛 다리를 비켜 상류에 새 배다리를 건다. 달비아노가 선발대를 이끌고 곤살로의 본대가 뒤따른다.',
    '배가 흔들릴 때마다 널빤지 사이로 흰 물살이 번쩍인다. 첫 줄의 발이 멈추자 뒤의 창들이 한꺼번에 기운다.',
    '위쪽 배다리로 건너라. 강을 등지고 적진 뒤의 가에타 길을 잡는다. 앞사람이 내딛거든 그 자리에 발을 딛게!',`
    ...mm.dd..ff..
    ......dd......
    ......bb...c..
    ......bb..cc..
    ....f.dd......
    ......dd..f...
    ...rr.dd......
    ...r..dd....f.
    ......bb......
    ......bb...cc.
    mmm...dd....cc`,[
    ['saluzzoGC',11,8,4],['cavalry',10,6],['cavalry',11,4],['cavalry',9,8],
    ['spear',9,2],['spear',10,3],['infantry',8,4],['infantry',8,8],
    ['musket',12,6],['musket',11,3],['cannon',11,9],
  ],{ally:['alvianoGC','prosperoGC'],choose:'pikeGC shotGC rodGC gunGC aidGC',
    route:route('ford','도하','곤살로가 위쪽 배다리 끝에서 행동을 마치고 적진 뒤편 가에타 길까지 내려가세요.',
      stage('새 배다리','도하',[[7,2],[7,3]]),stage('가에타 길','차단',[[12,7],[12,8],[12,9]]))}),
};
