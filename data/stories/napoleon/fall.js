import { adapted, record } from '../lines.js';

// 1812년부터 1821년까지
const lock = (by, text, more) => record('록하트 나폴레옹전', by, text, more);
const segur = (by, text, more) => record('세귀르 러시아 원정사', by, text, more);
const rose = (by, text, more) => record('로즈 나폴레옹 1세의 생애', by, text, more);
const sloane = (by, text, more) => record('슬론 나폴레옹의 생애', by, text, more);

export const niemen = [
  segur(null, '1812년 6월, 네만강가. 언덕과 골짜기가 사람과 말로 덮였다. 해가 번쩍이는 무기를 비추자, 세 다리를 향해 세 줄로 군대가 흘러내렸다.', { scene: 'niemen' }),
  segur(null, '전날 밤 강가를 살피던 황제의 말이 갑자기 쓰러져 그를 모래에 떨어뜨렸다. 누군가 말했다. “나쁜 징조다. 로마인이라면 되돌아갔을 것이다.”'),
  adapted('caulaincourt', '저는 러시아에서 네 해를 살았습니다. 그 나라의 겨울은 장군보다 강합니다.', {
    choices: [
      { text: '“여름이 가기 전에 끝난다.”', reply: [adapted('caulaincourt', '차르는 캄차카까지라도 물러나겠다고 했습니다.')] },
      { text: '“그대는 러시아 사람이 다 되었군.”', reply: [adapted('caulaincourt', '프랑스 사람이라서 드리는 말씀입니다.')] },
    ],
  }),
  adapted(null, '스무 나라 말을 쓰는 오십만에 가까운 군대가 강을 건넜다. 건너편에는 아무도 없었다.'),
];

export const moscowFire = [
  segur(null, '모스크바에 들어서기 전 일이었다. 보로디노 전날, 파리에서 온 상자가 열렸다. 아기 로마왕의 그림이었다. 황제는 그것을 막사 밖에 내놓아 늙은 병사들에게 보여 주었다.', { scene: 'frenchCamp' }),
  lock(null, '9월 14일, 텅 빈 모스크바에 들어갔다. 그날 밤부터 불이 났다. 나흘 동안 탔고 도시의 다섯에 넷이 사라졌다.', { scene: 'moscowFire' }),
  adapted('napoleon', '제 손으로 불을 놓다니! 이 사람들은 스키타이인이로구나.'),
  adapted('berthier', '크렘린의 화약고 지붕에 불똥이 떨어지고 있습니다. 나가셔야 합니다.', {
    choices: [
      { text: '“아직 차르의 답장이 오지 않았다.”', reply: [adapted('berthier', '오지 않을 것입니다, 폐하.')] },
      { text: '강가의 샛문으로 빠져나간다', reply: [adapted('mortier', '불타는 골목 사이로 길이 하나 남았습니다. 숙이고 따라오십시오.')] },
    ],
  }),
  adapted(null, '평화를 청하는 편지를 세 번 보내고 다섯 주를 기다렸다. 답장 대신 첫눈이 왔다.'),
];

export const neyReturns = [
  segur(null, '크라스니의 뒤쪽에서 네가 끊겼다. 병사들의 손이 얼어 총을 떨어뜨리자, 네는 총 한 자루를 빼앗아 들고 이름 없는 병사처럼 맨 앞에서 쏘았다.', { scene: 'snowRetreat' }),
  adapted('ney', '강이 얼었나 보아라. 얇아도 좋다. 한 사람씩, 엎드려서 건넌다.'),
  adapted(null, '오르샤의 막사에 폴란드 기병이 달려왔다. 네가 살아 있다. 남은 병사는 천 명도 되지 않는다.'),
  rose('napoleon', '튈르리 지하실에 금화 사억 프랑이 있다. 그를 다시 볼 수 있다면 다 주어도 좋았을 것이다.'),
  adapted(null, '모두가 황제를 바라보았다.', {
    choices: [
      { text: '“용감한 자들 가운데 가장 용감한 자다!”', reply: [adapted('eugene', '제가 마중을 나갔습니다. 서로 껴안고 울기만 했습니다.')] },
      { text: '말없이 창밖을 본다', reply: [adapted('davout', '…제가 기다리지 못했습니다.')] },
    ],
  }),
  adapted(null, '모닥불 옆의 자리를 비켜 주는 병사들 사이로 네가 몸을 낮추고 앉았다.'),
];

export const sledge = [
  lock(null, '12월, 썰매 한 대가 바르샤바의 여관 앞에 섰다. 모피에 싸인 사람은 이름을 숨기고 있었다. 불려 온 프랑스 대사 드 프라트 앞에서 그는 불을 쬐며 끝없이 떠들었다.', { scene: 'sledge' }),
  lock('napoleon', '숭고한 것과 우스꽝스러운 것은 한 걸음 차이입니다.'),
  adapted('caulaincourt', '난로에 생나무뿐이라 연기만 납니다. 폐하, 병사들 이야기도 하셔야 합니다.', {
    choices: [
      { text: '“파리에 가서 새 군대를 만들겠다.”', reply: [adapted('caulaincourt', '이번에는 열여덟 살짜리들이겠지요.')] },
      { text: '“…얼마나 돌아왔는가.”', reply: [adapted('caulaincourt', '걸어서 네만강을 다시 건넌 사람은 열에 하나도 되지 않습니다.')] },
    ],
  }),
  lock(null, '공보에는 황제의 건강이 더없이 좋다고 적혀 있었다.'),
];

export const durocNight = [
  record('콩스탕 회고록', null, '의사도 소용없었다. 뒤로크는 마르커스도르프의 작은 집으로 옮겨졌다. 황제는 넋이 나간 사람처럼 명령 몇 마디만 하고 막사로 돌아갔다.', { scene: 'farmNight' }),
  adapted('duroc', '제 평생은 폐하의 것이었습니다. 아직 쓸모가 있는데 아깝습니다.'),
  adapted('napoleon', '뒤로크, 다른 세상이 있을 것이다. 거기서 다시 만나자.', {
    choices: [
      { text: '오래 손을 잡고 있는다', reply: [adapted('duroc', '가십시오, 폐하. 이런 모습은 마음만 아프십니다.')] },
      { text: '포병의 물음에 “내일”이라고만 답한다', reply: [adapted('drouot', '…내일 여쭙겠습니다. 오늘은 아무도 폐하께 묻지 않을 것입니다.')] },
    ],
  }),
  adapted(null, '밤새 황제는 근위대 네모 진 한가운데 의자에 앉아 있었다. 병사들이 멀리서 숨을 죽였다.'),
];

export const metternichHat = [
  rose(null, '1813년 6월 26일, 드레스덴의 마르콜리니 궁. 오스트리아의 메테르니히가 화평 조건을 들고 왔다. 이야기는 아홉 시간 가까이 이어졌다.', { scene: 'palaceSalon' }),
  lock('napoleon', '메테르니히, 영국이 당신에게 나와 싸우라고 얼마를 주었소?'),
  adapted('metternich', '방금 폐하의 군대를 지나왔습니다. 모두 아이들이더군요. 이 아이들이 다 쓰러지면 그다음은 누구입니까?'),
  adapted(null, '황제의 모자가 바닥에 떨어졌다. 아무도 줍지 않았다.', {
    choices: [
      { text: '스스로 줍는다', reply: [adapted('metternich', '예전 같으면 제가 주웠을 것입니다.')] },
      { text: '모자를 내버려 둔다', reply: [adapted('metternich', '폐하는 지셨습니다. 올 때는 짐작했고, 이제는 압니다.')] },
    ],
  }),
  adapted(null, '8월, 오스트리아까지 연합군에 들어갔다. 이제 온 유럽이 한편이었다.'),
];

export const nationalGuard = [
  lock(null, '1814년 1월, 튈르리. 황제가 한 손에 아내를, 한 손에 세 살 난 아들을 잡고 국민방위대 장교 구백 명 앞에 섰다.', { scene: 'tuileries' }),
  lock('napoleon', '적이 수도에 다가오면, 황후와 로마왕을 국민방위대에 맡기겠소. …내 아내와 내 아이를 맡기겠소.'),
  lock(null, '몇몇 장교가 자리를 떠나 다가왔다. 그를 좋아하지 않던 사람들의 뺨에도 눈물이 보였다.'),
  adapted('marielouise', '언제 돌아오시나요?', {
    choices: [
      { text: '“그대 아버지를 이기고 나서.”', reply: [adapted('marielouise', '…그 말씀은 아이 앞에서 하지 마세요.')] },
      { text: '아이를 안아 올린다', reply: [adapted('marielouise', '아이가 훈장을 놓지 않네요.')] },
    ],
  }),
  lock(null, '그것이 마지막이었다. 그는 아내와 아들을 다시 보지 못했다.'),
];

export const adieu = [
  adapted(null, '파리가 문을 열었다. 하룻길을 남기고 그 소식을 들은 황제는 퐁텐블로로 갔다. 원수들은 더 싸우지 않겠다고 했다.', { scene: 'palaceNight' }),
  sloane('napoleon', '그대들은 쉴 자격이 있소. 그렇다면 쉬시오.'),
  sloane(null, '밤에 그는 러시아에서부터 목에 걸고 다니던 독을 마셨다. 약은 오래되어 그를 죽이지 못했다.'),
  sloane(null, '4월 20일, 늙은 근위대가 마당에 섰다. 그는 프티 장군을 껴안고 독수리 깃발에 입을 맞추었다.', { scene: 'fontainebleau' }),
  record('나폴레옹 전집', 'napoleon', '늙은 근위대의 병사들이여, 작별이다. 스무 해 동안 나는 그대들에게 만족했다.'),
  adapted(null, '맨 앞줄의 늙은 병사가 소매로 얼굴을 훔쳤다.', {
    choices: [
      { text: '“우리가 함께한 큰일을 글로 남기겠다.”', reply: [adapted('sentry', '…눈에 티가 들어간 것뿐입니다.')] },
      { text: '“내 운명을 슬퍼하지 마라.”', reply: [adapted('cambronne', '엘바까지 제가 모시겠습니다. 섬이 작아도 근위대 설 자리는 있겠지요.')] },
    ],
  }),
  adapted(null, '마차가 궁의 뜰을 빠져나갔다. 한동안 아무도 해산 명령을 내리지 않았다.'),
];

export const elba = [
  lock(null, '연합국은 황제라는 이름과 엘바섬을 그에게 남겨 주었다. 그는 길을 닦고 광산을 살피고 병원을 고쳤다. 손바닥만 한 나라의 바쁜 임금이었다.', { scene: 'elba' }),
  adapted('bertrand', '오늘은 산꼭대기까지 몇 번이나 오르셨습니까?'),
  adapted('napoleon', '내 섬은 참 작구나.', {
    choices: [
      { text: '프랑스 신문을 펼친다', reply: [adapted('bertrand', '병사들은 봉급이 반으로 깎였고, 빈에서는 폐하를 더 먼 섬으로 보내자고 합니다.')] },
      { text: '어머니에게 묻는다', reply: [adapted('letizia', '가거라, 아들아. 독이나 게으름으로 죽을 사람이 아니다. 네 운명을 따르거라.')] },
    ],
  }),
  lock(null, '1815년 2월 26일 밤, 천 명도 안 되는 병사를 배 몇 척에 태우고 섬을 떠났다.', { scene: 'fleet' }),
];

export const laffrey = [
  adapted(null, '그르노블로 가는 길목에서 왕의 군대가 총을 겨누고 섰다. 나폴레옹은 혼자 걸어 나가 외투 앞을 열었다.', { scene: 'laffrey' }),
  record('부리엔 회고록', 'napoleon', '황제를 죽일 마음이 있는 사람은 죽이시오!'),
  adapted(null, '…아무도 쏘지 않았다. 그러다 온 줄이 한꺼번에 외쳤다. “황제 만세!”'),
  lock('napoleon', '정직하게 말해 보게, 콧수염 친구. 자네 황제를 죽일 마음이 있었나?'),
  lock('soldier5th', '제가 얼마나 해칠 수 있었는지 보십시오. 총이 비어 있습니다. 다른 이들도 모두 마찬가지입니다.'),
  adapted(null, '병사는 꽂을대를 총구에 넣어 쨍그랑 소리를 들려주었다.', {
    choices: [
      { text: '수염을 잡아당기며 웃는다', reply: [adapted('soldier5th', '아야! …예전 그대로이십니다, 폐하.')] },
      { text: '“그럼 함께 파리로 가자.”', reply: [adapted('soldier5th', '왕에게 받은 흰 배지는 벌써 던져 버렸습니다!')] },
    ],
  }),
  lock('napoleon', '독수리는 뾰족탑에서 뾰족탑으로 날아 노트르담의 탑에 이를 것이다.'),
  adapted('ney', '쇠창살 우리에 넣어 오겠다고 왕에게 큰소리쳤는데… 막상 보니 못 하겠습니다.'),
  adapted(null, '그해 6월, 다시 황제가 된 나폴레옹은 북쪽으로 진군했다. 웰링턴과 블뤼허의 군대가 합치면 프랑스군보다 많았다.'),
  adapted('napoleon', '네 원수가 카트르브라에서 웰링턴을 붙들어 주면, 나는 리니에서 블뤼허 한 사람만 상대하면 된다.'),
];

export const quatreBras = [
  adapted(null, '리니에서 이긴 날, 십 킬로미터 떨어진 카트르브라에서 네는 영국군을 뚫지 못했다. 그루시는 삼만 명을 데리고 물러난 블뤼허를 쫓아갔다.', { scene: 'rainCamp' }),
  adapted(null, '17일 밤새 비가 쏟아졌다. 황제는 진흙길을 걸어 영국군의 모닥불을 하나하나 세었다.'),
  adapted('soult', '그루시를 다시 부르십시오. 저는 에스파냐에서 저 영국 보병과 싸워 보았습니다. 저들은 물러나지 않습니다.', {
    choices: [
      { text: '“자네는 웰링턴에게 졌으니 그가 대단해 보이겠지.”', reply: [adapted('soult', '…폐하의 생각이 옳기를 바랍니다.')] },
      { text: '“땅이 마르기를 기다리자.”', reply: [adapted('drouot', '포차 바퀴가 진흙에 빠집니다. 한낮까지만 기다려 주십시오.')] },
    ],
  }),
  adapted('napoleon', '저 숲 너머 우구몽을 건드려 보자. 웰링턴이 저쪽으로 병사를 빼면 가운데가 엷어질 테지.'),
];

export const themistocles = [
  lock(null, '워털루에서 돌아온 지 나흘 만에 다시 왕관을 내놓았다. 로슈포르 바다는 영국 군함이 막고 있었다. 그는 영국 섭정 왕자에게 편지를 썼다.', { scene: 'bellerophon' }),
  lock('napoleon', '테미스토클레스처럼, 나는 영국 국민의 난롯가에 앉으러 왔습니다. 가장 강하고 가장 한결같고 가장 너그러운 나의 적에게 보호를 청합니다.', {
    voice: ['편지', '영국 섭정 왕자에게', '왕위에서 물러난 나폴레옹은 오랫동안 싸워 온 영국에 보호를 청했다. 1815년 7월 13일 비서가 쓰고 나폴레옹이 서명한 편지가 남아 있다.',
      ['영국 왕실 컬렉션 · 나폴레옹의 편지', 'https://www.rct.uk/collection/452438-d/letter-of-surrender-from-napoleon-to-the-prince-regent-13-july-1815']],
  }),
  adapted('gourgaud', '제가 편지를 가지고 먼저 가겠습니다.', {
    choices: [
      { text: '군함의 대포를 살펴본다', reply: [adapted('lascases', '이런 때에도 대포부터 보시는군요.')] },
      { text: '멀어지는 프랑스를 본다', reply: [adapted('lascases', '새벽부터 갑판에 나와 우에상섬이 사라질 때까지 서 계셨습니다.')] },
    ],
  }),
  lock(null, '답은 난롯가가 아니었다. 남대서양 한가운데의 바위섬 세인트헬레나였다.'),
];

export const betsyGarden = [
  lock(null, '롱우드의 집을 고치는 두 달 동안, 그는 밸컴 씨네 뜰의 정자에서 지냈다. 두 방짜리 작은 집이었다. 그는 그 집 아이들과 무척 잘 지냈다.', { scene: 'briars' }),
  adapted('betsy', '모스크바는 누가 태웠어요?', {
    choices: [
      { text: '“…모르겠는걸.”', reply: [adapted('betsy', '거짓말! 아저씨가 태웠다고 책에 나와요.')] },
      { text: '“러시아 사람들이 태웠지.”', reply: [adapted('betsy', '그럼 아저씨는 구경만 했어요?')] },
    ],
  }),
  adapted('napoleon', '프랑스의 수도는? 이탈리아의 수도는? 러시아의 수도는?'),
  adapted('betsy', '파리! 로마! 지금은 페테르부르크, 옛날에는 모스크바! …아저씨, 카드놀이에서 속임수 쓴 것 다 봤어요.'),
  adapted(null, '유럽을 떨게 하던 사람이 눈가리개를 하고 술래잡기를 했다. 섬사람들이 오래 기억한 여름이었다.'),
];

export const willows = [
  adapted(null, '롱우드의 바람 부는 고원에서 다섯 해 반이 지나갔다. 그는 라스카즈에게 자기 이야기를 불러 주었다.', { scene: 'longwood' }),
  adapted('napoleon', '나의 참된 영광은 마흔 번의 승리가 아니다. 워털루가 그 기억을 다 지울 것이다. 지워지지 않을 것은 나의 민법전이다.', {
    choices: [
      { text: '“쓰러진 병사들은 무어라 할까.”', reply: [adapted('bertrand', '어떤 이는 폐하를 부르며 죽었고, 어떤 이는 어머니를 부르며 죽었습니다.')] },
      { text: '“그래도 얼마나 소설 같은 삶이었나!”', reply: [adapted('lascases', '제가 그 소설을 받아 적고 있습니다.')] },
    ],
  }),
  lock(null, '1821년 5월 5일 저녁, 큰 폭풍이 지나간 뒤 그가 숨을 거두었다. 유언에는 이렇게 적혀 있었다.', { scene: 'willowTomb' }),
  lock('napoleon', '나의 재를 센강 가에, 내가 그토록 사랑한 프랑스 사람들 곁에 쉬게 해 주기 바란다.'),
  lock(null, '그 바람은 바로 이루어지지 않았다. 그는 저녁마다 앉아 쉬던 샘가의 버드나무 아래에 묻혔다. 묘비에는 이름이 없었다.'),
  adapted(null, '열아홉 해 뒤, 1840년 겨울. 눈 내리는 파리에 관이 돌아왔다. 늙은 병사들이 낡은 군복을 꺼내 입고 길가에 섰다.'),
];
