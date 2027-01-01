import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/aurelian-sources.js';

const hero = 'aurelian';
const order = guideBy(hero);
const crew = 'varroAU marcusAU titusAU surgeonAU felixAU';
const names = {alemanAU:'알레만니',goth:'고트 연합군',vandal:'반달군',palmyra:'팔미라군',iuthAU:'유퉁기',carpiAU:'카르피',gallicAU:'갈리아 제국군'};

function route(from,cells,to,finish,retreat=false) {
  return {
    kind:retreat?'retreat':'flank',label:retreat?'철수':'돌파',unit:hero,leader:'아우렐리아누스',
    brief:from+'에서 적 차례를 한 번 넘긴 뒤 '+to+'까지 이동하세요.',
    stages:[{name:from,action:'방어',cells,hold:1},{name:to,action:retreat?'철수':'집결',cells:finish,hold:0}],
  };
}

function field(title,ref,history,sight,command,map,side,foe,options={}) {
  const {via,feint,club,cover,win,theme}=options;
  // 임마이에서는 기병이 전방에서 출발해 강변으로 물러난다. 에메사에서는 곤봉을 든 보병이 합류한다.
  const spots=feint?[[5,4],[5,6],[4,3],[4,7]]:[[1,4],[1,6],[2,3],[2,7]];
  const large=cover||club;
  if(large) spots.push(feint?[3,6]:[1,5]);
  const me=[[hero,feint?6:2,5]];
  if(club) me.push(['clubAU',...spots.shift()]);
  const last=via?.stages.at(-1);
  const data=fight(title,side,map,{
    mine:'rome',us:'로마군',name:names[side],build:'classic',
    me,foe,spots,choose:cover?crew+' luciusAU':crew,size:large?[5,6]:[4,5],
    win:last?{to:last.name,reach:last.cells}:win??foe[0][0],
    turns:[[1,[],commentary(ref[0],null,history),adapted(null,sight),order(command)]],
    ...(theme && {theme}),
  });
  if(large) data.muster.suggest=crew.split(' ').slice(0,5-me.length);
  if(via) {
    data.route=via;
    data.goal='목표: 아우렐리아누스가 '+via.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 아우렐리아누스 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  lake:field('베나쿠스 호수 전투',sources.lake,
    '북이탈리아의 내전으로 국경이 비었다. 클라우디우스가 알레만니를 막으러 북상했고 아우렐리아누스도 함께했다.',
    '호수로 내려가는 길은 말 두 필이 나란히 지나기에도 비좁다.',
    '산 쪽에서 밀어붙여라. 적장의 긴 창이 물가 쪽을 향하면 그때 돌아든다!',`
    mmmmmmmmmmmmmm
    m.mmm.mmfm.mmm
    ..m....mfm.m..
    .........ff...
    .......fff....
    .......f......
    ..............
    ....fffsff....
    ....fsssss....
    ss.sssssssssss
    ssssssssssssss`,'alemanAU',[
      ['lakeAU',11,5,2],['spear',7,3,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,4],
      ['cavalry',10,6],['infantry',9,5],['archer',11,3],
    ]),

  dober:field('마케도니아 기병전',sources.zos,
    '테살로니카에서 물러난 고트 무리가 내륙으로 향했다. 로마의 선발 기병이 그 앞을 가로막았다.',
    '가까운 언덕에서 횃불이 오르자 건너편 고개에서도 똑같이 불을 피운다.',
    '먼저 길목까지 가겠다. 저쪽 불이 꺼지기 전에 나를 따라와라!',`
    mmmmmmmmmmmmmm
    fmmmmmmm.mm.m.
    .m..mmmm.m..m.
    ....m.....m...
    ..........f...
    ..............
    ....m.....m...
    ....m.....m...
    ....m.....m...
    .mm.m.m..m....
    .mmmmmm.mmmmmm`,'goth',[
      ['riderAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',8,5],['archer',10,2],
    ],{win:{to:'길목',reach:[[9,3],[8,3],[9,4]]}}),

  naissus:field('나이수스 전투',sources.nais,
    '먼저 나간 기병과 황제의 본대가 고트 연합군을 맞았다. 어느 황제가 총지휘했는지는 학설이 갈린다.',
    '빈 들판에 방패가 하나씩 버려져 있다. 그 끝에서 수레바퀴가 멈췄다.',
    '적이 우리를 쫓아오거든 옆으로 갈라져라. 뒤에 남은 수레대를 친다!',`
    ..............
    ..........fff.
    ..........f...
    ...f.ff.......
    ...f.f........
    ..............
    .......fff....
    ....fffff.....
    ....f.........
    ..............
    ..............`,'goth',[
      ['cartAU',11,5,2],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['cavalry',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],
    ]),

  wagons:field('트라키아로 가는 수레',sources.claud,
    '나이수스에서 흩어진 무리가 수레를 앞세워 물러났다. 로마 기병이 그 뒤를 밟아 다시 공격했다.',
    '말발굽이 패인 자국에 수레바퀴가 깊이 빠졌다. 양쪽에서 밧줄을 끌어 온다.',
    '수레를 다시 잇기 전에 가운데로 들어간다. 앞줄의 지휘관부터 물려라!',`
    mmmmmmmmmmmmmm
    mmmfmmmm.mmmm.
    mmfffffffffm..
    ..fffffffff...
    ............ff
    ...f........f.
    ...ff.........
    ..fffffffff...
    ..fffffffffff.
    ....mfm...fm.m
    mm.mmmm.mm.m.m`,'goth',[
      ['cartAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',8,5],['archer',10,2],['cavalry',11,8],
    ]),

  haemus:field('하이무스산 구원전',sources.claud,
    '산에 갇혔던 고트군이 포위를 뚫고 나왔다. 막으러 간 로마 보병이 밀리고 기병이 구원에 나섰다.',
    '고갯마루 너머에서 뿔나팔이 끊어질 듯 이어진다.',
    '내가 고갯마루에서 한 차례 버티겠다. 거기서 보병의 깃발까지 길을 열어라!',`
    mmmmmmmmmmmmmm
    ..m.mmmmmmmmmm
    ffm..mmmmm.m.m
    f....mfff.m...
    .....mf...m...
    ..............
    ..............
    .....m........
    ..fffmff..m...
    mmm..mfmm.....
    mmm..mmmmmm.mm`,'goth',[
      ['riderAU',11,5,2],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['cavalry',8,3],
      ['cavalry',9,7],['infantry',8,5],['archer',10,2],['archer',11,8],
    ],{via:route('고갯마루',[[6,5],[5,5],[6,4]],'보병의 깃발',[[10,7],[9,7],[10,6]]),theme:'snow'}),

  summer:field('트라키아의 마지막 추격',sources.claud,
    '황제가 병으로 전선을 떠났다. 아우렐리아누스는 남아 있는 무리를 기병으로 갈라놓았다.',
    '강을 건넌 수레들이 갈림길에서 서로 다른 바퀴 자국을 따라간다.',
    '앞에 간 무리가 돌아와 합세하기 전에 수레대장을 꺾어라!',`
    ......d.....ff
    ......d.....ff
    ......n.....f.
    .fff..d.......
    .f....d.......
    ......b.......
    ......d....fff
    fff...d....f..
    ff.f..n.......
    ...f..d.......
    ......d.......`,'goth',[
      ['cartAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['cavalry',11,8],
    ]),

  pannonia:field('판노니아 강변 전투',sources.zos,
    '곡식과 소 떼가 성안으로 옮겨진 뒤 강을 건넌 병력이 로마군과 부딪혔다.',
    '나루에 묶인 마지막 배에서 빈 자루 하나가 강물 속으로 빠진다.',
    '여섯 턴 동안 이쪽 강기슭을 지킨다. 적이 물러나도 어둠 속으로 쫓지 마라!',`
    ..f.ffd.......
    ..f.f.d.......
    ......d.......
    .ff...n.......
    .f....d.......
    ......b.......
    ......d.......
    ......d....ff.
    ......n....fff
    .ffff.d.....f.
    .f..f.d.......`,'vandal',[
      ['fordAU',11,5,2,'guard'],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['cavalry',11,8],
    ],{win:{hold:6}}),

  placentia:field('플라켄티아 매복전',sources.pia,
    '판노니아에서 서둘러 돌아온 황제의 군대가 숲에서 매복을 만났다.',
    '선두가 잘려 나갔다. 길 옆의 나뭇가지들이 일제히 일어선다.',
    '갈림길에서 한 차례 뒤를 맡겠다. 흩어진 병사를 모아 숲 밖으로 빠진다!',`
    mmmmmmmmmmmmmm
    .mm.m.mm.m....
    ....m...fmf...
    ....fffff.f.ff
    ....fffff..ff.
    ..............
    ..f..f..fff...
    .f......f...ff
    .f...fff....f.
    .....mm...ffmm
    m.mm.mmm..mmmm`,'iuthAU',[
      ['chiefAU',12,6,2],['infantry',7,4,0,'advance'],['spear',6,6,0,'advance'],['cavalry',8,3,0,'guard'],
      ['cavalry',8,7,0,'guard'],['infantry',9,5],['archer',10,2],['archer',11,8],
      ['spear',6,3],
    ],{cover:true,via:route('갈림길',[[6,5],[5,5],[6,4]],'숲 밖',[[10,8],[9,8],[10,7]],true)}),

  fano:field('파눔 포르투나이 전투',sources.fano,
    '패잔병을 수습한 황제가 로마 쪽으로 내려가던 유퉁기를 메타우루스 강가에서 따라잡았다.',
    '강을 등진 방패들이 서로 부딪히며 바깥으로 반원을 그린다.',
    '강가의 적장을 꺾어라. 저들이 돌아설 들판을 내주지 마라!',`
    ............d.
    ............n.
    ..........ffn.
    ..........f.d.
    ..........ffd.
    ..........f.b.
    .......ffff.d.
    .......f....d.
    ....fff....fnf
    ....f....f.fd.
    .........f..n.`,'iuthAU',[
      ['chiefAU',11,4,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,2],
      ['cavalry',8,8],['infantry',9,5],['archer',10,3],['cavalry',11,7],
    ],{cover:true}),

  pavia:field('티키눔 전투',sources.ital,
    '유퉁기는 북쪽으로 물러났다. 로마군은 티키눔 근처의 탁 트인 땅에서 다시 맞붙었다.',
    '말이 지나간 자리마다 긴 먼지 기둥이 선다. 그중 하나가 길을 벗어났다.',
    '빠져나간 기병에 눈을 빼앗기지 마라. 앞에 남은 대장을 친다!',`
    ..............
    ..............
    .fff..........
    .f..ff........
    ....f.......ff
    ..............
    ....f.........
    ....f.........
    ..............
    ...fff.fff....
    ...ff..f......`,'iuthAU',[
      ['chiefAU',11,5,2],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['cavalry',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['archer',11,8],
    ]),

  danube:field('다뉴브 너머의 고트군',sources.ha,
    '이탈리아를 떠난 아우렐리아누스가 다뉴브 너머로 진격했다. 맞은편에 고트 지도자 칸나바우데스가 있었다.',
    '물 위에 띄운 마른 가지가 하류의 여울에서 한 번 멎는다.',
    '여울과 다리로 나누어 건넌다. 칸나바우데스의 기마대를 밀어내라!',`
    ......d.......
    .f....d.......
    .fffffn.f.....
    ..f.f.d.f.....
    ......b.......
    ......b.f.....
    ......d.f.....
    ......d.......
    ......n.......
    ......d....fff
    ......d....f..`,'goth',[
      ['cannabaAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['cavalry',11,8],
    ]),

  tyana:field('티아나 공방전',sources.ha,
    '소아시아의 여러 도시가 문을 열었지만 티아나는 저항했다. 황제는 성을 공격하게 했다.',
    '성문 앞 화살이 닿지 않는 둔덕에서 한 사람이 흰 천을 흔든다.',
    '둔덕을 한 차례 지키고 성문으로 나아간다. 약탈은 허락하지 않는다!',`
    mmmmmmmmmmmmmm
    fm.mmmmm.mmccc
    .......m.mmcm.
    ...........c..
    ...........c..
    ..............
    .......fff.c..
    .......f...c..
    ...f.fff..fcf.
    m.mm.m....fccc
    m.mm.m.mm..mmm`,'palmyra',[
      ['gateAU',12,5,2,'guard'],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['archer',9,3],
      ['archer',9,7],['spear',10,5],['archer',12,3],['infantry',12,7],
      ['cavalry',8,5],
    ],{cover:true,via:route('둔덕',[[7,5],[6,5],[7,4]],'성문',[[11,5],[12,5],[12,4]])}),

  immae:field('임마이 전투',sources.zos,
    '안티오키아 부근에서 팔미라의 중기병과 맞섰다. 아우렐리아누스는 적의 무거운 갑옷을 눈여겨보았다.',
    '앞줄의 투구가 눈을 찌를 듯 번쩍인다. 말들의 콧등까지 철판이 내려왔다.',
    '뒤쪽 강변까지 물러나 한 차례 버텨라. 말이 지치면 돌아서서 적의 첫 대열을 뚫는다!',`
    .d............
    .n..........ff
    .n..........f.
    .d............
    .d............
    .b............
    .d............
    .d............
    .n..ffff......
    .d...f......f.
    .n..........f.`,'palmyra',[
      ['zabdas',12,5,2],['infantry',9,4,0,'advance'],['spear',9,6,0,'advance'],['cavalry',10,3],
      ['cavalry',10,7],['infantry',11,5],['archer',11,2],['archer',12,8],
      ['spear',9,5],
    ],{cover:true,via:route('강변',[[3,5],[2,5],[3,4]],'적의 첫 대열',[[9,5],[8,5],[9,4]]),feint:true}),

  daphne:field('다프네 고지전',sources.zos,
    '안티오키아에 들어간 뒤 에메사 방면으로 진군하자 다프네 언덕을 지키는 부대가 길을 막았다.',
    '방패 끝에 작은 돌멩이가 먼저 부딪힌다. 비탈 위로 큰 돌을 옮기는 사람들의 그림자가 보인다.',
    '방패를 붙여라! 저 돌무더기를 지나 내가 먼저 높은 길에 닿겠다.',`
    mmmmmmmmmmmmmm
    .mmmmm..mmm.m.
    ..m.m...fm..m.
    ....m...f.m...
    ...........ff.
    ff.........f..
    f...m...mfmm..
    ....m..mm.mmm.
    ..f.m.....m...
    .mf..fm....mmm
    mm.mmmm..m.mmm`,'palmyra',[
      ['slingAU',11,5,2],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['archer',8,3],
      ['archer',9,7],['spear',9,5],['archer',10,2],['infantry',11,8],
    ],{win:{to:'높은 길',reach:[[10,4],[9,4],[10,5]]}}),

  emesa:field('에메사 전투',sources.zos,
    '임마이에서 물러난 팔미라군이 에메사 앞에서 전열을 갖췄다. 로마 기병이 다시 추격을 유도했다.',
    '뒷줄에서 곤봉을 든 병사가 숨을 삼킨다. 앞선 말들이 너무 빨리 달려오고 있다.',
    '우리 기병이 돌아나올 길을 비워라. 뒤따르는 적의 틈으로 들어가 자브다스를 꺾어라!',`
    ....ff........
    ....f.........
    ..............
    .ff..fff......
    .f...f...f....
    ..............
    ........fff...
    ........f..ff.
    ...........f..
    ..........fff.
    ..........f...`,'palmyra',[
      ['zabdas',11,5,2],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['cavalry',8,3,0,'guard'],
      ['cavalry',9,7,0,'guard'],['infantry',9,5],['archer',10,2],['archer',11,8],
      ['spear',8,8],['cavalry',6,5],
    ],{theme:'sand',club:true}),

  palmyra:field('팔미라 포위전',sources.zos,
    '제노비아가 에메사를 떠났다. 아우렐리아누스는 사막을 건너 팔미라를 포위했다.',
    '성벽 위에서 쇠를 당기는 소리가 난다. 물동이를 나르다 말고 병사들이 몸을 낮춘다.',
    '일곱 턴 동안 물길을 지킨다. 성벽에 붙어 싸우지 마라!',`
    mmmmmmmmmmmmmm
    m.mmm.mmmmm..m
    ..m...mmm..ccc
    ...........c..
    .......f...c..
    .......f......
    ..frr......c..
    ...rr......c..
    ...........c..
    fm.m.mfmmmfccc
    mm.mmmmmmmmm..`,'palmyra',[
      ['towerAU',12,5,2,'guard'],['infantry',7,4,0,'advance'],['spear',7,6,0,'advance'],['archer',9,3],
      ['archer',9,7],['spear',10,5],['archer',12,3],['infantry',12,7],
      ['cavalry',8,5],
    ],{win:{hold:7},theme:'sand'}),

  carpi:field('카르피 원정',sources.ha,
    '동방에서 유럽으로 돌아온 황제가 다뉴브 하류의 카르피와 맞섰다.',
    '두 고개 사이에 선 보초가 불을 돌려 가린다. 반대편에서도 불빛이 깜박인다.',
    '두 고개에 선 적이 모이기 전에 지휘관이 있는 쪽을 뚫어라!',`
    mmmmmmmmmmmmmm
    ..mmmmmmmmm.m.
    .....mmm......
    .....m....m...
    ..ff.mfff.m...
    ..fffff.....f.
    ...fff......f.
    ...f.m....m...
    .....m....m...
    fm..........m.
    fmm.....m..mm.`,'carpiAU',[
      ['hillAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['cavalry',11,8],
    ]),

  chalons:field('샬롱 전투',sources.cat,
    '테트리쿠스의 갈리아군이 황제의 군대와 만났다. 양쪽 모두 로마식 군단의 깃발을 들고 있었다.',
    '적진에서 우리와 같은 신호가 울린다. 왼편 말을 탄 사내가 한순간 창을 내린다.',
    '나팔을 믿지 마라. 내 망토가 움직이는 쪽으로 와라! 라인 군단장의 대열을 무너뜨린다!',`
    ..............
    ..............
    ..f...........
    ..f.....fff...
    ...f..f.f.....
    ..............
    .ff...........
    ...ff.........
    ...f..........
    ..............
    ..............`,'gallicAU',[
      ['rhineAU',11,5,2],['spear',7,4,0,'advance'],['infantry',7,6,0,'advance'],['archer',8,3],
      ['cavalry',9,7],['infantry',9,5],['archer',10,2],['cavalry',11,8],
      ['tetricusAU',12,3],['archer',7,8],
    ]),
};
