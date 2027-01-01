import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/masayuki-sources.js';

const lead = 'masayuki';
const order = guideBy(lead);
const starts = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
  north:[[7,2],[5,2],[9,2],[6,1],[8,1]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
};
const sides = {takeda:'다케다군',toyotomi:'도요토미군',hojo:'호조군',tokugawa:'도쿠가와군',
  oda:'오다·도쿠가와 연합군',warlord:'네즈군'};
const stage = (name,action,cells,hold=0) => ({name,action,cells,hold});
const path = (kind,label,brief,...stages) => ({kind,label,brief,unit:lead,leader:'마사유키',stages});

function field(title,ref,history,sight,signal,map,foe,opts={}) {
  const {from='west',mine='toyotomi',side='hojo',us=sides[mine],ally,route,
    win=foe[0][0],choose='spearMY shotMY horseMY careMY itoMY lineMY'}=opts;
  const [[x,y],...spots]=starts[from];
  const me=[[lead,x,y]];
  if(ally) me.push([ally,...spots.shift()]);
  const last=route?.stages.at(-1);
  const data=fight(title,side,map,{
    mine,us,name:sides[side],me,foe,choose,size:[4,5],spots,
    names:{musket:sides[side]+' 조총병'},
    win:last ? {to:last.name,reach:last.cells} : win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,sight),order(signal)]],
  });
  if(route) {
    data.route=route;
    data.goal='목표: 마사유키가 '+route.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 마사유키 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  mima:field('말보다 먼저','mima',
    '오다와라에서 물러나는 다케다군과 호조군이 미마세 고개에서 부딪쳤다. 무토 기헤이란 이름을 쓰던 마사유키는 선봉의 바바 노부하루에게 가는 전령이었다.',
    '언덕 너머에 아군의 깃대 끝이 보인다. 말이 입에 거품을 문다.',
    '고갯마루를 넘어 바바 님의 선봉까지! 말이 멎으면 내가 뛰겠다.',`
    mmmm..mmmmmmmm
    mm..ff....f.mm
    m...f..m....fm
    .......m......
    ...mf.....f...
    .......f......
    ..f.......f...
    ....m....f...m
    m.....mm....mm
    mm..ff..mmmmmm
    mmmmmmmmmmmmmm`,[
      ['ridgeMY',9,4,2],['cavalry',6,4],['spear',8,6],['archer',8,3],
      ['infantry',7,7],['spear',10,5],['archer',9,7],
    ],{mine:'takeda',win:{to:'바바의 선봉',reach:[[11,4],[11,5],[11,6]]}}),

  mikata:field('언덕 위의 발자국','plain',
    '신겐의 뒤를 따라 하마마쓰성에서 나온 이에야스가 언덕 위의 다케다군과 맞섰다. 무토 기헤이도 이 원정에 참가했다.',
    '바람에 모래가 얼굴을 때린다. 등 뒤로 길게 뻗었던 말발굽 자국 위에 새 발굽이 마주 찍힌다.',
    '다시 돌아서라! 우리 쪽으로 올라오는 혼다의 기병을 언덕에서 밀어낸다.',`
    .fff..m...f...
    ....f...f....m
    m.........f...
    f..f..f..m....
    .....m........
    ..........f...
    ..f....f......
    ...m.....f..f.
    .......m......
    m..fff....f...
    .f......fff...`,[
      ['honda',9,5,2],['spear',7,5],['musket',10,3],['spear',8,7],
      ['cavalry',8,3],['archer',9,6],['infantry',6,8],['infantry',10,8],
    ],{choose:'lineMY itoMY careMY spearMY shotMY horseMY',mine:'takeda',side:'tokugawa',ally:'shingen'}),

  naga:field('목책에 남은 소매','naga',
    '가쓰요리가 포위한 나가시노성을 구하려 오다와 도쿠가와의 군대가 왔다. 무토 기헤이가 두 형과 함께 다케다군의 명단에 보인다.',
    '목책 사이로 총구가 번쩍인다. 뒤에서 오는 병사들이 비탈을 내려가지 못하고 서로에게 부딪힌다.',
    '먼저 아래쪽 개울로 내려가 길을 내라. 물러나는 병사들을 동쪽 숲길로 받겠다!',`
    fff....mm..fff
    ...f.......ff.
    ....f.....f...
    .ff....f...f..
    ..c...f......f
    ..c...........
    ..c......f...f
    ...f........f.
    .......r.r....
    ...rrrrrrrrr..
    ..rr..fffffrr.`,[
      ['rearMY',9,5,3],['musket',3,4,0,'guard'],['musket',3,6,0,'guard'],['cavalry',9,3],
      ['spear',7,6],['infantry',8,7],['archer',10,7],['cavalry',5,6],['spear',9,8],
    ],{choose:'horseMY shotMY spearMY careMY itoMY lineMY',from:'north',mine:'takeda',side:'oda',ally:'katsuyori',
      route:path('retreat','철수','마사유키로 개울가에 들른 뒤 동쪽 숲길까지 빠져나가세요.',
        stage('개울가','집결',[[6,8],[7,8],[8,8]]),stage('동쪽 숲길','철수',[[12,5],[12,6],[12,7]]))}),

  nezu:field('어느 쪽의 깃발인가','nezu',
    '호조 쪽에 섰던 마사유키는 도쿠가와 쪽으로 돌아섰다. 1582년 10월에는 네즈 마사쓰나를 공격했다.',
    '가까운 산비탈에 지난달까지 아군이었던 깃발이 펄럭인다. 뒤에 선 병사가 무심결에 그쪽으로 대답을 보낸다.',
    '오늘 대답할 신호는 두 번이다. 골짜기로 내려가 네즈군 지휘관을 물러서게 하라.',`
    m....mm....mmm
    mf....m..fm..m
    m..ff.....f..m
    ..f.....mf....
    .......mf.....
    ...f......ff..
    m...f...f....m
    .m...ff...ff..
    ..mm..........
    mf........mm..
    mmmmm...mmmmmm`,[
      ['nezuMY',4,7,2,'hold'],['archer',4,4],['spear',4,6],['infantry',5,8],
      ['musket',3,7],['cavalry',6,3],['archer',6,6],['spear',7,8],
    ],{choose:'lineMY careMY itoMY horseMY spearMY shotMY',from:'east',side:'warlord',us:'사나다군'}),

  ueda:field('열어 둔 두 번째 문','wall',
    '누마타를 넘기지 않은 마사유키에게 도쿠가와군이 밀려왔다. 성 안에는 마사유키, 인근 도이시성에는 장남 노부유키가 있었다.',
    '두 번째 문이 반쯤 열려 있다. 깃발을 낮춘 병사들이 문 옆 흙담 밑에 웅크린다.',
    '앞줄이 깊숙이 들어오면 일어서라. 도리이의 지휘대를 밀어내라!',`
    mm..fff...f...
    ..cc....f...m.
    .ccccc...f....
    .ccc.cc..ff...
    .cccc.c.......
    .cccc.........
    .ccc.cc.....f.
    .ccccc....f...
    ..cc...ff.....
    rr..rrr...rrrr
    ..rr...rrr....`,[
      ['toriiMY',10,5,3],['spear',6,4],['spear',6,6],['infantry',7,5],
      ['musket',9,4],['musket',9,6],['cavalry',10,7],['archer',8,2],['infantry',10,3],
    ],{choose:'spearMY itoMY shotMY careMY horseMY lineMY',side:'tokugawa',us:'사나다군'}),

  matsu:field('등성이를 자른 도랑','north',
    '우스이 고개를 넘은 북방군이 다이도지 마사시게의 마쓰이다성을 둘러쌌다. 사나다 부대는 북쪽에 배치되었다.',
    '골짜기를 건너 건너편을 본 이토가 고개를 젓는다. 성을 두른 줄 알았던 도랑이 등성이를 가로질러 놓였다.',
    '도랑이 얕은 곳부터 길을 내라. 성 안의 다이도지 부대를 물러서게 한다!',`
    m...f....f...m
    .mm...........
    ..f.......f..m
    m....f..f...mm
    ...mm....mm...
    mf...m..m...f.
    ...f.ccccc..m.
    ...mcccccc....
    ..m..ccccc.f..
    .mf...ccc..f..
    ....mm...mm...`,[
      ['daidojiMY',7,8,3,'hold'],['spear',6,6],['archer',8,6],['musket',5,7],
      ['infantry',7,5],['spear',9,5],['musket',9,8],['archer',4,5],['cavalry',2,4],
    ],{choose:'horseMY lineMY shotMY spearMY careMY itoMY',from:'north',ally:'maeda'}),

  hill:field('남겨 둔 길 하나','hill',
    '북방군이 무사시의 마쓰야마성을 에워쌌다. 성주 우에다 노리사다는 오다와라에 가 있었다.',
    '서쪽 담 밑에서 흰 종이를 묶은 화살 하나가 날아온다. 펼쳐 보기도 전에 또 한 발이 꽂힌다.',
    '답장을 받으러 올 길은 남겨 둬라. 남쪽 길을 돌아 서쪽 성 아래까지 가겠다.',`
    ...ffff...m...
    .ccccc..mm....
    .cccccc.......
    .ccccc.....f..
    ..ccc..f......
    ...f..f.......
    f....f..mf....
    .........ff...
    ....f......f..
    ..f...f......m
    mm..f..mm...mm`,[
      ['hillMY',4,3,3,'hold'],['archer',6,5],['cavalry',8,7],['spear',4,6],
      ['musket',5,4],['infantry',5,8],['cavalry',7,4],['infantry',2,5],['archer',3,8],
    ],{choose:'spearMY horseMY careMY shotMY itoMY lineMY',from:'east',ally:'maeda',route:path('flank','우회','마사유키가 남쪽 길에 들른 뒤 서쪽 성 아래로 이동하세요.',
      stage('남쪽 길','경유',[[7,8],[7,9],[8,8]]),stage('서쪽 성 아래','진입',[[1,5],[1,6],[2,6]]))}),

  oshi:field('발목에 감긴 갈대','wet',
    '강과 늪을 끼고 있는 오시성을 두고 아사노 나가마사와 북방군이 합류했다. 먼저 길을 찾는 부대가 물가로 나갔다.',
    '물에 비친 성은 손만 뻗으면 잡힐 듯하다. 장화 한 짝이 진흙 속에서 벗겨졌다.',
    '뒤에 오는 이들이 발 디딜 곳을 찾아야 한다. 갈대밭 너머 마른 둑까지 따라오게.',`
    wwwr.cccc.rrww
    wwr..ccccc.rrw
    wrff..ccc...rw
    r......f..ff.r
    r..rr.....rr..
    ...rrf..f..rr.
    .ff..rr.r....r
    wr........f..r
    wrr.......ffrw
    wwrr......rwww
    wwwr....rrrwww`,[
      ['reedMY',8,2,3],['archer',4,3],['musket',6,3],['spear',5,5],['spear',8,5],
      ['infantry',9,3],['archer',10,6],['infantry',3,6],['musket',5,2],
    ],{choose:'itoMY lineMY shotMY spearMY horseMY careMY',from:'south',ally:'asanoN',win:{to:'갈대밭 너머 둑',reach:[[3,3],[3,4],[4,4]]}}),

  hachi:field('산 위로 오르는 포','bank',
    '오시성을 떠난 부대가 하치가타성 공격에 합류했다. 호조 우지쿠니가 강가의 성에서 버틴다.',
    '산 쪽에서 밧줄을 당기는 소리가 들린다. 무거운 수레가 한 번 멈출 때마다 뒤에 선 병사들이 돌을 괴어 놓는다.',
    '저쪽에서 포를 올릴 동안 강가를 맡겠다. 우지쿠니의 지휘대를 몰아내라!',`
    .m..ffff....rr
    .......ff..rrr
    ..f..f....ccrr
    .......f.ccccr
    .f......ccccc.
    ....f...ccccc.
    ..m....f.cccrr
    ....mm....rrrw
    .....m..rrrwww
    fff...rrrwwwww
    ...f.rrwwwwwww`,[
      ['ujikuniMY',10,5,3,'hold'],['spear',8,4],['infantry',6,5],['musket',9,6],
      ['archer',8,3],['cavalry',7,2],['spear',7,7],['archer',11,4],['musket',10,7],
    ],{choose:'spearMY careMY horseMY shotMY itoMY lineMY',ally:'asanoN'}),

  wood:field('비탈 아래의 집들','woods',
    '호조 우지테루가 오다와라로 간 사이 하치오지성에는 성을 지키는 병사와 주민들이 남았다. 북방군이 비탈에 이르렀다.',
    '뒷산에서 총성이 울린다. 대문이 활짝 열린 집에서 가마솥만 끓고 있다.',
    '민가 쪽으로 들어가지 마라! 비탈 위 산성 경비장을 먼저 물러서게 해라.',`
    ...mmccccc..mm
    .ffm.cccc...mm
    .....cccc.f...
    mf...f..ff..f.
    ....mm....f...
    f.f...ff....mm
    .mf........f..
    ....f....m....
    ..ff......fff.
    m......f......
    m.ff...fm...ff`,[
      ['woodMY',7,2,3,'hold'],['spear',6,4],['infantry',9,4],['musket',8,3],
      ['archer',5,2],['cavalry',4,5],['spear',8,6],['infantry',4,7],['archer',6,5],
    ],{choose:'itoMY lineMY shotMY spearMY horseMY careMY',from:'south',ally:'maeda'}),

  last:field('사흘을 사는 법','second',
    '서쪽으로 향하던 히데타다의 대군이 우에다에 이르렀다. 이번에 마사유키의 곁에 선 아들은 노부시게였다.',
    '아들이 두 번째 문턱에 발을 올린다. 옛 자국보다 한 뼘 높은 곳에서 새 빗장이 내려온다.',
    '바깥문에서 적 차례를 두 번 견딘 뒤 안채로! 저들이 여기서 쓰는 시간이 우리 몫이다.',`
    ..m...fff..f..
    ..cccc.....m..
    .cccccc.f.....
    .cccc.cc..f...
    .ccccc.c......
    .ccccc.....f..
    .ccccc.c......
    .cccc.cc..f...
    ..ccc....ff...
    rr....rr...rrr
    ..rrrr..rrr...`,[
      ['hidetada',11,5,3],['spear',8,4],['spear',8,6],['infantry',9,5],
      ['musket',10,3],['musket',10,7],['cavalry',10,8],['archer',9,2],['cavalry',11,4],['infantry',10,6],
    ],{choose:'careMY spearMY itoMY shotMY horseMY lineMY',side:'tokugawa',us:'사나다군',ally:'sanadaN',
      route:path('retreat','철수','마사유키로 바깥문에서 적 차례를 두 번 넘긴 뒤 안채로 돌아오세요.',
        stage('바깥문','방어',[[6,4],[6,5],[6,6]],2),stage('안채','철수',[[2,2],[2,3],[3,2]]))}),
};
