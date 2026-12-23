import { adapted, record } from '../lines.js';

// 918년부터 928년까지. 『고려사』 태조세가와 『삼국사기』 견훤전, 『삼국유사』를 따른다. 서라벌의 일은 기록의 비판을 숨기지 않고 전한다.
const reign = (by, text, more) => record('고려사 태조세가', by, text, more);
const samguk = (by, text, more) => record('삼국사기', by, text, more);
const yusa = (by, text, more) => record('삼국유사', by, text, more);

export const congratulation = [
  samguk(null, '918년 6월. 철원 사람들의 마음이 바뀌어 왕건을 임금으로 세웠다. 견훤이 듣고 가을 8월에 일길찬 민합을 보내 축하했다.', { scene: 'wansanThrone' }),
  adapted('minhap', '궁예는 도망치다 보리 이삭을 훔쳐 먹고 백성에게 죽었다 합니다. 새 임금께는 무어라 전할까요?', {
    choices: [
      { text: '“옛날 덕진포의 일은 잊었다고 해라.”', reply: [adapted('minhap', '폐하, 거짓말을 전하러 천 리를 갑니까?')] },
      { text: '“축하한다고만 해라.”', reply: [adapted('minhap', '짧을수록 오래 읽는 법이지요. 그리 전하겠습니다.')] },
    ],
  }),
  reign(null, '왕건은 감미현까지 사람을 보내 맞이하고 후하게 대접해 돌려보냈다.'),
  reign(null, '같은 달, 웅주와 운주 등 열 남짓한 고을이 고려를 버리고 백제에 붙었다.'),
  adapted('gyeonhwon', '한 손으로 축하하고 한 손으로 고을을 받는다. 저쪽도 알면서 웃고 있을 것이다.'),
];

export const fathersGate = [
  reign(null, '918년 가을. 상주의 우두머리 아자개가 사신을 보내 고려로 돌아서겠다고 했다. 왕건은 예를 갖추어 맞이하게 하고, 여러 신하에게 맞이하는 의식까지 익히게 했다.', { scene: 'fatherField' }),
  adapted(null, '견훤이 태어난 고을에서 장군 노릇을 하던 아버지다. 『고려사』에 나오는 아자개가 그 아버지라고 흔히 보지만, 왜 아들이 아니라 왕건에게 갔는지는 어느 책도 적지 않았다.'),
  adapted('neungae', '아버지가…… 송악으로 가셨답니다.', {
    choices: [
      { text: '“이유를 물어보았느냐?”', reply: [adapted('neungae', '“밭 가는 사람은 이웃을 보고 산다”고만 하셨답니다.')] },
      { text: '말없이 북쪽을 본다', reply: [adapted('neungae', '……형님, 우리도 그 집에서 나온 지 서른 해가 넘었소.')] },
    ],
  }),
  adapted('gyeonhwon', '나라를 세우고 땅을 얻으면 돌아보실 줄 알았다. 그만하자. 그 이야기는 다시 꺼내지 마라.'),
  adapted(null, '열일곱 해 뒤, 그도 아들을 떠나 같은 길을 가게 된다.'),
];

export const peacockFan = [
  reign(null, '920년 9월. 견훤이 아찬 공달을 고려에 보내 공작 깃 부채와 지리산 대나무로 만든 화살을 선물했다.', { scene: 'peacockGift' }),
  adapted('gongdal', '부채와 화살이라. 받는 사람이 어느 쪽을 먼저 집을지 궁금합니다.', {
    choices: [
      { text: '“부채를 집으면 친구다.”', reply: [adapted('gongdal', '화살을 집으면요? ……아, 말씀 안 하셔도 알겠습니다.')] },
      { text: '“둘 다 바람을 가르는 물건이다.”', reply: [adapted('gongdal', '그 말씀까지 전하면 선물이 아니라 편지가 됩니다.')] },
    ],
  }),
  samguk(null, '『삼국사기』는 두 임금이 겉으로는 어울리면서 속으로는 서로 이기려 했다고 적었다.'),
  reign(null, '부채가 닿은 지 한 달 만에 견훤은 군사 1만으로 대야성을 쳤다.'),
];

export const horseSent = [
  reign(null, '924년 8월. 조물성을 치고 돌아온 다음 달, 견훤이 사신을 보내 절영도에서 난 푸른 말 한 필을 왕건에게 주었다.', { scene: 'giftHorse' }),
  adapted('minhap', '아깝지 않으십니까? 저 말은 그림자도 못 따라온다고 해서 절영이라 부릅니다.', {
    choices: [
      { text: '“아까운 것이라야 선물이다.”', reply: [adapted('minhap', '아드님들이 지고 온 싸움값이 말 한 필이군요.')] },
      { text: '“저쪽이 그 말을 타고 오면 알아보기 쉽지.”', reply: [adapted('minhap', '폐하다우신 생각입니다.')] },
    ],
  }),
  reign(null, '이 말은 두 해 뒤 다시 돌아온다. “절영도의 이름난 말이 가면 백제가 망한다”는 뜬소문 때문이었다.'),
];

export const hostages = [
  samguk(null, '925년 10월. 조물성에서 승부가 나지 않자 화친 이야기가 나왔다. 왕건은 사촌 아우 왕신을, 견훤은 생질 진호를 볼모로 보냈다.', { scene: 'borderRoad' }),
  reign(null, '왕건은 견훤이 열 살 위라 하여 ‘상보’라고 불렀다. 『고려사』는 견훤이, 『삼국사기』는 왕건이 먼저 화친을 청했다고 적어 서로 다르다.'),
  adapted('jinho', '외삼촌, 송악에는 눈이 많이 온다지요?', {
    choices: [
      { text: '겉옷을 벗어 입혀 준다', reply: [adapted('jinho', '너무 큽니다. ……그래도 따뜻하네요.')] },
      { text: '“오래 걸리지 않을 것이다.”', reply: [adapted('jinho', '예. 돌아와서 북쪽 이야기를 해 드리겠습니다.')] },
    ],
  }),
  reign(null, '신라왕은 이 소식을 듣고 왕건에게 사람을 보내 말했다. “견훤은 이랬다저랬다 속임이 많으니 화친해서는 안 됩니다.”'),
];

export const tangTitle = [
  samguk(null, '925년 12월. 견훤이 후당에 사신을 보냈다. 후당은 검교태위 겸 시중 판백제군사라는 벼슬을 주고, 백제왕에 식읍 2천5백 호라고 적은 글을 내렸다.', { scene: 'wansanThrone' }),
  adapted('jonghun', '서른세 해 전 폐하께서 손수 적으신 긴 직함보다 조금 짧아졌습니다.', {
    choices: [
      { text: '“대신 이번에는 ‘신라’가 없다.”', reply: [adapted('jonghun', '예. 이제 ‘백제왕’ 세 글자만 읽으면 됩니다.')] },
      { text: '“식읍이 오백 호 늘었구나.”', reply: [adapted('jonghun', '서른세 해에 오백 호라. 농사보다는 느립니다.')] },
    ],
  }),
  adapted('gyeonhwon', '농부의 아들이 천자의 글에 왕으로 적혔다. 상주의 아버지가 들으셨을까.'),
];

export const jinhoReturns = [
  reign(null, '926년 4월. 볼모로 간 진호가 고려에서 병으로 죽었다. 왕건이 시랑 익훤을 시켜 주검을 돌려보냈다.', { scene: 'borderRoad' }),
  samguk(null, '갑작스러운 죽음이었다. 견훤은 일부러 죽인 것이라 의심하고 왕신을 옥에 가두었다. 『고려사』는 왕신을 죽이고 웅진으로 나아갔다고 적었다.'),
  adapted('wangsin', '저는 진호 공과 밥을 나누어 먹은 적도 없습니다. 하지만 폐하의 눈을 보니 말이 소용없겠습니다.', {
    choices: [
      { text: '“병이었다는 말을 믿으라고?”', reply: [adapted('wangsin', '믿지 못하시겠지요. 저도 제가 살아 돌아간다고는 믿지 않습니다.')] },
      { text: '대답하지 못한다', reply: [adapted('wangsin', '……형님께 제가 원망하지 않았다고 전해 주십시오.')] },
    ],
  }),
  samguk(null, '견훤은 지난해 보낸 말도 돌려 달라고 했다. 왕건은 웃으며 돌려주었다.'),
  adapted(null, '의심에서 시작된 죽음 하나가 다시 큰 전쟁을 불렀다. 왕신의 주검은 이듬해 정월에야 고려로 돌아갔다.'),
];

export const whyEast = [
  samguk(null, '927년 가을. 신라의 임금과 신하들은 기운 나라를 일으키려고 왕건을 끌어들일 궁리를 했다. 재상 김웅렴이 왕건을 서울로 부르려 한다는 말이 견훤의 귀에 들어왔다.', { scene: 'letterDesk' }),
  adapted('choipil', '왕건이 먼저 서라벌에 들어가면 우리가 도적이 되고 저쪽이 충신이 됩니다.', {
    choices: [
      { text: '“먼저 채찍을 잡는 쪽이 이긴다.”', reply: [adapted('choipil', '군사들에게 뭐라 이를까요? 서라벌은 고을이 아니라 서울입니다.')] },
      { text: '“들어가면 되돌아 나올 길이 있겠느냐?”', reply: [adapted('choipil', '길은 있습니다. 이름은…… 모르겠습니다.')] },
    ],
  }),
  samguk(null, '『삼국사기』는 이렇게 적었다. “견훤이 스스로 나라를 훔칠 마음이 있었는데, 태조가 앞설까 두려워했다. 그래서 군사를 이끌고 서울에 들어가 못된 짓을 했다.”'),
];

export const poseokDay = [
  samguk(null, '927년 11월. 견훤이 갑자기 서라벌에 들어갔다. 그때 왕은 왕비와 궁녀, 친척들과 포석정에서 술자리를 벌이고 있었다. 적이 온 것을 보고 어쩔 줄을 몰랐다.', { scene: 'poseokGarden' }),
  samguk(null, '견훤은 군사를 풀어 크게 약탈하게 했다. 왕을 붙잡아 와 스스로 목숨을 끊게 했고, 왕궁에 들어앉아 왕비와 궁녀들에게 옮겨 적기 어려운 짓을 저질렀다. 귀한 이와 천한 이가 엎드려 살려 달라 빌었으나 벗어나지 못했다.'),
  adapted('hungyeom', '폐하, 의자왕의 분을 씻는다고 하셨습니다. 이것이…… 그것입니까?', {
    choices: [
      { text: '대답하지 않는다', reply: [adapted('hungyeom', '…….')] },
      { text: '“물러가라.”', reply: [adapted('hungyeom', '물러가겠습니다. 다친 사람들이 있는 쪽으로요.')] },
    ],
  }),
  samguk(null, '왕의 친척 동생 김부를 임금으로 세웠다. 그런 뒤 왕의 아우 효렴과 재상 영경을 사로잡고, 나라의 보물과 무기, 솜씨 좋은 장인들을 데리고 돌아갔다.'),
  adapted(null, '이날의 일은 변명할 수 없는 잘못으로 남았다. 신라 사람들의 마음은 다시는 백제로 돌아오지 않았다.'),
];

export const lionSeat = [
  yusa(null, '서라벌이 무너지던 날, 최은함이라는 사람이 석 달이 안 된 아들을 안고 중생사로 달려갔다. 오래 아이가 없어 이 절의 관음보살에게 빌어 얻은 아들이었다.', { scene: 'mercyTemple' }),
  yusa('eunham', '이웃 나라 군사가 갑자기 들이닥쳐 일이 급합니다. 갓난아이가 짐이 되어 둘 다 살기 어렵습니다. 참으로 보살님이 주신 아이라면 큰 자비로 덮어 길러 주시고, 우리 아비와 아들이 다시 만나게 해 주십시오.'),
  yusa(null, '그는 세 번 슬피 울며 부탁하고, 아이를 강보에 싸서 보살상의 자리 밑에 감추고는 자꾸 뒤돌아보며 떠났다.'),
  yusa(null, '반달이 지나 적이 물러간 뒤 찾아와 보니, 아이는 막 씻긴 듯 살결이 곱고 입에서 아직 젖 냄새가 났다. 이 아이가 뒷날 고려의 이름난 재상 최승로다.'),
  adapted(null, '이기고 돌아간 군대의 기록에는 이 아이가 나오지 않는다.'),
];

export const dongsuDusk = [
  reign(null, '공산 동수. 대장 신숭겸과 김락이 전사하고 고려의 군대가 무너졌다. 왕건은 겨우 몸만 빠져나갔다.', { scene: 'dongsuDusk' }),
  adapted('sangdal', '폐하, 왕건의 갑옷을 입은 장수를 찾았습니다. 그런데…… 왕건이 아닙니다.', {
    choices: [
      { text: '“신숭겸이로구나.”', reply: [adapted('sangdal', '예. 끝까지 자기가 임금이라고 소리쳤답니다.')] },
      { text: '“저런 부하가 내게는 몇이나 있느냐?”', reply: [adapted('sangdal', '……제가 있습니다. 하나로는 모자라십니까?')] },
    ],
  }),
  adapted(null, '신숭겸이 왕건과 옷을 바꾸어 입었다는 이야기는 『고려사』에는 없고 후대에 전한다.'),
  adapted('gyeonhwon', '크게 이겼는데 왜 이리 조용하냐. 저 임금은 도망쳐도 사람들이 문을 열어 주겠지. 나는 이겨도 문을 부수어야 한다.'),
];

export const stormAtSea = [
  samguk(null, '이 무렵 거란의 사신 사고와 마돌 등 서른다섯 사람이 백제에 왔다. 견훤은 장군 최견에게 그들을 배웅해 돌아가게 했다.', { scene: 'greatShips' }),
  adapted('choigyeon', '거란 사람들은 말 위에서는 천하무적인데 배에 오르니 다 얼굴이 파랗습니다.', {
    choices: [
      { text: '“생강을 넉넉히 실어 주어라.”', reply: [adapted('choigyeon', '벌써 두 섬 실었습니다. 제 것까지요.')] },
      { text: '“겨울 바다다. 무리하지 마라.”', reply: [adapted('choigyeon', '바람이 순하면 스무 날입니다. 봄에 뵙겠습니다.')] },
    ],
  }),
  samguk(null, '배는 바람을 만나 당나라 등주에 닿았고, 탄 사람들은 모두 죽임을 당했다.'),
  adapted(null, '최견이 그 배에 끝까지 함께 있었는지는 분명하지 않다. 이 게임에서는 그가 살아 돌아온 것으로 두었다.'),
];

export const kingsLetter = [
  samguk(null, '927년 12월. 견훤이 왕건에게 편지를 보냈다. 오월국의 사신 반상서가 두 나라가 화친하라는 왕의 글을 가져온 뒤였다.', { scene: 'letterDesk' }),
  samguk('gyeonhwon', '그대는 충고를 자세히 듣지 않고 떠도는 말만 들어 온갖 꾀로 엿보았으나, 아직 내 말머리도 보지 못했고 내 쇠털 하나 뽑지 못했소.'),
  samguk('gyeonhwon', '겨울 초에 도두 색상이 성산진 아래에서 손이 묶였고, 이달에는 좌장 김락의 뼈가 미리사 앞에 드러났소. 강하고 약함이 이와 같으니 이기고 질 것은 알 만하오.'),
  samguk('gyeonhwon', '내가 바라는 것은 평양의 누각에 활을 걸고 대동강 물을 말에게 먹이는 것이오.'),
  adapted('jonghun', '붓이 칼보다 날카롭습니다. 끝에 한 줄 보태시겠습니까?', {
    choices: [
      { text: '“토끼와 사냥개가 함께 지치면 남이 웃는다고 써라.”', reply: [adapted('jonghun', '화친하자는 말씀을 참 멀리 돌아서 하십니다.')] },
      { text: '“이만하면 됐다.”', reply: [adapted('jonghun', '예. 읽는 사람이 이를 갈 만큼은 됐습니다.')] },
    ],
  }),
];

export const kingsAnswer = [
  samguk(null, '이듬해 정월, 왕건의 답장이 왔다.', { scene: 'wansanThrone' }),
  samguk('wanggeon', '그대가 처음에는 우리를 가벼이 보고 사마귀가 수레를 막듯 덤비더니, 어려운 줄 알고는 물러나 손을 모으고 하늘을 가리켜 맹세했소. “오늘부터 길이 사이좋게 지내겠다. 이 맹세를 어기면 신이 죽일 것이다.”'),
  samguk('wanggeon', '그런데 맹세의 피가 마르기도 전에 다시 사납게 굴었소. 임금을 죽이고 궁궐을 불태우며, 신하들을 젓 담그듯 하고 백성을 짓밟았소.'),
  samguk('wanggeon', '허물을 고치지 않으면 뉘우쳐도 돌이킬 수 없을 것이오.'),
  adapted('gwanheun', '글이 길기도 합니다. 태워 버릴까요?', {
    choices: [
      { text: '“두어라. 틀린 말만 있는 것은 아니다.”', reply: [adapted('gwanheun', '……예. 함에 넣어 두겠습니다.')] },
      { text: '“답은 군사로 하겠다.”', reply: [adapted('gwanheun', '그 말씀을 기다렸습니다.')] },
    ],
  }),
  yusa(null, '『삼국유사』는 이 편지를 최치원이 지었다고 적었지만, 그렇게 보지 않는 학자가 많다.'),
];
