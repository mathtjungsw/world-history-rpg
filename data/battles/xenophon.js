import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/xenophon-sources.js';

const lead = 'xenophon';
const order = guideBy(lead);
const starts = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
  north:[[7,2],[5,2],[9,2],[6,1],[8,1]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
};
const foot = 'andronXE bowXE medXE footXE lightXE';
const march = foot+' horseXE';
const stage = (name,action,cells,hold=0) => ({name,action,cells,hold});
const path = (kind,label,brief,...stages) => ({kind,label,brief,unit:lead,leader:'크세노폰',stages});

function field(title,ref,history,sight,signal,map,foe,opts) {
  const {from='west',mine='greek',side,name,us='그리스 귀환군',ally,route,pickups,reserve,suggest,
    build='classic',region='mediterranean',theme='',
    win=foe[0][0],choose=march}=opts;
  const [[x,y],...spots]=starts[from];
  const me=[[lead,x,y]];
  if(ally) me.push([ally,...spots.shift()]);
  const last=route?.stages.at(-1);
  const data=fight(title,side,map,{
    mine,us,name,build,region,theme,me,foe,choose,size:reserve?[5,6]:[4,5],spots:reserve?[...spots,reserve]:spots,
    win:last ? {to:last.name,reach:last.cells} : win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,sight),order(signal)]],
  });
  if(suggest) data.muster.suggest=suggest.split(' ');
  if(route) {
    data.route=route;
    data.goal='목표: 크세노폰이 '+route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 크세노폰 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  if(pickups) data.pickups=pickups;
  return data;
}

export const fields = {
  cunaxa:field('왕자의 전갈','a18',
    '형과 왕위를 다투는 소키루스의 군대가 왕군과 마주쳤다. 크세노폰이 말을 몰아 다가가자 왕자는 길한 징조를 병사들에게 알려 달라고 했다.',
    '모래바람 사이로 그리스군 오른쪽 끝의 방패가 잠깐 반짝인다.',
    '저 방패까지 가서 왕자의 말을 전하자. 아무도 내 얼굴을 모를 텐데!',`
    ..............
    ..............
    ..............
    ........f.....
    ..............
    ..............
    ..............
    ..............
    .f............
    r.rrrrrrrrrrrr
    dddddddddddddd`,[
      ['kingXE',3,5,2],['infantry',6,4],['archer',7,6],['spear',3,7],
      ['infantry',4,3],['spear',3,4],['archer',1,6],['infantry',6,5],
      ['archer',6,7],
    ],{
      region:'arid',theme:'sand',
      side:'persia',name:'왕군',
      from:'east',
      choose:foot,
      us:'소키루스 측 그리스군',
      win:{to:'그리스군 우익',reach:[[2,4],[2,5],[2,6]]},
    }),

  chase:field('돌이 닿지 않는 거리','a33',
    '강을 떠난 귀환군에 미트라다테스가 다가왔다. 우호를 내세우던 기병이 돌과 화살이 닿을 만한 거리를 두고 따라붙었다.',
    '등 뒤에서 돌이 날아와 투구를 울린다. 뒤돌아 뛰면 말들이 먼저 멀어진다.',
    '멀리 쫓아가면 짐을 내준다. 뒤로 돌아 방패로 시간을 벌어라!',`
    dddddddddddddd
    r.r..rr.rr.r.r
    ...f.f........
    ..............
    .............f
    .....f........
    ..............
    ...f.........f
    ..............
    f.............
    ......f.......`,[
      ['mithXE',10,5,2],['archer',6,4],['cavalry',8,6],['archer',8,7],
      ['infantry',10,3],['spear',11,4],['cavalry',11,6],['archer',9,5],
    ],{
      region:'arid',
      side:'persia',name:'미트라다테스군',
      choose:foot,
      win:{hold:5},
    }),

  ravine:field('나팔이 울리는 골짜기','a34',
    '기병과 투석병을 새로 꾸린 그리스군이 이른 아침 골짜기를 건넜다. 미트라다테스가 더 큰 병력을 데리고 뒤따라 건너온다.',
    '앞줄 창병이 발끝으로 작은 돌을 찬다. 바닥에 닿는 소리가 들릴 만큼 조용하다.',
    '저들의 화살이 닿을 만큼 가까워지면 나팔을 불어라. 기병대는 그때 돌아선다!',`
    mmmfmmmmmmm.m.
    mmfmmm.m.mmmm.
    .mm.mmmf.ff...
    ........mfm.ff
    ........f.....
    ....m..mf.f...
    ...ff..m.ff..m
    .m.f......m...
    ..m.m.m...fmm.
    mm.mmmmffmf.mf
    m.mmmmmmm.mmmm`,[
      ['mithXE',10,5,2],['cavalry',7,4],['archer',6,6],['cavalry',9,7],
      ['infantry',9,3],['archer',11,4],['spear',11,6],['cavalry',8,5],
      ['infantry',7,7],
    ],{
      region:'highland',
      side:'persia',name:'추격군',
    }),

  arrows:field('되돌아가는 화살','a34',
    '메스필라를 지난 뒤 티사페르네스가 대군을 이끌고 뒤와 양옆을 감쌌다. 가까이 붙지 않고 사격으로 대열을 흔든다.',
    '발밑까지 날아온 긴 화살을 크레타 궁수가 주워 자기 활에 건다.',
    '로도스 병사들은 더 먼 줄을 노려라. 짐이 다 나갈 때까지 버틴다!',`
    .............f
    ..........f...
    f.........f...
    ..............
    ..............
    .....f........
    f.............
    ..............
    ..............
    rrr...rr.rr.rr
    dddddddddddddd`,[
      ['tissXE',3,5,2],['archer',7,4,0,'guard'],['archer',6,6,0,'guard'],['spear',3,7],
      ['archer',5,3],['cavalry',2,4],['infantry',2,6],['archer',6,5],
      ['cavalry',8,7],
    ],{
      region:'arid',
      side:'persia',name:'총독군',
      from:'east',
      win:{hold:6},
    }),

  hills:field('내리막의 빈틈','a34',
    '앞 언덕을 오를 때마다 높은 곳에서 돌과 화살이 날아들었다. 지휘부는 길과 나란히 솟은 산줄기로 일부 병력을 보내기로 했다.',
    '한쪽 어깨로 부상자를 받친 병사 둘이 뒤로 미끄러진다.',
    '저쪽 능선에 우리 병사가 올라갈 때까지 여기를 지킨 뒤 골짜기로 내려간다!',`
    mffmmm.mmmmmmm
    mfmm.m.mmf.mm.
    ..fm....f.mfff
    m.....m.f.m.m.
    ...m.....fff..
    mf...f.......m
    ....mmf..m..m.
    f..mff..m.....
    mm..m...m..mmf
    .mm..fmmf...mm
    ..mmmmmmmmmfmm`,[
      ['hillXE',10,5,2],['infantry',7,4],['archer',7,6],['spear',9,7],
      ['infantry',9,3],['spear',11,4],['archer',11,6],['infantry',7,5],
      ['archer',7,7],
    ],{
      reserve:[1,5],
      suggest:'bowXE footXE lightXE horseXE',
      region:'highland',
      side:'persia',name:'고지 사수대',
      route:path('retreat','철수','가운데 고갯길에서 적 차례를 두 번 넘긴 뒤 골짜기로 내려가세요.',
        stage('고갯길','방어',[[6,4],[6,5],[6,6]],2),stage('골짜기','철수',[[2,8],[3,8],[3,9]])),
    }),

  race:field('내가 들고 뛰겠다','a34',
    '적이 내리막을 차지했다. 옆 봉우리까지 빼앗기면 내려갈 길이 막힌다. 크세노폰이 병력을 이끌고 먼저 올라가기로 했다.',
    '말에 탄 사람은 편하겠다는 투덜거림이 들린다. 크세노폰이 뛰어내려 소테리다스의 방패를 낚아챈다.',
    '소테리다스, 방패는 내가 들었으니 발이라도 빨리 놀려라!',`
    mmmf........mf
    mm....ff....fm
    fmfm.m....m.mm
    mm.mf..ff.f.mm
    .mfff...fff.fm
    mf.f.m......mm
    mm..mmf......m
    ..f..m.mfm.mmm
    mm..........mm
    ...f...m..mmmm
    mm....f......m`,[
      ['hillXE',7,1,2],['archer',6,3],['spear',8,4],['infantry',9,2],
      ['archer',5,1],['infantry',6,2],['spear',8,2],['archer',7,3],
      ['infantry',9,4],
    ],{
      suggest:'andronXE bowXE lightXE horseXE',
      region:'highland',
      side:'persia',name:'고지 선점대',
      from:'south',
      win:{to:'산등성이',reach:[[6,1],[7,1],[8,1]]},
    }),

  dusk:field('해가 진 뒤의 짐승 방울','a41',
    '카르두코이 땅에 들어선 선두가 마을에 닿았다. 날이 저물도록 산등성이를 넘지 못한 후위에 바위와 화살이 쏟아진다.',
    '어둠 속에서 짐승의 방울 소리만 한 발 한 발 아래로 멀어진다.',
    '방울 소리가 끊어질 때까지 버텨라. 아직 산에 사람이 있다!',`
    mm.f..fff....f
    mf...........m
    mmf.f.......m.
    f......f.....m
    ..........f.m.
    m..........f.m
    mmf...f.f.f...
    mm.f...f.....m
    fmf...f.....mm
    mmf.........mm
    m..f..f......m`,[
      ['rockXE',7,9,2],['infantry',6,7],['archer',8,7],['spear',9,8],
      ['infantry',5,8],['spear',6,9],['archer',8,9],['infantry',7,6],
      ['archer',9,6],
    ],{
      reserve:[7,1],
      suggest:'andronXE footXE lightXE horseXE',
      region:'highland',theme:'night',
      side:'tribe',name:'카르두코이',
      from:'north',
      win:{hold:5},
    }),

  rain:field('빗속의 빈자리','a41',
    '짐을 줄이고 출발했으나 폭우 속에서 길게 늘어진 후위가 공격을 받았다. 멈춰 달라는 전갈을 보내도 앞은 계속 멀어진다.',
    '빗물을 머금은 가죽끈이 풀린다. 옆줄이 건너편 굽이에서 손을 흔든다.',
    '먼저 길을 열어라. 등 뒤를 보이며 달리면 화살을 피할 수 없다!',`
    mm.mrmfmmm.mmm
    mmmmr.mm....m.
    ...fr..f......
    f...r...f...ff
    .fff.r........
    .f......f.....
    f....r....ff..
    f...rfffff....
    ....rf........
    m.mmr..mmm....
    mm.mrmmmmmmmmm`,[
      ['rockXE',3,5,2],['archer',6,4],['spear',4,6],['infantry',3,7],
      ['archer',3,3],['infantry',1,4],['spear',1,6],['archer',5,5],
      ['infantry',7,7],
    ],{
      suggest:'bowXE medXE footXE lightXE',
      region:'highland',
      side:'tribe',name:'카르두코이',
      from:'east',
      win:{to:'선두의 대기 지점',reach:[[2,4],[2,5],[2,6]]},
    }),

  feint:field('돌이 구르는 동안','a42',
    '지원자들이 밤길로 우회하는 사이 크세노폰은 큰길 쪽에서 적의 눈길을 붙들기로 했다. 절벽 위에서 돌이 굴러 떨어진다.',
    '바위 하나가 길을 가로질러 뛰어오른 뒤 한참 만에 부서지는 소리가 난다.',
    '돌이 빠진 틈에 굽이까지 올라가라. 우리를 보고 있게 한 뒤 돌아온다!',`
    mmmmm.mmmmmmm.
    mfmmm.mm.m.mmm
    ...f..m.mm..m.
    .f.mfm.....fm.
    ...ff.......f.
    ...mfm........
    ..mfff.mf...f.
    f...f..f.ff...
    .ff.mf.ff.....
    .mm.mmmfmfm..m
    mmmmmmfmm.mmmm`,[
      ['rockXE',10,5,2],['infantry',6,4],['archer',6,6],['spear',9,7],
      ['infantry',10,3],['spear',12,4],['archer',11,6],['infantry',8,5],
      ['archer',6,7],
    ],{
      suggest:'andronXE bowXE lightXE horseXE',
      region:'highland',theme:'night',
      side:'tribe',name:'고갯길 수비대',
      route:path('retreat','철수','굽이에서 적 차례를 한 번 넘겨 시선을 끌고 출발지 아래로 빠지세요.',
        stage('굽이','유인',[[7,4],[7,5]],1),stage('산길 어귀','철수',[[2,7],[3,7],[3,8]])),
    }),

  ridges:field('방패 한 장의 그늘','a42',
    '우회대가 높은 곳에 올랐지만 그 너머에도 봉우리가 이어진다. 크세노폰은 짐 곁에 병력을 남기고 고지를 다툰다.',
    '비탈 아래에서 머리 위로 화살이 솟구친다. 누군가가 방패를 팽개친다.',
    '에우륄로코스, 나와 저 마루의 궁수대를 밀어냅시다. 짐꾼들이 고개를 넘게!',`
    m....f....f.mm
    mmm.mf...m..mm
    mm..ffm.....mm
    mm....m.....mm
    mm...m...fm.mm
    .mfm..f.f...mm
    mmm....f.m..mm
    mf.....m.m.m.m
    mf.fm.f......m
    m..fm....mfmmm
    mm.m....m.ffmm`,[
      ['rockXE',7,1,2],['archer',6,4],['spear',8,4],['infantry',9,2],
      ['archer',5,3],['infantry',6,1],['spear',8,1],['archer',7,3],
      ['infantry',9,4],
    ],{
      suggest:'medXE footXE lightXE',
      region:'highland',
      side:'tribe',name:'능선 수비대',
      from:'south',
      ally:'euryXE',
    }),

  paths:field('서로의 등을 보러','a42',
    '앞길이 막힐 때는 후위가 올라가고 뒤에서 공격을 받으면 선봉이 돌아와야 했다. 서로 보이지 않는 굽잇길이 이어졌다.',
    '선봉 쪽에서 신호가 온다. 대열 끝에서 기다리던 병사들이 짐 옆으로 비켜 선다.',
    '선두가 막혔다. 샛길을 돌아 깃발 있는 곳까지!',`
    mmmmm.mmmmmmfm
    .fmmmmmmmm.mmm
    ..ffm......m..
    mm.m.f...mm...
    ....fff.mm.f.f
    f.....f...f.m.
    .f.f.m..mf.m..
    mfm....fm.m..m
    m.m.m.....mmf.
    ..mmmmm.mmm.mm
    mmmmm.mmmmmm.m`,[
      ['rockXE',3,5,2],['infantry',6,4],['archer',6,6],['spear',4,7],
      ['infantry',4,3],['spear',1,4],['archer',1,6],['infantry',5,5],
      ['archer',7,7],
    ],{
      reserve:[12,5],
      suggest:'andronXE bowXE lightXE horseXE',
      region:'highland',
      side:'tribe',name:'산길 전사대',
      from:'east',
      route:path('flank','우회','남쪽 샛길을 거쳐 서쪽의 선두 깃발에 닿으세요.',
        stage('남쪽 샛길','경유',[[6,8],[7,8],[7,9]]),stage('선두 깃발','합류',[[2,4],[2,5],[2,6]])),
    }),

  centrites:field('두 번 돌아서는 후위','a43',
    '켄트리테스 건너에는 기병이, 등 뒤에는 카르두코이가 나타났다. 케이리소포스가 얕은 곳으로 가는 사이 후위는 처음 길에서 건너는 시늉을 맡았다.',
    '창끝으로 짚어 본 물속에서 모래가 빠져나간다. 뒤에서 짧은 외침이 들린다.',
    '아래 여울에서 저쪽 기병의 눈을 끈다. 나팔이 울리면 위쪽 나루로 건너라!',`
    ......ddff....
    f....frr.ff.f.
    ......nn...f.f
    .f.f..nnf..ff.
    ...f..ddf...f.
    .f....dd.ff...
    ...f..ddff.f..
    .f....rrff...f
    ...f..rr.....f
    ..f...dd....f.
    ......dd......`,[
      ['fordXE',9,5,2],['cavalry',8,4],['spear',8,7],['archer',10,1],
      ['infantry',3,1,0,'advance','카르두코이 전사'],['cavalry',11,6],['archer',12,3],['spear',10,8],
      ['infantry',3,9,0,'advance','카르두코이 전사'],
    ],{
      suggest:'andronXE footXE lightXE horseXE',
      region:'highland',
      side:'armenia',name:'강변 수비대',
      route:path('flank','우회','아래 여울에 먼저 들러 기병을 유인하고 북쪽 나루 너머로 건너세요.',
        stage('아래 여울','유인',[[5,7],[5,8],[6,8]]),stage('나루 건너편','도하',[[10,2],[10,3],[11,3]])),
    }),

  cold:field('눈 위에 누운 사람들','a45',
    '눈부심에 눈을 뜨지 못하거나 굶주림에 주저앉은 병사들이 뒤에 남았다. 어둠이 내리는데 낯선 무리가 골짜기를 따라온다.',
    '눈 위의 발자국이 엉덩이 자국으로 바뀐 곳에 발 한 짝이 맨살로 나와 있다.',
    '저 사람들을 일으켜라. 방패를 두드려 쫓는 자를 떼고 불빛까지 간다!',`
    .mf..f.....fmm
    mm............
    m...........mm
    mm...........m
    mm...........m
    m............m
    m...........mm
    mm.f.f.......m
    mm..........mm
    mm..........mm
    mmf..........m`,[
      ['snowXE',7,9,2],['infantry',6,7],['archer',8,7],['spear',9,8],
      ['infantry',5,8],['spear',6,9],['archer',8,8],['infantry',7,6],
      ['archer',9,5],
    ],{
      reserve:[7,1],
      suggest:'bowXE medXE lightXE horseXE',
      region:'highland',theme:'snow',
      side:'armenia',name:'설원의 추격대',
      from:'north',
      pickups:[{id:'stragglerXE',x:5,y:6,by:lead,label:'낙오자 구출',
        text:'크세노폰이 이 칸에서 행동을 마치면 동료와 합류해요.',
        talk:[adapted(null,'눈을 뜨지 못한 병사가 크세노폰의 허리띠를 붙잡는다. 저 아래에서 불빛이 보인다.')]}],
      route:path('rescue','구출','크세노폰으로 낙오자의 칸에서 행동을 마치고 남쪽 불빛까지 호위하세요.',
        stage('낙오자','구출',[[5,6]]),stage('남쪽 불빛','호위',[[7,9],[8,9],[9,9]])),
    }),

  rocks:field('소나무 세 그루','a47',
    '추위에 이어 먹을 것이 바닥났다. 타오코이 사람들이 가축과 가족을 요새로 옮기고 길목에 돌을 쌓아 두었다.',
    '나무를 지나면 숨을 곳이 없다. 칼리마코스가 발 하나를 내밀자 돌이 쏟아진다.',
    '나무까지 한 명씩! 돌을 쓸 때마다 한 발씩 더 들여놓는다!',`
    mm.mmf.mm.mmmm
    mm..mmm...fmmm
    f.f..........f
    f...ffffff..f.
    ......f..ffccc
    ....f.f.f..ccc
    f..........ccc
    f...f.....f...
    ......f......f
    .mmmmm.m...m..
    .mmmm...mmmmfm`,[
      ['ridgeXE',10,5,2],['archer',7,4],['spear',7,6],['infantry',10,7],
      ['archer',9,3],['infantry',12,4],['spear',10,6],['archer',8,5],
      ['infantry',6,7],
    ],{
      suggest:'andronXE medXE footXE',
      region:'highland',build:'stockade',
      side:'tribe',name:'타오코이',
      ally:'agasXE',
      route:path('flank','우회','소나무를 엄폐물로 삼아 동쪽의 요새 입구까지 진입하세요.',
        stage('소나무 숲','경유',[[6,3],[6,4],[7,3]]),stage('요새 입구','진입',[[11,5],[11,6],[12,5]])),
    }),

  theches:field('함성 너머의 적','a47',
    '귐니아스에서 길잡이가 붙었다. 테케스산에 오를 때 불태운 마을 쪽에서 달려온 사람들이 후위를 쫓았다.',
    '매복 자리에 몸을 숨기자 산 아래에서 달리는 소리가, 산 위에서 사람들의 외침이 들린다.',
    '저 아래 길이 보이느냐. 더 가까이 끌어들였다가 추격대를 끊는다!',`
    mmmmmmmm.mmmmm
    mfmmm.mfmm...m
    mff.....f....f
    mff...mm.mf.m.
    ...f.....m...m
    .f......f.m..f
    ..ff.f.....m.f
    .f...m......m.
    ..f..fff.f....
    mm.mmmm.m.mmm.
    mmmmm.mmmmmmmm`,[
      ['ridgeXE',4,5,2],['infantry',6,4],['archer',7,6],['spear',4,7],
      ['infantry',5,3],['spear',2,4],['archer',3,6],['infantry',3,5],
      ['archer',7,7],
    ],{
      suggest:'bowXE footXE lightXE horseXE',
      region:'highland',
      side:'tribe',name:'마을 추격대',
      from:'east',
    }),

  colchis:field('틈을 둔 종대','a48',
    '흑해로 내려가는 산등성이를 콜키스 사람들이 막아섰다. 크세노폰은 긴 횡대가 산에서 찢어질 것을 염려해 중대별로 오르자고 제안했다.',
    '양쪽 대열 사이로 빈 산길이 보인다. 줄을 메우려는 창병이 옆을 본다.',
    '그 사이는 비워 둬라! 양쪽 끝을 벌리고 비는 곳으로 올라간다!',`
    mmfff.m.ff.m.m
    mmmf..f.f..fmm
    mff......f.f.m
    m....m.fmmm..m
    m.......fmff..
    m.....m.m.f..m
    mmm....ffmm..m
    m.f.f.ffm.m..m
    m.........fmmm
    .mm....m..f.mm
    mfm..m....m...`,[
      ['ridgeXE',7,1,2],['archer',6,4],['spear',8,4],['infantry',9,2],
      ['archer',5,1],['infantry',6,2],['spear',8,2],['archer',7,2],
      ['infantry',9,5],
    ],{
      suggest:'andronXE medXE lightXE horseXE',
      side:'tribe',name:'콜키스 방어대',
      from:'south',
      win:{to:'능선 너머 길목',reach:[[6,1],[7,1],[8,1]]},
    }),

  drilai:field('불을 등지고 나오라','a52',
    '트라페주스에서 먹을 것을 구하러 온 경장병들이 드릴라이의 목책 안에서 밀린다. 지원을 요청받은 크세노폰 앞에는 깊은 도랑이 있다.',
    '소가 울부짖으며 좁은 문을 막고 선다. 안에서는 집을 타고 불길이 번진다.',
    '문까지 가서 안에 든 병사들이 나올 틈을 주고 도랑 밖으로 돌아와라!',`
    .mmmmrmmmmmmmm
    f...mrm....mmm
    .f.f.r..f.....
    .....r......f.
    ....f.rf.ccc..
    ...f.f..fccc.f
    ..f...r..ccc.f
    ....fr........
    .....r........
    m..mmrmmf..m..
    mmmmmr..mf..mm`,[
      ['woodXE',10,5,2],['infantry',7,4],['archer',7,6],['spear',8,7],
      ['infantry',9,3],['spear',12,4],['archer',11,6],['infantry',7,5],
      ['archer',6,7],
    ],{
      build:'stockade',
      side:'tribe',name:'드릴라이',
      route:path('retreat','철수','목책 문에서 적 차례를 한 번 넘긴 뒤 서쪽 도랑 밖으로 물러나세요.',
        stage('목책 문','방어',[[8,4],[8,5],[8,6]],1),stage('도랑 밖','철수',[[2,3],[2,4],[3,4]])),
    }),

  towers:field('나무 탑 아래','a54',
    '그리스군 일부와 동맹 세력이 먼저 공격했다가 물러났다. 흩어졌던 병사들이 다시 모여 모쉬노이코이의 중심 취락을 향한다.',
    '통역이 목청을 높인다. 같은 말을 알아들은 저쪽 전사들도 고개를 돌린다.',
    '통역 옆에 한 줄을 세워라. 목탑 아래 방어대를 밀어낸다!',`
    mmmmmmmm.m.mmm
    .m.mm....mmmmm
    .....f.......f
    f.........f...
    ..ccc.....f...
    .fccc..f.f....
    ..ccc.........
    .f............
    ff...f..f.....
    m.mm..fmmmmmmm
    mmmmmfm.mmmmfm`,[
      ['woodXE',3,5,2],['archer',7,4],['spear',5,6],['infantry',4,7],
      ['archer',4,3],['infantry',2,4],['spear',2,6],['archer',5,5],
      ['infantry',7,7],
    ],{
      suggest:'andronXE medXE lightXE horseXE',
      build:'timber',
      side:'tribe',name:'목탑 수비대',
      from:'east',
    }),

  calpe:field('저녁을 짓는 불','a64',
    '네온이 식량을 구하러 데리고 나간 병사들이 공격을 받았다. 구원에 나갔던 크세노폰이 돌아온 무렵 칼페의 경계병을 노린 기습이 이어졌다.',
    '저녁 솥에서 넘친 물이 잿불을 덮는다. 어두운 울타리 쪽에서 발소리가 몰려온다.',
    '솥은 내려놔라. 잠든 동료들이 무기를 찾을 때까지 초소를 지켜라!',`
    wwrrf..f..f...
    wwrr.f........
    wwrr.f...f....
    wwrr..f...ff..
    wwrr.f.....f..
    wwrr...f......
    wwrr.......ff.
    wwrr..ccc.f...
    wwrr..ccc...f.
    wwrr..ccc.....
    wwrrf.f.....f.`,[
      ['guardXE',7,1,2],['infantry',6,3],['archer',8,3],['spear',9,3],
      ['infantry',5,3],['spear',6,1],['archer',8,1],['infantry',7,3],
      ['archer',9,4],
    ],{
      reserve:[7,9],
      suggest:'andronXE bowXE footXE lightXE',
      build:'stockade',theme:'night',
      side:'tribe',name:'비티니아 습격대',
      from:'south',
      win:{hold:6},
    }),

  glen:field('창을 내릴 때','a65',
    '칼페 부근에서 식량을 구하던 그리스군 앞에 비티니아인과 페르시아 기병이 모였다. 크세노폰은 뒤에 골짜기를 남겨 두고 싸우자고 했다.',
    '급한 병사들이 벌써 달려 나간다. 골짜기 건너 발굽에 흙이 걷힌다.',
    '뛰지 마라! 나팔에 맞춰 창을 내리고 기병을 받아라!',`
    ....r..f.f..f.
    ....r...f.f..f
    ...fr.ff....f.
    ....r.f..f.f.f
    ..fffrff...f.f
    f...f.f.......
    .....r.f.....f
    ....r....f....
    ...frf.f.ff..f
    ff..r.........
    f...r....ff..f`,[
      ['satrapXE',10,5,2],['cavalry',6,4],['cavalry',6,6],['archer',8,7],
      ['spear',9,3],['infantry',12,4],['infantry',11,6],['archer',9,5],
      ['spear',6,7],
    ],{
      suggest:'bowXE medXE footXE lightXE',
      side:'persia',name:'비티니아·총독 연합군',
    }),

  thynoi:field('불붙은 지붕 아래','a74',
    '트라키아의 세우테스와 마을을 돌던 크세노폰 일행이 한집에서 밤을 맞았다. 튀노이 전사들이 출입구를 막고 지붕에 불을 던진다.',
    '문에 방패가 걸려 한 번에 한 사람씩밖에 나가지 못한다.',
    '방패부터 밖으로! 울타리를 지나 들판에서 다시 모인다!',`
    .ff..ff...f...
    .f.ff.ccc....f
    ...f..ccc...f.
    .f..f.ccc.....
    ...ff.f...f...
    f.....f....f..
    ........f..ff.
    .....ff..f....
    ...ff.....f.f.
    ....f...f.f...
    ...f.f...f....`,[
      ['torchXE',7,9,2],['infantry',6,7],['archer',8,6],['spear',9,8],
      ['infantry',5,9],['spear',6,8],['archer',8,8],['infantry',7,6],
      ['archer',9,5],
    ],{
      reserve:[7,1],
      suggest:'andronXE bowXE footXE horseXE',
      region:'europe',build:'timber',theme:'night',
      side:'tribe',name:'튀노이',
      from:'north',
      us:'그리스 용병대',
      win:{to:'울타리 밖 들판',reach:[[6,9],[7,9],[8,9]]},
    }),

  tower:field('탑 밑의 구멍','a78',
    '페르가몬에서 재물을 얻으려 아시다테스의 집으로 밤길을 나섰다. 집안사람들이 몸을 피한 탑의 벽을 뚫는 동안 구원군이 오고 있다.',
    '끌 끝이 벽을 뚫자 안에서 창끝이 먼저 비집고 나온다. 뒤편의 화톳불이 하나 더 늘었다.',
    '탑 아래 사람부터 빼내라! 부상자를 가운데 두고 돌아간다!',`
    ....f....f...f
    .f............
    ....f.ff..ff..
    ....f....f....
    f.ccc...f..f..
    ..ccc.........
    f.ccc.....f...
    ...f........f.
    ...f...ff...f.
    ..f.ff........
    ..f..f......f.`,[
      ['keepXE',3,5,2],['archer',4,4],['spear',4,6],['infantry',3,7],
      ['archer',3,3],['infantry',3,4],['spear',2,6],['archer',4,5],
      ['infantry',6,7],
    ],{
      reserve:[12,5],
      suggest:'andronXE bowXE lightXE horseXE',
      theme:'night',
      side:'persia',name:'탑 수비대와 원군',
      from:'east',
      us:'그리스 용병대',
      route:path('retreat','철수','탑 아래에 도착한 뒤 동쪽으로 부상자를 데리고 돌아오세요.',
        stage('탑 아래','집결',[[5,4],[5,5],[5,6]]),stage('동쪽 길','철수',[[11,3],[11,4],[12,4]])),
    }),

  coronea:field('방패가 맞부딪칠 때','hell',
    '아게실라오스와 함께 그리스로 온 크세노폰이 코로네이아에서 스파르타 편에 섰다. 반대쪽에는 테베와 그의 고향 아테네가 함께 있다.',
    '적진에서 누군가 아테네 말씨로 옆줄을 부른다. 오른손에 든 창이 어깨 위에서 흔들린다.',
    '저쪽 사람들도 우리처럼 왼팔에 방패를 찼다. 줄이 터질 때까지 버텨라!',`
    ..f....f......
    ..............
    ..............
    ..............
    .........f....
    ..............
    ..f...........
    .....f........
    ............f.
    ..........f...
    ...f.....f....`,[
      ['thebesXE',10,5,2],['spear',7,4],['infantry',7,6],['spear',9,7],
      ['cavalry',9,3],['infantry',11,4],['spear',11,6],['infantry',8,5],
      ['archer',6,7],['infantry',5,3],
    ],{
      suggest:'pikeXE archXE aidXE spartXE',
      side:'greek',name:'테베와 동맹군',
      mine:'sparta',us:'아게실라오스군',
      choose:'pikeXE archXE aidXE spartXE scoutXE',
      win:{hold:6},
    }),
};
