import { fight } from './gyeonhwon/kit.js';
import { come } from './army.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';

// 지도·자리·편성·턴은 각색이다. 실제 동행을 모르는 자리는 실명 대신 역할을 쓴다.
const guide = guideBy('yaqub');
const names = { bost:'부스트', zunbil:'준빌', khariji:'카와리지', tahirid:'타히르', abbasid:'아바스', banijur:'발흐', alids:'타바리스탄', wasil:'파르스' };
const camp = 'smithYS bowYS scoutYS lanceYS riderYS medicYS';
const joined = camp + ' shuratYS';
const bio = '이란 백과사전 〈야쿠브〉';
const kh = '이븐 할리칸 『인물 사전』 4권';
const herat = '이란 백과사전 〈중세 헤라트〉';
const north = [[5,7],[7,7],[6,8],[4,8],[8,8],[5,9],[7,9]];
const east = [[2,4],[2,6],[1,5],[1,3],[1,7],[0,4],[0,6]];
function field(title, side, rows, { foe, source = bio, context, signal, order, mid, win = foe[0][0],
    across = false, choose = camp, size = [4,5], bonus, region = 'arid', ...options }) {
  const lead = across ? ['yaqub',2,5] : ['yaqub',6,7];
  return fight(title,side,rows,{
    mine:'saffarid', us:'시스탄군', name:names[side], build:'islam', region,
    me:[lead], spots:across ? east : north, choose, size, foe, win, bonus,
    turns:[
      [1,[],commentary(source,null,context),adapted(null,signal),guide(order)],
      [3,[come(...mid[0])],adapted('yaqub',mid[1])],
    ],
    ...options,
  });
}

export const bost = field('옛 대장의 불빛','bost',`
  mm.........mm
  .....f.......
  ..f.......f..
  .............
  rrrrBrrrBrrrr
  .............
  .f....f....f.
  .............
  .............
  m..........mm`,{
  foe:[['salihYS',6,1,2,'guard'],['archer',4,2],['archer',9,2],['infantry',4,3],['cavalry',8,3],['spear',7,2]],
  context:'시스탄을 맡은 야쿠브의 동쪽에 옛 대장 살리흐가 있었다. 야쿠브는 그를 치러 부스트로 향했다.',
  signal:'강 건너 횃불이 두 번 기울었다. 한때 저 신호를 보고 맨 먼저 말을 달린 사람이 야쿠브였다.',
  order:'두 다리 중 하나를 골라 건너라. 강 건너에서 지휘하는 살리흐를 물리친다.',
  mid:[['salihYS'],'횃불이 움직인다. 물가에 있는 자들은 방패를 위로!'],
});

export const zunbil = field('왕의 이름을 묻다','zunbil',`
  mmm...m....mm
  mm....m......
  m...f.....f..
  .............
  ....mm.......
  .....m.......
  ........f....
  .......m.....
  ......mm.....
  mm....m....mm`,{
  across:true, region:'frontier',
  foe:[['zunbilYS',10,5,2,'guard'],['spear',8,4],['infantry',9,7],['archer',11,4],['archer',10,6],['cavalry',7,3],['spear',7,8]],
  context:'부스트에서 더 동쪽으로 가면 루하즈와 자민다와르에 이른다. 야쿠브는 이곳의 지배자와 맞서게 됐다.',
  signal:'정찰병은 왕의 이름을 물어도 사람들이 그저 준빌이라고만 답한다고 했다. 그것이 이 땅에서 왕을 부르는 칭호였다.',
  order:'바위 양쪽으로 길이 갈린다. 창병을 홀로 상대하지 말고 준빌의 본대를 쳐라.',
  mid:[['infantry-1','spear-2'],'남쪽에서 올라온다. 두 길이 만나는 곳에 궁수를 세워라.'],
});

export const ammar = field('북쪽 마을의 빈 우물','khariji',`
  m.......f...m
  ....f........
  ..f.......f..
  .....mm......
  .............
  ...f....f....
  .............
  .f.........f.
  .............
  m....f......m`,{
  foe:[['ammarYS',8,2,2],['cavalry',3,3],['horsearcher',7,1],['archer',9,2],['infantry',2,4],['spear',6,4],['spear',10,4]],
  context:'시스탄 북부에서 암마르가 이끄는 카와리지 세력이 오래 버텼다. 야쿠브는 동쪽에서 돌아와 북쪽으로 말을 돌렸다.',
  signal:'두레박이 사라진 우물가에 밧줄 자국만 남았다. 어느 편의 군대가 오든 물을 빼앗길 판이었다.',
  order:'암마르를 물리쳐라. 앞선 기병을 상대하는 동안 우리 궁수를 지켜야 한다.',
  mid:[['horsearcher-1'],'먼지 속에서 활시위 소리가 난다. 말 탄 궁수가 돌기 전에 간격을 좁혀!'],
});

export const heratGate = field('성벽 아래의 그늘','tahirid',`
  mm.........mm
  ...f.....f...
  .............
  ccc.ccccc.ccc
  .............
  .f..f.....f..
  .............
  .............
  m...........m
  mm.........mm`,{
  source:herat, bonus:8,
  foe:[['gateYS',6,1,3,'guard'],['archer',5,2],['archer',9,2],['spear',3,3],['infantry',9,3],['cavalry',7,4],['infantry',2,2]],
  context:'시스탄 북쪽에 호라산이 있다. 그 땅을 다스리는 타히르 가문의 도시 헤라트로 야쿠브가 다시 군대를 이끌고 왔다.',
  signal:'긴 성벽에 떨어진 그림자가 서쪽 문을 덮었다. 동쪽 문으로는 바깥에 나왔던 기병이 돌아간다.',
  order:'양쪽 문으로만 성벽을 넘을 수 있다. 문을 돌파하고 안쪽의 문지기를 물리쳐라.',
  mid:[['archer-1','archer-2'],'문 뒤에서 화살이 날아온다. 문턱을 넘은 사람은 옆으로 비켜서라.'],
});

export const pushang = field('푸샹으로 가는 길','tahirid',`
  mf...mm....mm
  .............
  ...f...f.....
  .............
  .....m.......
  .............
  ....f..m.....
  .......m..f..
  .............
  mm....f.....m`,{
  across:true, source:herat, win:{reach:[[10,4],[10,5],[10,6]],to:'푸샹의 길목'}, bonus:6,
  foe:[['ibrahimYS',9,5,2],['cavalry',7,4],['spear',8,6],['archer',10,3],['archer',10,7],['infantry',9,4],['horsearcher',8,2],['spear',8,8]],
  context:'헤라트를 두고 벌인 싸움이 서쪽 푸샹으로 번졌다. 타히르군이 도시로 통하는 길에 포진했다.',
  signal:'길가의 역참에서 말을 갈아탄 전령이 쏜살같이 달아났다. 저 길을 내주면 적은 몇 번이고 뒤로 빠질 수 있다.',
  order:'내가 직접 적진 뒤 푸샹 길목의 표시된 세 칸 중 한 곳에 들어가겠다. 길을 열어라!',
  mid:[['ibrahimYS','infantry-1'],'적장이 나왔다. 빈틈을 보거든 싸움을 맡기고 나를 따라라.'],
});

export const kerman = field('구리를 다룰 줄 아는 자','abbasid',`
  m...........m
  .......f.....
  .f...........
  ...mm...ff...
  .............
  ......f......
  .f.........f.
  .............
  .............
  mm..f......mm`,{
  source:kh,
  foe:[['tawqYS',5,2,2,'guard'],['cavalry',2,4],['cavalry',10,4],['spear',6,3],['archer',7,1],['infantry',5,4],['archer',9,2]],
  context:'케르만으로 먼저 들어간 야쿠브 쪽 병사들이 공격받았다. 야쿠브가 직접 들어서자 파르스 총독은 타우크를 보냈다.',
  signal:'구리라면 몰라도 전쟁은 제 솜씨를 못 따를 거라는 답장이다. 야쿠브가 편지를 접어 안장 밑에 넣었다.',
  order:'양쪽에서 달려드는 기병 사이로 파고들어 타우크를 물리쳐라.',
  mid:[['tawqYS','archer-1'],'상대가 소리를 내려면 두드릴 자리를 잘 골라야지. 방패 사이를 노려라!'],
});

export const shiraz = field('두 번째 말발굽','abbasid',`
  mm...f.....mm
  .............
  ...ff........
  ..........f..
  ......f......
  .............
  .......f.....
  .....f.......
  .............
  m...mm.....mm`,{
  across:true, source:kh, bonus:7,
  foe:[['aliYS',11,5,2,'guard'],['horsearcher',8,3],['cavalry',7,5],['cavalry',8,7],['spear',9,4],['spear',9,6],['archer',10,5],['infantry',7,2]],
  context:'타우크가 잡혔다는 소식이 시라즈에 닿았다. 총독 알리 이븐 후사인은 군대를 모아 도시 밖으로 나섰다.',
  signal:'양쪽 군대가 처음 부딪치고 갈라졌다. 안장 끈을 고쳐 매는 사이 적의 두 번째 줄이 보였다.',
  order:'다시 들어간다. 창끝을 피해 총독 알리의 부대를 물리쳐라.',
  mid:[['aliYS','spear-1','spear-2'],'적장이 대열을 추스르러 온다. 왼쪽 어깨를 붙이고 달려!'],
});

export const balkh = field('산맥 건너의 성채','banijur',`
  mmmm.....mmmm
  mm...........
  .....f.......
  m....mm....fm
  mm..........m
  ....m....m...
  .f.....f.....
  .............
  m...........m
  mm....m....mm`,{
  region:'frontier',
  foe:[['balkhYS',8,2,2,'guard'],['horsearcher',3,3],['archer',10,2],['archer',7,1],['spear',6,4],['infantry',8,5],['cavalry',3,4]],
  context:'카불 방면으로 다시 출정한 야쿠브는 힌두쿠시산맥을 넘어 북쪽 발흐의 바니주르 세력을 공격했다.',
  signal:'고개를 넘는 동안 녹은 눈이 화살통 안에 고였다. 궁수들이 깃털을 문질러 물기를 짜냈다.',
  order:'고갯길은 좁다. 길을 나눠 올라가 발흐 수비대장을 물리쳐라.',
  mid:[['balkhYS','archer-2'],'바위 뒤를 조심해라. 산에서 내려오는 적은 우리가 멈출 때를 기다린다.'],
});

export const returnGate = field('다시 헤라트로','khariji',`
  ....f.......m
  .m.....f.....
  .....f.......
  rrrBrrrBrrBrr
  .............
  ..f......f...
  .....f.......
  .............
  .............
  mm.........mm`,{
  source:herat+' · 영문 위키백과 〈야쿠브〉',
  foe:[['heratYS',5,1,2,'guard'],['spear',3,3],['spear',7,3],['cavalry',10,4],['archer',8,2],['infantry',4,2],['cavalry',2,4]],
  context:'야쿠브가 다시 헤라트로 향했다. 이 장에서는 영문 요약이 870~871년 무렵으로 전하는 카와리지와의 교전도 함께 그렸다.',
  signal:'노병이 강바닥에 박힌 말뚝을 가리켰다. 지난번에 놔둔 이정표는 물 아래 잠겼고, 다리가 더 생겼다.',
  order:'세 다리 위에서 오래 멈추지 마라. 건너편 궁장을 물리쳐라.',
  mid:[['spear-1','spear-2'],'다리에서 창병이 내려오고 있다. 저들이 비운 길을 봐라.'],
});

export const karukh = field('골짜기의 대답','khariji',`
  mmmm....m...m
  ...mm...m....
  .......f.....
  .....m.....f.
  .....mm......
  .............
  .........m...
  ....f..mmm...
  .......m.....
  mm....mm...mm`,{
  source:'야쿠브 영문 전기 요약 · 시스탄과 호라산 원정', across:true, region:'frontier',
  foe:[['rahmanYS',10,4,2],['spear',8,4],['archer',9,2],['infantry',7,5],['cavalry',6,6],['horsearcher',9,1],['archer',10,6]],
  context:'헤라트에서 동쪽으로 가면 카루흐다. 야쿠브를 기다리는 카와리지 지도자는 압드 알라흐만이었다.',
  signal:'강 건너에서 들은 적 있는 구령이 골짜기 안에서 울렸다. 야쿠브가 말의 걸음을 늦추었다.',
  order:'압드 알라흐만의 지휘를 꺾어라. 저쪽에 말이 닿도록 북은 잠시 멈춰라.',
  mid:[['spear-1','archer-1'],'앞줄이 흔들린다. 무기를 내려놓는 자까지 쫓을 필요 없다.'],
});

export const tabaristan = field('숲에 매어 둔 말','alids',`
  ff....f....ff
  f..f........f
  ...f...ff....
  ......f....f.
  .ff.....f....
  ....f....ff..
  .f.........f.
  .............
  ..f.......f..
  ff.........ff`,{
  source:kh, choose:joined, region:'temperate',
  foe:[['hasanYS',5,1,2,'guard'],['spear',3,4],['archer',7,3],['archer',9,3],['cavalry',5,4],['infantry',9,4],['spear',4,2],['archer',2,2]],
  context:'타히르 가문을 몰아낸 야쿠브는 카스피해 남쪽으로 향했다. 타바리스탄을 다스리던 하산 이븐 자이드가 군대를 모아 나왔다.',
  signal:'마을마다 새 말과 노새가 나무에 매여 있었다. 말안장은 모두 같은 크기로 조여져 있었다.',
  order:'숲에선 말이 느리다. 빈터를 이어 달려 하산의 본대를 물리쳐라.',
  mid:[['spear-2'],'적이 말들을 풀기 시작했다. 숲으로 흩어지지 마라.'],
});

export const coast = field('바다를 등지고','alids',`
  ...fff..ff...
  f.....f....ff
  ....f....f...
  .......f.....
  .ff.......f..
  ......f......
  .........f...
  ..f..........
  .............
  rrrrBrrrBrrrr
  .............`,{
  source:kh, choose:joined, region:'temperate', win:{hold:5},
  foe:[['hasanYS',6,1,2],['forestYS',4,3,1],['infantry',9,4],['archer',5,2],['archer',10,3],['spear',8,2],['cavalry',2,3],['cavalry',11,2]],
  context:'추격을 접고 고르간으로 향하는 길. 하산이 다일람과 타바리스탄 등지의 병사들을 모아 해안 가까이에서 야쿠브를 막았다.',
  signal:'뒤쪽 물길에 놓인 다리로 짐꾼들이 건너간다. 숲에서 창이 솟아날 때마다 행렬이 놀라 멈춘다.',
  order:'다리 앞에서 다섯 턴을 버틴다. 내 말이 보이는 곳에서 함께 싸워라.',
  mid:[['hasanYS','forestYS'],'먼저 건넌 자들은 짐을 받아라! 여기 남은 사람들을 위한 자리를 내야 한다.'],
});

export const lake = field('호숫가의 먼지','wasil',`
  mm...f.......
  ...........f.
  ...f..rrr....
  ......rrrr...
  .......rr....
  .............
  ......f......
  ....f.....m..
  .......f..mm.
  m...........m`,{
  choose:joined, across:true, bonus:7,
  foe:[['wasilYS',10,5,3,'guard'],['spear',8,5],['infantry',9,6],['archer',10,4],['cavalry',6,7],['cavalry',7,1],['archer',9,8],['horsearcher',11,3]],
  context:'파르스에서 무함마드 이븐 와실의 적대자들이 야쿠브에게 도움을 청했다. 야쿠브가 군대를 이끌고 오자 와실이 돌아와 길을 막았다.',
  signal:'물가의 먼지는 두 줄이었다. 호수를 돌아가는 기병과 호숫가에 모인 본대 사이에 마른 땅이 보였다.',
  order:'호숫가에 선 와실을 물리쳐라. 북쪽으로 크게 도는 기병을 경계하라.',
  mid:[['wasilYS','cavalry-2'],'호수 건너에서 말발굽 소리가 커진다. 후미를 한 번 더 살펴라.'],
});

export const dayr = field('물에 잠긴 길','abbasid',`
  rr.........rr
  r....f......r
  r...........r
  rr..f......rr
  rr....f....rr
  rrrBrrrBrrBrr
  rr.........rr
  r...........r
  r...........r
  rr.........rr`,{
  source:'이란 백과사전 〈다이르 알아쿨〉', choose:joined, win:{hold:6},
  foe:[['muwaffaqYS',6,2,3],['cavalry',3,3],['cavalry',10,3],['infantry',8,4],['spear',7,4],['spear',3,4],['archer',6,3],['archer',9,3],['horsearcher',4,2]],
  context:'와시트를 지나 바그다드로 가던 야쿠브 앞에 칼리파의 아우 알무와파크가 나타났다. 수로가 바둑판처럼 얽힌 땅이었다.',
  signal:'쟁기를 버리고 가는 농부가 물 높이를 가리켰다. 새벽에 말을 묶어 두었던 나무 아랫가지가 물에 닿았다.',
  order:'먼저 부상자를 돌려보낸다. 나와 함께 여섯 턴 동안 이쪽 둑에서 버텨라.',
  mid:[['muwaffaqYS','archer-1'],'낮은 길에 물이 찬다. 깃발을 높이 들어라. 멀리서도 둑이 어디 있는지 보이게!'],
});

export const tustar = field('다시 세운 사다리','abbasid',`
  mm.....r....m
  .......r.....
  ...f...B.....
  cccc.ccrc.ccc
  .......r.....
  ..f....B..f..
  .......r.....
  .......r.....
  .............
  mm.........mm`,{
  source:kh, choose:joined,
  foe:[['tustarYS',5,1,3,'guard'],['archer',2,2],['archer',10,2],['spear',4,3],['spear',9,3],['infantry',5,4],['cavalry',3,5],['infantry',9,4]],
  context:'이라크에서 물러난 야쿠브는 수스에서 군자금을 거두고 투스타르를 포위했다. 뿔뿔이 흩어졌던 병사들이 다시 성벽 앞에 섰다.',
  signal:'목수들이 부러진 창 두 자루를 겹쳐 사다리의 짧은 가로대를 만들었다. 물에 젖은 끈이 마르기를 기다렸다.',
  order:'물길 양쪽의 문을 살펴라. 성안의 성문장을 물리쳐 다시 머물 곳을 마련한다.',
  mid:[['spear-1','spear-2'],'문이 열렸다. 문턱에서 등을 돌리지 않게 뒤를 받쳐라.'],
});
