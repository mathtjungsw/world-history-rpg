import { adapted, record } from '../lines.js';

// 930년부터 936년까지. 『고려사』 태조세가와 열전, 『삼국사기』 견훤전, 『삼국유사』를 따른다.
const reign = (by, text, more) => record('고려사 태조세가', by, text, more);
const lives = (by, text, more) => record('고려사 열전', by, text, more);
const samguk = (by, text, more) => record('삼국사기', by, text, more);
const yusa = (by, text, more) => record('삼국유사', by, text, more);

export const hundredForts = [
  reign(null, '930년 정월. 고창에서 백제군이 무너지자 영안과 하곡, 직명, 송생 등 서른 남짓한 고을이 차례로 고려에 항복했다. 2월에는 동해 바닷가의 백열 남짓한 성이 모두 돌아섰다.', { scene: 'gochangField' }),
  adapted('jonghun', '별을 보아 두었습니다만, 말씀드리지 않겠습니다.', {
    choices: [
      { text: '“좋은 별이면 말했겠지.”', reply: [adapted('jonghun', '……예. 술사도 가끔은 구름이 끼기를 바랍니다.')] },
      { text: '“별이 아니라 서라벌 때문이다.”', reply: [adapted('jonghun', '그것은 별을 안 보아도 아는 일이지요.')] },
    ],
  }),
  adapted('gyeonhwon', '공산에서 이긴 것이 겨우 세 해 전이다. 이긴 땅은 하나도 안 남고 진 땅만 남는구나.'),
  reign(null, '이듬해 왕건이 기병 쉰 남짓만 데리고 서라벌에 갔을 때 백성들이 말했다. “지난번 견씨가 왔을 때는 승냥이와 범을 만난 듯했는데, 이번에 왕 공이 오시니 부모를 뵌 듯하다.”'),
];

export const jikdalCell = [
  lives(null, '932년 6월. 매곡 성주 공직이 고려로 갔다. 그의 두 아들과 딸은 볼모로 완산에 있었다. 견훤은 노하여 그 자식들을 가두고 모질게 벌했다. 맏아들 직달은 그 일로 죽었다.', { scene: 'wansanYard' }),
  adapted('hungyeom', '의원으로서 여쭙니다. 저 아이들이 무슨 병을 앓기에 저를 못 들어가게 하십니까?', {
    choices: [
      { text: '“아비가 나를 버렸다.”', reply: [adapted('hungyeom', '폐하의 아버님도 폐하를 떠나셨지요. 그때 누가 폐하를 가두었습니까?')] },
      { text: '문을 열어 주라 한다', reply: [adapted('hungyeom', '늦었습니다. 그래도 가 보겠습니다. 남은 아이라도요.')] },
    ],
  }),
  samguk(null, '『삼국사기』와 『고려사』가 모두 이 일을 적었다.'),
  adapted(null, '떠나는 사람을 벌할수록 떠나는 사람이 늘었다. 견훤의 곁이 비어 가고 있었다.'),
];

export const emptySeats = [
  samguk(null, '934년. 운주에서 진 날, 술사 종훈과 의자 훈겸, 용맹한 장수 상달과 최필이 고려에 항복했다. 오래 곁을 지킨 사람들이었다.', { scene: 'emptyHall' }),
  adapted('gwanheun', '웅진 북쪽의 서른 남짓한 성이 소문만 듣고 문을 열었습니다.', {
    choices: [
      { text: '“훈겸도 갔느냐?”', reply: [adapted('gwanheun', '예. 폐하의 약재를 가지런히 싸 놓고 갔습니다. 이름표까지 붙여서.')] },
      { text: '“상달의 자리는 비워 두어라.”', reply: [adapted('gwanheun', '비워 둔 자리가 너무 많아 회의를 할 수가 없습니다.')] },
    ],
  }),
  adapted('gyeonhwon', '예순여덟이다. 내가 데려온 사람보다 나를 떠난 사람이 많구나.'),
  adapted(null, '장수들의 자리를 거두라는 분부가 없었다. 시종은 저녁에도 빈자리마다 물그릇을 놓았다.'),
];

export const northWord = [
  yusa(null, '어느 날 견훤이 아들들에게 말했다.', { scene: 'emptyHall' }),
  yusa('gyeonhwon', '늙은 아비가 신라 말에 후백제를 세운 지 여러 해가 되었다. 군사는 북쪽 군대보다 갑절이나 되는데도 이롭지 못하니, 아마 하늘이 고려의 손을 빌려주는 모양이다. 북쪽 임금에게 돌아가 목숨을 보전하는 것이 어떻겠느냐.'),
  yusa(null, '아들 신검과 용검, 양검 셋이 모두 따르지 않았다.'),
  adapted('singeom', '아버지가 그 말씀을 하시면, 저희가 스무 해 동안 흘린 피는 무엇이 됩니까?', {
    choices: [
      { text: '“내 피가 더 많다.”', reply: [adapted('singeom', '그래서 더 못 하겠습니다.')] },
      { text: '“그럼 누가 이 나라를 살리겠느냐?”', reply: [adapted('singeom', '……저라고는 끝내 말씀하지 않으시는군요.')] },
    ],
  }),
  adapted(null, '『삼국유사』는 이 일을 병신년(936년) 정월이라 적었으나, 그때 견훤은 이미 고려에 있었다. 앞뒤를 맞추어 이곳에 두었다.'),
];

export const fourthSon = [
  samguk(null, '견훤은 아내가 많아 아들이 열 남짓이었다. 넷째 아들 금강은 키가 크고 꾀가 많았다. 견훤이 유난히 사랑하여 자리를 물려주려 했다.', { scene: 'seungjuNight' }),
  adapted('geumgang', '아버지, 형님들 앞에서는 저를 칭찬하지 말아 주십시오.', {
    choices: [
      { text: '“잘한 것을 잘했다고 하는데 왜?”', reply: [adapted('geumgang', '칭찬 한 번에 형님들 눈이 세 번씩 저를 봅니다.')] },
      { text: '“무섭느냐?”', reply: [adapted('geumgang', '싸움터는 무섭지 않습니다. 저녁상이 무섭습니다.')] },
    ],
  }),
  samguk(null, '신검과 양검, 용검은 이를 알고 근심했다. 양검은 강주, 용검은 무주에 나가 있었고 신검만 곁에 있었다.'),
  samguk(null, '이찬 능환이 사람을 보내 강주와 무주의 두 아들과 몰래 일을 꾸몄다.'),
];

export const morningShout = [
  yusa(null, '935년 3월 어느 날 아침. 견훤이 아직 자리에서 일어나지 않았는데 멀리 대궐 뜰에서 함성이 들렸다.', { scene: 'palaceDawn' }),
  yusa('gyeonhwon', '이것이 무슨 소리냐?'),
  yusa('singeom', '임금께서 늙으시어 나라와 군사의 일에 어두우시므로, 맏아들 신검이 아버지의 자리를 대신하게 되었습니다. 장수들이 기뻐하며 축하하는 소리입니다.'),
  adapted('singeom', '……그렇게 아뢰라고 했습니다. 저는 문밖에 서 있기만 했습니다.', {
    choices: [
      { text: '“금강은 어디 있느냐?”', reply: [adapted('singeom', '……묻지 말아 주십시오.')] },
      { text: '“네 얼굴을 보여라.”', reply: [adapted('singeom', '(끝내 문을 열지 못한다)')] },
    ],
  }),
  samguk(null, '파진찬 신덕과 영순 들이 권하여 견훤을 금산사에 가두고, 사람을 보내 금강을 죽였다. 신검이 스스로 대왕이라 일컫고 나라 안의 죄인을 풀어 주었다.'),
];

export const wansanSong = [
  yusa(null, '견훤은 금산사로 옮겨졌고, 파달 등 힘센 군사 서른 명이 지켰다. 이런 노래가 떠돌았다.', { scene: 'geumsanTemple' }),
  yusa(null, '“가엾은 완산 아이, 아비를 잃고 눈물 흘리네.”'),
  adapted('wansanBoy', '스님, 저 할아버지는 왜 부처님만 보고 계세요?', {
    choices: [
      { text: '아이에게 곶감을 준다', reply: [adapted('wansanBoy', '고맙습니다! 할아버지도 하나 드세요. 울면 배고프잖아요.')] },
      { text: '“그 노래, 다시 불러 보아라.”', reply: [adapted('wansanBoy', '가엾은 완산 아이…… 앗, 할아버지 노래예요? 저는 그냥 배운 건데.')] },
    ],
  }),
  samguk(null, '견훤은 금산사에 석 달 동안 있었다.'),
  adapted('gyeonhwon', '아비가 아들을 잃었는데, 노래에서는 아들이 아비를 잃었구나. 둘 다 맞는 말이다.'),
];

export const wineJars = [
  yusa(null, '절에는 후궁과 나이 어린 남녀 두 사람, 시중드는 고비, 내인 능예 들이 함께 갇혀 있었다. 『삼국사기』는 능예를 막내아들이라고 적었다.', { scene: 'wineCellar' }),
  adapted('gobi', '술이 잘 익었습니다. 서른 명이 마시고도 남겠습니다.', {
    choices: [
      { text: '“파달은 술이 세다. 한 독 더 담가라.”', reply: [adapted('gobi', '벌써 담갔지요. 그 사람 것은 따로 표시해 두었습니다.')] },
      { text: '“지키는 아이들이 벌을 받겠구나.”', reply: [adapted('gobi', '깨어나면 도망치라고 신발을 머리맡에 놓아두겠습니다.')] },
    ],
  }),
  adapted('gyeonhwon', '스물에 창을 베고 잤다. 예순아홉에 술독을 베고 자는 척을 하는구나.'),
];

export const southPalace = [
  samguk(null, '935년 6월. 왕건은 유금필과 만세 들을 바닷길로 보내 맞이했다. 견훤이 이르자 열 살 위라 하여 ‘상보’로 높이고 남쪽 궁궐에 머물게 했다. 자리는 모든 벼슬아치의 위였다.', { scene: 'southPalace' }),
  samguk(null, '양주를 식읍으로 주고 금과 비단, 병풍과 이부자리, 노비 마흔 명, 나라 마구간의 말 열 필을 내려 주었다.'),
  adapted('wanggeon', '상보, 먼 길을 오셨습니다. ……덕진포에서는 제가 바람을 좀 빌렸지요.', {
    choices: [
      { text: '“공산에서는 내가 그대를 놓쳤소.”', reply: [adapted('wanggeon', '예. 그날 저 대신 돌아오지 못한 사람들이 있습니다. 저는 그 이름을 날마다 부릅니다.')] },
      { text: '“쇠털 하나 못 뽑는다고 쓴 편지, 태웠소?”', reply: [adapted('wanggeon', '아껴 두었습니다. 글씨가 좋더군요.')] },
    ],
  }),
  reign(null, '먼저 항복해 와 있던 백제 사람 신강을 견훤의 시중을 드는 관리로 삼았다.'),
  adapted('gyeonhwon', '서른 해를 싸운 사람이 내 이부자리를 살핀다. 내 아들은 문도 열지 않았는데.'),
];

export const suncheonLetter = [
  samguk(null, '사위인 장군 박영규가 아내에게 몰래 말했다.', { scene: 'seungjuNight' }),
  samguk('yeonggyu', '대왕께서 마흔 해 넘게 애써 큰일을 거의 이루셨는데, 하루아침에 집안 사람의 화로 땅을 잃고 고려로 가셨소. 우리 임금을 버리고 거역한 아들을 섬긴다면 무슨 낯으로 세상의 의로운 선비를 보겠소.'),
  samguk('yeonggyuWife', '당신의 말씀이 바로 제 뜻입니다.'),
  adapted('yeonggyuWife', '아버지께 드릴 편지에는 무어라 쓸까요?', {
    choices: [
      { text: '“감이 익었다고 써요.”', reply: [adapted('yeonggyuWife', '……그것만 읽고도 우실 거예요.')] },
      { text: '“곧 뵙겠다고 써요.”', reply: [adapted('yeonggyuWife', '언제라고는 쓰지 않을게요. 그래야 하루하루 기다리시지요.')] },
    ],
  }),
  samguk(null, '936년 2월, 박영규는 왕건에게 사람을 보내 “의로운 깃발을 드시면 안에서 돕겠다”고 알렸다.'),
];

export const lastAsk = [
  samguk(null, '936년 6월. 견훤이 왕건에게 말했다.', { scene: 'southPalace' }),
  samguk('gyeonhwon', '늙은 신하가 전하께 몸을 맡긴 까닭은 전하의 위엄에 기대어 거역한 자식을 치고 싶어서였습니다. 바라건대 군사를 빌려주시어 나라를 어지럽힌 무리를 없애 주십시오. 그러면 죽어도 한이 없겠습니다.'),
  adapted('wanggeon', '상보, 저쪽에 서 있는 것은 상보의 아들들이고 상보의 나라입니다.', {
    choices: [
      { text: '“그래서 내가 가야 하오.”', reply: [adapted('wanggeon', '……알겠습니다. 말은 순한 놈으로 고르겠습니다.')] },
      { text: '잠시 말을 잇지 못한다', reply: [adapted('wanggeon', '서두르지 않으셔도 됩니다. 때를 기다리지요.')] },
    ],
  }),
  samguk(null, '왕건은 먼저 태자 무와 장군 박술희에게 보병과 기병 1만을 주어 천안부로 보냈다. 가을 9월, 삼군을 이끌고 뒤따랐다.'),
];

export const kneelingSons = [
  samguk(null, '신검이 두 아우와 능환 들 마흔 남짓과 함께 항복했다. 왕건은 능환에게 물었다. “양검 들과 몰래 꾀하여 대왕을 가두고 그 아들을 세운 것은 네 꾀다. 신하의 도리가 이래서야 되겠느냐?”', { scene: 'hwangsanCamp' }),
  samguk(null, '능환은 고개를 숙이고 말하지 못했다. 왕건은 그를 죽이게 했다.'),
  samguk(null, '신검이 왕의 자리에 앉은 것은 남의 꼬임 때문이고 스스로 돌아와 빌었다 하여 살려 주었다. 두 아우는 귀양 보냈다가 얼마 뒤 죽였다. 세 형제가 모두 죽었다는 기록도 있다.'),
  adapted('singeom', '……아버지.', {
    choices: [
      { text: '돌아앉는다', reply: [adapted('singeom', '예. 저도 그때 문을 열지 못했습니다.')] },
      { text: '“금강이 꿈에 나오더냐?”', reply: [adapted('singeom', '밤마다 나옵니다. 말은 하지 않습니다.')] },
    ],
  }),
  adapted('gyeonhwon', '이겼다는데 아무도 이긴 사람이 없구나.'),
];

export const yellowTemple = [
  samguk(null, '견훤은 근심과 번민으로 등창이 났다. 며칠 뒤 황산의 절에서 세상을 떠났다.', { scene: 'hwangsanTemple' }),
  adapted('neungye', '아버지, 창문을 열까요? 남쪽이 보입니다.', {
    choices: [
      { text: '“완산이 보이느냐?”', reply: [adapted('neungye', '산에 가려 보이지 않습니다. 하지만 저 구름은 거기서 왔을 겁니다.')] },
      { text: '“보리밭이 보이느냐?”', reply: [adapted('neungye', '가을이라 벼뿐입니다. ……예, 누렇게 잘 익었습니다.')] },
    ],
  }),
  adapted('gyeonhwon', '숲속에 아이를 뉘어 놓고…… 밭을 갈면 되는 일이었는데.'),
  yusa(null, '『삼국유사』는 9월 8일, 나이 일흔이었다고 적었다. 스스로 일어난 때부터 마흔다섯 해 만에 후백제는 사라졌다.'),
];

export const twoVerdicts = [
  samguk(null, '『삼국사기』를 쓴 김부식은 이렇게 평했다. “견훤은 신라의 백성에서 일어나 신라의 녹을 먹으면서 딴마음을 품고, 나라의 위태로움을 다행으로 여겨 서울을 침범하고 임금과 신하를 죽였으니 참으로 천하의 으뜸가는 악인이다.”', { scene: 'dryFields' }),
  samguk(null, '“궁예는 신하에게 버림받고 견훤의 화는 아들에게서 일어났다. 모두 스스로 부른 것이니 누구를 탓하겠는가.”'),
  adapted(null, '한편 그는 굶주린 사람들이 메아리처럼 호응한 장수였고, 농부의 아들로 태어나 바다 건너 나라들과 사신을 주고받은 왕이었다. 무너진 신라와 새로운 고려 사이에는 그가 연 마흔다섯 해가 있다.'),
  adapted('gyeonhwon', '벌은 벌대로 적고, 밭은 밭대로 적어라.', {
    choices: [
      { text: '서라벌의 일을 먼저 적는다', reply: [adapted('gyeonhwon', '그래. 그걸 빼면 나머지도 거짓이 된다.')] },
      { text: '줄 선 사람들에게 밥을 먹인 날을 적는다', reply: [adapted('gyeonhwon', '그날은 나도 배가 고팠지. 좋은 날이었다.')] },
    ],
  }),
  adapted(null, '견훤이 왕건과 겨룬 이야기의 반대편은 왕건 편에서 만날 수 있다.'),
];
