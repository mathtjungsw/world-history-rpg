import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/koxinga-sources.js';

const hero = 'koxinga';
const order = guideBy(hero);
const crew = 'shieldKX pikeKX gunKX aidKX helmKX';
const shore = {qingKX:'청군',coastKX:'연해 수비대',vocKX:'동인도회사'};
const reach = (to,cells) => ({to,reach:cells});

// 첫 지점에서 적 차례를 넘겨야 두 번째 지점이 열린다.
function route(from,cells,to,finish,retreat=false) {
  return {
    kind:retreat?'retreat':'flank',label:retreat?'철수':'돌파',unit:hero,leader:'정성공',
    brief:from+'에서 적 차례를 한 번 넘긴 뒤 '+to+'까지 이동하세요.',
    stages:[{name:from,action:'방어',cells,hold:1},{name:to,action:retreat?'철수':'집결',cells:finish,hold:0}],
  };
}

function field(title,ref,context,sight,command,map,foe,options) {
  const {side='qingKX',sea=false,full=false,ally,win,via,theme}=options;
  const name=shore[side];
  const spots=[[1,4],[1,6],[2,3],[2,7],[0,5]];
  const me=[[hero,2,5]];
  if(ally) me.push([ally,...spots.shift()]);
  const last=via?.stages.at(-1);
  const data=fight(title,side,map,{
    mine:'daming',us:sea?'정성공 함대':'정성공군',name,build:side==='vocKX'?'west':'classic',
    me,foe,spots,choose:full && !ally ? crew+' axeKX' : crew,size:full?[5,6]:[4,5],
    win:via?reach(last.name,last.cells):win??foe[0][0],
    names:{musket:name+' 총병',cannon:name+' 포대',nuseon:name+' 포격선',kwaeseon:name+' 경비선'},
    turns:[[1,[],commentary(ref[0],null,context),adapted(null,sight),order(command)]],
    ...(theme && {theme}),
  });
  // 돌파구와 포대 앞에서는 다섯 명으로 출전하고 한 명을 더 태울 수 있다.
  if(full) data.muster.suggest=crew.split(' ').slice(0,5-me.length);
  if(via){
    data.route=via;
    data.goal='목표: 정성공이 '+via.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 정성공 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  if(sea){
    data.sea=true;
    data.ship='nuseon';
    // 육지 포대와 승선 포병은 다르다. 게임상 함급은 공통 이동·사거리만 빌려 쓴다.
    for(const unit of [...data.units,...data.muster.choose]){
      if(unit.officer==='soldierCannon'||unit.officer==='stockKX') unit.ashore=true;
      if(['pikeKX','helmKX','zhouKX'].includes(unit.officer) || (options.shallow && unit.officer==='axeKX')) unit.ship='kwaeseon';
    }
  }
  return data;
}

export const fields = {
  first:field('첫 하이청 공격',sources.qing,
    '정채의 병력과 만났다. 두 부대가 첫 합동 공격에 나선 곳은 하이청이었다.',
    '골짜기 반대편의 북이 우리보다 한 박자 늦게 울린다.',
    '다섯 턴 동안 길을 지켜라. 저 북이 멎으면 횃불로 신호한다.',`
    mmmmmmmmmmmmmm
    m.mm.mmmm.mmm.
    m....m..m..fff
    .....m..m...f.
    .....m..m.....
    ..............
    ..........ff..
    .....m.fmf.f..
    .....m..mffff.
    m.m.mmm...mmf.
    m.m.mmmm..mm.m`,[
      ['fortKX',12,4,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['cavalry',9,7],['cavalry',8,5],['musket',11,2],['archer',11,8],
    ],{win:{hold:5}}),

  quan:field('취안저우 포위',sources.early,
    '숙부 정홍규가 취안저우로 왔다. 포위망 바깥에서 청의 구원군이 다가온다.',
    '성문을 보던 병사들이 하나둘 뒤를 돌아본다.',
    '중앙 길목을 한 턴 지킨 뒤 옆길로 빠진다. 숙부의 깃발을 놓치지 마라.',`
    ..mm.mm.mmmfmm
    ..mm.......f..
    ..............
    ...........ccc
    ...........c..
    ............ff
    ffff.......c.f
    .f..ffffff.ccc
    .....f..f.....
    .mm...mmff.m..
    .mm.m.mm.m.mmm`,[
      ['passKX',11,6,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],
    ],{ally:'hongKX',via:route('중앙 길목',[[7,4],[6,4],[7,5]],'옆길',[[11,7],[10,7],[11,6]],true)}),

  tongan:field('퉁안 성 밖의 싸움',sources.outer,
    '취안저우에서 물러난 뒤 감휘가 합류했다. 퉁안의 수비대가 들로 나왔다.',
    '감휘가 등패 두 개를 포개 들고 선다. 뒤에서 누군가 말고삐를 쥐어 준다.',
    '감휘가 앞줄을 가른다. 적 수성장의 대열을 무너뜨려라!',`
    ......d.......
    ......dff.....
    ......d.f.....
    ......b.......
    ......d..ffff.
    ..........f...
    ......b.......
    .....fd..ff...
    ......n...f...
    ffffffd.......
    .f..f.d.......`,[
      ['fortKX',11,6,3],['spear',7,5,0,'advance'],['infantry',7,3,0,'advance'],['archer',9,3],
      ['cavalry',9,7],['cavalry',8,5],['musket',11,2],['archer',11,8],
    ],{ally:'ganKX'}),

  quanAgain:field('두 번째 취안저우 포위',sources.qing,
    '퉁안을 발판으로 취안저우를 다시 압박한다. 청은 이쪽의 배후까지 위협하고 있다.',
    '나루 건너편에서 봉화 두 줄기가 올라간다. 약속에는 없던 신호다.',
    '여섯 턴을 버텨라. 나루까지 짐을 나를 시간이 필요하다.',`
    ..ffff........
    ...f..fffff...
    ........f.fff.
    ...........f..
    ..............
    .........fff..
    ...ffff...f...
    ....f......s.s
    .............s
    .s...sssssssss
    ssssssssssssss`,[
      ['scoutKX',12,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['cavalry',9,7],['cavalry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{win:{hold:6}}),

  yun:field('윈샤오 상륙전',sources.y3,
    '바이타에 상륙한 군대가 세 갈래로 갈라졌다. 시랑은 왼쪽, 정성공은 한가운데를 맡았다.',
    '앞에서 달리던 말 한 필이 안장을 비운 채 성 쪽으로 돌아간다.',
    '성의 북서쪽 모퉁이에 깃발을 세운다. 거기서 왼쪽 대열을 찾아라.',`
    mmmmmmmmmmmmmm
    ..m.f.mmmm.ccc
    ...........c..
    .ff.ff.....c..
    ..f..f..fffc..
    .........f....
    ..ffff.....c..
    ...f...ffffc..
    ........f..ccc
    .m.m.m.......m
    mmmm.m.m..m.mm`,[
      ['fortKX',10,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{ally:'shiKX',win:reach('성 서북 모퉁이',[[11,3],[10,3],[11,4]])}),

  river:field('난양 물가의 복병',sources.y3,
    '자오안 포위를 푼 병사들이 남쪽 고개를 넘었다. 난양에서 허룽의 병력과 마주쳤다.',
    '강가의 억새에서 칼이 번쩍인다. 말이 놀라 앞발을 치켜든다.',
    '물가에 등을 보이지 마라! 다섯 턴만 버티면 뒤따르던 병사들이 온다.',`
    ......d.......
    ......dff.....
    ....ffb.f.....
    ....ffd.....ff
    .....fd......f
    ..............
    ......d.....ff
    ......d......f
    ......n.......
    ......d...ffff
    ......d....f..`,[
      ['xuKX',12,6,2,'guard'],['spear',7,5,0,'advance'],['infantry',7,2,0,'advance'],['archer',9,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX',win:{hold:5}}),

  dahao:field('다하오채 포격',sources.y3,
    '난양에서 군량을 실어 보낸 뒤 다하오의 보루에 닿았다. 장례가 밖에서 구원할 수 있다.',
    '썰물에 말뚝이 드러난다. 성 위의 북소리가 멀리서 한 번 더 울린다.',
    '포격이 멎으면 붙어라. 산채 대장이 지휘하는 대열부터 흩는다.',`
    ............ff
    ...........ccc
    fff........c..
    .f.........c..
    .......fff.c..
    ........f.....
    ....ff.....c..
    .....f.....ccc
    s.............
    ssssssss.fss..
    ssssssssssssss`,[
      ['stockKX',11,6,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{side:'coastKX'}),

  hills:field('위안산채와 허상랴오',sources.y4,
    '차오양에서 곡식을 거두려던 군대가 위안산채와 허상랴오의 저항을 만났다.',
    '산길을 오른 병사가 빈 자루에 흙을 채워 방패 앞에 놓는다.',
    '총구가 가려진다. 능선을 돌아 산채 대장을 제압하라.',`
    mmmmmmmmmmmmmm
    ...m.mm.m.m.mm
    ...m.m..m.m.mm
    ..............
    ..............
    ..............
    .....m..m.fff.
    ffff.m..m..fff
    .f...m..mf...f
    mmfffmfm.f.m..
    mmf..m.m...mmm`,[
      ['stockKX',11,4,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX'}),

  creek:field('시터우채 공격',sources.y4,
    '구군이라 불리던 세력은 지방 관청에 세금을 내지 않았다. 군대는 시터우채로 향했다.',
    '골짜기 길이 두 갈래로 나뉜다. 돌아오는 물지게 한 쪽만 젖었다.',
    '우물 위 집결지까지 올라가라. 빈 지게가 다니는 길을 찾아라.',`
    ......d.......
    ff....df..ffff
    .ff...df...f..
    ..f...b.......
    ......d.......
    .ffff.........
    ..f...b.......
    ......d.......
    .fff..n.......
    ..f...d.......
    ......d.......`,[
      ['stockKX',11,4,2,'guard'],['spear',7,5,0,'advance'],['infantry',7,3,0,'advance'],['archer',9,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX',win:reach('우물 위 집결지',[[11,6],[10,6],[11,5]])}),

  fort:field('신허채의 화포',sources.y4,
    '제양에 닿자 숙부 정홍규가 신허채의 저항을 알렸다. 두 군대가 한자리에 모였다.',
    '성 앞에서 커다란 대포의 바퀴가 반 뼘씩 흙에 박힌다.',
    '숙부의 포가 길을 낸다. 산채 대장을 몰아내라!',`
    mmmmmm.mmmm...
    ....mmfffmm...
    ...ffff.......
    ....f......ccc
    ...........c..
    ..............
    ....ffffff.c..
    .....f..f..c..
    ....ff.....ccc
    ...m.m....m...
    ...mmm.mm.mmm.`,[
      ['stockKX',11,5,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{side:'coastKX',ally:'hongKX'}),

  chao:field('차오저우의 부교',sources.y4,
    '학상구가 버틴 차오저우. 진빈은 원군이 다닐 부교를 먼저 끊자고 했다.',
    '강 한가운데 떠 있는 널판에서 도끼 소리가 들린다.',
    '부교를 건드릴 때 활을 맞지 않도록 여섯 턴을 벌어라.',`
    ......d.......
    ......d.......
    .....fdfffff..
    ......b..f....
    ....ffdf......
    .....f.ff.....
    ......b.......
    ......d..fff..
    ......n...f...
    ......d..ff...
    ......d...f...`,[
      ['haoKX',12,4,2,'guard'],['spear',7,5,0,'advance'],['infantry',7,3,0,'advance'],['archer',9,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX',win:{hold:6}}),

  star:field('다싱쒀 수륙전',sources.y5,
    '남쪽 원정길에 땔감을 구하러 간 이들이 쫓겨 왔다. 정성공은 바다로 배를 빼앗고 육지에서 성을 치라고 명했다.',
    '부두 위로 검은 선미가 죽 늘어서 있다. 뱃전마다 사다리가 올라간다.',
    '시현이 배를 잡도록 물목까지 기함을 댄다. 육지의 포를 조심해라!',`
    ..f...ff....f.
    s.s.fw.ccccs..
    ssssswssssssss
    sssssswsssssss
    sssssswsssssss
    ssssswssssssss
    ssssssswssssss
    sssssswsssssss
    sssssswsssssss
    ssssssswsccc..
    ..............`,[
      ['junkKX',11,5,2,'guard'],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'advance'],['kwaeseon',9,6],
      ['nuseon',9,3],['kwaeseon',10,7],['nuseon',6,5],['cannon',9,1,0,'hold'],['cannon',10,9,0,'hold'],
    ],{full:true,sea:true,win:reach('물목',[[10,5],[9,5],[10,4]])}),

  clay:field('츠짜오 전투',sources.y5,
    '샤먼으로 돌아온 정성공이 푸젠 남부로 나왔다. 왕방준의 군대가 츠짜오 큰길로 들어온다.',
    '먼지 속에서 선두의 말방울이 들린다. 보병은 보이지 않는다.',
    '기병과 보병 사이를 벌려라. 왕방준의 부대를 친다!',`
    ..mm.m.mm.mmm.
    ...m.m.mm..m..
    ..fff.........
    ...ffff....fff
    .......ff...f.
    .....ffff.....
    ......f...ff..
    .ff....fff.f..
    ..f...........
    .m..m....m....
    mm.mm..m.m..mm`,[
      ['wangKX',10,6,3],['cavalry',7,4,0,'advance'],['cavalry',7,6,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{}),

  money:field('첸산 전투',sources.y5,
    '왕방준이 진상지의 지원을 받고 첸산에 진을 쳤다. 이번에는 두 부대가 함께 움직인다.',
    '식사를 마친 아군이 빈 솥에 물을 붓는다. 적은 아직도 행군 중이다.',
    '저들이 진을 펴기 전에 왕방준의 대열부터 가른다!',`
    mmmmmmmmmmmmmm
    mmm.mmmmm.m..m
    .....mmmm.m.fm
    .............f
    ...ff.........
    ..............
    ..ff.m..m.....
    ...f.mf.m.....
    .....mf.mffff.
    ...m..m..ffffm
    mm.m.mm..mmmmm`,[
      ['wangKX',10,5,3],['cavalry',7,4,0,'advance'],['cavalry',7,6,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{full:true}),

  camp:field('샤장채 공격',sources.y5,
    '회군 도중 샤장채 주민들이 땔감과 채소를 거두려던 병사를 쫓았다. 정성공은 공격을 명했다.',
    '마을로 향하는 수레가 섰다. 길을 막은 것은 지붕에서 뜯어 온 대들보다.',
    '막힌 길을 뚫고 보루 앞까지 간다. 포는 수레 뒤를 따르라.',`
    m...m.m..mm.mm
    ....m........m
    ........fffccc
    .........ffcff
    ff.........c..
    .f............
    ...........c..
    ...........c..
    ...........ccc
    fffmmm.......m
    .mfmmm.m....mm`,[
      ['stockKX',10,6,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{side:'coastKX',theme:'night',win:reach('보루 앞',[[11,5],[10,5],[11,4]])}),

  ridge:field('샤오잉링 매복전',sources.y5,
    '청이 양명고의 부대를 보냈다. 정성공은 상륙하자마자 샤오잉링에 올라 복병을 나눠 두었다.',
    '아래 길에 창끝이 하나둘 솟는다. 산 위에서 북채를 든 손이 멈춰 있다.',
    '세 갈래가 다 올라올 때까지 기다렸다가 청 초관의 지휘를 끊어라!',`
    mmmmmmmmmmmmmm
    .mm..mmmmm..mm
    ..m..m.mmm..mm
    ff............
    .f............
    ..f...........
    ...f.m..m.....
    ..fffm..m.....
    ...ffm..m.....
    ffm.fm..m..mm.
    .mm.mm..m..mmm`,[
      ['passKX',10,6,3],['cavalry',7,4,0,'hold'],['cavalry',7,6,0,'hold'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{}),

  chang:field('창타이 공성전',sources.y6,
    '하이청이 문을 열었다. 창타이 성에서는 사다리에 오른 병사들을 향해 포가 불을 뿜는다.',
    '북문 쪽 흙을 쥔 병사가 손을 편다. 단단한 돌은 몇 알 없다.',
    '엄호 진지에 들러 한 턴을 막고 북문 언덕에 오른다. 굴을 팔 자리부터 지켜라.',`
    mmmm..mmmm..m.
    ......m.mm....
    ..............
    ...........ccc
    ...........c..
    fffffff.......
    .f.ff.f....ccc
    .ffff.........
    ..f...........
    ....m.mmmm.mm.
    mmm.m.mmmmmmmm`,[
      ['fortKX',10,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{via:route('엄호 진지',[[7,7],[6,7],[7,6]],'북문 언덕',[[11,3],[10,3],[11,4]])}),

  bridge:field('장둥교 전투',sources.y6,
    '창타이를 구하러 진금이 대군을 이끌고 왔다. 정성공은 높은 곳에 빈 진을 세워 깃발을 많이 꽂게 했다.',
    '바람이 불 때마다 빈 진의 깃대들이 부딪쳐 창칼 소리를 낸다.',
    '본대가 건널 때까지 매복을 풀지 마라. 진금의 지휘부를 노린다.',`
    ......d...fff.
    ......d....f..
    ......b.......
    ..fff.d.......
    ...f..d.......
    ..........ff..
    ......dff..f..
    .fff..d.f.....
    ..ffffn.......
    ....f.d.......
    ......d.......`,[
      ['chenKX',10,5,3],['cavalry',7,5,0,'advance'],['cavalry',7,2,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{full:true,ally:'ganKX'}),

  zhang:field('장저우 포위전',sources.y6,
    '창타이에서 장저우로 진격했다. 여러 진영이 성을 둘러싼 사이 수비군이 성문을 열 준비를 한다.',
    '건너편 초소가 북을 물려받는다. 사방에서 다른 박자가 들린다.',
    '동문에서 나오는 군대를 여섯 턴 붙잡아라. 진영 사이가 비면 안 된다.',`
    ..mmm.mm.mmmmm
    ....m..m.mmm.m
    ff............
    .f.........ccc
    ...........c..
    ....fff.......
    .....f..fffccc
    .......fffff..
    .ff.....f.....
    ..m..m..m.m...
    m.m.mmmmmmm..m`,[
      ['wangKX',12,6,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{win:{hold:6}}),

  relief:field('장저우 구원군과의 결전',sources.y6,
    '긴 포위 끝에 청의 금려가 새 군사를 이끌고 왔다. 바람을 등진 구원군이 진영을 흔든다.',
    '왼편에서 날려 온 깃발 한 장이 포구에 걸린다. 깃대째 부러졌다.',
    '갈라진 진영 가운데서 한 턴을 버텨라. 그런 뒤 하이청 길로 철수한다.',`
    mmm.mmmmmmm.mm
    mmm.m.m.....ff
    ffff.....ff..f
    .f..fff...f...
    ...........fff
    ............ff
    ..............
    .......fff....
    ..........ffff
    m....mm.mm.f..
    mm..mmmmmm.m..`,[
      ['jinKX',12,6,2,'guard'],['cavalry',7,4,0,'advance'],['cavalry',7,6,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{full:true,via:route('중앙 진영',[[7,5],[6,5],[7,4]],'하이청 길',[[11,2],[10,2],[11,3]],true)}),

  defend:field('하이청 방어전',sources.y7,
    '장저우에서 물러나 지키던 하이청까지 금려가 다가왔다. 밤새 쏟아진 포격에 토루가 낮아진다.',
    '병사들이 성벽 아래 발 하나 겨우 들어갈 구덩이를 파기 시작한다.',
    '일곱 턴 지켜라. 포성이 잦아들 때 적이 건너온다!',`
    .ffff.........
    ..f...........
    .....ffff.....
    ...cccf.fff...
    ...c.....f..ff
    .ccc.........f
    ...cffffff....
    ...c.f.f......
    ...ccc........
    ..............
    ..............`,[
      ['jinKX',10,4,2,'guard'],['spear',6,3,0,'advance'],['infantry',6,7,0,'advance'],['musket',8,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{theme:'night',win:{hold:7}}),

  mud:field('어우팅의 진창',sources.y7,
    '하이청 방어를 마치고 남하한 군대가 어우팅채에 닿았다. 논에 둘러싸인 보루까지 길이 하나뿐이다.',
    '나무 아래서 포를 올릴 받침을 논의한다. 잎을 스치는 소리가 난다.',
    '진창에 박힌 포를 끌어낼 때까지 다섯 턴을 지켜라.',`
    ....rrrrrfff..
    ....rrrrrf....
    ....rrrrr.....
    ....rrrrr.....
    ....rrrrr.ccc.
    ..............
    ....rrrrr.ccc.
    ....rrrrrff...
    ....rrrrrfff..
    ....rrrrr.f...
    ....rrrrr.....`,[
      ['stockKX',10,5,2,'guard'],['spear',6,3,0,'advance'],['infantry',6,7,0,'advance'],['archer',8,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX',win:{hold:5}}),

  song:field('쑹샤의 두 갈래 길',sources.y8,
    '바다를 오가는 상선들이 습격을 받았다. 쑹샤에서 감휘는 육로를, 정성공은 수로를 맡았다.',
    '해변에 어망 대신 길다란 장대가 늘어섰다. 물속에 박힌 끝이 안 보인다.',
    '해안을 돌아 육군과 만날 물목에 닿아라. 물살이 센 곳을 살펴라.',`
    ff..s.ffc.f...
    .s..swsss.ssff
    sssssfffssss..
    sssssswsssscss
    sssssswsssssss
    ssssswssssssss
    ssssssswssssss
    sssssswsssssss
    sssssswssmmmss
    ssssssssw.....
    ..............`,[
      ['stockKX',11,3,2,'guard'],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'advance'],['kwaeseon',9,6],
      ['nuseon',9,3],['kwaeseon',10,7],['nuseon',6,5],['kwaeseon',12,3],['cannon',8,0,0,'hold'],
    ],{full:true,side:'coastKX',sea:true,win:reach('육군과 만날 물목',[[10,6],[9,6],[10,5]])}),

  haitan:field('하이탄산 전투',sources.y8,
    '쑹샤에서 하이탄산으로 건너왔다. 진서빈이 사람을 이끌고 나와 길을 막았다.',
    '먼 봉우리에서 신호 연기가 오른다. 섬 아래 포구는 벌써 비었다.',
    '포구로 내려가는 길을 확보하라. 산채 대장이 지키는 자리를 친다.',`
    ...ffff....fff
    ....f.fffffff.
    ..........f...
    ..............
    ..ff..........
    ...f..........
    .......ff.....
    ...ffff.f.s.ss
    .............s
    ...s.sssssssss
    ssssssssssssss`,[
      ['stockKX',12,4,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['musket',9,7],['infantry',8,5],['archer',11,2],['spear',11,8],['infantry',6,5],
    ],{side:'coastKX'}),

  haimen:field('하이먼 포대 돌파',sources.y11,
    '타이저우로 올라가는 함대 양옆에서 하이먼 수비군이 포를 쏜다. 장수들이 먼저 항구를 점령하자고 청했다.',
    '해안의 포연이 잠깐 걷히며 안쪽 물길이 보인다.',
    '해협 한가운데서 한 턴 뒤따르는 배를 엄호하라. 안쪽 항구로 돌파한다.',`
    ......f..f...f
    ssff.fsccccs..
    ssssswssssssss
    sssssswsssssss
    sssssswsssssss
    ssssswssssssss
    sssssswsssssss
    sssssswsssssss
    ssssssswssssss
    ssssssswsccc..
    ..............`,[
      ['junkKX',11,5,2,'guard'],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'advance'],['kwaeseon',9,6],
      ['nuseon',9,3],['kwaeseon',10,7],['nuseon',6,5],['cannon',9,1,0,'hold'],['cannon',10,9,0,'hold'],
    ],{full:true,sea:true,via:route('해협',[[7,6],[6,6],[7,5]],'안쪽 항구',[[11,4],[10,4],[11,5]])}),

  huang:field('황옌 상륙전',sources.y11,
    '포대를 지나 황옌에 상륙했다. 수비장 왕융이 기병과 보병을 성 바깥으로 내보냈다.',
    '밭을 가로지르는 말발굽 소리에 낫을 들고 있던 농부가 고개를 든다.',
    '성문 앞에서 대열을 맞추기 전에 수성장을 밀어내라.',`
    ..............
    ..............
    ...........ccc
    ...........c..
    ..ff....fffc..
    ...f.ff..f....
    ......f....c..
    ......ff...ccc
    ..............
    sssss..ssss..s
    ssssssssssssss`,[
      ['fortKX',12,5,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{}),

  haven:field('허룽의 얕은 항구',sources.y12,
    '북쪽 먼 길을 떠나기에 앞서 정성공은 다시 허룽을 겨누었다. 입구가 얕고 안은 깊은 항구였다.',
    '키잡이가 밧줄을 잡아 올린다. 젖은 부분이 어제보다 길다.',
    '뒤에 오는 큰 배를 기다릴 틈이 없다. 허룽의 기함을 노려라!',`
    f.f.f...f..w..
    ssss.ss...fws.
    sssswsssssswss
    sssssswssswsss
    sssssswssswsss
    ssssswsssswsss
    ssssssswswssss
    sssssswsswssss
    ssssssswswssss
    sssssssswsssss
    ss.....s......`,[
      ['xuKX',11,5,3],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'advance'],['kwaeseon',9,6],
      ['nuseon',9,3],['kwaeseon',10,7],['nuseon',6,5],['kwaeseon',12,3],['nuseon',10,5],
    ],{full:true,side:'coastKX',sea:true,shallow:true,theme:'night'}),

  returnPort:field('타이저우의 하이먼위',sources.y12,
    '양산에서 풍랑을 만난 배들은 수리할 재목도 식량도 모자랐다. 지난해 지나온 하이먼 일대로 돌아왔다.',
    '선창 문짝을 뜯어 돛대로 쓰던 병사가 처음으로 톱을 꺼낸다.',
    '바깥 보루를 지나 해안 성채 앞까지 나아가라.',`
    ..............
    ......fffff...
    ..............
    ..ff.......fff
    ...f........f.
    ....ff........
    .fffff........
    ..f..........s
    .............s
    ssssssssssssss
    ssssssssssssss`,[
      ['fortKX',10,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['cavalry',9,7],['cavalry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{win:reach('해안 성채 앞',[[11,5],[10,5],[11,4]])}),

  rock:field('판스웨이 공성전',sources.y12,
    '판스웨이의 수비군이 항복 요구를 거절했다. 바다에서 겨울을 날 군대에 거점이 필요했다.',
    '포수들이 차가운 손을 녹이려 두 팔을 겨드랑이에 끼운다.',
    '여러 길로 함께 올라라. 수성장을 몰아내고 길을 열어라.',`
    mmmm.mmfmmmm.m
    m.m..m.f..mm.m
    ...........fff
    ..ff.......ccc
    ...f.......c..
    ..............
    ...........ccc
    .....ffff.....
    .....fff......
    ......fm.m....
    mm..m.mmmmmm..`,[
      ['fortKX',11,6,3],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{}),

  battery:field('딩관 포성 공격',sources.y13,
    '정성공이 첫 대열과 함께 메이산항에 상륙했다. 딩관의 포가 길을 막았다.',
    '한 아름씩 옮긴 땔나무가 성 아래 낮은 언덕이 된다.',
    '포대 앞까지 내가 간다. 강화할 곳을 살피고 포수들에게 신호하겠다.',`
    ..............
    ..............
    ...........ccc
    ..fff......c..
    ...f.fff...c..
    ......f.......
    .....ffff..c..
    ......f....c..
    s..........ccc
    sssssssssfsffs
    ssssssssssssss`,[
      ['fortKX',11,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{full:true,win:reach('포대 앞',[[11,4],[10,4],[11,5]])}),

  wood:field('장인에서 생긴 일',sources.y13,
    '장강을 거슬러 올라가던 중 장인에서 나무를 구하던 군사들과 수비군이 충돌했다.',
    '작은 성을 올려다보던 장수가 강물을 손가락으로 가리킨다. 함대의 맨 뒷배가 벌써 눈앞이다.',
    '대열이 빠져나갈 다섯 턴만 산길을 지켜라. 강에서 멀어지지 마라.',`
    ..ffffff......
    ...f..ffffff..
    ...........f..
    ..............
    ...ff.........
    ....f.........
    ffff..........
    .f........s.s.
    .............s
    s.s..sssssssss
    ssssssssssssss`,[
      ['passKX',10,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',9,3],
      ['cavalry',9,7],['cavalry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{win:{hold:5}}),

  lock:field('과저우의 포대',sources.y13,
    '장강 양쪽에서 포대가 서로를 받쳐 준다. 정성공은 중군선과 함께 과저우 북안으로 향했다.',
    '바람에 강물 위 긴 그림자가 눕는다. 돛대보다 긴 그림자는 제방의 것이다.',
    '포대가 마주 보는 물길을 건너 북안 정박지에 닿아라.',`
    .f....f.....f.
    .f.fw.scccc..f
    sssswsssssssss
    sssssswsssssss
    sssssswsssssss
    sssssswsssssss
    sssssswsssssss
    ssssssswssssss
    ssssssswssssss
    ssssssswsccc..
    ..............`,[
      ['junkKX',11,5,2,'guard'],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'advance'],['kwaeseon',9,6],
      ['nuseon',9,3],['kwaeseon',10,7],['nuseon',6,5],['cannon',9,1,0,'hold'],['cannon',10,9,0,'hold'],
    ],{full:true,sea:true,win:reach('북안 정박지',[[10,5],[9,5],[10,4]])}),

  zhen:field('전장 전투',sources.y13,
    '과저우에서 남쪽으로 건너가 전장에 발을 디뎠다. 진을 다 치기도 전에 관효충의 군대가 나타났다.',
    '빗방울이 굵어진다. 언덕 아래 말들이 같은 자리를 밟고 또 밟는다.',
    '중군을 흔들지 마라. 관효충의 기병이 돌아설 때 그 부대를 끊는다!',`
    mm.mmmm.mmmm..
    m.......mm.m..
    .........f....
    ....fff.......
    ..............
    ..............
    ...ffffff.....
    ....f..fff..ff
    ....fff......f
    ..m.mf.ffm.m..
    ..m.mm.mmm.mmm`,[
      ['guanKX',12,5,3],['cavalry',7,4,0,'advance'],['cavalry',7,6,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{full:true,ally:'zhouKX'}),

  nanjing:field('난징 공방전',sources.y13,
    '난징 포위군의 포가 적의 사격에 맞았다. 진영을 옮기는 사이 청군이 산 뒤로 돌아왔다.',
    '어제 내린 깃발이 오늘도 땅바닥에 있다. 진영마다 다른 방향으로 북을 울린다.',
    '관음산 아래서 한 턴 버텨라. 적이 길을 자르기 전에 강가로 철수한다.',`
    .fff..........
    ffff..fffff...
    .f............
    ..............
    ....ffff......
    .fff.ffff.....
    ..f....f......
    ..........s.s.
    .............s
    ss.s.sssssssss
    ssssssssssssss`,[
      ['passKX',10,6,2,'guard'],['cavalry',7,4,0,'advance'],['cavalry',7,6,0,'advance'],['archer',9,3],
      ['spear',9,7],['infantry',8,5],['musket',11,2],['archer',11,8],['spear',6,5],
    ],{full:true,ally:'ganKX',via:route('관음산',[[7,5],[6,5],[7,4]],'강가',[[11,8],[10,8],[11,7]],true)}),

  chong:field('충밍섬의 무너진 성벽',sources.y13,
    '장강 하구 충밍에 새 거점을 잡을지 논쟁이 벌어졌다. 정성공이 직접 병사들을 이끌고 성 아래 섰다.',
    '포탄을 맞은 성벽이 몇 자 내려앉았다. 무너진 벽돌이 도랑을 메운다.',
    '무너진 성벽 아래서 여섯 턴을 벌어라. 뒤에 있는 포를 옮겨야 한다.',`
    ..............
    .fffff.....ccc
    ..f..f.....c..
    ...........c..
    .....ffff..c..
    ..fff.f.......
    ...f.......c..
    ...........c..
    ...........ccc
    sssss.s..s.ssf
    ssssssssssssss`,[
      ['fortKX',10,6,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['musket',9,3],
      ['musket',9,7],['spear',8,5],['cannon',11,2],['archer',11,8],['infantry',6,5],
    ],{win:{hold:6}}),

  xiamen:field('샤먼 해전',sources.y14,
    '청 함대가 두 방면에서 샤먼을 향해 온다. 정성공의 기함은 하이먼에서 조류를 기다린다.',
    '명령을 기다린 앞줄의 배 두 척이 옆으로 밀린다. 닻줄이 팽팽해진다.',
    '돛이 반대로 부풀면 큰 배부터 나간다. 청 수군장의 배를 집중 포격하라!',`
    ff...wf.sfff..
    fsssswssssff.f
    sssssfffsssss.
    sssssswsssssss
    sssssswsssssss
    ssssswssssssss
    ssssssswssssss
    ssssssswssssss
    ssssssswsmmmss
    ssssssssw.....
    ..............`,[
      ['junkKX',11,5,3],['nuseon',7,4,0,'advance'],['kwaeseon',7,6,0,'hold'],['kwaeseon',9,6,0,'hold'],
      ['nuseon',9,3],['kwaeseon',10,7,0,'hold'],['nuseon',6,5],['kwaeseon',12,3,0,'hold'],['nuseon',10,5],
    ],{sea:true,ally:'zhouKX'}),

  chikan:field('츠칸 상륙지 방어',sources.y15,
    '루얼먼을 지난 본대가 츠칸 거리 옆에 진을 쳤다. 프로빈시아 요새에서 진영에 포를 쏘기 시작했다.',
    '마구간 지붕이 타오른다. 바람이 불면 볏짚을 인 가게 지붕에 옮겨붙겠다.',
    '양영에게 거리를 지키라 전해라. 여섯 턴 동안 불길을 막을 시간을 번다.',`
    ....ffff......
    .....f........
    fffccc........
    .f.c...ffff...
    ...c.ffff.....
    .ccc..f.......
    ...c..........
    ...ccc........
    ....ffff......
    .ff..f........
    ..f...........`,[
      ['gunnerKX',11,5,2,'guard'],['musket',6,3,0,'advance'],['musket',6,7,0,'advance'],['spear',8,3],
      ['cannon',9,7],['infantry',8,5],['musket',11,2],['cannon',11,8],['spear',6,5],
    ],{full:true,side:'vocKX',theme:'night',win:{hold:6}}),

  zeelandia:field('젤란디아 요새 포위전',sources.siege,
    '츠칸과 떨어진 모래톱에 젤란디아 요새가 남았다. 몇 차례의 공격이 막힌 뒤 외곽 보루가 쟁점이 됐다.',
    '새벽녘 모래톱에서 포병들이 조그만 등불을 하나씩 가린다. 저 멀리 남은 불빛은 요새의 것이다.',
    '외곽 보루를 한 턴 지키고 포격 진지로 옮겨라. 성안의 움직임을 보겠다.',`
    mmmmmmm..mm.mm
    m...mmmffmmccc
    ..fff...f..c..
    ...f.ffff..c..
    ......cc...c..
    .......c.ff...
    ..........fc..
    ...........ccc
    ............ff
    mm.mm...m..m.f
    mmmmmmm.m.mmmm`,[
      ['gunnerKX',12,5,2,'guard'],['musket',7,4,0,'advance'],['musket',7,6,0,'advance'],['spear',9,3],
      ['cannon',9,7],['infantry',8,5],['musket',11,2],['cannon',11,8],['spear',6,5],
    ],{full:true,side:'vocKX',via:route('외곽 보루',[[7,4],[6,4],[7,5]],'포격 진지',[[11,5],[10,5],[11,4]])}),
};
