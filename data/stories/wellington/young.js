import { adapted, record } from '../lines.js';

// 1769년부터 1808년까지. 아일랜드의 넷째 아들, 네덜란드의 겨울, 인도의 여덟 해. 휠러의 『웰링턴 이야기』를 주로 따른다.
const H = (by, text, more) => record('휠러, 웰링턴 이야기', by, text, more);
const M = (by, text, more) => record('맥스웰, 웰링턴의 승리', by, text, more);

export const fiddler = [
  H(null, '1769년 아일랜드 더블린. 음악을 좋아하는 모닝턴 백작 집에 넷째 아들 아서가 태어났다. 나폴레옹이 태어난 바로 그해였다.', { scene: 'danganHouse' }),
  H('ladyMornington', '아서만 빼면 모두 훌륭한 재주를 타고났어요. 그 아이도 기운만 좀 더 있다면 모자라지는 않을 텐데.'),
  H(null, '아버지가 일찍 세상을 떠나자 살림이 기울었다. 이튼 학교에서도 아서는 놀이에 끼지 않고 혼자 바이올린을 켰다. 성적도 눈에 띄지 않았다.'),
  adapted('wellington', '제가 잘하는 것은 이것뿐입니다, 어머니.', {
    choices: [
      { text: '(한 곡을 끝까지 켠다)', reply: [adapted('ladyMornington', '…네 아버지가 들으셨으면 좋아하셨겠구나. 하지만 바이올린으로는 빵을 살 수 없단다.')] },
      { text: '(활을 내려놓는다)', reply: [adapted('ladyMornington', '군대에 가거라. 집안의 바보에게는 교회 아니면 군대라고들 하더라.')] },
    ],
  }),
];

export const fisticuffs = [
  H(null, '이튼의 냇가. 멱을 감던 로버트 스미스라는 아이의 머리 위로 돌멩이가 날아왔다. 던진 사람은 조용하던 아서 웨슬리였다.', { scene: 'danganHouse' }),
  H(null, '스미스가 한 번만 더 던지면 때려 주겠다고 하자, 돌이 또 날아왔다. 둘은 주먹으로 싸웠고 아서가 이겼다.'),
  H(null, '방학에 외할아버지 집에 가서는 휴스라는 젊은 대장장이와 또 싸웠다. 이번에는 졌다.'),
  adapted('smithHughes', '도련님, 넘어질 때 눈을 안 감으시네요. 그런 사람은 처음 봅니다.', {
    choices: [
      { text: '“한 번 더 하자.”', reply: [adapted('smithHughes', '내일요. 오늘은 말발굽을 열두 개나 박아야 합니다.')] },
      { text: '“손 좀 잡아 줘.”', reply: [adapted('smithHughes', '그럼요. 진 사람을 일으켜 주는 것까지가 싸움이죠.')] },
    ],
  }),
  H(null, '늙은 휴스는 평생 이 이야기를 자랑했다. 자기는 나폴레옹을 이긴 사람을 이긴 사람이라고.'),
];

export const angers = [
  H(null, '1786년, 프랑스 앙제의 승마 학교. 어머니가 아서를 이곳에 보냈다. 나중에 평생 싸울 나라에서 말타기와 칼과 예절을 배운 것이다.', { scene: 'angersYard' }),
  H(null, '브리엔의 나폴레옹이 병서에 파묻혀 있던 것과 달리, 아서는 이웃 성의 공작들과 잘 어울렸다. 프랑스 말도 이때 익혔다.'),
  adapted('pignerol', '등을 펴게. 말은 자네가 무서워하는 것을 자네보다 먼저 안다네.', {
    choices: [
      { text: '“말이 저를 믿지 않습니다.”', reply: [adapted('pignerol', '믿음은 고삐로 당기는 게 아니야. 날마다 같은 시간에 나타나는 것이지.')] },
      { text: '“프랑스 기병은 왜 셉니까?”', reply: [adapted('pignerol', '한 번에 모두 달리기 때문이야. 약한 까닭도 그것이고. 멈출 줄을 모르거든.')] },
    ],
  }),
  adapted(null, '세 해 뒤 혁명이 일어났고, 피뇨롤 후작의 학교는 문을 닫았다.'),
];

export const soldierWeight = [
  H(null, '1787년 3월, 열일곱 살의 아서는 73연대 소위가 되었다. 군복을 입자마자 그는 이상한 일을 벌였다.', { scene: 'dublinCastle' }),
  H(null, '병사 한 사람을 데려다 저울에 올린 것이다. 한 번은 맨몸으로, 한 번은 총과 탄약과 배낭을 모두 지운 채로.'),
  H('wellington', '한 사람의 힘이 얼마이고 지는 짐은 얼마이며 해야 할 일은 얼마인지, 자로 재어 알고 싶었습니다.'),
  adapted('oldSergeant', '스무 해를 져 왔지만 무게를 물어본 장교는 처음입니다, 소위님.', {
    choices: [
      { text: '“무엇이 가장 무겁던가?”', reply: [adapted('oldSergeant', '젖은 외투입니다. 그리고 빈 밥주머니요. 빈 것이 더 무겁지요.')] },
      { text: '“장교가 모르면 누가 알겠나.”', reply: [adapted('oldSergeant', '…그 말씀, 잊지 말아 주십시오. 잊으시는 분이 많았습니다.')] },
    ],
  }),
  adapted(null, '병사가 짐을 다시 둘러멨다. 가죽끈 하나가 꼬인 채로 어깨를 파고들었다.'),
];

export const kittyRefused = [
  H(null, '더블린 성의 무도회. 아서는 총독의 부관이자 아일랜드 의회의 젊은 의원이었다. 그리고 롱퍼드 남작의 딸 캐서린 패크넘을 좋아했다.', { scene: 'dublinCastle' }),
  H(null, '남작 집안은 돈이 없다는 까닭으로 두 사람의 결혼을 받아들이지 않았다.'),
  adapted('kitty', '기다릴게요. 얼마나 걸려도요.', {
    choices: [
      { text: '“내 마음은 바뀌지 않을 거요.”', reply: [adapted('kitty', '그 말, 편지로도 써 주세요. 사람은 제 말보다 제 글씨를 더 믿으니까.')] },
      { text: '“기다리지 마시오.”', reply: [adapted('kitty', '…그건 제가 정해요.')] },
    ],
  }),
  H('wellington', '나도 한때 바이올린을 켰습니다. 그런데 바이올린과 군인 노릇은 서로 맞지 않더군요. 그래서 그만두었습니다.'),
  adapted(null, '그는 노름과 악기를 끊고 연대의 장부와 병서를 폈다. 스물네 살에 33연대의 중령이 되었다.'),
];

export const carmagnole = [
  H(null, '1794년 겨울, 네덜란드 바알강. 강 하나를 사이에 두고 두 군대가 마주 보고 있었다.', { scene: 'frozenRiver' }),
  H(null, '웰즐리의 군사는 밤마다 두 번씩 깨어 일어났다. 낮이면 강 건너 프랑스 군사들이 우리를 놀리려고 카르마뇰 춤을 추었다.'),
  H(null, '총사령부에서는 저녁을 먹던 높은 사람이 급한 편지를 받고 “내일 아침까지 두라”고 했다. 본부에서 여기까지 와 본 장군은 한 사람뿐이었다.'),
  adapted('sherbrooke', '저쪽은 누더기를 걸치고도 신이 났군요. 우리는 군복이 멀쩡한데 왜 이 모양입니까?', {
    choices: [
      { text: '“저들에게는 싸울 까닭이 있네.”', reply: [adapted('sherbrooke', '그럼 우리에게도 하나 만들어 주십시오. 저 춤을 그만 보는 것이라도 좋습니다.')] },
      { text: '“아무도 책임지지 않아서라네.”', reply: [adapted('sherbrooke', '…누가 들으면 큰일 납니다, 중령님. 저는 못 들은 걸로 하지요.')] },
    ],
  }),
  H('wellington', '하지 말아야 할 일이 무엇인지 배웠습니다. 그것도 늘 쓸모가 있는 법이지요.'),
];

export const voyageIndia = [
  H(null, '1797년 2월, 스물일곱 살의 대령이 캘커타에 내렸다. 이듬해에는 큰형 리처드가 인도 총독으로 왔다.', { scene: 'indiaPort' }),
  adapted(null, '배의 궤짝에는 옷보다 책이 많았다. 인도의 역사, 지도, 말 문법, 카이사르의 전기. 아서는 여덟 달 동안 그것을 차례로 읽었다.'),
  adapted('richardW', '마이소르의 티푸 술탄이 프랑스와 손을 잡았다. 군대는 얼마면 되겠느냐?', {
    choices: [
      { text: '“군대보다 소가 먼저입니다.”', reply: [adapted('richardW', '소라고?'), adapted('wellington', '쌀을 끌 소가 없으면 만 명은 사흘 만에 삼천 명이 됩니다, 형님.')] },
      { text: '“싸우지 않을 길을 먼저 찾지요.”', reply: [adapted('richardW', '네가 그렇게 말할 줄은 몰랐다. 좋다, 편지를 보내 보자. 준비는 하고.')] },
    ],
  }),
  H(null, '티푸의 깃발에는 호랑이 줄무늬가 그려져 있었다.'),
];

export const tigers = [
  M(null, '1799년 5월 5일 아침의 세링가파탐. 밤새 온 도시가 털렸다. 정오가 되기 전에 웰즐리가 도시를 맡으라는 명령을 받고 들어왔다.', { scene: 'tigerPalace' }),
  H(null, '그는 약탈하는 자를 매로 다스리고 몇 사람을 목매달아, 하루 만에 가게 문을 다시 열게 했다. 티푸의 가족을 지키고, 술탄은 아버지 곁에 예를 갖추어 묻혔다.'),
  H(null, '궁궐 뜰에는 뜻밖의 문제가 있었다. 굶주린 호랑이들이었다. 먹이를 주는 사람이 없으니 우리를 부수고 나올 참이었다.'),
  adapted('purneah', '저는 술탄의 재상이었습니다. 이제 저를 어떻게 하시렵니까?', {
    choices: [
      { text: '“하던 일을 계속해 주시오.”', reply: [adapted('purneah', '…정복한 사람에게 들을 줄은 몰랐던 말이군요. 그럼 먼저 저수지부터 고치겠습니다.')] },
      { text: '“호랑이는 무엇을 먹소?”', reply: [adapted('purneah', '하루에 양 한 마리입니다. 사람을 다스리는 것보다 싸게 먹히지요.')] },
    ],
  }),
  adapted(null, '성문을 뚫은 베어드는 성을 다른 사람에게 넘겨주게 되어 몹시 화를 냈다. 형이 총독이라 덕을 본다는 말이 평생 따라다녔다.'),
];

export const salabat = [
  adapted(null, '코나굴의 싸움이 끝난 저녁. 둔디아의 짐수레에서 네 살쯤 된 사내아이가 나왔다. “두 세계의 왕”의 아들이었다.', { scene: 'indiaCamp' }),
  adapted('wellington', '이름이 무엇이냐?'),
  adapted(null, '아이는 대답 대신 웰즐리의 칼집에 달린 술을 꼭 쥐었다.', {
    choices: [
      { text: '(아이를 말에 태운다)', reply: [adapted('stevensonJ', '적장의 아들입니다, 대령님.'), adapted('wellington', '네 살짜리에게 적이 어디 있나.')] },
      { text: '(먹을 것을 찾아 준다)', reply: [adapted('stevensonJ', '그 비스킷은 군사들도 못 씹는 것인데요.'), adapted('wellington', '…우유에 적셔 주게.')] },
    ],
  }),
  adapted(null, '웰즐리는 살라바트 칸이라는 이 아이를 맡아 길렀고, 인도를 떠날 때 자랄 때까지 쓸 돈을 남겨 두었다고 전한다.'),
];

export const assayeNight = [
  H(null, '아사예의 밤. 팔천 가운데 천오백이 넘게 쓰러졌다. 대포 백 문이 넘게 버려져 있었고, 웰즐리가 타던 말 두 필도 그날 죽었다.', { scene: 'battleNight' }),
  adapted(null, '그는 막사에 들어가지 못하고 머리를 무릎 사이에 묻은 채 땅바닥에 앉아 있었다.'),
  adapted('campbellC', '장군님, 이겼습니다. 이렇게 크게 이긴 싸움은 인도에서 처음입니다.', {
    choices: [
      { text: '“맥스웰은 어디 있나?”', reply: [adapted('campbellC', '…돌격 끝에서 찾았습니다. 자기 연대보다 앞에 있었습니다.')] },
      { text: '“다친 사람부터 옮기게.”', reply: [adapted('campbellC', '횃불을 모두 내보냈습니다. 74연대는 아침까지 걸릴 것 같습니다.')] },
    ],
  }),
  adapted(null, '뒷날 가장 잘한 싸움이 무엇이냐는 물음에, 늙은 공작은 워털루라 하지 않고 한마디만 했다. “아사예.”'),
];

export const farewellIndia = [
  H(null, '1805년 3월. 여덟 해 만에 웰즐리가 인도를 떠났다. 자주 앓았고, 총사령부에서 제 공을 알아주지 않는다고 여겼다.', { scene: 'indiaPort' }),
  adapted('purneah', '세링가파탐의 사람들이 편지를 썼습니다. “재판이 공평했고, 군사가 우리 밭을 밟지 않았다.” 이름을 다 적으니 종이가 모자랐습니다.', {
    choices: [
      { text: '“나도 여러분에게 배웠소.”', reply: [adapted('purneah', '무엇을 배우셨습니까?'), adapted('wellington', '약속을 지키면 군대가 덜 든다는 것.')] },
      { text: '(편지를 접어 품에 넣는다)', reply: [adapted('purneah', '훈장보다 가벼운 것을 가장 깊이 넣으시는군요.')] },
    ],
  }),
  adapted(null, '배는 돌아가는 길에 세인트헬레나라는 작은 섬에 들렀다. 그가 묵은 집 이름은 브라이어스. 열 해 뒤 다른 사람이 갇혀 지내게 될 바로 그 집이었다.'),
];

export const nelsonMeets = [
  adapted(null, '1805년 9월, 런던의 식민지부. 작은 대기실에서 웰즐리는 외팔에 한쪽 눈을 잃은 사람과 마주 앉았다. 누구인지는 금방 알 수 있었다.', { scene: 'londonOffice' }),
  adapted('nelson', '나는 그날 도트 아래에서 신호를 보고도 못 본 척했소! 이 눈으로 말이오, 이 안 보이는 눈으로!', {
    choices: [
      { text: '(가만히 듣는다)', reply: [adapted(null, '넬슨은 문득 말을 멈추고 상대를 살피더니 잠깐 방을 나갔다. 이 사람이 누구인지 물으러 간 것이다.')] },
      { text: '“저는 인도에서 왔습니다.”', reply: [adapted(null, '넬슨의 눈빛이 달라졌다. “아사예의 장군이로군.” 그는 자리를 고쳐 앉았다.')] },
    ],
  }),
  adapted('nelson', '이제 제대로 이야기합시다. 나라가 어디로 가고 있다고 보시오?'),
  adapted('wellington', '돌아온 넬슨 경은 전혀 다른 사람이었습니다. 이보다 재미있는 이야기를 나눈 적이 없습니다.'),
  adapted(null, '두 사람은 다시 만나지 못했다. 한 달 남짓 뒤, 넬슨은 트라팔가르에서 쓰러졌다.'),
];

export const lateWedding = [
  H(null, '1806년 4월, 더블린. 돈이 없다고 거절당한 지 열 해가 넘어, 웰즐리가 캐서린 패크넘과 결혼했다.', { scene: 'dublinCastle' }),
  adapted(null, '인도에 가 있는 동안 두 사람은 거의 편지를 주고받지 않았다. 캐서린은 앓아서 얼굴이 많이 달라졌다고 미리 알려 왔다. 그래도 그는 약속을 지키겠다고 했다.'),
  adapted('kitty', '저는 많이 변했어요. 지금이라도 물러도 좋아요.', {
    choices: [
      { text: '“약속은 약속이오.”', reply: [adapted('kitty', '…그 말이 기쁘면서도 조금 무섭네요.')] },
      { text: '“나도 많이 변했소.”', reply: [adapted('kitty', '그러네요. 손에 바이올린 굳은살이 없어졌어요.')] },
    ],
  }),
  adapted(null, '약속은 지켰지만 행복한 결혼은 아니었다. 그래도 캐서린의 어린 동생 네드는 평생 그의 곁에서 싸웠다. 살라망카의 패크넘이다.'),
];

export const sailing1808 = [
  H(null, '1808년 6월, 런던 할리 거리. 에스파냐와 포르투갈이 나폴레옹에게 맞서 일어났고, 웰즐리가 군대를 이끌고 가게 되었다.', { scene: 'londonOffice' }),
  adapted('castlereagh', '창밖만 보고 있군. 무슨 생각을 하나?'),
  adapted('wellington', '프랑스군을 생각하고 있었습니다. 플랑드르 뒤로는 만나 보지 못했지요. 그때도 셌는데, 보나파르트가 열 해를 더 가르쳤을 테니까요.', {
    choices: [
      { text: '“저들은 저를 이길지도 모릅니다.”', reply: [adapted('castlereagh', '이길지도?'), adapted('wellington', '하지만 저를 앞지르지는 못할 겁니다.')] },
      { text: '“다들 싸우기 전에 겁부터 먹습니다.”', reply: [adapted('castlereagh', '자네는?'), adapted('wellington', '저는 아니라고 생각합니다. 저들의 방식을 알고 있으니까요.')] },
    ],
  }),
  H(null, '7월 12일, 구천 명을 실은 배들이 코크를 떠났다.'),
];
