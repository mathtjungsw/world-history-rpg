import { adapted, record } from '../lines.js';

// 1430년 5월부터 1456년까지. 사로잡힌 뒤의 이야기. 처형 장면은 짧게만 다룬다.
const trial = (by, text, more) => record('재판 기록', by, text, more);
const witness = (by, text, more) => record('복권 재판 증언', by, text, more);
const cagny = (by, text, more) => record('카니의 연대기', by, text, more);
const life = (by, text, more) => record('잔 다르크의 생애', by, text, more);

export const plankEscape = [
  cagny(null, '사로잡힌 잔은 볼리외성으로 옮겨졌다. 장 돌롱이 함께 갇혀 시중을 들었다.', { scene: 'beaulieuTower' }),
  cagny('aulon', '그토록 아끼시던 콩피에뉴가 이제 적의 손에 들어가겠군요.'),
  cagny('jeanne', '그런 일은 없어요. 하늘의 임금이 저를 통해 돌려주신 곳은, 샤를 임금이 지키려고 애쓰는 한 다시 빼앗기지 않아요.'),
  adapted(null, '바닥의 널빤지 두 장이 살짝 들렸다.', {
    choices: [
      { text: '틈으로 아래를 내려다본다', reply: [adapted('aulon', '...몸이 들어가겠습니까? 저는 안 되겠는데요.')] },
      { text: '문지기의 발소리를 센다', reply: [adapted('aulon', '열둘, 열셋... 지금은 저쪽 끝입니다.')] },
    ],
  }),
  trial('jeanne', '지키는 사람들을 탑에 가두고 나가려고 했는데, 문지기가 저를 보고 말았어요. 갇혀 있으면서 달아나고 싶지 않았던 적은 한 번도 없어요.'),
];

export const beaurevoirLadies = [
  trial(null, '다음은 보르부아성이었다. 성에는 뤽상부르의 늙은 고모와 부인이 살았다. 둘은 잔에게 여자 옷과 옷감을 내밀며 다정하게 대했다.', { scene: 'beaurevoirRoom' }),
  trial('jeanne', '아직 때가 아니라고 했어요. 하지만 옷을 갈아입어야 했다면, 프랑스에서 우리 왕비님 다음으로는 그 두 분의 청을 가장 먼저 들었을 거예요.'),
  adapted('demoiselle', '조카에게 부탁했단다. 너를 잉글랜드에 넘기지 말라고.', {
    choices: [
      { text: '“고맙습니다.”', reply: [adapted('demoiselle', '고맙기는. 늙은이의 말을 얼마나 들을지 모르겠구나.')] },
      { text: '“콩피에뉴 소식은 없나요?”', reply: [adapted('demoiselle', '자기 걱정은 않고 남의 도시 걱정이냐.')] },
    ],
  }),
  trial('jeanne', '콩피에뉴 사람들을 일곱 살 아이까지 다 죽인다는 말을 들었어요. 저를 잉글랜드에 팔았다는 말도요.'),
  trial(null, '잔은 높은 탑에서 달아나려다 떨어져 크게 다쳤다. 목소리는 여러 번 그러지 말라고 했었다. 이틀 사흘을 먹지 못하다가 차츰 나았다.'),
  life(null, '목소리의 말대로, 겨울이 오기 전 콩피에뉴는 구원을 받았다. 그러나 고모가 세상을 떠나자 잔은 금화 만 프랑에 잉글랜드로 넘겨졌다.'),
];

export const chainedCell = [
  witness(null, '1430년 겨울, 루앙성의 탑. 잔은 쇠사슬로 발을 묶여 큰 나무에 매여 있었다. 교회의 재판을 받는데도 잉글랜드 군사들이 방 안에서 지켰다.', { scene: 'rouenCell' }),
  witness('luxembourg', '잔, 다시는 우리와 싸우지 않겠다고 약속하면 몸값을 내고 데려가마.'),
  witness('jeanne', '저를 놀리시는군요. 당신에게는 그럴 마음도 힘도 없다는 걸 잘 알아요.'),
  witness('jeanne', '잉글랜드 사람들은 저를 죽이면 프랑스를 얻을 줄 알지요. 하지만 고돈이 지금보다 십만 명이 더 있어도 이 나라를 가지지 못해요!'),
  witness(null, '그 말에 한 백작이 단검을 반쯤 뽑았다. 워릭 백작이 그의 손을 붙잡았다.'),
  adapted('warwickEarl', '그만두시오. 이 아이는 비싸게 산 포로요. 재판을 받아야 하오.', {
    choices: [
      { text: '눈을 피하지 않는다', reply: [adapted('warwickEarl', '...이상한 아이로군.')] },
      { text: '사슬을 들어 보인다', reply: [adapted('warwickEarl', '한 번 달아나려 했으니 어쩔 수 없다.')] },
    ],
  }),
  adapted(null, '문밖에서 빗장이 걸렸다. 잠시 뒤 잔은 복도에 돌아온 발소리를 세기 시작했다.'),
];

export const stateOfGrace = [
  trial(null, '1431년 2월 21일, 재판이 열렸다. 보베의 주교 코숑과 마흔 명이 넘는 학자들이 앉았다. 잔에게는 편들어 줄 사람이 하나도 없었다.', { scene: 'rouenCourt' }),
  trial('jeanne', '당신은 제 재판관이라고 하시지요. 정말 그런지 저는 몰라요. 하지만 잘못 재판하지 않도록 조심하세요. 큰 위험에 빠지실 테니까요.'),
  trial('beaupere', '너는 하느님의 은총 안에 있느냐?'),
  adapted(null, '그렇다고 하면 교만한 죄, 아니라고 하면 스스로 죄인이라는 뜻이었다. 방 안이 조용해졌다.', {
    choices: [
      { text: '잠깐 생각한다', reply: [adapted(null, '깃펜들이 종이 위에서 멈추었다.')] },
      { text: '곧바로 대답한다', reply: [adapted(null, '잔은 물어볼 줄 알았다는 듯 고개를 들었다.')] },
    ],
  }),
  trial('jeanne', '제가 은총 안에 있지 않다면 하느님이 넣어 주시기를. 있다면 지켜 주시기를. 은총 안에 있지 않다는 걸 알게 된다면 저는 세상에서 가장 슬픈 사람일 거예요.'),
  trial('jeanne', '일곱 해가 지나기 전에 잉글랜드 사람들은 오를레앙보다 더 큰 것을 잃을 거예요. 프랑스에서 모두 잃을 거예요.'),
  trial('cauchon', '하느님은 잉글랜드 사람들을 미워하시느냐?'),
  trial('jeanne', '사랑하시는지 미워하시는지는 몰라요. 하지만 여기서 죽을 사람들 말고는 모두 프랑스에서 쫓겨나리라는 건 알아요.'),
];

export const unreadPaper = [
  witness(null, '5월 24일, 생투앙 성당의 묘지에 단이 세워졌다. 설교하던 이가 샤를 왕을 이단이라고 꾸짖자 잔이 말을 끊었다.', { scene: 'saintOuen' }),
  witness('jeanne', '목숨을 걸고 말하지만, 그분은 누구보다 교회를 사랑하는 분이에요. 당신이 말하는 그런 사람이 아니에요!'),
  witness('massieu', '저는 종이의 뜻을 풀어 주라는 말을 들었습니다. 지금 이름을 쓰지 않으면 불에 탄다는 뜻이라고 했습니다.'),
  witness('jeanne', '저는 읽을 줄도 쓸 줄도 몰라요. 교회 전체의 판단에 맡길게요.'),
  adapted('massieu', '...펜을 받으시겠습니까?', {
    choices: [
      { text: '떨리는 손으로 받는다', reply: [adapted('massieu', '손이 얼음장 같습니다.')] },
      { text: '하늘을 올려다본다', reply: [adapted('massieu', '...재촉하지 않겠습니다.')] },
    ],
  }),
  witness(null, '잔은 종이에 동그라미인지 십자인지를 그었다. 교회 감옥으로 보내 준다던 약속은 지켜지지 않았다.'),
  trial('jeanne', '불이 무서워서 그랬어요. 그 종이에 무엇이 적혔는지 알아듣지 못했어요. 하느님이 저를 보내신 것은 정말이에요.'),
];

export const woodenCross = [
  witness(null, '1431년 5월 30일 아침, 루앙의 옛 장터. 잔은 열아홉 살쯤이었다. 모두에게 용서를 빌고, 모두를 용서한다고 말했다.', { scene: 'rouenMarket' }),
  witness('jeanne', '주교님, 저는 당신 때문에 죽어요.'),
  witness(null, '잔이 십자가를 찾자 한 잉글랜드 군사가 나뭇가지로 작은 십자가를 만들어 주었다. 잔은 거기 입을 맞추고 품에 넣었다.'),
  witness('isambart', '가까운 성당에서 십자가를 가져왔습니다. 끝까지 볼 수 있게 높이 들어 달라고 했습니다. 저는 그렇게 했습니다.'),
  witness(null, '잔은 마지막까지 예수의 이름을 불렀다. 장터에 모인 사람들이 울었다. 주교도 울었다고 한다.'),
  witness(null, '돌아오던 잉글랜드 왕의 서기가 중얼거렸다. “우리는 끝났다. 성녀를 태웠다.”'),
];

export const sevenYears = [
  life(null, '부르고뉴 공작이 마침내 샤를 왕과 화해했다. 1436년 4월, 리슈몽 원수가 파리의 문으로 들어갔다. 잔이 일곱 해라고 말한 지 다섯 해째였다.', { scene: 'parisOpen' }),
  adapted('richemont', '서자, 저 문이었지? 그 아이가 화살을 맞은 데가.', {
    choices: [
      { text: '뒤누아가 고개를 끄덕인다', reply: [adapted('dunois', '그렇소. 물이 깊었지. 끝까지 물러나지 않겠다고 했소.')] },
      { text: '뒤누아가 깃발을 올려다본다', reply: [adapted('dunois', '바람이 도시 쪽으로 부는군. 그 아이가 좋아했을 거요.')] },
    ],
  }),
  life(null, '1449년 11월, 왕이 루앙에 들어갔다. 노르망디가 돌아오고, 뒤누아가 이끈 군대에 보르도도 문을 열었다. 한 번 더 등을 돌린 보르도까지 되찾자 백 년 넘게 이어진 전쟁이 끝났다.'),
  witness('dunois', '나는 잔이 하느님에게서 왔다고 믿소. 그의 싸움은 사람의 재주라기보다 하늘의 일 같았소.'),
];

export const motherPlea = [
  life(null, '1455년 11월 7일, 파리의 노트르담 대성당. 늙은 어머니 이자벨이 두 아들과 함께 들어왔다. 수많은 사람이 그 뒤를 따랐다.', { scene: 'notreDame' }),
  adapted('isabelle', '저에게는 딸이 하나 있었습니다...', {
    choices: [
      { text: '피에르가 어머니를 부축한다', reply: [adapted('pierreArc', '어머니, 천천히 하세요. 다들 듣고 있어요.')] },
      { text: '모두 조용히 기다린다', reply: [adapted(null, '성당 안에서 촛불 타는 소리만 들렸다.')] },
    ],
  }),
  witness(null, '동레미의 농부, 오를레앙의 시민, 함께 싸운 장수, 재판을 적은 서기까지 백 명이 넘는 사람이 저마다 기억하는 잔을 이야기했다.'),
  witness(null, '1456년 7월 7일, 루앙에서 판결이 내려졌다. 스물다섯 해 전의 재판은 거짓과 잘못으로 가득하므로 아무 힘이 없다고 했다. 재판관들은 옛 장터에 십자가를 세우게 했다.'),
  adapted('hauviette', '봄이면 아직도 그 나무 밑에 가요. 화환을 하나 더 만들어서요.'),
  adapted(null, '물레를 좋아하던 아이의 이야기는 여기서 끝난다. 그를 가장 미워한 사람들이 적은 기록과 가장 사랑한 사람들이 남긴 말이, 오늘 우리에게 잔의 목소리를 들려준다.'),
];
