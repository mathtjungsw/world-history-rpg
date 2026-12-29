import { adapted, record } from '../lines.js';

// 태어난 해부터 909년까지. 『삼국사기』 견훤전과 신라본기, 『삼국유사』, 『고려사』를 따른다.
const samguk = (by, text, more) => record('삼국사기', by, text, more);
const yusa = (by, text, more) => record('삼국유사', by, text, more);
const reign = (by, text, more) => record('고려사 태조세가', by, text, more);

export const tigerChild = [
  samguk(null, '견훤은 상주 가은현 사람이다. 본래 성은 이씨였는데 뒤에 견씨로 바꾸었다. 아버지 아자개는 농사를 지어 먹고살았다.', { scene: 'tigerWood' }),
  samguk(null, '갓난아이 때 아버지는 들에서 밭을 갈고 어머니는 밥을 날랐다. 아이를 숲 아래에 뉘어 두었더니 호랑이가 와서 젖을 먹였다. 마을에서 듣는 사람마다 기이하게 여겼다.'),
  adapted('ajagae', '호랑이 젖 이야기는 그만해라. 밭 갈 때 그놈이 도와준 적은 없다.', {
    choices: [
      { text: '“저는 정말 호랑이 젖을 먹었습니까?”', reply: [adapted('ajagae', '모른다. 네 어미가 도시락을 들고 뛰어온 것은 안다.')] },
      { text: '“저는 서울로 가서 군사가 되겠습니다.”', reply: [adapted('ajagae', '……말릴 말이 없구나. 이 밭으로는 너 하나 배도 못 채운다.')] },
    ],
  }),
  samguk(null, '자라면서 몸집과 생김새가 크고 남달랐으며, 뜻과 기운이 얽매이지 않고 평범하지 않았다.'),
  yusa(null, '『삼국유사』는 견훤이 함통 8년 정해년, 곧 867년에 태어났다고 적었다. 네 아우도 모두 세상에 이름이 알려졌는데 견훤이 가장 뛰어났다고 한다.'),
];

export const emptyFields = [
  samguk(null, '진성왕 3년, 889년. 나라 안의 고을들이 세금을 보내지 않아 창고가 비었다. 왕이 사신을 보내 독촉하자 곳곳에서 도적이 벌 떼처럼 일어났다.', { scene: 'dryFields' }),
  samguk(null, '원종과 애노가 사벌주에서 들고일어났다. 견훤의 고향인 상주다. 치러 간 장수는 도적의 진을 바라보고 겁이 나서 나아가지 못했다.'),
  adapted('neungae', '형님, 고향에서 온 사람 말이, 세금 걷는 사람이 씨앗까지 가져갔답니다.', {
    choices: [
      { text: '“우리가 지키던 것은 무엇이었나.”', reply: [adapted('neungae', '바다요. 그런데 도적은 뭍에서 났소.')] },
      { text: '“사람을 모아라. 밥부터 먹이자.”', reply: [adapted('neungae', '밥을 먹이면 군사가 됩니다. 아시지요?')] },
    ],
  }),
  adapted('gyeonhwon', '배고픈 사람에게 칼을 쥐여 주면 도적이 되고, 밥을 먹이고 줄을 세우면 군대가 된다. 나는 둘의 차이를 안다.'),
  samguk(null, '『삼국사기』는 이때를 두고 “견훤이 남몰래 딴마음을 품었다”고 적었다.'),
];

export const wormTale = [
  yusa(null, '『삼국유사』에는 옛 기록에서 옮긴 다른 이야기가 있다. 옛날 광주 북쪽 마을에 부자가 살았는데, 딸이 말했다. “밤마다 자줏빛 옷을 입은 사내가 다녀갑니다.”', { scene: 'wormThread' }),
  yusa(null, '아버지가 시키는 대로 긴 실을 바늘에 꿰어 그 옷에 꽂아 두었다. 날이 밝아 실을 따라가 보니, 북쪽 담 밑 큰 지렁이의 허리에 바늘이 꽂혀 있었다.'),
  yusa(null, '그 뒤 아들을 낳았는데, 열다섯 살이 되자 스스로 견훤이라 했다.'),
  adapted('sogae', '형님, 형님이 지렁이 아들이라는 말이 장터에 돕니다.', {
    choices: [
      { text: '크게 웃는다', reply: [adapted('sogae', '그럼 저는 지렁이 아우입니까? 비 오는 날 조심해야겠군요.')] },
      { text: '“호랑이보다는 못하구나.”', reply: [adapted('sogae', '밭에는 지렁이가 낫답니다. 아버지가 그러시던데요.')] },
    ],
  }),
  adapted(null, '호랑이 이야기는 상주에, 지렁이 이야기는 광주에 붙어 있다. 두 땅이 저마다 그를 자기 사람으로 삼고 싶었던 것인지도 모른다.'),
];

export const longTitle = [
  samguk(null, '892년. 무진주를 얻은 견훤은 스스로 왕 노릇을 했지만, 아직 드러내 놓고 왕이라 하지는 못했다.', { scene: 'mujinHall' }),
  samguk(null, '그래서 스스로 이렇게 적었다. “신라 서면도통 지휘병마제치 지절 도독전무공등주군사 행전주자사 겸 어사중승 상주국 한남군개국공 식읍 이천호.”'),
  adapted('neungae', '형님, 숨이 차서 다 못 읽겠습니다.', {
    choices: [
      { text: '“그 긴 이름에 ‘신라’가 아직 들어 있다.”', reply: [adapted('neungae', '아, 그것 때문에 길어진 거군요. 한 글자면 될 것을.')] },
      { text: '“짧게 부르고 싶으면 형님이라고 해라.”', reply: [adapted('neungae', '예, 형님 식읍 이천호.')] },
    ],
  }),
  adapted('gyeonhwon', '한 글자를 쓰려면 그 글자를 받쳐 줄 땅이 있어야 한다. 아직은 이 긴 줄 뒤에 숨어 있자.'),
];

export const yanggilSeal = [
  samguk(null, '이때 북원의 도적 양길의 세력이 가장 컸다. 궁예가 스스로 찾아가 그 부하가 되었다.', { scene: 'mujinHall' }),
  samguk(null, '견훤이 그 소식을 듣고 멀리서 양길에게 비장 벼슬을 내려 주었다.'),
  adapted('gimchong', '한 번도 본 적 없는 사람에게 벼슬을 내리십니까?', {
    choices: [
      { text: '“도장값은 싸다. 싸움값은 비싸다.”', reply: [adapted('gimchong', '받는 쪽이 웃을지 화를 낼지는 모르겠습니다.')] },
      { text: '“내가 위라는 것을 먼저 알려 주는 것이다.”', reply: [adapted('gimchong', '그 옆에 붙어 있다는 외눈의 중이 더 마음에 걸립니다.')] },
    ],
  }),
  adapted('gyeonhwon', '북쪽은 북쪽대로 끓게 두어라. 우리는 서쪽으로 간다.'),
  adapted(null, '몇 해 뒤 양길을 무너뜨린 것은 그 외눈의 부하, 궁예였다.'),
];

export const wansanOath = [
  samguk(null, '900년. 견훤이 서쪽으로 가다 완산주에 이르자 고을 백성들이 나와 맞으며 위로했다. 견훤은 사람들의 마음을 얻은 것이 기뻤다.', { scene: 'wansanThrone' }),
  samguk('gyeonhwon', '백제는 금마산에서 나라를 열어 육백여 년을 이어 왔다. 그런데 당나라가 신라의 청을 듣고 소정방에게 배 탄 군사 십삼만을 주어 바다를 건너게 했고, 김유신이 황산을 지나 사비에 이르러 함께 백제를 쳐 없앴다.'),
  samguk('gyeonhwon', '이제 내가 어찌 완산에 도읍을 세워 의자왕의 묵은 분을 씻지 않겠는가!'),
  adapted('hungyeom', '저 뒤에서 우는 노인들이 보이십니까? 이백사십 년 전 일을 어제 일처럼 웁니다.', {
    choices: [
      { text: '“저 눈물 위에 나라를 세우겠다.”', reply: [adapted('hungyeom', '눈물은 마릅니다, 폐하. 마르기 전에 쌀독을 채우셔야 합니다.')] },
      { text: '“나는 상주 사람인데, 받아 주는구나.”', reply: [adapted('hungyeom', '어디서 나셨는지는 묻지 않더이다. 무엇을 하실지를 물었지요.')] },
    ],
  }),
  samguk(null, '마침내 스스로 후백제 왕이라 일컫고 관청을 두고 벼슬을 나누었다. 신라 효공왕 4년이었다.'),
];

export const wuyueGuest = [
  samguk(null, '견훤은 바다 건너 오월국에 사신을 보내 인사했다. 오월왕이 답으로 사신을 보내 검교태보라는 벼슬을 더해 주었다.', { scene: 'wansanThrone' }),
  adapted('choigyeon', '강남의 비단과 찻잔입니다. 저쪽에서는 폐하를 진작부터 백제 왕이라 부르더이다.', {
    choices: [
      { text: '“바닷길을 끊기지 않게 해라.”', reply: [adapted('choigyeon', '길목이 금성입니다. 그 고을 사람들이 요즘 조용합니다. 너무 조용합니다.')] },
      { text: '“찻잔은 두고 뱃길 지도를 다오.”', reply: [adapted('choigyeon', '예. 금성에서 하루, 흑산에서 바람을 기다리면 열흘 안팎입니다.')] },
    ],
  }),
  adapted('gyeonhwon', '신라는 나를 도적이라 하고 바다 건너에서는 왕이라 한다. 바다가 있어서 다행이다.'),
];

export const geumseongTurns = [
  reign(null, '903년 3월. 궁예의 장수 왕건이 배를 이끌고 서해에서 광주 경계로 들어왔다. 금성군과 이웃한 열 남짓한 고을이 넘어갔다. 금성은 나주로 이름을 바꾸었다.', { scene: 'mokpoStream' }),
  adapted('jihwon', '장인어른, 금성 사람들이 싸우지도 않고 문을 열었답니다. 송악에서 온 젊은 장수가 쌀을 나누어 주었다고 합니다.', {
    choices: [
      { text: '“이름이 무엇이냐?”', reply: [adapted('jihwon', '왕건이라 합니다. 스물일곱이랍니다.')] },
      { text: '“무주는 네가 지켜라.”', reply: [adapted('jihwon', '문을 닫고 있겠습니다. 저는 쌀로는 안 열립니다.')] },
    ],
  }),
  adapted('gyeonhwon', '내 배가 드나드는 문을 남의 집 자식이 차지했다. 등에 가시가 박혔구나.'),
  adapted(null, '두 사람이 서로 맞서는 서른 해가 이렇게 시작되었다.'),
];

export const smallBoat = [
  reign(null, '909년 무렵. 왕건이 놓은 불에 타거나 물에 빠진 이가 절반이 넘었다. 베이거나 사로잡힌 군사가 오백여 명이었다. 견훤은 작은 배를 타고 달아났다.', { scene: 'burnedShore' }),
  adapted('neungae', '형님, 옷이 다 젖었습니다. 이거라도 걸치시지요.', {
    choices: [
      { text: '“살아남은 배가 몇 척이냐?”', reply: [adapted('neungae', '세다가 그만두었습니다. 내일 다시 세지요. 내일은 더 올지도 모르니까요.')] },
      { text: '“바람이 그자 편이었다.”', reply: [adapted('neungae', '바람을 기다린 것이겠지요. 우리는 기다리지 않았고요.')] },
    ],
  }),
  adapted('gyeonhwon', '바닷가에 처음 선 것이 언제였더라. 저 사람보다 십 년을 더 살고도 바람 하나를 못 보았다.'),
  reign(null, '이 싸움으로 삼한 땅의 절반 넘게를 궁예가 차지했다고 『고려사』는 적었다.'),
];
