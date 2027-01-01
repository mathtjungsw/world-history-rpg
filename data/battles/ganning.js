import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/ganning-sources.js';

const hero = 'ganning';
const signal = guideBy(hero);
const band = 'drumGN archGN pikeGN aidGN scoutGN mateGN';
const ships = 'mateGN archGN drumGN pikeGN aidGN scoutGN';
const starts = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
  keep:[[7,5],[6,6],[8,6],[6,4],[8,4]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
};
const stage = (name,action,cells,hold=0) => ({name,action,cells,hold});
const path = (kind,label,brief,...stages) => ({kind,label,unit:hero,leader:'감녕',brief,stages});

// 기존 감녕의 육상 병종은 기병이다. 강 위에서는 쾌선에 태운다.
function field(title,ref,history,sight,order,map,foe,options={}) {
  const { from='west', mine='wu', side='wei', name='조조군', us='손권군',
    ally, sea=false, choose=sea?ships:band, win=foe[0][0], route, ...more }=options;
  const [[x,y],...spots]=starts[from];
  const me=[[hero,x,y]];
  if(ally) me.push([ally,...spots.shift()]);
  const last=route?.stages.at(-1);
  const data=fight(title,side,map,{
    mine,us,name,me,foe,choose,size:[4,5],spots,
    names:{nuseon:name+' 누선',kwaeseon:name+' 쾌선'},
    win:last?{to:last.name,reach:last.cells}:win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,sight),signal(order)]],
    ...more,
  });
  if(sea){
    data.sea=true;
    data.ship='nuseon';
    for(const u of [...data.units,...data.muster.choose]){
      if([hero,'lingcaoGN','mateGN','scoutGN','lingtong'].includes(u.officer)) u.ship='kwaeseon';
    }
  }
  if(route){
    data.route=route;
    data.goal='목표: 감녕이 '+route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 감녕 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  ba:field('산을 등지고','yi',
    '유언이 죽자 아들 유장이 익주를 이었다. 심미와 누발, 감녕 등이 유장을 공격했다가 밀렸다.',
    '말발굽이 바위를 긁는다. 바퀴 자국이 끊어진 곳에서 심미가 두 갈래로 갈린 산길을 가리킨다.',
    '아래쪽에 말들이 쌓인다. 나를 따라 동쪽 고갯길까지 빠져나가자!',`
    mmmmm...mmmmmm
    mmmf....f...mm
    m....m..ff..mm
    ...f.mm.....fm
    ......f.......
    ........f.....
    ..f..m........
    .....m...mm..f
    m...ff..mmm...
    mmm......m...m
    mmmmm....mmmmm`,[
      ['yizhouGN',11,5,2],['cavalry',10,3],['archer',9,6],['spear',7,4],
      ['infantry',6,6],['archer',9,3],['spear',12,6,0,'guard'],
    ],{mine:'warlord',side:'shu',us:'감녕 일행',name:'유장군',ally:'shenmiGN',
      win:{to:'동쪽 고갯길',reach:[[13,4],[13,5],[13,6]]}}),

  xiakou:field('맨 뒤의 활','arrow',
    '손권군에 밀린 황조가 하구에서 물러났다. 앞질러 나간 가벼운 배 한 척이 후미까지 바짝 따라붙었다.',
    '뱃머리에 선 사내가 노를 더 세게 저으라고 재촉한다. 뒤쪽 군선들과 거리가 벌어졌다.',
    '저 선두의 능조를 막아라. 뱃전을 저쪽으로 돌려! 내가 쏜다.',`
    wwwssssssswwww
    wwssssssssswww
    ssssswwssssssw
    ssssswssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    sssssssswwssss
    wssssssswsssss
    wwssssssssswww
    wwwwsssssswwww`,[
      ['lingcaoGN',8,5,3],['kwaeseon',9,3],['kwaeseon',9,7],
      ['nuseon',11,6],['nuseon',12,3],['kwaeseon',10,5],['nuseon',11,8],
    ],{mine:'warlord',us:'황조군',side:'wu',name:'손권군',sea:true}),

  wulin:field('불배가 지나간 자리','wulin',
    '주유와 정보의 수군이 유비군과 합쳤다. 감녕은 주유를 따라 오림에서 조조군과 싸웠다.',
    '앞서간 황개의 불배에서 연기가 뿜어져 나온다. 옆으로 흘러나온 큰 배가 아군의 앞을 가렸다.',
    '바람이 바뀌기 전에 저 큰 배의 키를 부숴라! 황개의 배가 지나간 쪽으로 모여!',`
    wwwsssssssswww
    wssssssssssssw
    ssssssssssssss
    sssswwssssssss
    sssswsssssswss
    sssssssssswwss
    ssssssssssssss
    ssswssssssssss
    ssswssssssssss
    wsssssssssssss
    wwssssssssswww`,[
      ['watchGN',7,2,3,'hold'],['nuseon',6,3],['nuseon',8,3],['kwaeseon',4,5],
      ['kwaeseon',9,5],['nuseon',7,4],['kwaeseon',11,3],['nuseon',2,3],
    ],{from:'south',ally:'lingtong',sea:true}),

  yiling:field('지붕보다 높은 누대','walls',
    '이릉을 먼저 차지한 감녕의 병력은 새로 모은 이들까지 겨우 천 명이었다. 조인은 오륙천 명을 보냈다.',
    '흙벽에 꽂힌 화살 한 대가 슬그머니 기운다. 끝에 걸린 모자가 밥을 푸던 솥에 떨어졌다.',
    '모자는 건져서 주인한테 돌려줘라! 성 안에서 다섯 턴을 버틴다.',`
    mmmf.......fmm
    m....f.......m
    ...f....f.....
    .....ccccc...f
    f...cc...cc...
    .....c...c....
    ....cc...cc..f
    .f...ccccc....
    ....f.........
    m.....ff...f.m
    mmm........mmm`,[
      ['towerGN',7,1,3],['archer',4,2,0,'guard'],['archer',10,2,0,'guard'],
      ['infantry',2,5],['infantry',12,5],['cavalry',3,7],['spear',7,8],
      ['cavalry',11,7],['archer',8,9],['spear',6,2],
    ],{from:'keep',win:{hold:5}}),

  wan:field('흰 비단 끝의 아침','wan',
    '여몽은 공성 기구를 갖추는 사이에 구원병이 올까 걱정했다. 성에 먼저 오를 부대를 감녕에게 맡겼다.',
    '성 위에서 흰 비단이 바람에 뒤집힌다. 손바닥에 한 번 더 감자 뒤에서 북이 울린다.',
    '여몽의 북이 들릴 때 성 위로! 주광이 지키는 곳까지 단숨에 밀어라!',`
    m....cccc....m
    ....cccccc....
    ...cccccccc...
    ...c..cc..c...
    ..ff......ff..
    ..............
    f...f....f...f
    ...f......f...
    ..............
    ..............
    m...ff..ff...m`,[
      ['zhuguangGN',7,1,3,'hold'],['archer',4,2],['archer',9,2],['infantry',6,4],
      ['infantry',7,4],['spear',5,5],['spear',9,5],['cavalry',10,3],
    ],{from:'south',ally:'lvmeng'}),

  hefei:field('열흘이 넘도록','ford',
    '형주를 둘러싼 대치를 끝낸 손권이 합비로 향했다. 감녕도 그 원정에 나섰다. 장료는 출격 뒤 성의 수비를 다졌다.',
    '성루에서 쏜 화살이 가죽 덮개를 뚫는다. 뒤따르던 병사들이 덮개 밑에서 한데 엉켰다.',
    '우리 쪽 성벽 위의 이전을 물러서게 해라. 공성대가 흩어질 틈을 준다!',`
    mmmff.....cccc
    m...f....ccccc
    .........ccccc
    ..ff......cc.c
    .....f....cc.c
    ...........ccc
    .......ff.cc.c
    ...ff.....cc.c
    ......f..ccccc
    m...f....ccccc
    mmmff.....cccc`,[
      ['lidian',12,5,3,'hold'],['spear',9,4],['spear',9,6],['archer',10,3],['archer',11,7],
      ['infantry',8,5],['cavalry',7,3],['infantry',6,7],
    ],{ally:'jiangqinGN'}),

  ford:field('왜 북이 울리지 않느냐','ford',
    '철수하던 손권의 앞 부대가 멀리 떠나 있었다. 소요진 북쪽에 남은 이들에게 장료가 보병과 기병을 이끌고 들이닥쳤다.',
    '능통이 손권을 감싸고 나아간다. 다리에는 판자가 비었다. 북수가 손을 빤히 쳐다본다.',
    '능통! 주군을 부탁한다. 나는 길목을 한 턴 막고 다리 어귀로 가겠다. 북을 쳐라!',`
    mf..........mm
    .......ff....m
    ...f.....f....
    ....f.....f...
    ..............
    .....ff.......
    ...f......f...
    ..............
    ff...f...f....
    .........ffff.
    ddddddBBdddddd
    ff..........ff`,[
      ['zhangliao',5,3,3],['cavalry',4,5],['cavalry',3,6],
      ['infantry',5,2],['infantry',2,7],['archer',6,6],['spear',6,8],['cavalry',8,2],['archer',6,3],['spear',8,6],['infantry',8,4],
    ],{from:'east',ally:'lingtong',
      route:path('retreat','철수','감녕으로 길목에서 적 차례를 한 번 버리고 다리 어귀로 물러나세요.',
        stage('길목','방어',[[7,4],[7,5],[7,6]],1),stage('다리 어귀','철수',[[6,9],[7,9],[8,9]]))}),

  raid:field('등불이 별처럼','raid',
    '조조와 손권이 유수에서 맞섰다. 앞 부대를 맡은 감녕에게 적의 앞 진영으로 은밀히 들어가라는 명령이 떨어졌다.',
    '누군가 입에 문 나무를 잘근잘근 씹는다. 손을 들어 모두 멈추게 했다. 뿔처럼 벌어진 나무 울타리가 보인다.',
    '북쪽 녹각의 틈으로 들어가 남쪽 진 뒤를 쳐라. 소란이 퍼지기 전에!',`
    mmmf.....ff..m
    m..ff....f...m
    ...ff.........
    ......f.......
    .....mf..f....
    ....mm...ff...
    .....m....ff..
    ...f.....c....
    .....f..ccc...
    mf....f.......
    mmmf...ff...fm`,[
      ['campGN',10,7,2,'guard'],['archer',9,4],['spear',7,3],['cavalry',11,5],['spear',8,6],
      ['infantry',8,5,0,'guard'],['infantry',10,8,0,'guard'],['archer',9,7],['spear',8,2],
    ],{route:path('flank','우회','감녕이 북쪽 녹각 틈에서 한 번 멈춘 뒤 남쪽 진 뒤까지 진입하세요.',
      stage('녹각 틈','통과',[[6,2],[7,2],[7,3]]),stage('남쪽 진 뒤','진입',[[10,7],[11,7],[11,8]]))}),
};
