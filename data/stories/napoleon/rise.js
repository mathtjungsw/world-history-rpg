import { adapted, record } from '../lines.js';

// 1784년부터 1799년까지. 부리엔 회고록, 록하트와 로즈, 슬론의 전기를 따른다.
const lock = (by, text, more) => record('록하트 나폴레옹전', by, text, more);
const bour = (by, text, more) => record('부리엔 회고록', by, text, more);

export const snowFort = [
  bour(null, '눈이 많이 온 겨울, 브리엔 군사 학교의 아이들은 넓은 방을 왔다 갔다 하는 것 말고는 할 일이 없었다. 코르시카에서 온 소년이 말했다.', { scene: 'brienneSnow' }),
  bour('youngBonaparte', '삽을 구해 큰 마당의 눈으로 보루를 쌓고 참호를 파면 훨씬 재미있을 거야. 두 편으로 나누어 공성전을 하자. 공격은 내가 지휘할게.'),
  adapted('bourrienne', '넌 프랑스 말도 서툴면서 대장을 하겠다고?', {
    choices: [
      { text: '“말은 서툴러도 눈은 쌓을 줄 알아.”', reply: [adapted('bourrienne', '좋아. 난 네 편에 설래. 왠지 그쪽이 이길 것 같거든.')] },
      { text: '“그럼 네가 지키는 쪽 대장을 해.”', reply: [adapted('bourrienne', '내가? …벌써 진 기분이 드는데.')] },
    ],
  }),
  bour(null, '작은 전쟁은 보름이나 이어졌다. 눈덩이에 자갈이 섞여 여러 아이가 다치고서야 끝났다. 뒷날 비서가 된 부리엔은 자신도 그 “포탄”에 크게 당한 한 사람이었다고 적었다.'),
];

export const afterToulon = [
  adapted(null, '툴롱을 되찾은 젊은 포병 장교는 장군이 되었다. 곁에는 겁 없는 하사 쥐노와 말없는 뮈롱이 남았다.', { scene: 'toulonBattery' }),
  adapted('junot', '장군님, 포탄이 떨어져 편지에 흙이 튀었을 때 제가 뭐라고 했는지 기억하십니까?'),
  adapted('napoleon', '잉크 말릴 모래가 필요 없겠다고 했지. 그래서 너를 데려가는 것이다.'),
  adapted('muiron', '저는 무엇 때문에 데려가십니까?', {
    choices: [
      { text: '“내 앞에 서는 버릇 때문이다.”', reply: [adapted('muiron', '그 버릇은 고치지 않겠습니다.')] },
      { text: '“말이 적기 때문이다.”', reply: [adapted('muiron', '…')] },
    ],
  }),
  lock(null, '그러나 이듬해 정권이 바뀌자 그는 잠시 갇혔고, 풀려난 뒤에도 한동안 자리도 돈도 없이 파리를 걸어 다녔다.', { scene: 'parisStreet' }),
];

export const fatherSword = [
  lock(null, '방데미에르의 총소리가 그친 뒤, 열두 살쯤 된 소년이 장군을 찾아왔다.', { scene: 'parisSalon' }),
  lock('youngEugene', '저는 외젠 드 보아르네입니다. 아버지는 공화국의 장군이셨는데 처형당하셨습니다. 아버지의 칼을 돌려받고 싶습니다.'),
  lock(null, '칼을 받아 든 소년이 울며 입을 맞추었다. 장군은 그 모습에 마음이 움직여 아이에게 친절하게 대했다. 이튿날 어머니 조제핀이 고맙다는 말을 하러 왔다.'),
  adapted('josephine', '아이가 밤새 장군님 이야기만 했답니다.', {
    choices: [
      { text: '“칼은 제 주인을 찾아갔을 뿐입니다.”', reply: [adapted('josephine', '말씀을 짧게 하시는군요. 마음에 듭니다.')] },
      { text: '“아이가 훌륭합니다. 어머니를 닮았나 봅니다.”', reply: [adapted('josephine', '전쟁터에서는 그런 말도 가르치나 보지요?')] },
    ],
  }),
  lock(null, '1796년 3월 9일 두 사람은 결혼했다. 며칠 뒤 그는 이탈리아 원정군 사령관이 되어 길을 떠났다.'),
];

export const nicePromise = [
  adapted(null, '니스의 군대는 신발도 빵도 봉급도 없었다. 키 큰 장군들이 스물여섯 살의 새 사령관을 내려다보았다.', { scene: 'niceCoast' }),
  adapted('augereau', '저 조그만 친구가 우리 대장이라고?'),
  adapted('massena', '쉿. 방금 모자를 쓰는데 두 뼘은 커 보였네.'),
  lock('napoleon', '병사들이여, 그대들은 굶주리고 헐벗었다. 공화국은 그대들에게 많은 빚을 졌지만 갚을 길이 없다. 나는 그대들을 해가 비치는 가장 기름진 들판으로 이끌겠다.'),
  adapted(null, '병사들이 술렁였다.', {
    choices: [
      { text: '“거기에 명예와 영광과 부가 있다!”', reply: [adapted('rampon', '빵 이야기가 나올 때부터 다들 귀를 세웠습니다.')] },
      { text: '“이탈리아의 병사들이여, 용기가 모자란가?”', reply: [adapted('rampon', '모자란 것은 신발뿐입니다!')] },
    ],
  }),
  lock(null, '알프스를 넘지 않고 바닷가를 돌아 들어간 그는 말했다. “한니발은 알프스를 뚫었고, 우리는 돌아서 왔다.”'),
];

export const cherascoClock = [
  lock(null, '한 달도 되지 않아 사르데냐의 군대는 거의 사라졌다. 토리노 남쪽 케라스코에서 나폴레옹은 왕에게 줄 조건을 불러 주었다.', { scene: 'palaceNight' }),
  adapted('colli', '한밤중에 이런 조건을 받으라는 말입니까? 하루만 더 주십시오.'),
  adapted('napoleon', '새벽 두 시에 공격하라는 명령을 이미 내렸습니다. 나는 싸움에서 질 수는 있어도, 느긋해서 시간을 잃는 일은 없을 것이오.', {
    choices: [
      { text: '시계를 탁자에 올려놓는다', reply: [adapted('colli', '저 초침 소리가 대포보다 무섭군.')] },
      { text: '커피를 권한다', reply: [adapted('colli', '…쓴 커피로군요. 서명도 그렇습니다.')] },
    ],
  }),
  lock(null, '포로와 사상자 이만 오천, 대포 여든 문, 깃발 스물한 폭. “알프스의 열쇠”라고 불린 요새들이 그의 손에 넘어왔다.'),
];

export const littleCorporal = [
  lock(null, '로디의 다리 앞에서 장군은 포탄이 쏟아지는데도 직접 대포의 자리를 잡았다. 그 모습에 반한 병사들이 그를 “꼬마 하사”라고 부르기 시작했다.', { scene: 'frenchCamp' }),
  adapted('sentry', '포병 하사가 할 일을 장군이 하더라고. 그러니 하사지!'),
  adapted('napoleon', '하사라… 다음 승진은 언제인가?', {
    choices: [
      { text: '“다음 싸움에서 이기면요!”', reply: [adapted('napoleon', '그럼 금방이겠군.')] },
      { text: '“중사는 수염이 있어야 합니다!”', reply: [adapted('napoleon', '그것만은 어렵겠다.')] },
    ],
  }),
  lock(null, '파리의 정부는 늙은 켈레르만과 지휘를 나누라고 했다. 그는 답장을 썼다.'),
  lock('napoleon', '나쁜 장군 하나가 좋은 장군 둘보다 낫습니다.'),
  adapted(null, '명령은 조용히 거두어졌다.'),
];

export const mantuaKeys = [
  lock(null, '1797년 2월, 굶주린 만토바가 항복을 청했다. 뷔름저의 사자가 세뤼리에의 막사에서 아직 먹을 것이 많다고 허풍을 떠는 동안, 구석에 외투를 두른 사람 하나가 말없이 앉아 있었다.', { scene: 'mantuaMarsh' }),
  lock(null, '그 사람이 탁자로 다가와 무엇인가를 적어 내밀었다. 그제야 사자는 그가 나폴레옹인 줄 알았다.'),
  lock('napoleon', '이것이 그대의 장군에게 주는 조건이오. 오늘이든 한 달 뒤든 석 달 뒤든 달라지지 않소. 그분의 나이와 용기에 걸맞은 조건이오.'),
  adapted('wurmser', '젊은이가 늙은이의 부끄러움을 덜어 주는군.', {
    choices: [
      { text: '항복하는 자리에 나가지 않는다', reply: [adapted('serurier', '제가 대신 칼을 받겠습니다. 늙은 원수도 그 뜻을 알 것입니다.')] },
      { text: '편지로 경의를 전한다', reply: [adapted('serurier', '적에게 이런 편지를 쓰는 장군은 처음 봅니다.')] },
    ],
  }),
  adapted(null, '협상장 바깥에서는 성 안으로 들여보낼 첫 빵 수레가 기다리고 있었다.'),
];

export const brokenVase = [
  adapted(null, '1797년 가을, 캄포포르미오의 협상은 끝날 줄을 몰랐다. 오스트리아의 코벤츨은 예카테리나 여제에게 받은 도자기를 자랑했다.', { scene: 'palaceSalon' }),
  adapted('cobenzl', '이 귀한 그릇처럼 우리 제국도 천 년을 갈 것이오.'),
  adapted(null, '화가 난 나폴레옹이 도자기를 깨뜨리며 “당신네 왕국도 이렇게 될 것이다!”라고 외쳤다는 이야기가 널리 퍼졌다.', {
    choices: [
      { text: '도자기를 노려본다', reply: [adapted('cobenzl', '그, 그릇에서 떨어져 주시겠소?')] },
      { text: '모자를 쓰고 일어선다', reply: [adapted('cobenzl', '잠깐, 잠깐! 아직 차도 나오지 않았소.')] },
    ],
  }),
  bour(null, '그러나 곁에 있던 비서 부리엔은 그런 일이 없었다고 적었다. 이야기가 사실보다 재미있을 때가 있다.'),
  lock(null, '어쨌든 전쟁은 끝났다. 파리로 돌아온 그는 샹트렌 거리의 작은 집에 조용히 살았고, 사람들은 그 거리의 이름을 “승리의 거리”로 바꾸었다.', { scene: 'parisStreet' }),
];

export const scholarsShip = [
  adapted(null, '1798년 5월, 툴롱을 떠난 큰 함대에는 병사와 대포만 실린 것이 아니었다. 수학자와 화가, 식물학자, 인쇄기까지 있었다. 몰타는 거의 싸우지도 않고 문을 열었다.', { scene: 'fleet' }),
  adapted('monge', '장군, 오늘 밤의 토론 주제는 무엇입니까?', {
    choices: [
      { text: '“다른 별에도 사람이 살까?”', reply: [adapted('monge', '살더라도 세금은 없기를 바랍시다.')] },
      { text: '“꿈은 왜 꾸는가?”', reply: [adapted('monge', '뱃멀미를 잊으려고요.')] },
    ],
  }),
  adapted('caffarelli', '의자에 앉은 채로 토론하면 다리 하나로도 충분해서 좋습니다.'),
  adapted(null, '같은 바다를 넬슨의 함대가 뒤지고 있었다. 안개 낀 밤, 두 함대는 서로를 보지 못한 채 아주 가까이 스쳐 지나갔다.'),
];

export const redTide = [
  lock(null, '홍해의 얕은 바다를 썰물에 건너던 나폴레옹 일행이 돌아오는 길에 어둠과 밀물을 만났다. 앞선 호위병이 말이 헤엄친다고 외쳤다.', { scene: 'redSea' }),
  adapted('napoleon', '나를 가운데 두고 바큇살처럼 흩어져 걸어라. 깊어지지 않는 쪽을 찾은 사람이 소리친다.'),
  adapted('caffarelli', '제 나무 다리가 먼저 떠내려가겠습니다!', {
    choices: [
      { text: '“누가 카파렐리를 붙잡아라!”', reply: [adapted('caffarelli', '다리 하나는 잃었으니 나머지는 아껴야지요.')] },
      { text: '“저쪽이 얕다! 따라와라!”', reply: [adapted('caffarelli', '기하학으로 바다를 건너는군요.')] },
    ],
  }),
  bour('napoleon', '하마터면 파라오처럼 죽을 뻔했다. 온 세상의 설교자들에게 나를 꾸짖을 훌륭한 이야깃거리를 줄 뻔했지.'),
];

export const plagueHouse = [
  lock(null, '야파를 빼앗은 뒤, 항복한 수많은 포로가 바닷가로 끌려가 총살되었다. 그중에는 엘아리시에서 다시 싸우지 않겠다고 약속하고 풀려난 이들도 있었다고 한다.', { scene: 'jaffaShore' }),
  adapted(null, '먹일 빵이 없었다는 것이 변명이었다. 그의 이름에 오래도록 남은 그늘이다.'),
  adapted(null, '곧 군대에 페스트가 퍼졌다. 사령관이 병원으로 쓰던 수도원을 찾았다.', { scene: 'plagueHospital' }),
  adapted('desgenettes', '병 이름을 말하지 마십시오. 두려움이 병보다 빨리 퍼집니다.', {
    choices: [
      { text: '병사들 사이를 천천히 걷는다', reply: [adapted('desgenettes', '그만하면 충분합니다. 병사들이 고개를 들었습니다.')] },
      { text: '의사에게 필요한 것을 묻는다', reply: [adapted('desgenettes', '깨끗한 물과 천, 그리고 시간입니다. 셋 다 없군요.')] },
    ],
  }),
  bour(null, '화가 그로는 그가 병자의 종기에 손을 댄 모습을 그렸다. 함께 있던 부리엔은 그런 일을 보지 못했다고 적었다. 빠른 걸음으로 지나갔을 뿐이라고 했다.'),
  lock('napoleon', '명령을 모르느냐? 말은 모두 병자에게 준다. 모두 걸어라. 내가 맨 먼저 걷는다!', { scene: 'desertMarch' }),
];

export const muironShip = [
  adapted(null, '아크레의 성벽은 끝내 무너지지 않았다. 카이로로 돌아온 나폴레옹은 유럽의 신문을 읽고 얼굴이 굳었다. 이탈리아를 모두 잃었다는 소식이었다.', { scene: 'cairoNight' }),
  bour(null, '그는 프리깃함 두 척을 몰래 준비시켰다. 배의 이름은 뮈롱호와 카레르호였다.'),
  adapted('napoleon', '아르콜레에서 내 앞을 막아선 친구의 이름이다. 이번에도 나를 지켜 주겠지.', { scene: 'fleet' }),
  adapted('kleber', '…떠났다고? 군대와 빚만 남겨 놓고 말없이?', {
    choices: [
      { text: '편지로 까닭을 남긴다', reply: [adapted('kleber', '긴 편지로군. 배가 떠난 뒤에 오는 편지는 다 길지.')] },
      { text: '“프랑스가 더 급하다.”', reply: [adapted('kleber', '여기 남은 병사들도 프랑스인일세.')] },
    ],
  }),
  lock(null, '배는 영국 군함의 돛을 바라보며 여섯 주를 항해해 프레쥐스에 닿았다. 이집트에 남은 군대는 1801년에 항복했다.'),
];

export const orangery = [
  lock(null, '브뤼메르 19일, 생클루의 오랑주리. 오백인회 의원들이 소리쳤다. “헌법이 아니면 죽음을! 독재자를 끌어내라!”', { scene: 'orangery' }),
  lock(null, '척탄병을 데리고 들어온 나폴레옹에게 의원들이 달려들었다. 싸움터에서 떨지 않던 사람이 말을 잇지 못하고 병사들에게 이끌려 나왔다.'),
  lock('lucien', '의장인 내가 말한다! 안에 있는 자들은 이제 의원이 아니라 단검의 앞잡이다!'),
  adapted('murat', '명령만 내리십시오. 문이든 창문이든 다 비우겠습니다.', {
    choices: [
      { text: '북을 울리게 한다', reply: [adapted('lucien', '의원들이 창문으로 뛰어내리는군. 외투가 나뭇가지에 걸렸어.')] },
      { text: '“피는 흘리지 마라.”', reply: [adapted('murat', '총검은 보여 주기만 하겠습니다.')] },
    ],
  }),
  adapted(null, '1799년 11월, 혁명은 이렇게 한 사람의 손에 들어갔다. 그는 서른 살이었고, 이제 제1통령이었다.'),
];
