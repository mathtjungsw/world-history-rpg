import { adapted, record } from '../lines.js';

// 1800년부터 1811년까지
const lock = (by, text, more) => record('록하트 나폴레옹전', by, text, more);
const sloane = (by, text, more) => record('슬론 나폴레옹의 생애', by, text, more);

export const greatBernard = [
  lock(null, '1800년 5월, 군대가 생베르나르 고개를 넘었다. 대포는 속을 파낸 전나무 통에 넣어 백 명씩 달라붙어 끌었다. 힘든 곳에서는 북이 돌격 신호를 쳤다.', { scene: 'greatBernard' }),
  lock(null, '그림 속의 그는 날뛰는 흰말을 탔지만, 진짜 나폴레옹은 회색 외투를 입고 노새 위에서 젊은 산길 안내인과 이야기를 나누며 올라갔다.'),
  adapted('guide', '이 고개만 아니면 집도 짓고 장가도 갈 텐데요. 손님은 무슨 장사를 하십니까?', {
    choices: [
      { text: '“대포를 좀 나른다네.”', reply: [adapted('guide', '무거운 장사군요! 이탈리아에서 잘 팔립니까?')] },
      { text: '쪽지를 하나 적어 준다', reply: [adapted('guide', '이걸 아랫마을에 보이라고요? …집 한 채를 준다고 적혀 있다는데, 글을 잘못 읽은 것 아닙니까?')] },
    ],
  }),
  adapted(null, '고갯마루 수도원의 수사들이 빵과 치즈와 포도주를 병사마다 나누어 주었다.'),
];

export const desaixDead = [
  lock(null, '마렝고의 저녁, 드제가 앞장서 나아가다 가슴에 총알을 맞았다. 그 순간 젊은 켈레르만의 기병이 옆에서 달려들었고, 진 싸움이 이긴 싸움으로 바뀌었다.', { scene: 'marengoNight' }),
  lock(null, '이집트에서 막 돌아와 이틀 전에야 군대에 닿은 사람이었다. 소식을 들은 나폴레옹이 말했다.'),
  lock('napoleon', '아, 나에게는 울 시간도 허락되지 않는구나.'),
  adapted('rapp', '저는 장군님의 부관이었습니다. 이제 누구를 따라야 합니까.', {
    choices: [
      { text: '“내 곁에 있어라.”', reply: [adapted('rapp', '예. 장군님을 지키지 못한 만큼 지키겠습니다.')] },
      { text: '“그의 말을 들려다오.”', reply: [adapted('rapp', '포탄이 이제 우리를 못 알아보겠다고 농담하셨습니다. 유럽을 떠난 지 오래되어서요.')] },
    ],
  }),
  adapted(null, '드제의 부관들은 훗날 보나파르트 곁에서 일하게 된다. 그날은 누구도 내일 일을 더 묻지 않았다.'),
];

export const powderCart = [
  lock(null, '1800년 겨울, 제1통령은 오페라에 가는 길이었다. 생니케즈의 좁은 골목에 화약통을 실은 수레 하나가 서 있었다.', { scene: 'powderStreet' }),
  lock(null, '마침 술에 취한 마부가 평소보다 빠르게 말을 몰았다. 마차가 지나간 몇 초 뒤 골목이 통째로 터졌다. 마차 안에서 졸던 그는 탈리아멘토강을 건너는 꿈을 꾸고 있었다고 한다.'),
  adapted('lannes', '멈출까요?', {
    choices: [
      { text: '“오페라로 가자.”', reply: [adapted('lannes', '…관객들이 놀라겠군요. 우리 옷에서 화약 냄새가 납니다.')] },
      { text: '“다친 사람부터 살펴라.”', reply: [adapted('lannes', '골목 전체가 무너졌습니다. 의사를 모두 부르겠습니다.')] },
    ],
  }),
  lock(null, '많은 이웃이 죽거나 다쳤다. 범인은 왕당파였지만, 그 일은 미워하던 다른 사람들을 내쫓는 핑계로도 쓰였다.'),
];

export const crowning = [
  lock(null, '1804년 12월 2일, 노트르담. 교황이 축복했지만, 왕관을 머리에 얹은 것은 교황의 손이 아니었다. 나폴레옹은 자기 손으로 자신과 조제핀의 머리에 관을 올렸다.', { scene: 'notreDame' }),
  lock(null, '예식 내내 그는 깊은 생각에 잠긴 듯 어둡고 굳은 얼굴이었다.'),
  adapted('pius7', '나는 먼 길을 왔는데, 할 일은 별로 없구려.'),
  adapted('napoleon', '아버지가 우리를 보셨다면 무슨 말씀을 하셨을까.', {
    choices: [
      { text: '조제핀을 바라본다', reply: [adapted('josephine', '떨지 않으려고 애쓰는 중이에요. 이 망토는 말 한 마리보다 무거워요.')] },
      { text: '가만히 왕관을 만져 본다', reply: [adapted('pius7', '벗을 때를 아는 이가 드문 물건이지요.')] },
    ],
  }),
  adapted(null, '어머니 레티치아는 그 자리에 없었다. 뒷날 그는 이렇게 말하곤 했다고 전한다. “오래가기만 하면 좋으련만!”'),
];

export const boulogne = [
  lock(null, '불로뉴 바닷가에 큰 군대가 모였다. 맑은 날이면 영국의 흰 절벽이 보였다. 배 수천 척이 바람과 안개를 기다렸다.', { scene: 'boulogne' }),
  adapted('napoleon', '여섯 시간만 바다의 주인이 되면 우리는 세계의 주인이 된다.'),
  adapted('soult', '그 여섯 시간을 이 년째 기다리고 있습니다, 폐하.', {
    choices: [
      { text: '다시 바다를 본다', reply: [adapted('soult', '함대는 오지 않습니다.')] },
      { text: '지도를 동쪽으로 돌린다', reply: [adapted('soult', '…라인강이군요. 군화부터 나누어 주겠습니다.')] },
    ],
  }),
  lock(null, '오스트리아와 러시아가 움직였다는 소식이 오자, 그는 군대를 돌려 라인강으로 달리게 했다. 바다 쪽에서는 트라팔가르의 패전이 기다리고 있었다.'),
];

export const unhappyMack = [
  lock(null, '1805년 10월 20일, 울름의 문이 열렸다. 이만 명이 넘는 오스트리아군이 황제 앞을 줄지어 지나며 무기를 내려놓았다. 장군만 열여덟 명이었다.', { scene: 'ulmParade' }),
  record('로즈 나폴레옹 1세의 생애', 'mack', '여기, 불행한 마크가 있습니다.'),
  adapted(null, '포위망의 다른 쪽에 있던 병사가 물었다. “나는 한 발도 못 쐈는데 마크가 벌써 나오는 건가?”', {
    choices: [
      { text: '칼을 돌려준다', reply: [adapted('mack', '칼보다 지도를 돌려주시오. 어디서부터 잘못됐는지 보고 싶소.')] },
      { text: '모닥불 곁으로 부른다', reply: [adapted('mack', '폐하는 비에 젖은 외투를 입고 계시는군요. 황제인 줄 몰랐습니다.')] },
    ],
  }),
  adapted(null, '한 병사가 젖은 군화를 벗어 뒤집었다. 며칠 동안 에워싸느라 걸어온 거리가 밑창에 그대로 남아 있었다.'),
];

export const torchNight = [
  adapted(null, '아우스터리츠 싸움 전날 밤, 황제가 모닥불 사이를 걸었다. 누군가 짚단에 불을 붙여 높이 들었다. 대관식 한 해가 되는 날이었다.', { scene: 'torchCamp' }),
  adapted('sentry', '폐하, 내일은 대포 뒤에 계십시오. 저희가 러시아 깃발을 꽃다발로 가져다 드리겠습니다!'),
  adapted('napoleon', '내 평생 가장 아름다운 밤이로구나.', {
    choices: [
      { text: '“저 고지를 일부러 비워 두었다.”', reply: [adapted('soult', '저들이 프라첸에서 내려오기만 하면 이십 분 만에 올라가겠습니다.')] },
      { text: '“오늘은 다들 일찍 자라.”', reply: [adapted('sentry', '폐하 때문에 잠이 다 달아났습니다!')] },
    ],
  }),
  adapted(null, '횃불이 꺼진 뒤에도 병사들 사이에는 내일 꼭 살아서 보자는 인사가 남았다.'),
];

export const burnedLetter = [
  lock(null, '1806년 베를린. 하츠펠트 공작이 프랑스군의 움직임을 적어 적에게 보낸 편지가 들켰다. 영문을 모르는 부인이 황제를 찾아와 남편은 죄가 없다고 당당히 말했다.', { scene: 'berlinPalace' }),
  adapted('napoleon', '이것이 남편의 글씨가 맞습니까?'),
  lock(null, '편지를 받아 든 부인은 말을 잃고 무릎을 꿇었다.'),
  adapted(null, '방 안에는 장작 타는 소리만 들렸다.', {
    choices: [
      { text: '벽난로를 가리킨다', reply: [adapted('hatzfeldtLady', '…네?')] },
      { text: '한참 말없이 서 있는다', reply: [adapted('hatzfeldtLady', '틀림없는… 남편의 글씨입니다.')] },
    ],
  }),
  lock('napoleon', '그 종이를 불에 넣으십시오, 부인. 그러면 증거가 없어집니다.'),
  lock(null, '그러나 같은 때에 그는 프리드리히 대왕의 무덤에서 칼과 훈장을 가져다 파리로 보내기도 했다. 사람들은 이 일을 두고두고 나무랐다.'),
];

export const walewskaStory = [
  sloane(null, '바르샤바의 거리는 황제를 해방자로 맞았다. 황제는 무도회에서 젊은 백작 부인 마리아 발레프스카를 눈여겨보았다.', { scene: 'warsawBall' }),
  sloane(null, '그는 처음에 노여워하며 물리쳤다. 그러나 둘레의 어른들이 나라의 앞날이 그에게 달렸다고 끈질기게 졸랐고, 마리아는 마지못해 따랐다.'),
  adapted('walewska', '폐하께서 폴란드라는 이름을 지도에 돌려주신다면, 사람들은 저를 용서할지도 모릅니다.', {
    choices: [
      { text: '“약속은 하지 않겠소.”', reply: [adapted('walewska', '그 말씀이 약속보다 정직하시군요.')] },
      { text: '“폴란드 병사들은 용감하오.”', reply: [adapted('poniatowski', '용감한 것만으로는 나라가 서지 않습니다, 폐하.')] },
    ],
  }),
  adapted(null, '바르샤바 공국은 생겼지만 “폴란드”라는 이름은 돌아오지 않았다. 마리아는 뒷날 엘바섬까지 아들을 데리고 찾아왔다.'),
];

export const tilsitRaft = [
  lock(null, '1807년 6월 25일, 네만강 한가운데 띄운 뗏목 위에서 두 황제가 만났다. 둘은 서로 껴안고, 천막 안에서 아무도 듣지 못한 긴 이야기를 나누었다.', { scene: 'tilsitRaft' }),
  adapted('alexander1', '나도 폐하만큼 영국을 미워합니다.'),
  adapted('napoleon', '그렇다면 평화는 이미 이루어졌습니다.'),
  adapted('louise', '저의 나라가 뗏목 위에서 나뉘고 있군요. 마그데부르크만이라도 돌려주십시오.', {
    choices: [
      { text: '장미 한 송이를 건넨다', reply: [adapted('louise', '마그데부르크와 함께라면 받겠습니다.')] },
      { text: '옷감이 곱다고 말을 돌린다', reply: [adapted('louise', '이런 때에 옷 이야기를 하시는군요.')] },
    ],
  }),
  lock(null, '프로이센은 땅의 절반 가까이를 잃었다. 유럽 대륙은 영국 물건에 문을 닫아야 했고, 그 문을 지키려고 그는 더 먼 곳까지 군대를 보내야 했다.'),
];

export const spanishUlcer = [
  lock(null, '1808년, 나폴레옹은 에스파냐 왕과 왕자를 바욘으로 불러 둘 다 왕관을 내놓게 하고, 형 조제프를 왕으로 앉혔다.', { scene: 'madridStreet' }),
  adapted(null, '5월 2일 마드리드 사람들이 칼과 돌을 들고 일어났다. 뮈라의 군대가 진압했고, 이튿날 새벽 많은 시민이 총살되었다. 온 나라가 불붙었다.'),
  adapted('larrey', '폐하, 이곳의 병원에는 싸움터에서 다친 사람보다 길에서 칼에 찔린 사람이 더 많습니다.'),
  adapted('napoleon', '농부와 수도사들이다. 금방 끝난다.', {
    choices: [
      { text: '“내가 직접 간다.”', reply: [adapted('berthier', '폐하가 가시면 이깁니다. 떠나시면 다시 일어납니다.')] },
      { text: '“왜 저렇게까지 싸우는가?”', reply: [adapted('larrey', '자기 집이기 때문입니다.')] },
    ],
  }),
  adapted(null, '뒷날 그는 이 전쟁을 “에스파냐 궤양”이라고 불렀다. 여섯 해 동안 아물지 않았다.'),
];

export const lannesLast = [
  sloane(null, '로바우섬. 황제는 들것에 누운 옛 벗에게 몸을 던졌다. 란은 정신이 가물가물했다.', { scene: 'lobauNight' }),
  adapted('napoleon', '란, 나를 알아보겠나?'),
  adapted('lannes', '폐하, 한 시간 뒤면 폐하는 가장 좋은 벗을 잃게 됩니다.', {
    choices: [
      { text: '손을 잡는다', reply: [adapted('larrey', '두 다리를 잘라야 했습니다. 할 수 있는 일은 다 했습니다.')] },
      { text: '“자네는 살 것이다.”', reply: [adapted('lannes', '폐하께서 거짓말을 하실 때는 늘 목소리가 커지십니다.')] },
    ],
  }),
  adapted(null, '5월 31일, 란이 죽었다. 에슬링에서 입은 상처 때문이었다. 그는 황제에게 바른말을 하던 드문 사람이었다.'),
];

export const divorce = [
  lock(null, '1809년 12월 5일 저녁, 황제가 정신을 잃은 조제핀을 안고 나왔다. 헤어지자는 말을 마침내 입 밖에 낸 것이었다.', { scene: 'tuileriesNight' }),
  lock(null, '열흘 뒤 모두가 모인 자리에서 그는 나라를 위해 가장 사랑하는 아내와 헤어진다고 말했다. 조제핀은 눈물을 참지 못했다.'),
  adapted('josephine', '당신에게 별이 있다면, 저는 그 별이 뜨던 때를 압니다.', {
    choices: [
      { text: '“황후의 이름은 그대로 가지시오.”', reply: [adapted('josephine', '이름이 아니라 저녁 식탁이 그리울 거예요.')] },
      { text: '아무 말도 하지 못한다', reply: [adapted('eugene', '어머니는 제가 모시겠습니다. 폐하께도 등을 돌리지 않겠습니다.')] },
    ],
  }),
  adapted(null, '이듬해 봄, 카를 대공이 싸움터의 옛 적을 대신해 빈에서 대리 결혼식을 올렸다. 새 황후는 오스트리아 황제의 딸 마리루이즈였다.'),
];

export const romeKing = [
  lock(null, '1811년 3월 20일. 힘든 출산이었다. 몇 분이 지나서야 가느다란 울음소리가 들렸다. 황제가 대신들이 기다리는 방으로 나왔다.', { scene: 'tuileries' }),
  lock('napoleon', '로마왕이오!'),
  adapted(null, '파리 사람들은 대포 소리를 세었다. 딸이면 스물한 발, 아들이면 백한 발. 스물두 번째 대포가 울리자 거리가 떠나갈 듯했다.'),
  adapted('marielouise', '의사들이 겁에 질려 있었어요. 폐하께서 뭐라고 하셨다면서요?', {
    choices: [
      { text: '“보통 산모처럼 대하라고 했소.”', reply: [adapted('marielouise', '황후로 불린 날 가운데 그 말이 가장 고마워요.')] },
      { text: '“아이보다 어머니를 먼저 살리라고 했소.”', reply: [adapted('marielouise', '…그 말을 잊지 않을게요.')] },
    ],
  }),
  lock(null, '제국은 가장 넓었다. 그러나 이 아기가 물려받을 왕관은 남지 않았다.'),
];
