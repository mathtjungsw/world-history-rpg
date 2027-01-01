import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/deruyter-sources.js';

const hero = 'deruyter';
const order = guideBy(hero);
const crew = ['sailDR','pilotDR','gunDR','docDR','oarDR','signalDR'];

function route(from,cells,to,finish,retreat=false) {
  return {
    kind:retreat?'retreat':'flank',label:retreat?'철수':'돌파',unit:hero,leader:'미힐 더 라위터르',
    brief:from+'에서 적 차례를 한 번 넘긴 뒤 '+to+'까지 이동하세요.',
    stages:[{name:from,action:'방어',cells,hold:1},{name:to,action:retreat?'철수':'집결',cells:finish,hold:0}],
  };
}

// 육상 두 전투를 제외하고는 전열함에 승선한다. 해안 포대는 육지에 남는다.
// 갑판장부터 신호수까지는 여러 항해의 직책을 나타내는 가상 장수다.
function field(title,ref,history,sight,command,map,side,name,foe,{via,company=[],reserves=crew,hold,land=false}={}) {
  const x=via?.kind==='retreat'?6:2;
  const spots=[[x-1,4],[x-1,6],[x,3],[x,7],[x-1,5]];
  const me=[[hero,x,5],...company.map(id=>[id,...spots.shift()])];
  const last=via?.stages.at(-1);
  const data=fight(title,side,map,{
    mine:'republicDR',us:'네덜란드',name,build:'west',
    names:{liner:name+' 전열함',frigate:name+' 프리깃',gunboat:name+' 무장 보트',cannon:name+' 포대',musket:name+' 총병'},
    me,foe,spots,choose:reserves.slice(0,spots.length+1).join(' '),size:[5,6],
    win:last?{to:last.name,reach:last.cells}:hold?{hold}:foe[0][0],
    turns:[[1,[],commentary(ref[0],null,history),adapted(null,sight),order(command)]],
    ...(!land && {sea:true,ship:'liner'}),
  });
  data.muster.suggest=reserves.slice(0,5-me.length);
  if(!land)for(const unit of data.units){
    if(!'sw'.includes(data.rows[unit.y][unit.x]))unit.ashore=true;
  }
  if(via) {
    data.route=via;
    data.goal='목표: 더 라위터르가 '+via.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 더 라위터르 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  bergen:field('베르헌옵좀 구원전',sources.youth,
    '에스파냐군이 베르헌옵좀을 포위했다. 마우리츠의 군대에 있던 외삼촌을 따라 열다섯 살 미힐도 포수로 싸움에 끼었다.',
    '둑 너머로 삽 끝이 보인다. 외삼촌의 손이 소년의 어깨를 누른다.',
    '저도 보입니다. 연기 걷히면 참호의 대장부터 노릴게요!',`
    ff....m..f...f
    ....f..ff..f..
    ...ff....f..m.
    .....f.....f..
    ......f.....f.
    .........f....
    ....f....f....
    ...f..f..f..f.
    ..f....ff...m.
    ff...m....ff..`,'spain','에스파냐',
    [['trenchDR',10,5,3,'guard'], ['infantry',6,3], ['spear',6,6], ['infantry',7,7], ['musket',9,2], ['musket',8,5], ['cannon',9,7], ['spear',11,2]],
    {land:true}),
  cape:field('상비센트곶 해전',sources.chase,
    '에스파냐에 맞서 독립을 선언한 포르투갈이 도움을 청했다. 헤이설스 제독을 따라온 미힐은 함대의 뒤를 맡았다.',
    '곶을 돌아서자 긴 돛대들이 보인다. 맨 뒤의 배부터 뱃머리를 돌려야 한다.',
    '후미를 자르려는 군함이 보이나? 이디아케스의 배가 돌아들기 전에 붙자!',`
    wwwsssssssssss
    ssswwsssssssss
    ssssswssssssss
    sssssswsssssss
    sssssssswsssss
    ssssssssswssss
    sssssssssswsss
    ssssssssssswss
    ssssssssssssws
    sssssssssssssw`,'spain','에스파냐',
    [['idiaDR',11,4,3,'guard'], ['liner',8,3], ['frigate',8,4], ['liner',9,6], ['gunboat',6,5], ['frigate',7,8], ['gunboat',7,1], ['liner',11,7]]),
  plymouth:field('플리머스 해전',sources.plymouth,
    '미힐은 상선 예순 척과 합류했다. 잉글랜드의 에이스큐는 호위대를 피해서라도 상선을 잡으려 했다.',
    '마지막 배의 앞돛이 반밖에 펴지지 않는다. 반대쪽에서 군함의 포문이 열린다.',
    '맨 뒤 상선 곁을 한 차례 지키고 선단 앞길로 나간다. 저 배도 같이 데려가야지!',`
    sssswsssssssss
    sssswsssssssss
    ssssswssssssss
    sssssswwssssss
    sssssssswwssss
    sssssssssswsss
    ssssssssssswss
    ssssssssssssww
    ssssssssssssss
    ssssssssssssss`,'england','잉글랜드',
    [['ayscueDR',10,4,3,'guard'], ['frigate',9,2,0,'guard'], ['frigate',9,6,0,'guard'], ['frigate',8,2], ['gunboat',7,3], ['liner',8,6], ['liner',11,7], ['gunboat',6,8], ['frigate',11,5]],
    {via:route('마지막 상선',[[5,6],[5,7]],'선단 앞길',[[10,3],[10,4]])}),
  knock:field('켄티시 노크 해전',sources.knock,
    '더 빗이 지휘하는 함대가 템스강 어귀에 다가갔다. 블레이크의 배들이 모래톱을 끼고 내려왔다.',
    '큰 배가 지나간 자리에서 물이 누렇게 솟는다. 측심줄이 금세 느슨해진다.',
    '배 밑에 모래가 닿기 전에 돌아! 깊은 쪽에서 블레이크의 기함을 노리자.',`
    sssswsssssssss
    sssswsssssssss
    sssswwssssssss
    ssssswssssssss
    ssssswwsssssss
    ssssssswssssss
    sssssssswsssss
    sssssssswsssss
    sssssssswsssss
    sssssssswwssss`,'england','잉글랜드',
    [['blakeDR',11,6,3,'guard'], ['liner',9,2], ['liner',8,3], ['liner',8,4], ['liner',9,5], ['frigate',6,8], ['gunboat',6,4], ['frigate',10,7], ['gunboat',8,7]],
    {company:['witteDR']}),
  dungeness:field('던저니스 해전',sources.dung,
    '다시 함대를 맡은 마르턴 트롬프에게는 해협을 통과시킬 상선들이 있었다. 블레이크의 배들이 도버에서 출항했다.',
    '배 두 척이 갈고리를 건 채 빙빙 돈다. 기울 때마다 포문으로 물이 든다.',
    '저 두 배를 떼어 내려 블레이크가 돌아온다. 우리가 그 사이를 가로막자!',`
    ssssssssswssss
    ssssssswwsssss
    ssssswwsssssss
    ssswwsssssssss
    swwsssssssssss
    wsssssssssssss
    sssssssssssssw
    ssssssssssswws
    sssssssswwwsss
    ssssssswssssss`,'england','잉글랜드',
    [['blakeDR',10,5,3,'guard'], ['liner',8,4], ['frigate',8,6], ['liner',9,3], ['gunboat',6,2], ['frigate',7,8], ['gunboat',7,5], ['liner',11,8]],
    {company:['maartenDR']}),
  portland:field('포틀랜드 사흘 해전',sources.portland,
    '집으로 가는 상선들을 호위하던 트롬프 함대가 포틀랜드 앞에서 블레이크와 맞닥뜨렸다. 미힐은 비터 람호에 있었다.',
    '상선 한 척이 바람을 못 받아 뒤처진다. 갈고리 끝이 적선의 난간을 긁는다.',
    '사흘 치 양식을 갑판에 올려라. 상선이 지나갈 동안 여기서 세 턴을 버틴다!',`
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssww
    sssssssssswwss
    ssssssswwwssss
    sssswwwsssssss
    swwwssssssssss
    wsssssssssssss`,'england','잉글랜드',
    [['blakeDR',9,5,3,'guard'], ['frigate',6,1], ['frigate',6,3], ['liner',8,4], ['gunboat',7,5], ['gunboat',7,7], ['liner',8,8], ['frigate',6,9], ['gunboat',9,3]],
    {company:['maartenDR'], hold:3}),
  gabbard:field('개버드 해전',sources.gabb,
    '멍크와 딘이 이끄는 잉글랜드 함대는 배가 서로의 포문을 가리지 않게 줄지어 다가왔다. 트롬프도 전열을 폈다.',
    '한 발이 옆구리를 때리자 뒤따라온 배가 같은 자리에 다시 한 발을 꽂는다.',
    '두 번 맞은 자리의 포수는 아래로! 저 줄의 한가운데서 멍크의 배를 찾아라.',`
    ssssswssssssss
    ssssswwsssssss
    sssssswwssssss
    ssssssswssssss
    ssssssswssssss
    sssssssswsssss
    sssssssswsssss
    sssssssswwssss
    ssssssssswssss
    ssssssssswssss`,'england','잉글랜드',
    [['monckDR',10,4,3,'guard'], ['liner',9,1], ['liner',8,2], ['liner',8,3], ['liner',8,5], ['liner',9,6], ['liner',10,7], ['frigate',6,8], ['gunboat',6,3]],
    {company:['maartenDR']}),
  scheveningen:field('스헤베닝언 해전',sources.dutch,
    '잉글랜드 함대가 항구들을 가로막았다. 봉쇄를 뚫으러 나온 트롬프가 기함 브레데로더호를 앞세웠다.',
    '기함 가까이서 총성이 울린다. 깃발은 그대로인데 갑판에서 손짓하는 사람이 보이지 않는다.',
    '가까운 뱃길부터 지키고 브레데로더 곁에 붙여라. 내가 올라가 보겠다!',`
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    sssssssssssssw
    ssssssssssswws
    ssssssssswwsss
    wwsssswwwsssss
    sswwwwssssssss
    ssssssssssssss`,'england','잉글랜드',
    [['monckDR',11,2,3,'guard'], ['gunboat',7,3], ['frigate',8,3], ['liner',7,4], ['gunboat',8,8], ['frigate',9,7], ['liner',10,5], ['frigate',11,6]],
    {via:route('기함 앞 물길',[[6,4],[6,5]],'브레데로더 곁',[[10,6],[10,7]])}),
  corsairs:field('아실라 항구 추격전',sources.golden,
    '미힐이 지브롤터에서 나와 뒤쫓은 알제 사략선이 아실라 항구로 달아났다. 그 배는 한 해 전 네덜란드에서 빼앗은 배였다.',
    '저녁 해가 돛에 걸렸다. 항구로 들어가는 배의 옆구리에 옛 글자 자국이 비친다.',
    '저 배는 얕은 데까지 갈 작정이구나. 선장이 더 들어가기 전에 옆구리를 겨눠라!',`
    ssssssssssssss
    wwwsssssssssss
    ssswwsssssssss
    ssssswwsssssss
    ssssssswssssww
    sssssssswwwwss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'algiers','알제 사략선단',
    [['raiderDR',10,6,3,'guard'], ['gunboat',6,3], ['frigate',8,2], ['gunboat',7,4], ['frigate',9,5], ['gunboat',6,7], ['gunboat',8,8], ['frigate',11,7]]),
  eagle:field('아실라 정박지 해전',sources.eagle,
    '11월 말 미힐이 아실라로 돌아왔다. 그곳에 닻을 내린 두 배를 알아본 사람이 있었다. 사략선의 포로였던 선장이었다.',
    '배의 이름을 듣고 도선사가 돛대를 하나씩 짚는다. 금빛 독수리호와 성 카타리나호다.',
    '닻을 준비해. 소리쳐 부르면 들릴 거리에서 금빛 독수리호의 선장을 상대하겠다!',`
    ssssssssssssss
    sssssswsssssss
    ssssssswssssss
    ssssssswssssss
    ssssssswssssss
    sssssssswsssss
    sssssssswsssss
    sssssssswsssss
    sssssssswsswss
    ssssssssswwsss`,'algiers','알제 사략선단',
    [['raiderDR',10,5,3,'guard'], ['frigate',8,3], ['frigate',8,7], ['gunboat',6,4], ['gunboat',6,6], ['liner',10,4], ['gunboat',9,8], ['frigate',7,2]]),
  soundings:field('니보르 첫 상륙 시도',sources.soundings,
    '덴마크의 섬을 되찾으러 온 미힐은 선장들을 불러 단정마다 수병을 배치했다. 니보르 바닷가에 스웨덴 기병이 나타났다.',
    '해가 지자 작은 배들이 해변 앞을 맴돈다. 높은 곳에서 발사한 포탄이 물을 때린다.',
    '돌아오는 단정부터 받아라. 세 턴을 버텨야 남은 사람들도 올라온다!',`
    sssssssswsss..
    sssssssswss..f
    ssssssswwss...
    sssssswssss...
    sssssswsss...f
    sssssswssss...
    sssssswssss...
    sssssswsss...f
    ssssssswsss...
    ssssssswsss...`,'vasa','스웨덴',
    [['swedeDR',10,4,3,'guard'], ['cannon',11,2,0,'guard'], ['musket',11,3,0,'guard'], ['cannon',11,6,0,'guard'], ['musket',10,7,0,'guard'], ['cannon',11,8,0,'guard'], ['musket',11,5,0,'guard'], ['gunboat',7,5], ['gunboat',8,4]],
    {hold:3}),
  kerteminde:field('케르테미네 상륙전',sources.kerteminde,
    '미힐은 니보르 남쪽에 빈 단정으로 소란을 일으키고 북쪽의 케르테미네로 향했다. 이번엔 직접 단정을 탔다.',
    '물이 차오른 뱃전에 병사들이 몸을 붙인다. 뭍으로 뛰어내릴 틈은 한 사람 너비다.',
    '내가 먼저 내리겠네. 해변을 지나 진지 대장을 몰아내고 뒤에 내릴 자리를 열자!',`
    ...ff..ffff...
    ....fff....ff.
    f....f..f.....
    .......ff.....
    ...f....f.....
    ......f.......
    .....f..f..f..
    ...f...f....f.
    ....ff....f...
    dd...f...ff...`,'vasa','스웨덴',
    [['swedeDR',11,4,3,'guard'], ['musket',9,3], ['musket',9,7], ['spear',8,5], ['infantry',7,4], ['cavalry',10,7], ['cannon',9,5], ['infantry',6,6], ['spear',8,8]],
    {land:true}),
  nyborg:field('니보르 포격전',sources.nyborg,
    '퓐섬의 들판에서 패한 스웨덴군이 니보르 안으로 들어갔다. 샤크 원수가 바다 쪽에서 도시를 쳐 달라고 요청했다.',
    '단정을 내렸던 물길 위로 지금은 군함이 늘어선다. 어두운 포문 사이로 지붕이 빼곡하다.',
    '여기서도 포가 닿네. 포대 옆의 지휘관을 겨누고 같은 신호에 맞춰 쏴라!',`
    sssswsssssss..
    sssswssssss..f
    ssssswwssss...
    ssssssswsss...
    sssssssswss..f
    ssssssssws....
    sssssssswss...
    sssssswwsss..f
    sssssswsss....
    sssssswsss....`,'vasa','스웨덴',
    [['swedeDR',10,5,3,'guard'], ['musket',11,3,0,'guard'], ['cannon',11,2,0,'guard'], ['cannon',11,6,0,'guard'], ['musket',10,8,0,'guard'], ['gunboat',7,4], ['frigate',8,7], ['gunboat',6,5]]),
  farina:field('카르타고곶 추격전',sources.farina,
    '튀니스에서 포로 교환을 교섭하던 미힐은 카르타고곶 부근에서 세 초승달호를 발견했다. 파리나만으로 가는 길은 다른 네덜란드 함정들이 막고 있었다.',
    '뱃머리를 홱 돌린 사략선이 기함 옆을 스치고 지나간다. 그 위의 포문들이 모두 열려 있다.',
    '저쪽에서 먼저 쏘면 우린 양쪽 갑판에서 답한다. 하산 레이스의 배를 따라붙게!',`
    ssssssswssssss
    ssssssswssssss
    ssssssswwsssss
    ssssssssswssss
    sssssssssswsss
    sssssssssswsss
    sssssssssswsss
    sssssssssswsss
    ssssssssswssss
    ssssssssswssss`,'algiers','사략선단',
    [['hasanDR',9,5,3,'guard'], ['gunboat',7,4], ['gunboat',7,7], ['frigate',8,3], ['gunboat',10,6], ['frigate',8,8], ['frigate',10,2], ['gunboat',6,5]]),
  river:field('시에라리온강 교역소 습격',sources.river,
    '시에라리온강에서 미힐은 얕은 물에 큰 배가 걸리자 단정들을 섬으로 보냈다. 잉글랜드 교역소를 돕기 위해 강 건너에서 배들이 들어왔다.',
    '작은 배 두 척이 강을 가른다. 섬 위 사람들이 짐을 안쪽으로 옮기며 달린다.',
    '큰 배는 멈춰라. 강 가운데서 길을 지키고 교역소 앞에 모여라. 나도 거기서 내리겠다.',`
    ssssssss......
    wwwssssss....f
    ssswwsssss....
    ssssswwssss...
    ssssssswssss.f
    sssssssswss...
    ssssssssswss..
    ssssssssssw..f
    ssssssssss....
    sssssssss.....`,'england','교역소 방어대',
    [['outpostDR',11,5,3,'guard'], ['musket',11,3,0,'guard'], ['musket',11,7,0,'guard'], ['gunboat',8,3], ['gunboat',7,4], ['gunboat',6,8], ['gunboat',9,7], ['gunboat',8,7]],
    {via:route('강 가운데',[[5,4],[5,5]],'교역소 앞',[[10,5],[10,6]])}),
  takoradi:field('타코라디 요새 공격',sources.takoradi,
    '잉글랜드에 넘어간 비첸 요새를 내놓으라는 편지를 실은 단정이 포화를 받고 물러났다. 미힐은 함포와 상륙대를 함께 움직였다.',
    '사절을 태웠던 배의 옆판에 탄환이 남았다. 모래사장에서 연기가 일어난다.',
    '포격은 모래밭 위로 넘겨라. 상륙대가 올라갈 동안 요새 수비장의 포대를 제압하라!',`
    sswssssss.....
    ssswssssss...f
    sssswssssss...
    ssssswsssss...
    ssssswwsss...f
    ssssssswss....
    ssssssswwss...
    sssssssswss..f
    sssssssswss...
    ssssssswss....`,'england','비첸 수비대',
    [['outpostDR',10,5,3,'guard'], ['musket',11,3,0,'guard'], ['musket',11,7,0,'guard'], ['cannon',10,4,0,'guard'], ['musket',11,6,0,'guard'], ['cannon',11,8,0,'guard'], ['gunboat',8,5], ['gunboat',7,3]]),
  anomabo:field('아노마보 상륙 시도',sources.anomabo,
    '코르만틴 서쪽 아노마보의 요새가 지나가는 함대에 포를 쐈다. 미힐은 이 부근으로 병사를 실은 작은 배들을 들여보냈다.',
    '부서지는 파도가 포말로 물가를 덮는다. 어디까지가 모래고 어디부터가 물인지 가늠하기 어렵다.',
    '판 네스, 해변에 내릴 수 있는지 살펴 주게. 돌아올 때까지 세 턴은 이곳을 지키지!',`
    ssssswssssss..
    sssssswssss..f
    sssssswssss...
    ssssssswsss...
    ssssssswssss.f
    ssssssswsss...
    sssssssswss...
    ssssssssws...f
    ssssssswss....
    sssssssws.....`,'england','요새 수비대',
    [['outpostDR',11,3,3,'guard'], ['musket',11,5,0,'guard'], ['cannon',11,6,0,'guard'], ['cannon',10,8,0,'guard'], ['musket',11,1,0,'guard'], ['gunboat',6,4], ['gunboat',7,6], ['gunboat',9,7]],
    {company:['nesDR'], hold:3}),
  cormantin:field('코르만틴 요새 공방전',sources.kormantyn,
    '서인도 회사가 잃은 교역 거점을 되찾으라는 명령을 받고 남하한 미힐의 함대가 잉글랜드의 코르만틴 요새를 겨누었다.',
    '뭍에서 흰 연기 한 줄기가 오른다. 포탄이 갑판을 넘어 물 위로 두 번 튀어 오른다.',
    '배를 더 밀어 넣진 마라. 바다에서 수비장의 포진지까지 닿는 자리를 잡아!',`
    sssssssws.....
    ssssssswss...f
    sssssswssss...
    sssssswsssss..
    sssssswsssss.f
    sssssswssss...
    sssssswwsss...
    ssssssswsss..f
    sssssssswss...
    ssssssssws....`,'england','잉글랜드',
    [['fortDR',11,5,3,'guard'], ['cannon',11,2,0,'guard'], ['musket',11,6,0,'guard'], ['cannon',11,8,0,'guard'], ['gunboat',7,4], ['frigate',9,5], ['frigate',8,8], ['gunboat',6,3]],
    {company:['nesDR']}),
  barbados:field('바베이도스 해전',sources.barb,
    '카리브해로 건너온 미힐의 함대가 바베이도스의 브리지타운 앞에 들어섰다. 해안 포대 너머로 잉글랜드 상선들이 정박해 있었다.',
    '스피헐호의 키가 무겁다. 항구 안쪽으로 들어갈수록 돌벽 위의 대포가 더 많이 보인다.',
    '돛을 내려 속도를 줄여라. 포대장의 불빛이 보이는 곳에 포를 모은다!',`
    sssssssss.....
    sssssssssws..f
    sssssssswss...
    ssssssswsss...
    sssssswssss..f
    sssssswsssss..
    ssssssswwss...
    sssssssssws..f
    sssssssssws...
    ssssssssss....`,'england','잉글랜드',
    [['carlisleDR',11,3,3,'guard'], ['cannon',11,1,0,'guard'], ['cannon',11,6,0,'guard'], ['liner',9,4], ['frigate',9,8], ['frigate',8,6], ['gunboat',6,2], ['gunboat',7,4]],
    {company:['nesDR']}),
  nevis:field('네비스섬 해전',sources.nevis,
    '마르티니크에서 수리하고 나온 함대가 몬트세랫을 거쳐 네비스섬으로 다가갔다. 잉글랜드 선박들이 요새 밑에 붙어 있었다.',
    '키를 바짝 당겨도 바람은 우리를 뭍으로 민다. 요새에서 쏜 포탄이 난간을 날린다.',
    '포대장의 위치가 보인다. 저 배를 끌어낼 동안 포대가 고개를 들지 못하게 쏴라!',`
    ssssssswss....
    ssssssswsss..f
    sssssswssss...
    sssssswsssss..
    ssssssswsss..f
    ssssssswwsss..
    sssssssswws...
    sssssssssws..f
    sssssssssw....
    ssssssssw.....`,'england','잉글랜드',
    [['isletDR',11,4,3,'guard'], ['liner',9,3], ['frigate',9,7], ['frigate',7,5], ['gunboat',6,8], ['cannon',11,2,0,'guard'], ['cannon',11,6,0,'guard'], ['gunboat',8,3]]),
  four:field('나흘 해전',sources.four,
    '잉글랜드가 함대를 나눴다. 멍크의 배들이 먼저 나타났고, 네덜란드 전열 한쪽에서는 코르넬리스 트롬프가 싸움에 들어갔다.',
    '제독의 망원경에 아군의 부러진 돛대가 들어온다. 렌즈를 닦아도 트롬프의 뒤를 따르는 배가 드물다.',
    '트롬프의 신호가 보이는군. 전대를 붙여라. 저기서 멍크의 줄을 끊겠다!',`
    ssssssssssssss
    ssssssssssssss
    wwwsssssssssss
    ssswwwssssssss
    sssssswwwsssss
    ssssssssswwwss
    ssssssssssssww
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'england','잉글랜드',
    [['monckDR',10,5,3,'guard'], ['liner',7,4], ['liner',8,6], ['liner',9,7], ['liner',8,2], ['gunboat',6,3], ['frigate',6,8], ['frigate',11,8], ['liner',11,3]],
    {company:['cornelisDR','nesDR']}),
  james:field('성 제임스의 날 해전',sources.james,
    '루퍼트와 멍크가 다시 바다로 나왔다. 네덜란드 함대의 가운데는 미힐과 판 네스, 뒤는 코르넬리스 트롬프가 맡았다.',
    '보이는 돛의 수가 갈수록 줄어든다. 뒤를 향해 신호를 한 번 더 올린다.',
    '앞쪽이 먼저 꺾이면 돌아올 자리도 없다. 세 턴 동안 중앙을 잡고 있어!',`
    wwssssssssssss
    sswwssssssssss
    sssswwwsssssss
    ssssssswwsssss
    ssssssssswwsss
    ssssssssssswws
    sssssssssssssw
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'england','잉글랜드',
    [['rupertDR',10,3,3,'guard'], ['liner',6,4], ['liner',7,5], ['liner',8,6], ['gunboat',7,7], ['gunboat',9,8], ['frigate',5,2], ['frigate',5,8], ['liner',8,1], ['liner',10,7]],
    {company:['cornelisDR'], reserves:['sailDR','pilotDR','gunDR','nesDR','oarDR'], hold:3}),
  boulogne:field('불로뉴 앞바다 추격전',sources.boulogne,
    '프랑스 연안을 따라 항해하던 미힐이 잉글랜드 함대와 마주쳤다. 적의 배들이 방향을 돌리자 뒤처진 배를 향해 포격이 시작됐다.',
    '센바람이 불씨를 자꾸 옆으로 민다. 바람이 불어오는 쪽에서 화공선 한 척이 뱃머리를 돌린다.',
    '내가 포를 맞춰 주겠네. 저 화공선이 바람을 타고 달려들기 전에 선장을 노리게!',`
    swwsssssssssss
    ssswwsssssssss
    ssssswwsssssss
    ssssssswwsssss
    ssssssssswwsss
    ssssssssssswws
    ssssssswwssssw
    sssswwwsssssss
    swwwssssssssss
    wsssssssssssss`,'england','잉글랜드',
    [['fireDR',10,5,3,'guard'], ['gunboat',7,3], ['gunboat',8,5], ['frigate',8,6], ['gunboat',7,8], ['liner',9,3], ['liner',10,7], ['frigate',6,2], ['frigate',11,8]]),
  medway:field('메드웨이 기습',sources.upnor,
    '미힐이 화공선을 지휘해 채텀의 군함들에 불을 놓았다. 코르넬리스 더 빗이 철수를 결정했다. 나포한 로열 찰스호를 끌고 나가야 한다.',
    '물살이 선미를 밀어 돌린다. 예인줄을 잡은 손들이 한꺼번에 난간 쪽으로 쏠린다.',
    '예인선 옆에서 한 차례 받아 내고 강어귀로 빠지자. 줄 건너편에도 사람이 있다!',`
    ...f........f.
    f......f....f.
    ..f.....f.....
    sssswww.......
    ssssssssssssss
    ssssswwwssssss
    ssssssssssw...
    sssssssw......
    sssw........f.
    sww..f..f.....`,'england','잉글랜드',
    [['upnorDR',9,3,3,'guard'], ['cannon',10,3,0,'guard'], ['cannon',12,6,0,'guard'], ['frigate',10,5], ['gunboat',8,5], ['frigate',11,4], ['gunboat',7,6], ['gunboat',12,5]],
    {company:['ghentDR'], via:route('예인선 옆',[[8,4],[8,5]],'강어귀',[[1,5],[1,6]],true)}),
  landguard:field('랜드가드 요새 공격',sources.land,
    '하리치를 위협하려고 미힐은 포격을 맡은 함정을 두 무리로 갈랐다. 랜드가드 요새 쪽으로 상륙대가 출발했다.',
    '만 안쪽으로 가던 도선사가 장대로 바닥을 짚는다. 배가 더는 들어갈 수 없다.',
    '바깥쪽 배들만 포문을 열어! 대럴이 있는 요새까지 포탄이 닿는 자리를 찾는다.',`
    ssssswsssssss.
    ssssswwsssss.f
    ssssssswsss...
    ssssssswwss...
    sssssssswss..f
    sssssssswss...
    sssssssswss...
    sssssssswss..f
    ssssssswss....
    sssssssws.....`,'england','잉글랜드',
    [['darrellDR',11,5,3,'guard'], ['musket',11,4,0,'guard'], ['cannon',11,3,0,'guard'], ['cannon',11,7,0,'guard'], ['frigate',9,3], ['gunboat',6,4], ['frigate',7,6], ['gunboat',9,8]],
    {company:['ghentDR']}),
  solebay:field('솔베이 해전',sources.sole,
    '잉글랜드와 프랑스 함대가 솔베이에 닻을 내렸다. 바다에서 다가온 미힐은 연합군이 돛을 펴기 전에 거리를 좁혔다.',
    '물통을 실은 단정이 황급히 길을 비킨다. 밧줄을 끊고 닻을 버리는 소리가 건너온다.',
    '기함을 놓치면 다른 배를 봐라. 요크 공의 깃발이 옮겨 가는 곳이 목표다!',`
    ssssssssssswww
    ssssssswwwwsss
    ssswwwwsssssss
    wwwsssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'england','잉글랜드·프랑스',
    [['yorkDR',11,5,3,'guard'], ['liner',9,3,0,'guard'], ['liner',9,6,0,'guard'], ['gunboat',6,4], ['frigate',7,3], ['frigate',8,8], ['gunboat',8,5], ['liner',10,7], ['liner',11,2]],
    {company:['ghentDR','bankertDR']}),
  first:field('제1차 스호너펠트 해전',sources.schoone,
    '모래톱이 얽힌 스호너펠트로 연합 함대가 다가왔다. 프랑스 함정 일부가 움직이자 데스트레의 전열에 틈이 생겼다.',
    '도선사가 젖은 측심줄을 손가락에 걸고 잡아당긴다. 남서쪽에 돛 두 폭만 한 빈자리가 있다.',
    '여울 끝에서 길을 지킨 뒤 벌어진 틈으로 돌아 나가자. 우리 뒤로 방케르트가 올 수 있게!',`
    sssswsssssssss
    sssswsssssssss
    sssswsssssssss
    sssswwwsssssss
    ssssssssssssss
    ssssssssssssss
    sssssssssssssw
    sssssswsssswws
    sssssswwswwsss
    ssssssswwsssss`,'france','프랑스·잉글랜드',
    [['estreesDR',10,4,3,'guard'], ['liner',7,1], ['liner',8,2], ['liner',9,3], ['liner',7,6], ['liner',8,7], ['frigate',9,8], ['gunboat',6,5], ['frigate',11,5]],
    {company:['bankertDR','cornelisDR'], via:route('여울 끝',[[5,4],[5,5]],'프랑스 전열 틈',[[10,6],[10,7]])}),
  second:field('제2차 스호너펠트 해전',sources.schoone,
    '첫 싸움에서 일주일이 지났다. 연합 함대가 바다에서 수리를 하는 동안 미힐은 모래톱을 떠나 먼저 돛을 올렸다.',
    '적의 붉은 깃발이 올라갔다 내려갔다 한다. 앞에 선 배들이 두 갈래로 엇갈린다.',
    '우리 배들은 깃발을 한 번만 올린다. 밖으로 나가 루퍼트의 기함을 몰아붙여라!',`
    ssssssssssssss
    wwwwssssssssss
    sssswwwwssssss
    sssssssswwwsss
    ssssssssssswww
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'england','잉글랜드·프랑스',
    [['rupertDR',11,4,3,'guard'], ['frigate',9,3,0,'guard'], ['frigate',9,7,0,'guard'], ['liner',7,5], ['gunboat',6,2], ['liner',8,6], ['frigate',8,8], ['gunboat',6,6], ['liner',10,6]],
    {company:['cornelisDR']}),
  texel:field('텍셀 해전',sources.mahan,
    '연합 함대가 네덜란드 해안을 따라 북상했다. 루퍼트가 이끄는 중앙과 프랑스 전대 사이로 방케르트의 배들이 들어갔다.',
    '멀리 트롬프가 탄 배가 깃발을 내린다. 잠시 뒤 다른 돛대 위로 같은 깃발이 오른다.',
    '뒤쪽 신호는 계속 살펴라. 방케르트와 합쳐 루퍼트의 중앙으로 간다!',`
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss
    sssssssssssssw
    ssssssssssswws
    ssssssssswwsss
    ssssssswwsssss
    ssssswwsssssss
    ssswwsssssssss`,'england','잉글랜드·프랑스',
    [['rupertDR',10,6,3,'guard'], ['gunboat',8,2], ['liner',7,3], ['liner',8,4], ['gunboat',6,4], ['frigate',7,8], ['liner',9,7], ['frigate',10,8], ['liner',11,5]],
    {company:['bankertDR','cornelisDR']}),
  martinique:field('마르티니크 원정',sources.mart,
    '바람이 멎어 하루를 기다린 함대가 포르루아얄 앞에 섰다. 미힐은 해안에 포를 쏘고 병사들을 단정에 태워 보냈다.',
    '방책 뒤에서 총성이 울린다. 항구에 들어가던 프리깃 한 척이 갑자기 뱃머리를 튼다.',
    '입구를 막은 배가 물에 잠겨 있다. 방책의 수비장을 겨눠라. 상륙대가 고개를 들 수 있게!',`
    sssssswsssss..
    sssssswssss..f
    ssssssswsss...
    ssssssswsss...
    sssssssswss..f
    sssssssswsss..
    sssssssswss...
    ssssssswss...f
    ssssswwss.....
    sssswsss......`,'france','프랑스',
    [['royalDR',11,4,3,'guard'], ['musket',11,3,0,'guard'], ['cannon',11,6,0,'guard'], ['musket',11,2,0,'guard'], ['frigate',8,5], ['frigate',9,7], ['gunboat',6,3], ['gunboat',7,8]]),
  stromboli:field('스트롬볼리 해전',sources.strom,
    '시칠리아로 향하는 뒤켄의 함대가 바람을 등에 업고 접근했다. 미힐은 적에게 배의 옆면을 보이며 포문을 열었다.',
    '불씨가 심지 앞으로 다가온다. 갑판이 기울 때마다 수평선이 포문 밖으로 사라진다.',
    '한 배 길이만 더 물러나자. 뒤켄의 배가 다가올 때, 그때 다 같이 쏜다!',`
    ssswssssssssss
    ssswwsssssssss
    sssswsssssssss
    sssswwssssssss
    ssssswwsssssss
    sssssswwssssss
    ssssssswwsssss
    sssssssswwssss
    ssssssssswwsss
    sssssssssswsss`,'france','프랑스',
    [['duquesneDR',10,4,3,'guard'], ['liner',8,2], ['liner',9,3], ['frigate',7,5], ['gunboat',6,7], ['liner',9,6], ['liner',10,7], ['liner',11,8], ['gunboat',6,4]]),
  augusta:field('아우구스타 해전',sources.aug,
    '이번에는 미힐이 에스파냐와 네덜란드 연합 함대의 맨 앞을 맡았다. 달메라스의 프랑스 선두 전대가 마주 다가왔다.',
    '뒤로 보낸 신호에 아직 답이 없다. 거리가 벌어져 중앙 전대의 돛은 손가락 한 마디보다 작다.',
    '선두의 끝을 한 차례 지키고 뒤의 전열로 빠진다. 배를 돌릴 거리는 꼭 남겨 둬라!',`
    sssssswwssssss
    sssssssswsssss
    sssssssswwssss
    ssssssssswwsss
    sssssssssswwss
    ssssssssssswws
    ssssssssssssww
    ssssssssssssss
    ssssssssssssss
    ssssssssssssss`,'france','프랑스',
    [['almerasDR',11,5,3,'guard'], ['liner',9,3], ['liner',9,4], ['liner',10,5], ['liner',11,6], ['frigate',8,7], ['frigate',11,8], ['gunboat',8,3], ['gunboat',9,6]],
    {via:route('선두 전대 끝',[[8,5],[8,6]],'뒤쪽 전열',[[1,3],[1,4]],true)}),
};
