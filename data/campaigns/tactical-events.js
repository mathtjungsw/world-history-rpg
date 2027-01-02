import { sources as lt } from '../history/lythuongkiet-sources.js';
import { sources as ph } from '../history/philip-sources.js';
import { sources as dr } from '../history/deruyter-sources.js';
import { sources as gs } from '../history/goseonji-sources.js';
import { sources as masa } from '../history/masayuki-sources.js';
import { sources as xe } from '../history/xenophon-sources.js';
import { sources as byz } from '../history/bayezidY-sources.js';
import { sources as kx } from '../history/koxinga-sources.js';
import { sources as au } from '../history/aurelian-sources.js';
import { sources as gan } from '../history/ganning-sources.js';
import { sources as cheok } from '../history/cheok-sources.js';
import { sources as bayard } from '../history/bayard-sources.js';
import { sources as cordoba } from '../history/cordoba-sources.js';
import { sources as doria } from '../history/doria-sources.js';
import { sources as seaSources } from '../history/hayreddin-sources.js';
import { hr } from '../history/elcid-sources.js';

// 전투 추가나 승패 변경 없이 기존 턴 사이에 끼워 넣는 전술 사건이다.
// 자료가 전하는 장면과 게임에서 정한 규칙·대사를 분리한다. 화면의 from에는 짧은 서명만 넣는다.
const arsuf = ['노게이트, 사자심왕 리처드 185~187쪽',
  'https://www.gutenberg.org/cache/epub/71283/pg71283-images.html'];
const hulao = ['자치통감 권189 당기',
  'https://zh.wikisource.org/wiki/資治通鑑/卷189'];
const xiangyang = ['송사 권365 악비전',
  'https://zh.wikisource.org/wiki/宋史/卷365'];
const guards = ['워털루 협회 · 황제 근위대의 공격',
  'https://www.waterlooassociation.org.uk/2018/05/31/attack-of-the-imperial-guard/'];
const ridge = ['영국 국립육군박물관 · 워털루 전투',
  'https://www.nam.ac.uk/explore/battle-waterloo'];

const line = (by,text) => ({ by,text,from:['각색'] });
const reading = (kind,source,text) => ({ by:null,text,from:[kind,source[0]] });

const caspian = ['이븐 할리칸 『인물 사전』 4권 311쪽 · 하산의 교대용 말','https://archive.org/details/india.history.resource.53344'];
const canals = ['이란 백과사전 〈다이르 알아쿨〉 · 저지대의 침수','https://www.iranicaonline.org/articles/dayr-al-aqul/'];

const gwakjuNight = ['『고려사』 권94 양규전 · 곽주 야습','https://zh.wikisource.org/wiki/高麗史/卷九十四#楊規'];
const aejeon = ['『고려사절요』 권3 현종 2년 정월 임인 · 애전','https://zh.wikisource.org/wiki/高麗史節要/卷三#顯宗元文大王'];

export const tacticalEvents = {
  'lythuongkiet/kunlun': [{
    turn:2,title:'진을 치기 전의 구원군',source:lt.su,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',lt.su,'송의 소함전은 장수절의 구원군이 갑자기 대월군을 만나 진도 치지 못했다고 전한다.'),
      line('lythuongkiet','말머리가 따로 논다! 뒤의 기병이 닿기 전에 길을 끊어라!'),
    ],
  }],
  'lythuongkiet/yong': [{
    turn:2,title:'사다리 위로 떨어진 불',source:lt.siege,
    detail:'적 궁병 두 부대가 전진해요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',lt.siege,'《월사략》은 사다리에 불을 놓고 신비궁을 쏜 옹주의 수비를 기록했다.'),
      line('lythuongkiet','활잡이들이 성가퀴를 따라온다. 사다리를 놓고 방패부터 올려!'),
    ],
  }],
  'lythuongkiet/nhu': [{
    turn:2,title:'대나무 울타리에 걸린 뗏목',source:lt.defense,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',lt.defense,'여월강 방어전의 베트남 쪽 설명에는 강을 건넌 송군이 대나무 울타리를 베며 싸웠다고 나온다.'),
      line('lythuongkiet','앞줄이 멈췄다. 울타리 뒤에서 창을 내밀어라!'),
    ],
  }],
  'lythuongkiet/night': [{
    turn:2,title:'밤물에 묻힌 노 소리',source:lt.night,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',lt.night,'《월사략》은 긴 대치 끝에 리트엉끼엣이 밤중에 강을 건너 공격했다고 전한다.'),
      line('lythuongkiet','불빛이 우리 쪽으로 돌아선다. 눈이 어둠에 익기 전에 건너라!'),
    ],
  }],
  'philip/bardylis': [{
    turn:2,title:'방진 옆에 나타난 기병',source:ph.bard,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',ph.bard,'필리포스는 기병을 돌려 일리리아군의 측면과 뒤를 치게 했다.'),
      line('philip','저 모서리의 방패가 돌았다. 긴 창을 저리로!'),
    ],
  }],
  'philip/rocks': [{
    turn:2,title:'산등성이 위의 돌',source:ph.rocks,
    detail:'적 궁병 두 부대가 전진해요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',ph.rocks,'폴리아이노스가 전하는 매복 이야기에서는 산 위에 숨은 병사들이 큰 돌을 굴렸다.'),
      line('philip','산 위에 사람이 있다! 저 돌이 지나간 자리로 건너라!'),
    ],
  }],
  'philip/crocus': [{
    turn:2,title:'해안을 달리는 말발굽',source:ph.crocus,
    detail:'적 창병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['spear-1','spear-2']}],
    talk:[
      reading('해설',ph.crocus,'디오도로스는 기병의 수와 기량에서 필리포스 쪽이 앞섰다고 적었다.'),
      line('philip','저 먼지다! 우리 말들이 닿기 전에 놈들의 창끝을 붙잡아라!'),
    ],
  }],
  'philip/chaeroneia': [{
    turn:2,title:'등지지 않고 물러서는 방패',source:ph.feint,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',ph.feint,'폴리아이노스에 따르면 필리포스는 아테네군을 끌어낸 뒤 대열을 돌려 역습했다.'),
      line('philip','우릴 따라 달려온 앞줄이 지쳤다. 이제 돌아서서 밀어라!'),
    ],
  }],
  'deruyter/plymouth': [{
    turn:2,title:'호위대를 비켜 가는 돛',source:dr.plymouth,
    detail:'적 프리깃 두 척이 전진해요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'order',units:['frigate-1','frigate-2'],ai:'advance'}],
    talk:[
      reading('해설',dr.plymouth,'에이스큐는 상선들을 먼저 가로채려고 호위대와의 접전을 피하려 했다.'),
      line('deruyter','추격은 그만! 저 두 배가 어디로 가는지 봐라.'),
    ],
  }],
  'deruyter/solebay': [{
    turn:2,title:'정박지의 소동',source:dr.mahan,
    detail:'적 전열함 두 척이 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['liner-1','liner-2']}],
    talk:[
      reading('해설',dr.mahan,'잉글랜드 함대는 닻을 내린 채 기습을 맞았다. 급히 닻줄을 잘라 출항한 배들도 있었다.'),
      line('deruyter','밧줄 끝에 닻도 없이 내달리는군. 거리를 더 좁혀라!'),
    ],
  }],
  'deruyter/second': [{
    turn:2,title:'올라갔다 내려오는 붉은 기',source:dr.schoone,
    detail:'적 프리깃 두 척이 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['frigate-1','frigate-2']}],
    talk:[
      reading('해설',dr.schoone,'루퍼트는 대열이 흐트러진 것을 보고 공격 신호로 올린 붉은 깃발을 거듭 내렸다.'),
      line('deruyter','아직 누가 앞장설지 모르는 모양이다. 내가 먼저 가겠네!'),
    ],
  }],
  'goseonji/daxi': [{
    turn:2,title:'지친 말과 사람',source:gs.feng,
    detail:'달해부 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',gs.feng,'봉상청전은 달해부가 먼 길을 오느라 사람과 말이 모두 지쳐 있었다고 전한다.'),
      line('goseonji','말이 고삐를 당겨도 걷기만 하는구나. 고개로 가는 길을 막아라!'),
    ],
  }],
  'goseonji/lianyun': [{
    turn:2,title:'고지에서 쏟아지는 돌',source:gs.march,
    detail:'고지의 토번 궁병 두 부대가 전진해요. 낙석을 따라 내려오는 병력과 시점은 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',gs.march,'연운보 위쪽의 토번군은 돌을 굴려 비탈을 기어오르는 당군을 막았다.'),
      line('goseonji','큰 돌이 떨어진 자리에 흙먼지가 솟는다. 궁수들이 시위를 놓기 전에 붙어라!'),
    ],
  }],
  'goseonji/talas': [{
    turn:2,title:'등 뒤에서 바뀐 깃발',source:gs.westwar,
    detail:'뒤쪽의 카를루크 기병 두 부대가 전진해요. 처음부터 적으로 표시한 배치와 시점은 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',gs.westwar,'《자치통감》은 당군을 따르던 카를루크 무리가 돌아서서 대식군과 함께 협공했다고 전한다.'),
      line('goseonji','저 말머리들이 우리 쪽을 향한다. 협곡 앞에 길을 내라!'),
    ],
  }],
  'aurelian/naissus': [{
    turn:2,title:'등 뒤에서 울리는 나팔',source:au.nais,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',au.nais,'나이수스 전투에는 로마군이 거짓으로 물러나 고트군을 매복한 곳까지 끌어들였다는 이야기가 전한다.'),
      line('aurelian','저 말들이 하나씩 고개를 돌린다. 이제 우릴 봤구나!'),
    ],
  }],
  'aurelian/placentia': [{
    turn:2,title:'숲에서 달려 나온 적',source:au.pia,
    detail:'적 기병 두 부대가 전진해요. 매복의 시점과 인원은 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',au.pia,'이탈리아로 급히 돌아온 아우렐리아누스의 군대가 플라켄티아의 숲에서 매복에 걸렸다.'),
      line('aurelian','나뭇가지 사이로 투창이 날아온다. 부대마다 한 줄로 빠져나가라!'),
    ],
  }],
  'aurelian/immae': [{
    turn:2,title:'달아오른 갑주',source:au.zos,
    detail:'추격하던 적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',au.zos,'조시모스는 팔미라 기병이 더위와 무거운 갑옷에 지칠 때까지 로마 기병이 달아났다고 전한다.'),
      line('aurelian','강물에 비친 창끝을 봐라. 이제 들썩이지도 않는군. 돌아서라!'),
    ],
  }],
  'aurelian/emesa': [{
    turn:2,title:'우리 말을 따라잡았다',source:au.zos,
    detail:'적 기병 두 부대가 전진해요. 돌진 시점과 인원은 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',au.zos,'에메사에서는 팔미라 기병이 로마 기병을 따라잡았다. 곤봉을 든 팔레스타인 병사들도 보병의 반격에 가담했다.'),
      line('clubAU','기수가 말에서 떨어진다! 아군이 빠져나갈 틈을 두고 곤봉을 들어!'),
    ],
  }],
  'koxinga/ridge': [{
    turn:2,title:'고개 위의 신호',source:kx.y5,
    detail:'적 기병 두 부대가 전진해요. 명령 시점과 인원은 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',kx.y5,'정성공은 샤오잉링의 세 길에 병력을 나누고 적이 함께 올라올 때를 기다렸다.'),
      line('koxinga','왼쪽에서도 말발굽이 울린다. 북을 쳐라!'),
    ],
  }],
  'koxinga/mud': [{
    turn:2,title:'나무 아래로 날아든 탄환',source:kx.y7,
    detail:'정성공의 병력이 10% 줄어요. 부상 시점과 수치는 게임 설정이에요.',
    effects:[{type:'hurt',unit:'koxinga',rate:0.1}],
    talk:[
      reading('해설',kx.y7,'어우팅채 밖에서 포격 방법을 논의하던 정성공이 왼발에 탄환을 맞았다.'),
      line('koxinga','장화는 그냥 잘라라. 다들 나무 밑에서 나와!'),
    ],
  }],
  'koxinga/zhen': [{
    turn:2,title:'빗물에 패인 말발굽',source:kx.qing,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',kx.qing,'《청사고》는 큰비에 청군의 말이 진흙에 빠지고 정성공 쪽 군사들은 맨발로 달렸다고 전한다.'),
      line('zhouKX','신발은 풀어 던져라. 돌아올 때 찾으면 된다!'),
    ],
  }],
  'koxinga/xiamen': [{
    turn:2,title:'선두를 덮치는 작은 배들',source:kx.y14,
    detail:'적 경비선 두 척이 전진해요. 시점과 척수는 게임 설정이에요.',
    effects:[{type:'order',units:['kwaeseon-1','kwaeseon-2'],ai:'advance'}],
    talk:[
      reading('해설',kx.y14,'함대가 닻을 올리지 못하는 동안 바람과 조류를 탄 청의 배들이 정성공 측 선두를 덮쳤다.'),
      line('koxinga','저기 신호를 받아라! 앞선 배들이 옆구리를 내줬다.'),
    ],
  }],
  'bayezidY/rovine': [{
    turn:2,title:'버드나무 사이의 활',source:byz.rovine,
    detail:'적 궁병 두 부대가 전진해요. 시점과 부대 수는 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',byz.rovine,'왈라키아의 궁수들이 침입한 오스만군에 화살을 퍼부었다.'),
      line('stefanL','화살에 등을 보이면 말이 먼저 쓰러집니다. 고삐를 짧게 잡으시오!'),
    ],
  }],
  'bayezidY/nicopolis': [{
    turn:2,title:'뒤처진 왕기',source:byz.prof,
    detail:'적 기사대 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',byz.prof,'앞서 나간 프랑스 기사들이 헝가리군과 멀어지자 술탄의 예비대와 세르비아 병력이 그 틈을 노렸다.'),
      line('bayezidY','기사들 뒤가 비었다. 지금 옆으로 들어가시오!'),
    ],
  }],
  'bayezidY/akcay': [{
    turn:2,title:'꺼진 불 너머에서',source:byz.karaman,
    detail:'뒤를 돌아보는 적 창병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['spear-1','spear-2']}],
    talk:[
      reading('해설',byz.karaman,'실트베르거에 따르면 밤에 돌아간 부대가 동이 틀 무렵 정면의 아군과 함께 카라만군을 쳤다.'),
      line('bayezidY','저쪽 북이 끊겼다. 길게 한 번, 우리 쪽 나팔을 불어라!'),
    ],
  }],
  'bayezidY/ankara': [{
    turn:2,title:'반대편으로 향한 고삐',source:byz.battle,
    detail:'적 궁기병 두 부대가 전진해요. 이탈에 따른 압박을 표현한 게임 설정이에요.',
    effects:[{type:'order',units:['horsearcher-1','horsearcher-2'],ai:'advance'}],
    talk:[
      reading('해설',byz.battle,'오스만군의 앞에 섰던 타타르인들이 티무르에게 넘어갔다고 실트베르거는 회고했다.'),
      line('bayezidY','뒤따라 나가지 마라. 맨 앞줄이 어느 쪽을 보며 활을 당기는지 봐라!'),
    ],
  }],
  'xenophon/ravine': [{
    turn:2,title:'기병을 돌리는 나팔',source:xe.a34,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',xe.a34,'골짜기를 지난 뒤 나팔 신호에 맞춰 그리스 보병과 새로 편성한 기병이 추격대에 맞섰다.'),
      line('xenophon','지금이다, 뤼키오스! 우리도 말을 달릴 수 있다는 걸 보여 주시오!'),
    ],
  }],
  'xenophon/arrows': [{
    turn:2,title:'양쪽에서 날아오는 화살',source:xe.a34,
    detail:'적 궁병 두 부대가 전진해요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',xe.a34,'티사페르네스는 궁수와 투석병으로 그리스군의 뒤와 옆을 노렸다.'),
      line('xenophon','발밑을 보시오. 저쪽의 화살이 여기서도 쓸 만하겠군!'),
    ],
  }],
  'xenophon/feint': [{
    turn:2,title:'큰길로 쏠린 눈길',source:xe.a42,
    detail:'적 궁병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['archer-1','archer-2']}],
    talk:[
      reading('해설',xe.a42,'지원자들이 몰래 우회할 때 크세노폰은 큰길을 오르며 수비대의 주의를 끌었다.'),
      line('xenophon','어두워지기 전에 이쪽 방패를 실컷 보여 줘라!'),
    ],
  }],
  'xenophon/centrites': [{
    turn:2,title:'건너려는 시늉',source:xe.a43,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',xe.a43,'후위가 처음 길로 돌아가 건너려는 듯 움직여 강 건너 기병을 흔들었다.'),
      line('xenophon','저들이 고삐를 돌린다. 방패가 물에 걸리지 않게 들어라!'),
    ],
  }],
  'xenophon/cold': [{
    turn:2,title:'방패를 치는 창',source:xe.a45,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',xe.a45,'크세노폰과 기운이 남은 사람들은 방패를 울리고 함성을 지르며 추격자에게 달려들었다.'),
      line('xenophon','저들도 우리 수를 모른다. 들리는 방패 소리부터 두 배로 늘려라!'),
    ],
  }],
  'xenophon/glen': [{
    turn:2,title:'일제히 기울인 창끝',source:xe.a65,
    detail:'적 기병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',xe.a65,'그리스군은 골짜기를 건넌 뒤 대열을 정돈하고 나팔에 맞춰 창을 내렸다.'),
      line('xenophon','먼저 뛴 사람은 멈춰라! 옆줄과 창끝을 맞춰라!'),
    ],
  }],
  'masayuki/naga': [{
    turn:2,title:'목책 사이의 연기',source:masa.naga,
    detail:'목책 뒤의 조총병 두 부대가 전진해요. 추격 경로와 시점은 게임 설정이에요.',
    effects:[{type:'order',units:['musket-1','musket-2'],ai:'advance'}],
    talk:[
      reading('해설',masa.naga,'나가시노에서 오다·도쿠가와 연합군은 목책과 조총을 이용해 다케다군에 맞섰다.'),
      line('masayuki','누가 아직 거기 있느냐! 총소리가 가까워진다. 내 쪽으로 건너라!'),
    ],
  }],
  'masayuki/ueda': [{
    turn:2,title:'도이시성 쪽의 깃발',source:masa.ambush,
    detail:'매복과 협공을 표현해 앞줄의 적 창병 두 부대가 한 턴 혼란에 빠져요.',
    effects:[{type:'confuse',units:['spear-1','spear-2']}],
    talk:[
      reading('해설',masa.ambush,'두 번째 성곽까지 들어온 도쿠가와군이 반격을 받았다. 도이시성의 노부유키가 측면을 쳤다고 전한다.'),
      line('masayuki','왼쪽 깃발이 큰놈의 것이다. 이제 문 옆에 숨은 자들도 일어나라!'),
    ],
  }],
  'masayuki/hachi': [{
    turn:2,title:'고지에서 들린 포성',source:masa.relief,
    detail:'포성에 놀란 성 안팎의 적 조총병 두 부대가 한 턴 혼란에 빠져요. 시점과 효과는 각색이에요.',
    effects:[{type:'confuse',units:['musket-1','musket-2']}],
    talk:[
      reading('해설',masa.relief,'하치가타성 공격 때 혼다 다다카쓰가 가까운 산에 포를 올려 성을 향해 쐈다고 전한다.'),
      line('masayuki','메아리가 두 번 온다. 세 번째 소리가 들리면 뛰어라!'),
    ],
  }],
  'masayuki/last': [{
    turn:2,title:'성문 앞의 짧은 출격',source:masa.delay,
    detail:'적 기병 두 부대를 한 턴 혼란에 빠뜨려요. 출격의 방향과 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',masa.delay,'마사유키는 우에다성에 틀어박혀 지키는 중에도 군사를 내보내 히데타다군을 괴롭혔다고 전한다.'),
      line('masayuki','열다섯 해 전엔 저놈들을 쫓아갔다. 오늘은 돌아온 사람 수부터 세겠다!'),
    ],
  }],
  'ganning/yiling': [{
    turn:2,title:'성안으로 쏟아지는 화살',source:gan.walls,
    detail:'누대 쪽 궁병 두 부대가 대기를 풀고 전진해요. 부대 수와 시점은 게임 설정이에요.',
    effects:[{type:'order',units:['archer-1','archer-2'],ai:'advance'}],
    talk:[
      reading('해설',gan.walls,'조인군이 누대를 세우고 성안으로 화살을 퍼붓자 군사들은 두려워했다. 감녕은 태연히 웃으며 이야기했다.'),
      line('ganning','저놈들, 내 솥까지 다 들여다보겠구나! 국 한 그릇 뜨려거든 내려오라고 해라!'),
    ],
  }],
  'ganning/ford': [{
    turn:2,title:'끊겼던 북소리',source:gan.ford,
    detail:'길목으로 달려오는 적 기병 두 부대가 한 턴 혼란에 빠져요. 북소리의 효과는 게임 설정이에요.',
    effects:[{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',gan.ford,'감녕은 활을 쏘며 능통 등과 힘을 다해 싸웠다. 북과 나팔을 왜 울리지 않느냐고 큰 소리로 물었다.'),
      line('lingtong','북소리가 닿는 데까지는 내가 돌아올 수 있소! 계속 치게 하시오!'),
    ],
  }],
  'ganning/raid': [{
    turn:2,title:'진 안에서 터진 함성',source:gan.raid,
    detail:'진 안의 보병 두 부대가 한 턴 혼란에 빠져요. 대상과 지속 시간은 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',gan.raid,'『강표전』에서는 감녕의 부대가 녹각을 뽑고 보루를 넘자 북쪽 군대가 놀라 북을 치고 소리를 질렀다.'),
      line('ganning','저쪽이 불을 들었다! 우리는 그 그림자만 밟고 들어간다.'),
    ],
  }],
  'cheok/jeongju': [{
    turn:2,title:'백 기의 추격',source:cheok.life,
    detail:'여진 기병 두 부대가 대기를 풀고 전진해요. 추격을 시작하는 시점과 부대 수는 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',cheok.life,'척준경전은 성으로 물러나려는 척준경을 여진 기병 백 명이 뒤쫓았다고 전한다.'),
      line('junminCK','돌아오는 길은 제가 쏘아 열겠습니다. 말머리가 어디를 향하는지 봐 주십시오!'),
    ],
  }],
  'cheok/gahan': [{
    turn:2,title:'골짜기의 원군',source:cheok.gahan,
    detail:'복병 중 보병 두 부대가 한 턴 혼란에 빠져요. 원군이 끼친 효과와 시간은 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',cheok.gahan,'최홍정과 이관진 등이 골짜기에서 군사를 이끌고 구하러 나왔다.'),
      line('cheok','저쪽에서 우리 군사를 봤어. 적이 고개를 돌릴 때 저 사이를 벌려라!'),
    ],
  }],
  'cheok/escort': [{
    turn:2,title:'임금 곁의 외침',source:cheok.escort,
    detail:'적 궁병 두 부대가 한 턴 혼란에 빠져요. 외침이 들린 범위와 시간은 게임에서 정했어요.',
    effects:[{type:'confuse',units:['archer-1','archer-2']}],
    talk:[
      reading('해설',cheok.escort,'이자겸전에는 척준경이 칼을 뽑아 한 번 외치자 감히 움직이는 사람이 없었다고 한다.'),
      line('cheok','누가 활을 들었느냐! 내 얼굴을 똑똑히 보아라!'),
    ],
  }],
  'bayard/fornovo': [{
    turn:2,title:'안장 없는 말',source:bayard.fornovo,
    detail:'바야르가 최대 병력의 10%를 잃어요. 잇달아 말을 잃고 대열이 흐트러진 정도는 게임에서 정했어요.',
    effects:[{type:'hurt',unit:'bayard',rate:0.1}],
    talk:[
      reading('해설',bayard.fornovo,'시종의 전기는 포르노보에서 바야르가 탄 말 두 필이 죽었다고 전한다.'),
      line('bayard','가만, 이 안장 끈은 멀쩡해. 말만 데려와. 내가 옮겨 얹을게.'),
    ],
  }],
  'bayard/isola': [{
    turn:2,title:'늦게 도착한 전갈',source:bayard.spy,
    detail:'적 기병 두 부대가 대기를 풀고 전진해요. 제보를 믿고 움직이는 시각과 부대 수는 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',bayard.spy,'바야르는 양편에 소식을 전하는 밀정을 이용해 만프로네의 기병을 유인했다.'),
      line('bayard','한 사람만 뛰어오길 바랐는데 말발굽 소리가 저렇게나 커. 우리 수도 다 털어놨나 보군.'),
    ],
  }],
  'bayard/brescia': [{
    turn:2,title:'무릎 아래의 창끝',source:bayard.brescia,
    detail:'바야르가 최대 병력의 10%를 잃어요. 다리 부상을 전투에 반영한 수치예요.',
    effects:[{type:'hurt',unit:'bayard',rate:0.1}],
    talk:[
      reading('해설',bayard.brescia,'브레시아 선두에 선 바야르는 긴 창에 다리를 다쳐 부하들의 도움을 받아야 했다.'),
      line('bayard','왼편을 좀 받쳐 줘. 아니, 저기 문짝을 뽑아 와. 그럼 둘이면 날 옮기겠어.'),
    ],
  }],
  'bayard/mezieres': [{
    turn:2,title:'봉인을 뜯은 사람',source:bayard.meuse,
    detail:'적 보병 두 부대가 한 턴 혼란에 빠져요. 편지의 영향과 지속 시간은 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',bayard.meuse,'시종은 적에게 빼앗긴 편지가 나사우와 시킹겐 사이에 의심을 불렀다고 썼다.'),
      line('bayard','포구가 우리 쪽을 떠났다. 저들이 서로 묻고 따지는 동안 여길 메우자!'),
    ],
  }],
  'bayard/sesia': [{
    turn:2,title:'말 뒤에서 사라진 사람',source:bayard.sesia,
    detail:'적 총병 두 부대가 대기를 풀고 전진해요. 앞으로 나오는 시각과 부대 수는 게임 설정이에요.',
    effects:[{type:'order',units:['musket-1','musket-2'],ai:'advance'}],
    talk:[
      reading('해설',bayard.sesia,'황제군은 기병에 총병을 붙여 이동 거리를 늘리고 프랑스군의 후미를 몰아붙였다.'),
      line('bayard','좀 전엔 말 한 필에 둘씩 탔지. 뒤에 탔던 사람들이 다 어디로 갔나?'),
    ],
  }],
  'cordobaAD/vega': [{
    turn:2,title:'수렁 속의 고삐',source:cordoba.early,
    detail:'곤살로가 최대 병력의 10%를 잃어요. 낙마로 흩어진 인원을 게임에서 정한 수치로 나타냈어요.',
    effects:[{type:'hurt',unit:'cordobaAD',rate:0.1}],
    talk:[
      reading('해설',cordoba.early,'그라나다 앞에서 말을 잃은 곤살로에게 집안의 종자가 자기 말을 내주었다.'),
      line('cordobaAD','이 말은 혼자선 못 타겠네. 자네도 발을 올려!'),
    ],
  }],
  'cordobaAD/atella': [{
    turn:2,title:'방앗간 뒤의 말발굽',source:cordoba.early,
    detail:'프랑스 기병 두 부대가 대기를 풀고 전진해요. 구원 기병이 나타난 시각과 부대 수는 게임 설정이에요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('해설',cordoba.early,'방앗간 수비대를 돕기 위해 아텔라에서 프랑스 중기병이 나왔다.'),
      line('cordobaAD','물소리에 속지 마라. 창끝을 성 쪽으로 돌려라!'),
    ],
  }],
  'cordobaAD/cerignola': [{
    turn:2,title:'연기 속에 숨은 도랑',source:cordoba.ditch,
    detail:'나바로가 최대 병력의 10%를 잃고, 프랑스 기병 두 부대가 한 턴 혼란에 빠져요. 피해 대상과 수치는 게임 설정이에요.',
    effects:[{type:'hurt',unit:'navarroGC',rate:0.1},{type:'confuse',units:['cavalry-1','cavalry-2']}],
    talk:[
      reading('해설',cordoba.ditch,'에스파냐 진영의 화약이 폭발했다. 연기 아래로 달려오던 프랑스 기병은 깊은 도랑 앞에서 주춤했다.'),
      line('navarroGC','흙이 비처럼 쏟아집니다. 말들이 그 앞에서 돌아섭니다!'),
      line('cordobaAD','화승을 들어라. 불빛이 보이면 그 뒤가 우리 편이다.'),
    ],
  }],
  'cordobaAD/garigliano': [{
    turn:2,title:'수이오에서 온 급보',source:cordoba.river,
    detail:'프랑스 보병 두 부대가 한 턴 혼란에 빠져요. 기습을 알게 된 시각과 혼란의 범위는 게임 설정이에요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',cordoba.river,'수이오 부근의 새 다리로 선발대가 건넜다는 소식이 하류의 프랑스 지휘부까지 퍼졌다.'),
      line('alvianoGC','반대편까지 널을 다 깔았습니다. 지금 건너십시오!'),
    ],
  }],
  'doriaC5/lantern': [{
    turn:2,title:'등대 아래의 부상',source:doria.dbi,
    detail:'도리아가 최대 병력의 10%를 잃어요. 이 피해로 퇴각하지는 않아요. 피해량과 발생 시점은 게임 설정이에요.',
    effects:[{type:'hurt',unit:'doriaC5',rate:0.1}],
    talk:[
      reading('해설',doria.dbi,'등대 요새로 드는 보급을 끊으려던 도리아가 교전 중에 다쳤다.'),
      line('doriaC5','붕대 끝을 여기 묶어 주게. 키는 내가 잡을 테니.'),
    ],
  }],
  'doriaC5/board': [{
    turn:2,title:'옆구리를 친 필리피노',source:doria.piano,
    detail:'비제르테 보병 두 부대가 한 턴 혼란에 빠져요. 필리피노 선단의 합류를 표현했어요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',doria.piano,'기함이 밀리는 사이 뒤에 처졌던 필리피노의 배들이 접전 속으로 파고들었다.'),
      line('doriaC5','저 노 끝의 흰 칠을 보아라. 우리 배다!'),
    ],
  }],
  'doriaC5/tow': [{
    turn:2,title:'되돌아온 갤리선',source:doria.relief,
    detail:'오스만 포격선 두 척이 한 턴 혼란에 빠져요. 구원 포격을 받는 배와 시간은 게임 설정이에요.',
    effects:[{type:'confuse',units:['nuseon-1','nuseon-2']}],
    talk:[
      reading('해설',doria.relief,'다른 범선을 항구에 들여보낸 도리아가 갤리선을 돌려 두 배를 둘러싼 적에게 포를 쏘았다.'),
      line('doriaC5','안토니오가 건너갈 틈을 만들어라. 줄을 던질 때는 포를 멈춰야 한다.'),
    ],
  }],
  'doriaC5/rescue': [{
    turn:2,title:'범선이 연 포문',source:doria.islands,
    detail:'오스만 포격선 두 척이 한 턴 혼란에 빠져요. 범선의 반격을 각색했어요. 도리아가 직접 구하러 가는 것은 게임의 가정이에요.',
    effects:[{type:'confuse',units:['nuseon-1','nuseon-2']}],
    talk:[
      reading('해설',doria.islands,'바람이 멎은 바다에서 콘둘미에로의 베네치아 범선은 혼자서도 포격을 이어 갔다.'),
      line('doriaC5','포연 뒤로 붙는다. 줄을 던질 준비를 해라!'),
    ],
  }],
  'doriaC5/sally': [{
    turn:2,title:'성문 밖의 창날',source:doria.dragut,
    detail:'마흐디아 창병 두 부대가 전진해요. 성 안과 밖이 호응한 공격을 두 부대의 명령 변경으로 옮겼어요.',
    effects:[{type:'order',units:['spear-1','spear-2'],ai:'advance'}],
    talk:[
      reading('해설',doria.dragut,'투르구트의 구원군이 접근하자 히사르도 성에서 나와 포위군을 쳤다.'),
      line('doriaC5','정면만 쳐다보지 마라. 등에 방패를 맞대고 두 줄로 서라.'),
    ],
  }],
  'hayreddinC5/board': [{
    turn:2,title:'선미에 걸린 갈고리',source:seaSources.early,
    detail:'나폴리 보병 두 부대가 이번 턴에 혼란에 빠져요. 세 번째 배의 승선 공격을 혼란으로 표현했어요.',
    effects:[{type:'confuse',units:['infantry-1','infantry-2']}],
    talk:[
      reading('해설',seaSources.early,'형제가 양쪽 옆구리에 배를 댔다. 하산 알리의 배가 뒤에서 뱃전에 달라붙었다.'),
      line('hayreddinC5','저들이 고개를 돌린다. 칼은 칼집에 두고 두 손으로 올라가라!'),
    ],
  }],
  'hayreddinC5/corfu': [{
    turn:2,title:'성벽의 섬광',source:seaSources.islands,
    detail:'포격으로 하이렛딘이 최대 병력의 10%를 잃어요. 이 피해로 퇴각하지는 않아요. 피해 대상과 비율은 게임 설정이에요.',
    effects:[{type:'hurt',unit:'hayreddinC5',rate:0.1}],
    talk:[
      reading('해설',seaSources.islands,'해안에 접근한 함선들이 베네치아 수비대의 포화에 노출됐다.'),
      line('hayreddinC5','부러진 노부터 빼라. 잘못하면 옆 배까지 멈춘다!'),
    ],
  }],
  'hayreddinC5/carrack': [{
    turn:2,title:'돛에서 빠진 바람',source:seaSources.islands,
    detail:'동맹 포격선 두 척이 한 턴 혼란에 빠져요. 무풍의 영향을 혼란으로 옮겼어요. 콘둘미에로의 큰 배는 계속 포를 쏴요.',
    effects:[{type:'confuse',units:['nuseon-1','nuseon-2']}],
    talk:[
      reading('해설',seaSources.islands,'바람이 잦아들자 범선들은 갤리선처럼 방향을 바꿀 수 없었다. 그래도 큰 범선의 포는 살아 있었다.'),
      line('hayreddinC5','돛 끝을 보아라. 저게 한 번 펄럭이기 전에 돌아 나가야 한다.'),
    ],
  }],
  'hayreddinC5/battery': [{
    turn:2,title:'성 밖으로 나온 창끝',source:seaSources.castel,
    detail:'진지 앞 창병 두 부대가 경계를 풀고 전진해요. 야영지 급습을 두 부대의 돌격으로 각색했어요.',
    effects:[{type:'order',units:['spear-1','spear-2'],ai:'advance'}],
    talk:[
      reading('해설',seaSources.castel,'카스텔누오보 수비대가 성문을 벗어나 포위군의 야영지를 덮쳤다.'),
      line('hayreddinC5','포구가 성만 보고 있다. 밧줄을 풀어 돌려라!'),
    ],
  }],
  'elcid/tevar': [{
    turn:2,title:'솔숲 뒤의 매복',source:hr('359~360'),
    detail:'야영지 뒤 산을 넘은 보병·창병·궁병 한 부대씩이 수비를 풀고 전진해요. 세 부대와 움직이는 시점은 각색했어요.',
    effects:[{type:'order',units:['spear-2','infantry-2','archer-2'],ai:'advance'}],
    talk:[
      reading('기록',hr('359~360'),'백작의 군사들이 밤중에 산으로 올라 로드리고의 진영을 위에서 공격하려 했다.'),
      line('elcid','등 뒤에서 솔방울이 굴러온다. 숲으로 방패를 돌려라!'),
    ],
  }],
  'elcid/cuarte': [{
    turn:2,title:'성문에서 멀어지는 기병',source:hr('368'),
    detail:'서문 쪽 무라비트 기병 두 부대가 본영 경계를 풀고 전진해요. 성 밖 출격을 유인 전술로 각색했어요.',
    effects:[{type:'order',units:['cavalry-1','cavalry-2'],ai:'advance'}],
    talk:[
      reading('기록',hr('368'),'도시에서 군대를 이끌고 나온 로드리고는 포위군과 싸워 진영을 빼앗았다.'),
      line('elcid','저들이 서문 앞을 본다. 본영을 지킬 말이 몇 필이나 남았는지 보아라.'),
    ],
  }],
  'elcid/bairen': [{
    turn:2,title:'산과 바다 사이',source:hr('370'),
    detail:'엘 시드와 페드로 1세가 각자 최대 병력의 10%씩 잃어요. 이 사격만으로 퇴각하지는 않아요. 피해량은 게임 설정이에요.',
    effects:[{type:'hurt',unit:'elcid',rate:0.1},{type:'hurt',unit:'pedroEC',rate:0.1}],
    talk:[
      reading('기록',hr('370'),'산 위에서도 바다의 배에서도 화살이 날아왔다.'),
      line('pedroEC','양쪽을 다 막을 방패는 없소. 기병을 한데 모읍시다!'),
    ],
  }],
  'yanggyu/gwakju': [{
    turn:2, title:'어둠 속의 곽주', source:gwakjuNight,
    detail:'거란 궁병 두 부대가 이번 적 차례에 행동하지 못해요. 야습으로 수비대가 대응하기 어려운 틈을 그렸어요.',
    effects:[{type:'confuse',units:['archer-1','archer-2']}],
    talk:[
      reading('기록',gwakjuNight,'양규가 밤중에 곽주로 들어가 거란이 남겨 둔 군대를 쳤다.'),
      line('yanggyu','활 쏘던 자들이 우리를 놓쳤다. 지금 문을 넘어라.'),
    ],
  }],
  'yanggyu/aejeon': [{
    turn:3, title:'선봉 너머의 큰 깃발', source:aejeon,
    detail:'북쪽 어영 기마장과 기병 둘, 궁기병 둘이 수비를 풀고 전진해요. 거란 본대의 등장을 다섯 부대의 명령 전환으로 그렸어요.',
    effects:[{type:'order',units:['guardYG','cavalry-1','cavalry-2','horsearcher-1','horsearcher-2'],ai:'advance'}],
    talk:[
      reading('기록',aejeon,'양규가 거란 선봉을 가로막은 뒤 얼마 지나지 않아 거란 임금의 대군이 들이닥쳤다.'),
      line('sukheungYG','큰 깃발 아래 기병이 움직입니다. 고삐를 당기세요. 뒤에 아직 사람이 있습니다!'),
    ],
  }],
  'yaqub/tabaristan': [{
    turn:2, title:'갈아탈 말', source:caspian,
    detail:'하산 부대가 방어를 풀고 전진하기 시작해요. 교대마로 기동하는 모습과 턴은 게임에서 정했어요.',
    effects:[{type:'order',units:['hasanYS'],ai:'advance'}],
    talk:[
      reading('기록',caspian,'하산은 물러날 길을 미리 살펴 마을마다 말과 노새를 준비해 두었다.'),
      line('yaqub','말을 바꾸는 솜씨가 빠르군. 빈 안장이 있다고 기수가 쓰러진 줄 알지 마라.'),
    ],
  }],
  'yaqub/dayr': [{
    turn:2, title:'낮은 땅으로 쏟아지는 물', source:canals,
    detail:'야쿠브 부대의 공격력과 방어력이 10% 낮아져요. 물 때문에 대열을 펴기 힘든 상황을 수치로 나타냈어요.',
    effects:[{type:'weaken',units:['yaqub'],rate:0.9}],
    talk:[
      reading('해설',canals,'알무와파크는 낮은 땅에 물을 들여 시스탄군이 대열을 펴기 어렵게 했다.'),
      line('yaqub','내 말 가슴까지 물이 찬다. 옆으로 벌리지 말고 둑 위로 한 줄씩!'),
    ],
  }],
  'saladin/arsuf': [{
    turn:2, title:'나팔을 기다리는 기사들', source:arsuf,
    detail:'양쪽에서 출발한 십자군 기사 두 부대는 이번 차례에 제자리에서만 공격해요. 다음 돌격에 대비해 퇴로를 남겨 두세요.',
    // 원래 3턴 명령이 이 두 부대의 전진을 재개한다.
    effects:[{ type:'order',units:['cavalry-1','cavalry-2'],ai:'guard' }],
    talk:[
      reading('해설',arsuf,'살라딘은 행군 대열의 뒤를 노렸다. 구호기사단이 돌격을 청했으나 리처드는 전군이 함께 나설 때를 기다렸다.'),
      line('saladin','저 기사의 말은 앞발을 구르는데 고삐를 쥔 손은 움직이지 않는군. 저들이 기다리는 소리가 있다.'),
    ],
  }],
  'richard/arsufPatience': [{
    turn:2, title:'등 뒤로 쏟아지는 화살', source:arsuf,
    detail:'전장에 남은 가르니에 부대는 최대 병력의 10%만큼 피해를 받아요. 이 피해로 퇴각하지는 않아요. 후위를 지켜 주세요.',
    effects:[{ type:'hurt',unit:'garnierN',rate:0.1 }],
    talk:[
      reading('해설',arsuf,'후위의 궁수와 쇠뇌병들은 행렬을 따라가다 돌아서서 활을 쏘고, 때로는 적을 마주 본 채 뒷걸음으로 나아갔다.'),
      line('richard','선두는 벌써 천막을 치는데 저 뒤에선 아직 한 걸음마다 돌아서야 하는군. 앞줄부터 걸음을 늦춰라.'),
    ],
  }],
  'lishimin/hulao': [{
    turn:2, title:'사수 건너의 전초전', source:hulao,
    detail:'먼저 나선 하나라 기병 두 부대가 이번 차례를 쉬어요. 다리로 달려들기 전에 뒤쪽의 적 창병을 살피세요.',
    effects:[{ type:'confuse',units:['cavalry-1','cavalry-2'] }],
    talk:[
      reading('기록',hulao,'두건덕이 기병 삼백을 보내 사수를 건너자 이세민은 왕군곽에게 긴 창을 든 병사 이백을 맡겼다. 양쪽은 진퇴를 거듭하다 승부 없이 물러났다.'),
      line('lishimin','저쪽에서 물러난 말이 몇 필인지 세지 마라. 뒤에 늘어선 병사들이 얼마나 더 서 있을지 보아라.'),
    ],
  }],
  'yuefei/xiangyangRiver': [{
    turn:2, title:'강가에는 창, 들판에는 말', source:xiangyang,
    detail:'들판의 적 보병 두 부대가 이번 차례를 쉬어요. 위쪽 깃발은 강변, 아래쪽 깃발은 들판의 공격 방향을 나타내요.',
    effects:[
      { type:'confuse',units:['infantry-1','infantry-2'] },
      { type:'flags',side:'yuejia',cells:[[7,2],[7,7]] },
    ],
    talk:[
      reading('해설',xiangyang,'강가에서는 앞말이 멈추면 뒷말이 비켜 갈 자리가 좁았다. 반대로 들판의 보병에게는 적 기병을 가로막아 줄 강이 없었다.'),
      line('yuefei','우고, 들판이 저토록 넓은데 어찌 적의 창끝으로 가겠는가. 말머리를 돌려 옆을 쳐라!'),
    ],
  }],
  'napoleon/guard': [{
    turn:2, title:'보이지 않는 붉은 전열', source:guards,
    detail:'메이틀랜드와 영국 근위 보병 두 부대는 3턴까지 제자리에서만 공격해요. 사거리를 확인하고 접근하세요.',
    effects:[{ type:'order',units:['maitland','infantry-1','infantry-2'],ai:'guard' }],
    talk:[
      reading('해설',guards,'메이틀랜드는 포탄을 피하려고 영국 근위병들을 엎드리게 했다. 비탈 아래에서는 능선에 얼마나 많은 병사가 있는지 가늠하기 어려웠다.'),
      line('napoleon','망원경을 이리 주게. 포연이 걷혔는데도 저 언덕이 비어 보이는군.'),
    ],
  },{
    turn:4, title:'능선에서 일어선 근위대', source:guards,
    detail:'메이틀랜드와 영국 근위 보병 두 부대가 전진해요. 먼저 오른 아군의 옆을 받쳐 주세요.',
    effects:[{ type:'order',units:['maitland','infantry-1','infantry-2'],ai:'advance' }],
    talk:[
      reading('해설',guards,'프랑스 황제 근위대가 능선에 이르자 영국 근위병들이 몸을 일으켰다. 가까운 거리에서 총성이 터졌다.'),
      line('napoleon','선두가 멎었다. 뒤따르는 대열을 그대로 밀어 넣으면 한 덩어리가 된다. 옆을 보라고 전하라!'),
    ],
  }],
  'wellington/lastGuard': [{
    turn:2, title:'능선 뒤에 남겨 둔 병력', source:ridge,
    detail:'프랑스 포대는 현재 위치에서만 사격해요. 깃발이 선 능선에서 적 사거리를 살피고 보병을 기다리세요.',
    effects:[
      { type:'order',units:['cannon-1'],ai:'guard' },
      { type:'flags',side:'britain',cells:[[4,3],[4,7]] },
    ],
    talk:[
      reading('해설',ridge,'웰링턴은 병력 대부분을 능선 뒤에 배치했다. 프랑스 포병은 그 너머의 병사들을 보기도, 포탄을 맞히기도 어려웠다.'),
      line('wellington','포탄이 고개를 넘어가는 소리와 군화가 언덕을 오르는 소리를 구별하게. 우리가 기다릴 건 두 번째 소리야.'),
    ],
  }],
};
