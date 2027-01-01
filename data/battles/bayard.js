import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/bayard-sources.js';

const hero = 'bayard';
const signal = guideBy(hero);
const lances = 'clarionBY pikeBY bowBY shieldBY seamBY';
const walls = 'shieldBY bowBY pikeBY gunBY seamBY clarionBY';
const mixed = 'pikeBY clarionBY shotBY shieldBY seamBY gunBY';
const rear = 'pikeBY shotBY shieldBY clarionBY seamBY bowBY';
const start = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
};
const reach = (to,...cells)=>({to,reach:cells});
const stage = (name,action,cells,hold=0)=>({name,action,cells,hold});
const route = (kind,label,brief,...stages)=>({kind,label,unit:hero,leader:'바야르',brief,stages});
const gate = (a,b)=>({
  version:1,walls:Array.from({length:14},(_,i)=>42+i).filter(i=>i!==42+a && i!==42+b),
  passages:[{name:'서쪽 입구',cells:[[a,3]]},{name:'동쪽 입구',cells:[[b,3]]}],
});

// 지휘관의 참전과 각 전장의 재구성을 분리한다. 선택 부대는 모두 가상 장수다.
function field(title,ref,side,name,history,view,task,land,foe,options={}){
  const {from='west',choose=mixed,ally=[],win=foe[0][0],route:mission,...rest}=options;
  const [[x,y],...slots]=start[from];
  const last=mission?.stages.at(-1);
  const data=fight(title,side,land,{
    mine:'lily',us:'프랑스군',name,build:'west',names:{musket:name+' 총병',cannon:name+' 포병'},
    me:[[hero,x,y],...ally.map((id,i)=>[id,...slots[i]])],foe,choose,size:[4,5],spots:slots.slice(ally.length),
    win:last?reach(last.name,...last.cells):win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,view),signal(task)]],
    ...rest,
  });
  if(mission){
    data.route=mission;
    data.goal='목표: 바야르가 '+mission.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 바야르 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  fornovo:field('빗속의 군기','fornovo','kaiser','이탈리아 동맹',
    '나폴리에서 북상한 샤를 8세의 군대가 타로강에 이르렀다. 이탈리아 동맹군이 귀로를 막는다. 리니 백작의 부대에서 바야르가 돌격했다.',
    '천이 물을 먹어 군기가 축 늘어졌다. 강 저편의 깃대 하나가 갑자기 들판을 가로질러 온다.',
    '군기를 든 동맹 기병장이 대열을 가르기 전에 맞받아치자!',`
    mm.......rrr..
    m..f......rrr.
    ...........rrr
    .....f......rr
    ..f..........r
    ..............
    .....ff.......
    ........rr....
    ..f....rrrr...
    ......rr.mm...
    ....rrr..mm...`,[
    ['leagueBY',10,5,2],['cavalry',8,4],['spear',9,6],['infantry',7,5],
    ['cavalry',11,3],['archer',10,7],['infantry',10,2],
  ],{choose:lances,theme:'fog'}),

  binasco:field('열린 문까지','milan','kaiser','밀라노',
    '비나스코에서 맞붙은 수비대가 밀라노 쪽으로 달아났다. 바야르는 일행과 함께 달아나는 적을 쫓았다.',
    '창끝이 하나둘 뒤로 사라진다. 닫히는 문 안쪽으로 마지막 말꼬리가 스친다.',
    '가도 끝의 성문 앞까지 쫓겠다. 내가 먼저 닿아야 한다!',`
    .m......f..ccc
    ..f........cc.
    ...f..f.....cc
    .......f...ccc
    ..............
    ..............
    ......f....ccc
    ....ff.....c.c
    ..f.......fccc
    .ff....m..f..c
    ......mm.....c`,[
    ['gateBY',11,5,2],['spear',9,4],['archer',10,3],['cavalry',6,5],['cavalry',8,7],
    ['infantry',9,6],['archer',11,7],['spear',8,2],
  ],{choose:lances,win:reach('밀라노 문 앞',[12,4],[12,5])}),

  canosa:field('두 번 맞은 성벽','canosa','tercio','에스파냐',
    '프랑스군은 바를레타를 고립시키려 카노사를 포위했다. 바야르와 라 팔리스 앞에 페드로 나바로가 이끄는 수비대가 버티고 있다.',
    '첫 사다리에 새로 박은 못이 아직 뜨겁다. 맞은편 벽에 쇠갈고리가 걸린다.',
    '라 팔리스, 서쪽이 막히면 동쪽으로! 안뜰까지 접근해 수비대를 묶어 두자.',`
    ...cccccc...mm
    ..c......cc..m
    ..c.......c...
    ccc.cccccc.ccc
    .ff...........
    ...........f..
    ....ff....f...
    ..............
    ...f..........
    ...........ff.
    ..............`,[
    ['navarroGC',7,1,3],['archer',4,2],['musket',9,2],['spear',3,4],['infantry',10,4],
    ['spear',8,5],['archer',5,4],['infantry',6,5],['spear',8,2],
  ],{from:'south',choose:walls,ally:['paliceGC'],siege:gate(3,10),win:reach('바깥 안뜰',[5,2],[6,2],[7,2])}),

  minervino:field('안드리아에서 오는 말','sortie','tercio','에스파냐',
    '미네르비노에 주둔하던 바야르가 성 밖으로 출격했다. 안드리아 쪽에서 소토마요르가 부대를 이끌고 다가오고 있었다.',
    '올리브나무 위의 새가 한꺼번에 날았다. 돌담 너머로 말머리가 솟는다.',
    '오른쪽 돌담을 따라오는 소토마요르를 막아라. 항복하는 병사는 치지 마라.',`
    .mm..ff.......
    .m....f..f....
    ......f..ff...
    .............m
    ...f....cc...m
    ..f...........
    ..........cc..
    ....ff........
    ....f...f.....
    .mm.....ff....
    mmm..........m`,[
    ['sotomayorBY',10,5,3],['cavalry',8,5],['cavalry',9,7],['infantry',7,4],['spear',9,3],
    ['archer',10,4],['cavalry',11,8],['infantry',6,6],
  ],{choose:lances}),

  // 곤살로 편은 상류 가교에서 가에타 길까지다. 이 지도는 그 뒤 몰라 앞의 막힌 길이다.
  mola:field('포차가 걸린 다리','river','tercio','곤살로 부대',
    '상류를 건넌 곤살로의 군대가 뒤쫓아 왔다. 몰라 앞에서 포차가 길을 막고 보병이 뒤엉켰다. 바야르와 상드리쿠르가 후위를 맡았다.',
    '부러진 바퀴가 돌 틈에 박혔다. 바퀴 하나가 빠질 때마다 뒤로 물러난 말 두 필이 다시 돌아선다.',
    '동쪽 다릿목을 두 차례 지켜라. 그 뒤 내가 왼쪽 가에타 길까지 물러나겠다.',`
    ..mmmdd....mmm
    .mm..dd.....mm
    ...f.dd.......
    .....dd....f..
    .....bb.......
    .....bb.......
    .....bb.......
    ...f.dd.......
    ..f..dd.......
    .....dd...ffff
    cc...dd.....ff`,[
    ['cordobaAD',11,5,4],['prosperoGC',10,3,2],['cavalry',9,5],['cavalry',10,6],
    ['spear',11,7],['archer',10,4],['infantry',9,7],['spear',12,5],['infantry',11,2],
  ],{choose:lances,ally:['sandricourtBY'],route:route('retreat','철수','바야르가 다리를 건너 적 쪽 입구에서 적 차례를 두 번 연속 넘긴 뒤 왼쪽으로 돌아오세요.',
    stage('동쪽 다릿목','방어',[[7,4],[7,5],[7,6]],2),stage('가에타 길','귀환',[[0,4],[0,5],[0,6]]))}),

  genoa:field('보이지 않던 보루','genoa','kaiser','제노바',
    '제노바가 왕의 지배에 맞서자 루이 12세가 산을 넘었다. 바야르는 높은 곳의 보루를 살피러 갔다가 맞은편 병사들과 싸웠다.',
    '선두가 돌에 걸린 밧줄을 풀었다. 안개가 걷히자 방패들 사이로 항구의 돛이 보인다.',
    '가운데 비탈을 넘으면 보루장이 보인다. 그 자리를 빼앗자!',`
    ..mm......mmmm
    ..mmm...mm..mm
    ...mm..mm....m
    .......m..cc.m
    .....ff..ccc..
    .........cc...
    .f...m........
    ....mm.....ff.
    ..mmm....fffff
    mmmm.......ddd
    mm......dddddd`,[
    ['coastBY',10,4,3],['infantry',6,5],['archer',9,3],['spear',9,5],['spear',8,6],
    ['archer',10,5],['infantry',8,4],['cannon',11,4],['infantry',7,2],
  ],{choose:walls,theme:'fog'}),

  agnadello:field('갈라진 행군대','adda','kaiser','베네치아',
    '베네치아군이 이동하는 동안 프랑스군이 달비아노의 부대를 따라잡았다. 뒤쪽에서 싸움이 커져도 앞선 부대는 돌아오지 않았다.',
    '비를 먹은 밭고랑 사이로 긴 창들이 차례로 낮아진다. 선두와 후미 사이가 벌어진다.',
    '고랑을 넘은 창병을 돌아 달비아노의 부대를 꺾어라!',`
    rr.........ff.
    .rr..f....f...
    ..r..ff.......
    ......rr......
    .......r....f.
    ..............
    .......r...f..
    ...f...rr..ff.
    ...ff...rr....
    ...m.....rr...
    ..mm......rrrr`,[
    ['alvianoGC',10,5,3],['spear',7,5],['spear',8,4],['spear',8,6],['cavalry',10,3],
    ['cavalry',10,7],['archer',9,4],['infantry',9,6],['musket',12,4],['cannon',12,6],
  ],{choose:walls}),

  padua:field('발판이 된 어깨','gate','kaiser','베네치아',
    '막시밀리안의 파도바 포위에 프랑스 지원군이 합류했다. 비첸차로 통하는 문 바깥에 적이 세운 방책이 있었다.',
    '안장에 걸었던 발이 동료의 팔 위로 옮겨 간다. 뛰어넘은 사람부터 뒤돌아 손을 내민다.',
    '도시 밖 방책만 넘는다. 두 입구 중 하나로 들어가 뒤편을 확보하라.',`
    ccc..cccc..ccc
    .c..........c.
    .c..........c.
    cccc.cccc.cccc
    .dddBddddBdddd
    .............d
    .....f........
    .f............
    .ff...........
    ...........f..
    ...........ff.`,[
    ['lagoonBY',7,2,3],['spear',4,2],['spear',9,2],['musket',5,1],['archer',8,1],
    ['infantry',6,5],['infantry',8,5],['archer',4,5],['cannon',10,2],
  ],{from:'south',choose:walls,siege:gate(4,9),win:reach('방책 안쪽',[5,2],[6,2],[7,2],[8,2])}),

  treviso:field('새벽에 비어 있는 마구간','treviso','kaiser','베네치아',
    '트레비소의 기병이 파도바를 포위한 진영을 거듭 기습했다. 바야르는 루카 말베치가 드나드는 길을 알아내고 먼저 출발했다.',
    '말 주둥이에 댄 손이 따뜻하다. 바람을 타고 짤랑거리는 쇠붙이 소리가 들려온다.',
    '다가오는 말베치의 기병대를 흩어라. 뒤쪽의 창병을 잊지 마라!',`
    .....f...m..mm
    ..ff....mm..mm
    ...f....f....m
    .......f......
    ..............
    .....ff.......
    .....ff.......
    .........f....
    .ff......ff...
    .mmm........f.
    ..mm....m...ff`,[
    ['malvezziBY',9,4,3],['cavalry',7,4],['cavalry',8,6],['cavalry',10,6],['spear',11,5],
    ['spear',12,3],['archer',9,5],['infantry',10,2],['cavalry',12,7],
  ],{choose:lances,theme:'night'}),

  bassano:field('돌아보지 않는 미끼','bassano','kaiser','베네치아',
    '바사노 방면의 경기병들이 포위군의 발을 묶었다. 바야르는 그들을 거점 바깥으로 유인한 뒤 진로를 막으려 했다.',
    '앞서간 기병이 뒤를 흘끗 보자 맞은편에서도 속도를 늦췄다. 바야르가 그에게 앞만 보라고 손을 내젓는다.',
    '위쪽 숲길로 돌아 아래의 귀환로를 끊자. 말을 쫓다 성 안으로 들어가지 마라.',`
    mm..........cc
    .....ff.....cc
    ..............
    .......f..ff..
    ......mm..ff..
    ....f.mm......
    .......f......
    ..............
    ...f......ff..
    .ff...........
    .mm...f...mmm.`,[
    ['stradiotBY',10,6,3],['cavalry',9,7],['cavalry',9,4],['cavalry',8,2],['cavalry',10,1],
    ['cavalry',11,5],['spear',8,6],['archer',11,7],['infantry',9,3],
  ],{choose:lances,route:route('flank','우회','바야르가 숲 북쪽에서 행동을 마친 뒤 남쪽 길로 내려가 적의 귀환로를 끊으세요.',
    stage('북쪽 숲길','경유',[[6,2],[7,2]]),stage('남쪽 길','차단',[[10,7],[11,7]]))}),

  bonifacio:field('돌아서는 데 필요한 거리','verona','kaiser','베네치아',
    '베로나에서 출격한 바야르가 산보니파초 방면에서 강한 추격을 받았다. 적 총병이 측면을 노리며 큰길까지 다가왔다.',
    '마을의 종탑이 보일 때도 말머리를 돌려 맞서야 했다. 지친 말들은 이제 한 번에 돌아서지 못한다.',
    '오른쪽 산마르티노까지 빠져나가야 한다. 내 뒤는 산울타리에 맡겨라.',`
    mmm...fff.....
    .......f...m..
    ...ff......mm.
    .....f...ff...
    ...f.........c
    ...f.........c
    .......f.....c
    .......ff.....
    ..ff.....mm...
    .........mm...
    ..........mm..`,[
    ['manfroneBY',6,5,3],['cavalry',5,3],['cavalry',5,7],['cavalry',8,4],['spear',8,7],
    ['archer',10,6],['infantry',9,5],['spear',10,4],['archer',11,7],
  ],{choose:lances,win:reach('산마르티노',[12,4],[12,5],[12,6])}),

  isola:field('전갈을 기다리는 들판','spy','kaiser','베네치아',
    '베로나의 바야르는 적이 그를 매복으로 끌어들일 계획을 알아냈다. 이솔라델라스칼라 가까이에 자기 편 매복대를 두었다.',
    '적이 기다리던 깃발 한 장이 천천히 숲 밖으로 기울었다. 길 한가운데 놓인 빈 수레가 흔들린다.',
    '매복한 쪽부터 먼저 움직이게 하라. 만프로네를 잡으면 추격을 멈춘다.',`
    .....rr.....ff
    ......r....ff.
    .........cc...
    ......f.......
    .....ff...ff..
    ..............
    ...ff.........
    ....ff...f....
    .......rr.....
    ...f...r...ff.
    ..ff..rr....ff`,[
    ['manfroneBY',10,5,4],['cavalry',9,4,0,'guard'],['cavalry',9,6,0,'guard'],
    ['spear',7,4],['spear',7,6],['infantry',10,7],['musket',11,4],['archer',11,6],
    ['cavalry',12,5],['infantry',9,2],
  ],{choose:lances}),

  felice:field('눈보라 속의 호위대','snow','kaiser','교황군',
    '미란돌라를 공격한 율리우스 2세가 길을 나섰다. 매복한 바야르 앞에 교황을 호위하던 부대가 나타났다.',
    '쌓인 눈 위에 수레바퀴 자국이 겹쳐 찍혔다. 길 끝에 보이던 붉은 천이 바람에 사라진다.',
    '수레는 보이지 않는다. 앞을 막은 호위대장을 물리치고 눈길에서 벗어나자.',`
    ..m...ff.....m
    .mm..ffff....m
    .......ff.....
    ...f.........c
    .......f......
    ..............
    .....f........
    ......f...f...
    ...f..ff..ff..
    ..mm......mm..
    ..mm.......mmm`,[
    ['papalBY',10,5,3],['cavalry',7,5],['cavalry',8,4],['spear',8,6],['spear',10,7],
    ['infantry',10,3],['infantry',11,4],['archer',11,6],['musket',9,5],
  ],{theme:'snow',choose:lances}),

  bastia:field('달리는 구원군','bastia','kaiser','교황군',
    '교황군이 페라라를 압박하려 바스티아를 포위했다. 바야르는 알폰소 데스테와 함께 수로를 넘어 적이 대열을 갖추기 전에 덮쳤다.',
    '안개 속에서 수레가 멎을 때마다 기병들이 옆으로 내려선다. 급히 문을 두드리는 소리가 멀리서 울린다.',
    '두 다리 중 하나를 돌파해 바스티아로 가는 길을 연다. 포위군 대장을 꺾어라!',`
    .....dd....ccc
    .....dd.....cc
    .....bb.......
    ...f.dd.......
    .....dd.....f.
    .....dd..f....
    .....bb.......
    .....bb.......
    ...f.dd..ff...
    ...ffdd...f...
    .....dd.......`,[
    ['papalBY',10,4,4],['infantry',8,3],['spear',8,5],['spear',7,6],['cavalry',9,7],
    ['cavalry',11,3],['musket',10,6],['archer',9,4],['cannon',11,5],['infantry',8,2],
  ],{theme:'fog'}),

  valeggio:field('웃옷 위에 걸친 갑옷','valeggio','kaiser','베네치아',
    '브레시아로 향하던 가스통의 선발대가 발레조 근처에서 베네치아군과 맞닥뜨렸다. 전기는 열에 시달리던 바야르가 갑옷을 빌려 입고 싸웠다고 전한다.',
    '바야르가 빌린 흉갑의 죔쇠를 잘못 끼웠다. 검은 옷자락이 왼쪽으로만 흘러나왔다.',
    '내 몸은 나중에 돌보겠다. 본대가 닿을 때까지 다섯 턴만 앞을 막아라!',`
    rr......ff....
    .rr......f...m
    ..rr.........m
    ...rr....cc...
    ....r.........
    ..............
    ..f...........
    ........f....m
    ..ff...ff....m
    .........rr...
    ..........rr..`,[
    ['stradiotBY',9,4,3],['cavalry',7,5],['spear',8,6],['spear',7,3],['archer',10,6],
    ['cavalry',9,7],['infantry',10,4],['musket',11,5],['cavalry',9,2],['infantry',11,8],
  ],{win:{hold:5}}),

  brescia:field('말을 맡기고','brescia','kaiser','베네치아',
    '프랑스군이 성채에서 시내로 내려갔다. 바야르는 말을 두고 중무장한 병사들과 함께 방책으로 향했다.',
    '좁은 골목에 말 두 마리가 나란히 설 자리가 없다. 손잡이에 남은 빗물을 웃옷에 닦았다.',
    '성채 아래 첫 방책을 넘어라. 문 앞을 비워야 뒤가 움직인다.',`
    cc..cc....cccc
    .cc.....cc....
    ..c.....c.....
    ccc.cccc.ccccc
    ....c.....cc..
    ..........cc..
    ...cc...f.....
    ..............
    ............ff
    ..f..........f
    ..ff..........`,[
    ['lagoonBY',6,1,4],['spear',3,2],['spear',8,2],['musket',5,2],['infantry',8,4],
    ['infantry',5,4],['spear',3,5],['archer',7,5],['cannon',10,2],['infantry',9,6],
  ],{from:'south',choose:walls,ally:['foixBY'],siege:gate(3,8),win:reach('첫 방책 너머',[4,2],[5,2],[6,2])}),

  canal:field('부활절 전날','canal','tercio','에스파냐',
    '라벤나 결전 전날 정찰 중이던 바야르가 수로를 건넌 에스파냐군과 충돌했다. 서로 더 큰 부대를 불러들일 수 있는 자리였다.',
    '먼 쪽 갈대 사이에서 길쭉한 창날이 나온다. 날이 하나씩 늘어나더니 갈대가 일제히 눕는다.',
    '수로 경비장을 격파하라. 적 본대까지 쫓아갈 생각은 버려라.',`
    ........dd....
    ...f....dd....
    ...f....dd....
    ..f.....bb....
    ........dd....
    ......ffdd...c
    .......fdd..cc
    ........bb..cc
    .......fdd....
    .f......dd....
    .fff....dd....`,[
    ['canalBY',7,4,3],['spear',6,4],['infantry',6,6],['cavalry',7,3],['cavalry',7,7],
    ['cavalry',9,3],['musket',10,7],['archer',10,4],['spear',10,6],
  ]),

  ravenna:field('포연 사이의 붉은 깃발','ravenna','tercio','신성 동맹',
    '가스통 드 푸아가 론코강 가까이에서 동맹군과 싸웠다. 포격을 견딘 에스파냐 보병도 페드로 나바로의 지휘 아래 대열을 지켰다.',
    '탄착점이 조금씩 옮겨 온다. 달려 나간 기병의 빈자리를 메우던 창병이 발을 멈춘다.',
    '나바로의 보병 옆으로 파고들어라. 포대 앞에 오래 서 있지 마라!',`
    rrrrrrrrrrr...
    .........rrr..
    ...........rr.
    ............rr
    ........f....r
    .......ff.....
    ..............
    ..........ff..
    ...ff......f..
    ..ff.....m....
    ........mm....`,[
    ['navarroGC',10,5,4],['spear',8,4],['spear',8,6],['infantry',9,5],['infantry',10,3],
    ['cannon',11,4],['cannon',11,6],['musket',10,7],['cavalry',7,3],['cavalry',8,8],['spear',9,2],
  ],{ally:['foixBY']}),

  pavia:field('흔들리는 배다리','pavia','swiss','스위스',
    '스위스 장창대가 파비아 시내로 밀고 들어왔다. 티치노강에 띄운 배들을 잇는 동안 바야르가 좁은 골목을 맡았다.',
    '고삐를 당겨도 발밑이 자꾸 움직인다. 밧줄을 팽팽히 당기는 구령이 들린다.',
    '왼편 골목 어귀를 두 차례 지킨 뒤 배다리로 철수한다. 강 오른쪽 둑까지 건너라!',`
    .ccc...dd...ff
    ..c....dd.....
    ...c...dd..f..
    ....cc.dd.....
    .c...c.dd.....
    .......bb.....
    .......bb.....
    ....cc.dd.....
    ..c....dd...ff
    ..cc...dd..ff.
    .cccc..dd.....`,[
    ['cantonBY',2,5,4],['spear',3,4],['spear',3,6],['spear',1,5],['infantry',4,3],
    ['infantry',4,7],['archer',2,4],['musket',2,6],['spear',1,8],['spear',1,2],
  ],{from:'east',choose:rear,spots:[[12,5],[12,6],[11,3],[12,4]],
    route:route('retreat','철수','바야르로 강 왼쪽 골목에서 적 차례를 두 번 연속 넘기고 배다리를 건너오세요.',
    stage('골목 어귀','방어',[[6,5],[6,6]],2),stage('오른쪽 둑','귀환',[[11,5],[11,6],[12,5],[12,6]]))}),

  tiebas:field('두 탑 사이','navarre','tercio','카스티야',
    '나바라의 왕위를 되찾으려는 장 달브레를 돕기 위해 프랑스군이 산을 넘었다. 팜플로나로 가는 길 옆 테바스성에 바야르가 다가갔다.',
    '한쪽 사다리에서 양동이 소리를 내자 수비병의 투구가 한꺼번에 그쪽으로 기운다.',
    '한편으로 시선을 끌어라. 다른 쪽 입구로 파고들어 성탑 수비장을 잡는다.',`
    mm....ccc...mm
    m...c....c...m
    ....c....c....
    cc.cccccccc.cc
    m............m
    .f...ff.......
    ..f....f...f..
    .......m..ff..
    ..............
    ..............
    mmmm.......mmm`,[
    ['navarreBY',7,1,4],['archer',5,2],['archer',9,2],['spear',2,4],['infantry',11,4],
    ['infantry',8,4],['spear',5,5],['musket',10,5],['cannon',6,2],['spear',3,2],
  ],{from:'south',choose:walls,siege:gate(2,11)}),

  pamplona:field('얼어붙은 군화','navarre','tercio','카스티야',
    '팜플로나의 수비대가 포위에 맞섰다. 추위 속에 식량까지 줄어들자 프랑스군 진영에서 철수가 논의된다.',
    '발에 감은 천이 땅에 얼어붙는다. 모닥불을 밟고 온 병사가 말안장에 두 손을 얹는다.',
    '부상자들이 산길로 올라간다. 다섯 턴 동안 진영을 지켜 주자!',`
    mm........cccc
    .m...f.....c.c
    ....fff....ccc
    .........f...c
    .c.....ff.....
    ......ff......
    .c...........c
    .......f...ccc
    ...m..f....c.c
    ..mm......cccc
    mmm...........`,[
    ['navarreBY',10,5,3],['spear',8,4],['spear',8,7],['infantry',7,3],['infantry',7,6],
    ['musket',9,4],['archer',9,6],['cavalry',8,1],['cavalry',8,9],['cannon',11,3],
  ],{theme:'snow',choose:rear,win:{hold:5}}),

  spurs:field('등을 보인 박차','spurs','england','잉글랜드',
    '테루안에 보급품을 들여보내려 출동한 프랑스 기병대가 기네가트 부근에서 헨리 8세와 막시밀리안의 연합군에 쫓긴다.',
    '명령을 전하던 나팔수가 되돌아왔다. 첫 소절이 채 끝나기도 전에 옆으로 달아나는 말에 떠밀렸다.',
    '한꺼번에 돌아서면 서로 받힌다! 내가 생울타리 앞에 버티는 동안 차례로 빠져라.',`
    ..........ffff
    ....f.......ff
    .....ff.......
    ....ff...f....
    ..f...........
    ..f...........
    .ff...........
    .......ff.....
    ....ff......ff
    ...ff.......ff
    .............f`,[
    ['spurBY',10,5,4],['cavalry',8,4],['cavalry',8,6],['cavalry',7,2],['cavalry',7,8],
    ['archer',10,3],['archer',10,7],['archer',9,5],['spear',11,4],['infantry',11,6],
  ],{choose:lances,route:route('defend','방어','바야르가 생울타리 앞에서 적 차례를 세 번 연속 넘기세요.',
    stage('생울타리 앞','방어',[[3,4],[3,5],[3,6]],3))}),

  villa:field('아침상 옆의 칼','villa','tercio','콜론나 부대',
    '프랑스 선발대가 알프스를 돌아 내려왔다. 라 팔리스와 바야르 일행은 프로스페로 콜론나가 머무는 마을 쪽으로 말을 몬다.',
    '활짝 열린 문 너머로 나무 식탁이 보인다. 처마에 비친 그림자가 갑자기 둘로 갈라진다.',
    '동네가 다 깨기 전에 돌아가자. 라 팔리스가 큰길을 틀어막으면 콜론나를 붙잡아라.',`
    mm............
    .......cc...cc
    .....f.c.....c
    ...f.....cc...
    .......c..c...
    .......c......
    .......c..cc..
    ...ff.........
    .......cc...cc
    ....f..c.....c
    ..fff.........`,[
    ['prosperoGC',11,5,4],['cavalry',8,3],['cavalry',8,7],['cavalry',9,5],['infantry',10,4],
    ['infantry',10,6],['spear',7,2],['spear',7,8],['archer',9,8],['musket',10,2],
  ],{choose:lances,ally:['paliceGC']}),


  marignano:field('어둠 속의 방울','marignano','swiss','스위스',
    '밀라노 남동쪽에서 스위스 보병의 돌격이 시작되었다. 밤이 깊어지자 바야르가 속한 프랑스 기병은 여러 갈래로 갈라졌다.',
    '낯익은 말방울 소리를 좇아 수로를 돌았다. 동이 트자 바로 앞의 장창에 흰 십자가가 보인다.',
    '흩어진 말을 찾느라 혼자 돌아다니지 마라. 저기 장창대장이 선 곳부터 함께 돌파한다.',`
    ...ff..rrr....
    ....ff..rr....
    .....f........
    .........ff...
    ...r......ff..
    ...rr.........
    ....rr........
    ....rr.....ff.
    ............ff
    .......ff.....
    m......rrr....`,[
    ['cantonBY',10,5,5],['spear',7,4],['spear',7,5],['spear',7,6],['spear',9,3],['spear',9,7],
    ['infantry',8,2],['infantry',8,8],['musket',10,4],['musket',10,6],['archer',11,5],
  ],{theme:'night'}),

  mezieres:field('읽히기를 기다리는 편지','meuse','kaiser','황제군',
    '나사우와 시킹겐이 메지에르 성벽을 포격한다. 바야르는 뫼즈강을 등지고 진지를 옮기며 구원군이 올 때를 기다렸다.',
    '무너진 벽돌을 치워 낸 자리에 큰 술통을 뉘었다. 뚜껑을 열자 화약 대신 젖은 흙이 쏟아졌다.',
    '돌무더기를 넘어오는 적을 막아라. 여섯 턴만 버티면 전령이 돌아올 거다!',`
    .ccc..ccc..ccc
    ...c..c....c..
    .c...c..c.....
    ..cc.....c....
    cccc..cc..cccc
    ..............
    .........f....
    ...f..........
    .....f......ff
    m.......ff....
    mm............`,[
    ['sickingenBY',10,5,5],['infantry',8,5],['infantry',8,6],['spear',7,3],['spear',7,7],
    ['cannon',11,3],['cannon',11,6],['musket',9,4],['musket',9,7],['cavalry',9,9],['spear',10,2],
  ],{choose:walls,win:{hold:6}}),

  robecq:field('등불을 가린 손','last','kaiser','황제군',
    '밀라노 공략이 길어지자 보니베는 바야르에게 로베코를 맡겼다. 밤을 틈타 황제군이 숙영지로 쳐들어왔다.',
    '작은 창에 차례로 불이 붙는다. 구두 한 짝을 든 채 달려 나온 보초가 골목을 가리킨다.',
    '말을 풀어라! 골목 끝에서 남쪽으로 꺾어 마을 동쪽 길로 빠져나가자.',`
    cc.ccc...fff..
    .c..c..cc..ff.
    .........c..ff
    ...cc..c......
    .c..c..c....ff
    ...c...c...ff.
    .c...cc.......
    ..............
    ..cc....cc....
    .....cc.c.....
    .cc..c.....fff`,[
    ['nightBY',8,6,4],['spear',6,3],['spear',6,7],['infantry',7,2],['infantry',8,8],
    ['cavalry',10,7],['musket',9,5],['musket',9,7],['cavalry',10,2],['infantry',5,8],
  ],{theme:'night',choose:rear,win:reach('마을 동쪽 길',[13,7],[13,8],[13,9])}),

  sesia:field('마지막 나팔','last','kaiser','황제군',
    '밀라노에서 물러나던 프랑스군을 황제군이 따라붙었다. 보니베가 다치면서 바야르에게 후위가 맡겨졌다. 기병에 섞여 총병들이 접근했다.',
    '수풀에서 연기가 솟더니 한참 뒤에 말 한 필이 넘어졌다. 강 쪽에서 다시 나팔이 울렸다.',
    '부상자 행렬이 빠져나갈 때까지 다섯 턴만 버텨라. 나팔 소리가 들리면 뒤를 돌아봐라.',`
    rrrr......fff.
    .rr.....f..ff.
    ..r....fff....
    .......f......
    .........ff...
    .....f........
    ...ff.........
    .......ff.....
    ..r.....f...ff
    .rrr......fff.
    rrr.......ff..`,[
    ['arquebusBY',10,5,5],['musket',8,3,0,'guard'],['musket',8,7,0,'guard'],['musket',9,6],
    ['cavalry',7,4],['cavalry',7,6],['cavalry',9,2],['cavalry',9,8],['spear',10,4],
    ['infantry',10,6],['infantry',11,5],
  ],{choose:rear,ally:['bonnivetBY'],win:{hold:5}}),
};
