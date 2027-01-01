import { fight } from './gyeonhwon/kit.js';
import { wells as emperor } from './charles5/africa.js';
import { officers } from '../officers.js';
import { beat, come } from './army.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/hayreddin-sources.js';

const hero='hayreddinC5';
const order=guideBy(hero);
const deckhands='reisHR pilotHR renegadeHR doctorHR ropeHR';
const fleet=deckhands+' gunHR';
const west=[[1,4],[1,6],[2,3],[2,7],[0,5]];
const south=[[5,8],[9,8],[6,9],[8,9],[7,10]];
const north=[[6,1],[8,1],[5,2],[9,2],[7,0]];
const start={west:[2,5,west],south:[7,8,south],north:[7,2,north]};
const atGate=[[4,3],[9,3]];
const hold=turns=>({hold:turns});
const reach=(to,...cells)=>({to,reach:cells});
const post=(turn,id,text)=>[turn,[come(id)],adapted(hero,text)];
const wake=[[10,7],[10,8],[11,8]];
const flank={
  kind:'flank',label:'우회',unit:hero,leader:'하이렛딘',
  brief:'큰 범선 북쪽의 틈을 먼저 지나고 남쪽 항로로 돌아 나가세요. 두 곳 모두 기함으로 행동을 마쳐야 해요.',
  stages:[
    {name:'범선 북쪽',action:'통과',cells:[[6,2],[7,2],[7,3]],hold:0},
    {name:'남쪽 항로',action:'차단',cells:wake,hold:0},
  ],
};

// 노를 젓는 포격선과 가벼운 군선에는 기존 누선·쾌선의 이동과 사거리를 적용한다.
// 육지의 포대는 배에 올리지 않는다. 인원·배치·수심과 바람의 효과는 게임용 각색이다.
function battle(title,ref,context,sight,command,map,side,name,foe,options={}) {
  const {from='west',early=false,sea=false,allies=[],turns=[],win=foe[0][0],...more}=options;
  const [x,y,spots]=start[from];
  const me=[[hero,x,y],...allies];
  const targets=typeof win==='string' && win.includes(' ') ? win.split(' ') : null;
  const data=fight(title,side,map,{
    mine:'corsair',name,us:early?'하이렛딘 선단':'오스만 함대',me,foe,spots,win:targets?foe[0][0]:win,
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
    data.goal='목표: '+labels.join(' · ')+' 모두 격파 · 하이렛딘이 퇴각하면 패배 · 도전: 장수 전원 생존';
  }
  if(sea){
    data.sea=true;
    data.ship='nuseon';
    for(const u of [...data.units,...data.muster.choose]){
      if(u.officer==='soldierCannon') u.ashore=true;
      if(['pilotHR','ropeHR','turgutHR'].includes(u.officer)) u.ship='kwaeseon';
    }
  }
  if(data.route) data.goal='목표: 하이렛딘이 범선 북쪽 통과 → 남쪽 항로 차단 · 기함 퇴각 시 패배 · 도전: 장수 전원 생존';
  return data;
}

export const fields = {
  naples: battle('바람이 멎은 저녁',sources.early,
    '형 오루치와 동생 흐즈르가 갤리선 세 척을 이끌고 나폴리의 큰 범선에 접근했다.',
    '상대의 난간이 우리 돛대 중간에 닿는다. 뱃전을 붙이려는 순간 해가 기운다.',
    '네 턴 동안 저 큰 배를 놓치지 마라. 해가 지면 형의 등을 보고 노를 거둔다.',`
    ssssssssssssss
    sssswsssswwwss
    sssswsssssssss
    sssswsssssssss
    sssswwssssssss
    ssssswssssssss
    ssssswssssssss
    sssssswsssssss
    sssssswsssssss
    sssssswswwwsss
    ssssssssssssss`,'kaiser','나폴리',[
      ['nefHR',10,5,2,'guard'],['nuseon',8,3],['kwaeseon',7,6],['kwaeseon',10,7],
      ['nuseon',11,4],['nuseon',9,5],['kwaeseon',6,4],
    ],{sea:true,early:true,allies:[['orucHR',2,6]],win:hold(4)}),

  board: battle('세 번째 갈고리',sources.early,
    '첫 공격으로 결판이 나지 않았다. 새벽에 형제가 큰 배의 양쪽에 다시 달라붙었다.',
    '갑판에 굴러다니던 사과가 한쪽으로 쏠린다. 고물에서 세 번째 갈고리가 날아온다.',
    '돛대 옆은 미끄럽다. 줄을 붙들고 나폴리 선장에게 가자!',`
    ssssssssssssss
    ssssssssssssss
    ssss........ss
    ..............
    ....m.......c.
    ........m..m..
    ............c.
    ..............
    ssss........ss
    ssssssssssssss
    ssssssssssssss`,'kaiser','나폴리',[
      ['nefHR',10,5,3,'guard'],['infantry',7,4],['infantry',7,6],['spear',9,7],
      ['musket',10,3],['archer',9,5],['spear',6,5],['archer',11,7],
    ],{theme:'deck',early:true,allies:[['orucHR',2,6]],turns:[post(3,'nefHR','갈고리를 걷어라. 선장이 직접 내려온다!')]}),

  convoy: battle('베자이아의 보급선',sources.early,
    '베자이아의 에스파냐 요새는 바다로 식량을 받아야 했다. 형제가 그 항로에 나섰다.',
    '포대 뒤에서 자루를 받아 나를 사람들이 긴 줄을 섰다.',
    '보급선을 이끄는 호위선장을 막아라. 형이 뭍으로 오르기 전에 길을 끊는다.',`
    mmm.sssssss.mm
    mmm.sssssssc..
    ...csssssssss.
    ..sswwwwsssss.
    ..ssssswsssss.
    ..ssssswsssss.
    ssssssssswwww.
    sssssssssssss.
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'tercio','에스파냐',[
      ['escHR',7,2,3],['nuseon',5,4],['nuseon',8,4],['kwaeseon',4,5],
      ['kwaeseon',9,6],['kwaeseon',11,3],['nuseon',6,1],['kwaeseon',7,5],
    ],{sea:true,early:true,from:'south',allies:[['orucHR',6,8]]}),

  jijel: battle('지젤의 두 깃발',sources.early,
    '흐즈르는 제노바 수비대에 맞설 이들을 산지에서 모아 형과 함께 지젤을 노렸다.',
    '산 쪽 봉우리에서 연기가 오른다. 모래톱을 건널 시간이다.',
    '수비장이 바다 쪽을 보는 사이 비탈을 돌아라. 산길을 내 준 사람들을 기다리게 하지 마라.',`
    mm............
    mm....ccc..mmm
    mmmmc....c.mmm
    mm....ff.....m
    mm.f......ff.m
    ...f......ff.m
    ...f..........
    ss............
    ss.........sss
    ssss.......sss
    ssss.....sssss`,'kaiser','제노바',[
      ['genoHR',7,1,3,'guard'],['infantry',6,4],['infantry',4,3],['archer',9,3],
      ['spear',9,6],['spear',4,6],['musket',7,3],['archer',5,2],
    ],{early:true,from:'south',allies:[['orucHR',6,8]]}),

  gulf: battle('포대 아래의 돛',sources.brothers,
    '에스파냐 함대가 비제르트를 거쳐 튀니스만에 들어왔다. 흐즈르는 해안 포대 아래에 배를 모았다.',
    '배 위의 포수와 뭍의 포수가 서로 먼저 쏘겠다고 손을 든다.',
    '다섯 턴 버틴다. 만 안쪽의 배가 빠져나갈 물길을 남겨 둬라.',`
    fff...ssssssss
    fff...swssssss
    ..csssswssssss
    ssssssswssssss
    ssssssswwsssss
    ssssssssswssss
    ssssssssswssss
    .sssssssswssss
    ...cssssswssss
    fff..c..ssssss
    ........ssssss`,'tercio','에스파냐',[
      ['escHR',11,6,3],['nuseon',8,5],['kwaeseon',9,4],['kwaeseon',5,3],
      ['nuseon',8,7],['kwaeseon',10,8],['nuseon',12,3],['kwaeseon',6,6],
    ],{sea:true,early:true,win:hold(5)}),

  strand: battle('몬카다의 상륙군',sources.landing,
    '우고 데 몬카다가 이끈 원정대가 알제 앞에 상륙했다. 형의 자리를 이은 하이렛딘이 군사를 이끌었다.',
    '말을 내리고도 모래에 발이 푹 빠진다. 북쪽 언덕 위에 지휘관의 기치가 보인다.',
    '상륙군이 줄을 갖추기 전에 몬카다를 친다. 강어귀를 건너오는 병사를 살펴라.',`
    ssssssssssssss
    ssss.......sss
    .r...........s
    .r.......ff..s
    ..rr.........s
    ....rr........
    ......r.rrrr..
    ffff........rr
    ffff..c.......
    ffff.....cffff
    ..........ffff`,'kaiser','몬카다군',[
      ['moncadaHR',7,2,4],['infantry',9,3],['spear',5,4],['spear',8,5],
      ['musket',4,6],['archer',10,6],['musket',6,2],['cannon',11,4],['infantry',6,5],
    ],{early:true,from:'south'}),

  return: battle('알제로 돌아가는 길',sources.exile,
    '쿠쿠의 아흐마드에게 알제를 내준 하이렛딘이 다시 군사를 모았다. 수비군이 성 밖으로 나왔다.',
    '지난번에 버리고 간 닻이 들판 한가운데 녹슨 채 놓여 있다.',
    '우리를 몰아낸 아흐마드가 직접 나왔다. 성벽과 기마대 사이를 갈라라.',`
    .....mmmm.....
    ........f.....
    .ffff...f...c.
    ......m.f...c.
    ............c.
    ..............
    ...........fc.
    ...fff......c.
    mmmfff........
    mmm.mmm.....mm
    mmm.mmm.....mm`,'algiers','쿠쿠',[
      ['kadiHR',10,4,4],['cavalry',8,3],['cavalry',7,7],['spear',6,4],
      ['spear',9,6],['archer',7,5],['archer',11,6],['infantry',5,7],['infantry',10,3],
    ],{early:true}),

  crotone: battle('크로토네의 두 배',sources.bio,
    '하이렛딘의 항해 연표는 칼라브리아의 크로토네항을 습격할 때 에스파냐 군선 두 척을 거론한다.',
    '긴 배 옆에 더 작은 배가 숨어 있다. 둘이 나란히 노를 내린다.',
    '호위선장과 그 앞의 첫 경비선을 함께 막는다. 항구 안 포대에 옆구리를 오래 보이지 마라.',`
    sssssssssss..m
    sssssssssss..m
    ssssswsssss..m
    ssssswssssss.m
    ssssswssssssc.
    ssssswssssss..
    sssssswwwsssss
    sssssssswsssss
    sssssssswsssc.
    ssssssssws....
    ssssssssss.mmm`,'tercio','크로토네',[
      ['escHR',10,5,4,'guard'],['kwaeseon',8,5,0,'advance','첫 경비선'],['nuseon',10,3],['kwaeseon',6,7],
      ['nuseon',11,6],['nuseon',9,7],['kwaeseon',7,3],['cannon',12,4,0,'hold'],
    ],{sea:true,early:true,win:'escHR kwaeseon-1'}),

  penon: battle('페뇬의 부서진 벽',sources.algiers,
    '알제 앞 작은 섬의 에스파냐 요새 때문에 배를 먼 해변에 끌어 올려야 했다. 바르가스는 항복을 거부했다.',
    '날마다 같은 돌을 향해 포를 쏘았다. 밧줄을 걸 만한 틈이 보인다.',
    '두 틈으로 올라가 바르가스의 수비대를 꺾는다. 포대 앞에서 한 줄로 서지 마라.',`
    ss..c....c..ss
    ss.....cc...ss
    ss..........ss
    cccc.cccc.cccc
    sssm......msss
    sss........sss
    sss...m.m..sss
    ssss......ssss
    ssss......ssss
    ssss......ssss
    ssss......ssss`,'tercio','에스파냐',[
      ['vargasHR',8,1,4,'guard'],['musket',7,2],['infantry',9,3],['infantry',5,5],
      ['spear',4,3],['spear',8,5],['cannon',6,1,0,'hold'],['archer',5,2],['musket',10,5],
    ],{early:true,from:'south',turns:[post(3,'vargasHR','바르가스가 포대에서 내려온다. 무너진 돌을 디뎌라!')]}),

  reggio: battle('레조의 정박지',sources.tunis,
    '술탄의 함대를 맡은 하이렛딘이 메시나 해협을 지나 레조의 정박지를 기습했다.',
    '뭍에서 닻을 올리라고 외치는 소리가 바다 위까지 울린다.',
    '항구를 빠져나가는 경비장부터 쳐라. 돌아올 배가 지날 틈은 열어 둬라.',`
    ..............
    ...csssssc....
    ..sssssssss...
    ..swwssssssss.
    ..swsssssssss.
    .cswsssssswss.
    ssswsssssswss.
    ssswsssssswsss
    ssssssssssswww
    ssssssssssssss
    ssssssssssssss`,'kaiser','레조',[
      ['watchHR',7,2,4],['nuseon',5,4],['nuseon',8,3],['kwaeseon',10,4],
      ['kwaeseon',6,6],['nuseon',3,4],['kwaeseon',9,5],['nuseon',6,1],['kwaeseon',12,5],
    ],{sea:true,from:'south'}),

  pharos: battle('등대 아래의 배들',sources.coast,
    '레조에 이어 메시나의 등대 부근에서 하이렛딘의 선단이 배들을 공격했다.',
    '해협 양쪽에서 밀려든 물결이 서로 머리를 맞댄다.',
    '가운데 두 포격선을 노린다. 물살을 읽고 선수를 먼저 돌려라.',`
    mmm..........m
    .....sssss...m
    .cssssssswww..
    sssssssswwwsss
    ssssssswwsssss
    ssssswwwssssss
    sssswwssssssss
    ssssssssssssss
    sswwwssssssc..
    ....ssssss....
    ....sss....mmm`,'kaiser','해협',[
      ['watchHR',11,6,4],['kwaeseon',7,5],['nuseon',9,4,0,'advance','북쪽 포격선'],['nuseon',10,6,0,'advance','남쪽 포격선'],
      ['kwaeseon',9,8],['kwaeseon',5,7],['nuseon',6,2],['kwaeseon',11,3],
    ],{sea:true,win:'nuseon-1 nuseon-2'}),

  lucida: battle('산루치도의 언덕',sources.tunis,
    '하이렛딘의 함대가 칼라브리아 연안을 따라 산루치도 성채로 향했다.',
    '언덕의 바람이 불씨를 우리 쪽으로 날린다. 포수가 화약통을 젖은 천으로 쌌다.',
    '내가 두 성문 가운데 한 곳에 닿아야 한다. 연기가 걷히기 전에 언덕을 올라라.',`
    mmmm..cc...mmm
    mmmm.......mmm
    mmmm.......mmm
    cccc.cccc.cccc
    mmm....m....mm
    mmm....m....mm
    mmmff.....ffmm
    ...ff.....ff..
    .ff...........
    ..........fff.
    ..............`,'tercio','칼라브리아',[
      ['fortHR',8,2,3,'guard'],['infantry',5,4],['spear',9,3],['spear',7,6],
      ['musket',5,5],['archer',4,3],['musket',10,5],['cannon',7,2,0,'hold'],['infantry',10,2],
    ],{from:'south',win:reach('성문 앞',...atGate)}),

  tunis: battle('튀니스의 두 왕자',sources.tunis,
    '하이렛딘이 하프스 왕실의 후계 다툼을 내세워 상륙했다. 술탄 하산 측은 주변 부족에 도움을 청했다.',
    '두 왕자의 이름을 새긴 깃발이 모래바람에 엉켰다.',
    '기병장이 우리 포를 돌아들어 온다. 저 기마대부터 막아라!',`
    ..............
    fff...........
    .....ff....cc.
    rrbr..........
    r...rr......c.
    .c....rr....c.
    ........r...c.
    s....ff...cc..
    s....ff..ff...
    ssssss........
    ssssssssss....`,'tunis','하프스',[
      ['hafsidHR',10,4,3],['cavalry',7,7],['cavalry',8,5],['infantry',10,6],
      ['spear',9,3],['archer',6,3],['musket',8,6],['archer',11,3],['cavalry',5,5],
    ],{theme:'sand'}),

  wells: battle('우물가의 싸움',sources.tunisBattle,
    '골레타가 뚫린 뒤 카를 5세가 직접 튀니스로 행군했다. 하이렛딘은 우물 부근에서 그를 기다렸다.',
    '남쪽에서 흰 먼지가 올라온다. 시난의 소매에 채 마르지 않은 소금 자국이 보인다.',
    '우물가를 다섯 턴 지킨다. 우리는 물이 있는 쪽을 안다. 돌아갈 길도 기억해 둬라.',emperor.rows.join('\n'),'kaiser','황제군',[
      ['charles5',7,8,4],['alarconC5',6,8,2],['albaC5',8,9,2],['spear',6,6],
      ['spear',10,6],['musket',9,8],['musket',4,6],['cannon',8,7],['infantry',7,7],['infantry',10,8],
    ],{from:'north',theme:'sand',allies:[['sinanC5',4,3],['cachidiabloC5',10,3]],win:hold(5)}),

  mahon: battle('마온의 낯익은 깃발',sources.mahon,
    '튀니스에서 물러난 하이렛딘은 메노르카의 마온으로 향했다. 일대에서는 황제 함대가 돌아오고 있다는 소문이 돌았다.',
    '항구에서 반갑게 손을 흔들던 이가 멈칫하더니 뛰어간다. 종이 울린다.',
    '상륙대가 골목에 갇힌다. 내가 항구 뒤 언덕까지 가서 길을 살핀다.',`
    ssss..........
    ssss......fff.
    ss....cc..mm..
    ...ff...c...mm
    ............mm
    .........c..mm
    ......f.......
    s.....f....c..
    s.......c.....
    ssssss......mm
    sssssssss...mm`,'tercio','마온',[
      ['fortHR',10,4,3],['spear',6,4],['infantry',7,3],['infantry',8,5],
      ['spear',7,7],['infantry',10,7],['archer',9,3],['archer',11,6],['spear',6,6],
    ],{win:reach('항구 뒤의 언덕',[10,3],[10,4],[11,4])}),

  corfu: battle('코르푸의 성포',sources.islands,
    '오스만군이 코르푸섬에 상륙했다. 하이렛딘의 배들은 베네치아 요새의 대포가 닿는 바다로 들어갔다.',
    '흰 포연이 보인다. 소리가 닿기 전에 첫 물기둥이 오른다.',
    '포격을 피하며 다섯 턴 해안을 지킨다. 배 사이를 벌려라!',`
    ssssssssssss.m
    swwwwsssssss.m
    ssssswssssss.m
    ssssswsssss..m
    ssssswsssss.c.
    sssssswwssss..
    sssssssswsssc.
    sssssssswssc..
    sssssssswss.mm
    ssssssssss..mm
    ssssssssss....`,'kaiser','베네치아',[
      ['escHR',10,6,3],['kwaeseon',6,3],['nuseon',9,5],['cannon',12,4,0,'hold'],
      ['cannon',11,7,0,'hold'],['kwaeseon',7,6],['kwaeseon',8,3],['nuseon',10,2],['nuseon',9,8],
    ],{sea:true,win:hold(5)}),

  paros: battle('파로스의 해안길',sources.islands,
    '코르푸 포위를 거둔 뒤 하이렛딘은 에게해 섬들을 공격했다. 베네치아계 영주가 다스리던 파로스도 그 길에 있었다.',
    '바닷가에서 거둔 종을 산길 위로 옮기고 있다. 꼭대기에 닿으면 건너 골짜기까지 들릴 것이다.',
    '바위 사이로 오르는 두 길을 잡아라. 수비장을 찾아 저항을 멈추게 해야 한다.',`
    sssss.mm......
    sssss.mm......
    sssss.....cc..
    ss..mm.....c..
    .......m..f.mm
    .......m..f.mm
    s........mf.mm
    s...fff.......
    ssss...mm.c...
    ssss...mm..fff
    ssss...mm.....`,'kaiser','파로스',[
      ['isleHR',10,3,3],['infantry',6,3],['spear',7,6],['archer',9,4],
      ['archer',10,6],['infantry',9,7],['musket',11,5],['spear',6,7],['infantry',5,4],
    ],{}),

  skiathos: battle('스키아토스의 바위성',sources.skiathos,
    '하이렛딘이 볼로스만 입구의 스키아토스에 왔다. 바위 위에 성이 있었고 함대에는 노를 저을 사람이 모자랐다.',
    '포탄이 바위에 박힐 때마다 작은 돌이 해변까지 굴러온다.',
    '해안에서부터 돌 틈을 따라 올라간다. 성 안쪽 수비장을 쳐라.',`
    mmmm..ccc.mmmm
    mmmm......mmmm
    mmmm.......mmm
    cccc.cccc.cccc
    mmmm..mmm.mmmm
    mmmm.......mmm
    ssm........mmm
    ssm...m.m..mmm
    ssss.......sss
    ssss.......sss
    ssssss...sssss`,'kaiser','스키아토스',[
      ['isleHR',7,1,4,'guard'],['spear',4,3],['spear',9,3],['archer',8,2],
      ['musket',5,5],['infantry',9,6],['archer',6,2],['cannon',10,2,0,'hold'],['infantry',7,5],
    ],{from:'south'}),

  carrack: battle('멈춰 선 큰 돛',sources.islands,
    '오스만 함대가 프레베자에서 나와 신성동맹 함대를 뒤따랐다. 바람이 약해지자 콘둘미에로의 큰 범선이 뒤처졌다.',
    '돛은 늘어졌는데 포문은 하나씩 열린다. 포수가 수면에 닿을 만큼 낮게 포구를 내린다.',
    '큰 배와 마주 서지 마라. 내가 먼저 그 북쪽 틈을 지나 남쪽 항로로 돌겠다.',`
    ...sssssssss..
    sssssssssswww.
    ssssssssssswss
    sssswsssssswss
    sssswsssssssss
    ssssswssssssss
    ssssswssssssss
    ssssswwwwsssss
    ssssssssswssss
    .....sssswssss
    .......sswssss`,'kaiser','동맹',[
      ['condHR',8,4,6,'hold'],['nuseon',11,4],['nuseon',6,4],['kwaeseon',8,6],
      ['kwaeseon',7,5],['nuseon',10,6],['nuseon',9,3],['kwaeseon',5,3],['kwaeseon',12,7],['kwaeseon',10,8],
    ],{sea:true,win:reach('남쪽 항로',...wake),route:flank}),

  preveza: battle('프레베자의 바람',sources.battle,
    '안드레아 도리아의 노선과 범선이 서로 떨어졌다. 하이렛딘은 투르구트와 살리흐를 비롯한 선장들에게 대열을 펴게 했다.',
    '도리아의 기함에서 깃발이 바뀌는데 바깥 돛배들이 따라 돌지 못한다.',
    '가운데 나선 두 경비선을 쳐서 길을 낸다. 큰 돛만 올려다보다 옆의 노를 놓치지 마라.',`
    ........ssssss
    ....csssssssss
    ..swwwssssssss
    ssssswsssswwws
    ssssswssssssss
    ssssssssssssss
    ssssswssssssss
    ssssswssswwwss
    ..cssswwwsssss
    ......ssssssss
    ........ssssss`,'kaiser','신성동맹',[
      ['doriaC5',11,4,4,'guard'],['kwaeseon',8,3,0,'advance','북쪽 경비선'],['kwaeseon',8,6,0,'advance','남쪽 경비선'],['nuseon',10,2],
      ['nuseon',11,6],['nuseon',9,5],['kwaeseon',6,4],['kwaeseon',6,7],['nuseon',10,8],['kwaeseon',7,2],
    ],{sea:true,allies:[['salihHR',2,6],['turgutHR',3,5]],win:'kwaeseon-1 kwaeseon-2'}),

  cattaro: battle('카타로만의 입구',sources.france,
    '신성동맹이 차지한 카스텔누오보를 되찾기 위해 하이렛딘이 주력과 공성포를 싣고 카타로만에 들어왔다.',
    '협수로를 지날 때마다 포신을 묶은 밧줄이 배 밑바닥을 긁는다.',
    '포를 부릴 곳까지 길을 낸다. 만 입구를 지키는 호위선장을 먼저 물리쳐라.',`
    mm...ssssss...
    mm.c.ssssss.mm
    mm.sswsssss.mm
    mm.sswssssscmm
    mm.m.wsssss.mm
    mm...swws.m.mm
    mm.sssswss..mm
    mm.sssswwws.mm
    mm.ssssssss...
    .....sssss....
    .....sssss....`,'tercio','카타로만',[
      ['escHR',7,2,4],['nuseon',6,4],['kwaeseon',7,5],['kwaeseon',5,6],
      ['nuseon',9,4],['kwaeseon',4,2],['nuseon',6,1],['kwaeseon',8,6],['nuseon',10,3],
    ],{sea:true,from:'south'}),

  battery: battle('진지로 쏟아진 수비대',sources.castel,
    '포위가 길어지자 사르미엔토의 수비대가 오스만 진영을 기습했다. 하이렛딘의 천막도 위험해졌다.',
    '땅에 묻은 포반의 바퀴가 미동도 하지 않는다. 저쪽에서는 천막을 베는 소리가 들린다.',
    '다섯 턴 진지를 지킨다. 천막은 내줘도 포를 버리진 않는다!',`
    ssssss...mmm..
    sss...........
    sss...ff....c.
    s..c........c.
    ............c.
    .c..f.....ff..
    ....f.......c.
    ...c....ff..c.
    ........ff..c.
    sss...mmmm....
    sss...mmmm....`,'tercio','에스파냐',[
      ['sallyHR',10,4,4],['spear',7,3,1,'guard'],['musket',7,6],['spear',6,4,1,'guard'],
      ['infantry',9,7],['infantry',8,4],['musket',11,5],['musket',6,7],['infantry',10,2],
    ],{win:hold(5)}),

  upper: battle('위쪽 요새의 포연',sources.castel,
    '하이렛딘은 위쪽 요새를 공략의 열쇠로 보고 포격을 집중했다.',
    '포탄이 만든 둔덕 뒤에 사다리를 눕혀 두었다. 수비병들이 그 위에 기름을 붓는다.',
    '높은 곳의 수비장을 쳐라. 낮은 성벽에 난 틈은 다음에 쓸 길이다.',`
    mm.....c...mmm
    mm...cc.cc.mmm
    mm.........mmm
    cccc.cccc.cccc
    mmm..f....fmmm
    mmm........mmm
    mmm....m....mm
    mmmff....ff.mm
    ..............
    ..............
    ..............`,'tercio','에스파냐',[
      ['fortHR',6,1,4,'guard'],['musket',4,3],['musket',9,3],['spear',8,4],
      ['infantry',6,5],['spear',10,6],['spear',5,6],['archer',9,2],['cannon',7,1,0,'hold'],
    ],{from:'south',turns:[post(3,'fortHR','수비장이 움직인다. 성 아래에 몰린 부대부터 올려보내라.')]}),

  breach: battle('무너진 성벽 너머',sources.castel,
    '위쪽 요새가 넘어간 뒤에도 카스텔누오보의 수비병은 안쪽에서 버텼다. 하이렛딘이 마지막 공격을 지휘했다.',
    '어제 멀쩡했던 벽에 사람이 나란히 들어갈 길이 생겼다. 벽돌 더미 뒤에서 창끝이 솟는다.',
    '내가 안쪽 광장에 닿으면 진격을 멈춰라. 문과 무너진 벽, 양쪽으로 들어간다.',`
    mm.....c...mmm
    mm...cc.cc.mmm
    mm.........mmm
    cccc.cc.c.cccc
    mmm..f....fmmm
    mmm........mmm
    mmm....m....mm
    mmmff....ff.mm
    ..............
    ..............
    ..............`,'tercio','에스파냐',[
      ['sarmientoHR',8,1,5],['spear',4,3],['infantry',9,3],['spear',7,5],
      ['archer',6,2],['musket',5,4],['musket',10,6],['infantry',7,4],['musket',9,2],['spear',4,6],
    ],{from:'south',win:reach('성벽 안쪽 광장',[6,2],[7,2],[8,2])}),

  strait: battle('다시 메시나 해협으로',sources.bio,
    '프랑스를 돕기 위해 마르세유로 향하던 하이렛딘이 레조 앞에 다시 나타났다. 항복 요구에 포성이 돌아왔다고 전한다.',
    '등대를 보던 늙은 선원이 손가락을 폈다. 아홉 해 전 배를 댔던 곳을 가리킨다.',
    '지난번 길을 거꾸로 지나간다. 포문 앞을 가로막는 경비장을 밀어내라.',`
    mmm..........m
    .....sssss...m
    .cssssssswww..
    sssssssswwwsss
    ssssssswwsssss
    ssssswwwssssss
    sssswwssssssss
    ssssssssssssss
    sswwwssssssc..
    ....ssssss....
    ....sss....mmm`,'kaiser','레조',[
      ['watchHR',9,6,4],['nuseon',6,5],['kwaeseon',7,7],['nuseon',10,4],
      ['kwaeseon',6,3],['nuseon',8,4],['kwaeseon',11,3],['nuseon',12,6],['kwaeseon',8,8],
    ],{sea:true,spots:[[1,4],[1,6],[3,2],[2,7],[0,5]]}),

  nice: battle('니스의 바닷가 성벽',sources.nice,
    '프랑스군과 오스만 함대가 사보이의 니스를 공격했다. 바다에서 성벽을 향해 포탄이 날았다.',
    '해안에서 신호를 보내던 사람이 천을 두 조각으로 찢어 양팔에 나눠 들었다.',
    '내가 아랫마을이 보이는 물길에 닿아야 한다. 포를 돌릴 자리를 비워라.',`
    .......c....mm
    ....c.....c.mm
    ....ssssss..mm
    sssssssssss...
    sssswwwsssss..
    wwwwsssswwss..
    ssssssssswss..
    ssssssssswwwss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'kaiser','사보이',[
      ['escHR',9,3,4],['nuseon',6,3],['nuseon',10,5],['kwaeseon',5,5],
      ['kwaeseon',8,4],['nuseon',7,6],['kwaeseon',9,6],['cannon',4,1,0,'hold'],['cannon',10,1,0,'hold'],
    ],{sea:true,from:'south',win:reach('아랫마을 앞 포격선',[5,2],[6,2],[7,2])}),

  citadel: battle('아랫마을과 성채',sources.nice,
    '니스의 아랫마을이 넘어갔지만 높은 성채는 저항했다. 황제 측 구원군이 온다는 소식도 들렸다.',
    '빈 포대가 하나둘 늘어난다. 프랑스군이 나눠 줄 화약도 바닥이 보인다.',
    '포를 다시 배에 실을 동안 다섯 턴 진지를 지킨다. 성문 아래에 오래 머물지 마라.',`
    mmm.......mmmm
    mmm....c..mmmm
    mmm.........mm
    cccc.cccc.cccc
    mm....m.m.....
    mmmm.......mmm
    mm..ff..m..mmm
    ......f....mmm
    sss.......f...
    sssss.........
    ssssss........`,'kaiser','사보이',[
      ['savoyHR',7,2,5,'guard'],['cannon',6,1,0,'hold'],['spear',9,3],['musket',4,3],
      ['musket',10,5],['infantry',6,5],['infantry',4,6],['spear',7,4],['musket',9,6],
    ],{from:'south',win:hold(5),turns:[post(3,'savoyHR','성문이 열린다. 포를 실은 수레에 길을 내어 주어라!')]}),

  lipari: battle('리파리의 마지막 포위',sources.bio,
    '툴롱을 떠난 하이렛딘이 이탈리아 해안을 따라 귀항했다. 리파리의 성이 항복을 거부하자 함대가 포격을 시작했다.',
    '마지막 남은 노 한 벌을 고치던 목수가 끝을 둥글게 다듬는다. 성 안 종소리가 잦아든다.',
    '여섯 턴 동안 포위선을 지킨다. 서로 노가 부딪치지 않도록 간격을 벌려라.',`
    mmm....c..mmmm
    mmm.c....c...m
    .....sssss...m
    ...sssssssss.m
    .swsssswssss.m
    sswsssswwwws..
    sswsssssssswss
    ssswwsssssswss
    ssssssssssswss
    ssssssssssswss
    ssssssssssssss`,'tercio','리파리',[
      ['escHR',6,2,4,'guard'],['cannon',4,1,0,'hold'],['cannon',9,1,0,'hold'],['nuseon',5,4],
      ['nuseon',8,3],['kwaeseon',10,5],['kwaeseon',6,5],['kwaeseon',8,6],['nuseon',6,3],['kwaeseon',3,5],
    ],{sea:true,from:'south',win:hold(6)}),
};
