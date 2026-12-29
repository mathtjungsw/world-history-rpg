import { adapted, record } from '../lines.js';

// 1429년 5월부터 1430년 5월까지
const trial = (by, text, more) => record('재판 기록', by, text, more);
const witness = (by, text, more) => record('복권 재판 증언', by, text, more);
const life = (by, text, more) => record('잔 다르크의 생애', by, text, more);

export const lochesDoor = [
  witness(null, '오를레앙을 구한 잔은 로슈성으로 갔다. 샤를은 신하들과 문을 닫고 끝없는 회의를 하고 있었다. 잔이 문을 두드렸다.', { scene: 'lochesRoom' }),
  witness('jeanne', '고귀한 왕세자님, 이렇게 긴 회의는 그만하시고 어서 랭스로 가서 왕관을 받으세요!'),
  witness('harcourt', '그 목소리가 그대에게 그렇게 말하던가?'),
  witness('jeanne', '네. 어서 가라고 재촉해요.'),
  adapted('charles7', '잔, 사람들이 듣는 데서 그 목소리 이야기를 해 줄 수 있겠느냐?', {
    choices: [
      { text: '얼굴이 붉어진다', reply: [adapted('charles7', '싫으면 하지 않아도 된다.')] },
      { text: '“네, 기꺼이요.”', reply: [adapted('charles7', '모두 조용히 하시오. 듣겠소.')] },
    ],
  }),
  witness('jeanne', '사람들이 제 말을 믿지 않아 속이 상하면 혼자 가서 기도해요. 그러면 들려요. “하느님의 딸아, 가라, 가라, 가라. 내가 도우마. 가라.” 그 소리를 들으면 정말 기뻐요. 늘 그랬으면 좋겠어요.'),
  witness('dunois', '그 말을 하면서 잔은 하늘을 올려다보았소. 이상할 만큼 기쁜 얼굴이었소.'),
];

export const wifePromise = [
  witness(null, '랭스로 가려면 먼저 루아르강의 도시들을 되찾아야 했다. 군대는 알랑송 공작이 맡았다. 공작 부인은 갓 풀려난 남편을 또 전쟁터로 보내기 싫었다.', { scene: 'chinonMeadow' }),
  witness('jeanne', '부인, 걱정 마세요. 성한 몸으로 돌려보내 드릴게요. 지금보다 더 나은 모습으로요.'),
  adapted('alencon', '그런 약속을 함부로 해도 되오?', {
    choices: [
      { text: '“제 말만 들으시면요.”', reply: [adapted('alencon', '알겠소. 비키라면 비키지.')] },
      { text: '“욕만 안 하시면요.”', reply: [adapted('alencon', '그게 더 어렵군. 노력은 해 보겠소.')] },
    ],
  }),
  witness('alencon', '내가 욕을 하면 잔은 몹시 화를 냈소. 그래서 그가 보이면 나는 입을 다물었소.'),
  life(null, '잔은 갑옷을 입고 작은 도끼를 들었다. 큰 검은 말이 날뛰어 탈 수 없자 길가의 십자가 앞으로 데려가게 했다. 말은 묶인 듯 얌전해졌다.'),
];

export const talbotAnswer = [
  witness(null, '파테의 저녁. 이름만 들어도 아이들이 울음을 그친다던 탤벗이 붙잡혀 왔다. 알랑송과 리슈몽, 잔이 함께 있었다.', { scene: 'patayEvening' }),
  witness('alencon', '아침까지만 해도 이렇게 될 줄은 몰랐겠지요.'),
  witness('talbot', '전쟁의 운이오.'),
  adapted('talbot', '네가 그 처녀냐. 생각보다 작구나.', {
    choices: [
      { text: '“장군님도요.”', reply: [adapted('talbot', '허! 진 것도 분한데, 웃게까지 만드는군.')] },
      { text: '“집에 돌아가고 싶지 않으세요?”', reply: [adapted('talbot', '...서른 해를 싸움터에서 살았다. 집이 어떻게 생겼는지도 가물가물하다.')] },
    ],
  }),
  life(null, '두 달 전만 해도 잉글랜드 군 이백 명이 프랑스 군 천 명을 쫓았다. 이제 파리까지 길이 비었다. 그러나 잔은 파리가 아니라 랭스로 가자고 했다.'),
  witness('dunois', '왕족과 장수들은 노르망디로 가자고 했소. 잔만이 랭스를 말했소. 왕관을 쓰고 나면 적의 힘은 줄어들 뿐이라고.'),
];

export const holyWater = [
  life(null, '7월, 군대는 적의 땅 한가운데로 들어갔다. 트루아는 아홉 해 전 샤를에게서 나라를 빼앗는 조약을 맺은 도시였다. 성문은 닫혀 있었다.', { scene: 'troyesField' }),
  trial(null, '도시에서 리샤르라는 수사를 보냈다. 잔이 하느님에게서 온 사람인지 알아보려는 것이었다. 수사는 멀리서부터 십자를 긋고 성수를 뿌리며 다가왔다.'),
  trial('jeanne', '겁내지 말고 오세요. 날아가지 않을 테니까요!'),
  adapted('friarRichard', '저, 정말 사람이오?', {
    choices: [
      { text: '손을 내민다', reply: [adapted('friarRichard', '따뜻하군. 귀신의 손은 차다고 들었는데.')] },
      { text: '성수를 더 뿌려 달라고 한다', reply: [adapted('friarRichard', '더 뿌리라고? 이런 마녀는 처음 보오.')] },
    ],
  }),
  life(null, '수사는 겨울 설교에서 콩을 많이 심으라고 했다. “오실 분이 곧 오신다”는 뜻이었다. 굶주린 군대가 그 콩을 먹었다.'),
];

export const reimsCrown = [
  life(null, '1429년 7월 17일, 랭스 대성당. 아침 아홉 시부터 오후 두 시까지 의식이 이어졌다. 샤를은 거룩한 기름을 바르고 왕관을 썼다. 잔은 깃발을 들고 그 곁에 섰다.', { scene: 'reimsCathedral' }),
  life('jeanne', '고귀한 임금님, 이제 하느님의 뜻이 이루어졌어요.'),
  trial(null, '뒷날 재판관이 물었다. 왜 다른 장수들의 깃발이 아니라 네 깃발만 대성당에 들어갔느냐고.'),
  trial('jeanne', '그 깃발은 힘든 일을 함께했으니, 영광도 함께하는 것이 옳아요.'),
  adapted('charles7', '잔, 무엇을 바라느냐? 무엇이든 말해 보아라.', {
    choices: [
      { text: '마을의 세금을 말한다', reply: [adapted('charles7', '세금? 성이나 땅이 아니라?')] },
      { text: '파리를 말한다', reply: [adapted('charles7', '...오늘은 그 이야기는 하지 말자.')] },
    ],
  }),
  life(null, '왕은 동레미와 이웃 마을 그뢰의 세금을 없애 주었다. 성도 땅도 청하지 않은 잔이 고향에 남긴 선물이었다.'),
];

export const fatherRides = [
  life(null, '랭스의 여관에 아버지가 와 있었다. 고향에서 온 이들과 락사르도 대관식을 보았다. 숙박비는 도시가 내주었다.', { scene: 'reimsInn' }),
  adapted('jacquesArc', '...갑옷이 무겁지는 않으냐?', {
    choices: [
      { text: '“쇠스랑보다는 무거워요.”', reply: [adapted('jacquesArc', '허허. 그래, 쇠스랑이 그립거든 언제든 오너라.')] },
      { text: '“아버지, 말도 없이 떠나서 죄송해요.”', reply: [adapted('jacquesArc', '꿈에서 본 그대로더라. 다만 꿈에서는 네가 웃고 있지 않았다.')] },
    ],
  }),
  life(null, '도시는 아버지가 타고 갈 말도 한 필 주었다.'),
  witness(null, '랭스로 가던 길의 샬롱에서는 고향 사람 제라르댕을 만났다. 무섭지 않냐고 묻자 잔이 대답했다.'),
  witness('jeanne', '아무것도 무섭지 않아요. 배신만 빼고요.'),
];

export const sheepWish = [
  witness(null, '왕이 지나는 마을마다 사람들이 달려 나와 “노엘!” 하고 외쳤다. 크레피로 가는 길에 잔은 대주교와 뒤누아 사이에서 말을 타고 있었다.', { scene: 'crepyRoad' }),
  witness('jeanne', '참 착한 사람들이에요. 이렇게 기뻐하는 이들은 처음 보았어요. 제가 죽으면 이 땅에 묻히고 싶어요.'),
  witness('regnault', '잔, 어디서 죽으리라 생각하오?'),
  witness('jeanne', '하느님이 좋다고 하시는 곳에서요. 언제 어디서일지는 저도 몰라요.'),
  adapted('dunois', '전쟁이 끝나면 무엇을 하고 싶소?', {
    choices: [
      { text: '들판의 양 떼를 본다', reply: [adapted('dunois', '그렇군. 말하지 않아도 알겠소.')] },
      { text: '“늦잠을 자고 싶어요.”', reply: [adapted('dunois', '하하, 그건 나도 그렇소.')] },
    ],
  }),
  witness('jeanne', '갑옷을 벗고 돌아가 아버지 어머니를 모시고 싶어요. 여동생이랑 오빠들과 양을 치면서요. 저를 보면 얼마나 좋아할까요!'),
];

export const armorGift = [
  life(null, '파리에서 물러난 이튿날, 잔은 다시 치러 가려고 했다. 그런데 왕의 명령이 왔다. 강 위에 놓은 다리도 밤사이 왕이 헐게 했다.', { scene: 'saintDenis' }),
  adapted('alencon', '이제 어쩔 셈이오?', {
    choices: [
      { text: '“여기 남을래요.”', reply: [adapted('alencon', '나도 그러고 싶소. 하지만 왕이 가자고 하시는군.')] },
      { text: '말없이 갑옷 끈을 푼다', reply: [adapted('alencon', '...도와주겠소. 그쪽 매듭은 혼자 못 풀지.')] },
    ],
  }),
  trial('jeanne', '생드니에 갑옷과, 파리 앞에서 얻은 칼을 바쳤어요. 다친 군인들이 하는 대로 감사드리는 뜻이었어요.'),
  trial('jeanne', '목소리는 생드니에 남으라고 했어요. 하지만 장수들이 저를 억지로 데려갔어요. 다치지 않았다면 떠나지 않았을 거예요.'),
  life(null, '9월 21일, 지앵에서 군대가 흩어졌다. 알랑송은 노르망디로 함께 가자고 왕에게 청했지만 허락받지 못했다. 두 사람은 다시 만나지 못했다.'),
];

export const beadsLaugh = [
  witness(null, '그해 가을 잔은 부르주의 마르그리트 부인 집에서 세 주를 지냈다. 부인네들이 묵주를 들고 와 만져 달라고 했다.', { scene: 'bourgesHouse' }),
  witness('jeanne', '부인이 직접 만지세요! 부인 손이나 제 손이나 똑같이 좋아요.'),
  witness('marguerite', '싸움터가 무섭지 않은 건 죽지 않을 줄 알아서지요?'),
  witness('jeanne', '아니요. 저도 다른 군인들과 똑같이 몰라요.'),
  adapted('marguerite', '주사위 놀이라도 하실래요? 심심하실 텐데.', {
    choices: [
      { text: '고개를 젓는다', reply: [adapted('marguerite', '아이고, 그 표정! 주사위를 적군 보듯 하시네.')] },
      { text: '“실을 주세요. 실은 잘 자아요.”', reply: [adapted('marguerite', '어머나, 정말이네. 나보다 고르게 뽑으시는군요.')] },
    ],
  }),
  witness('marguerite', '가난한 사람에게는 있는 대로 다 주었어요. 자기는 그들을 달래러 왔다고 했어요. 싸움 말고는 아무것도 모르는 순한 아이였어요.'),
];

export const whiteLady = [
  trial(null, '라로셸의 카트린이라는 여인이 밤마다 금빛 옷의 흰 여인을 본다고 했다. 그 여인이 숨은 보물을 찾아 군대에 돈을 대 주리라는 것이었다.', { scene: 'candleRoom' }),
  trial('jeanne', '그 흰 여인은 밤마다 오나요? 그럼 저도 옆에서 볼게요.'),
  trial('jeanne', '한밤중까지 지켰는데 아무것도 안 보여서 잠이 들었어요. 아침에 물으니 제가 자는 사이에 왔다 갔대요.'),
  adapted('laRochelle', '깨웠는데도 안 일어나시던걸요!', {
    choices: [
      { text: '“그럼 오늘은 낮잠을 자 둘게요.”', reply: [adapted('laRochelle', '...네? 오늘 밤에도 보시게요?')] },
      { text: '“저를 깨우기가 어렵긴 해요.”', reply: [adapted('laRochelle', '그렇지요? 정말 깊이 주무시더라고요.')] },
    ],
  }),
  trial('jeanne', '낮에 자 두고 밤새 지켜보며 자꾸 물었어요. “안 와요?” “곧 와요.” 끝내 아무도 안 왔어요. 남편에게 돌아가 집안일 하고 아이들을 돌보라고 했어요.'),
  trial('jeanne', '그이는 부르고뉴 공작을 만나 평화를 맺겠다고 했어요. 저는 창끝이 아니고는 평화가 없을 것 같다고 했어요.'),
];

export const lagnyBaby = [
  trial(null, '라니의 성당에 태어난 지 사흘 된 아기가 놓여 있었다. 숨을 쉬지 않았다. 마을 처녀들이 모여 기도하며 잔을 불렀다.', { scene: 'lagnyChurch' }),
  trial('jeanne', '저도 다른 아이들과 함께 무릎을 꿇고 빌었어요.'),
  trial('jeanne', '아기 얼굴은 제 겉옷처럼 까맸어요. 그런데 세 번 하품을 하더니 빛깔이 돌아왔어요. 곧 세례를 받고, 그러고는 숨을 거두어 축복받은 땅에 묻혔어요.'),
  trial(null, '사람들은 잔이 기적을 일으켰다고 말하지 않더냐고 재판관이 물었다.'),
  trial('jeanne', '그런 건 물어보지 않았어요.'),
  adapted('pasquerel', '잔, 바람이 찹니다. 이만 들어가시지요.', {
    choices: [
      { text: '초에 불을 하나 더 켠다', reply: [adapted('pasquerel', '...작은 불이지만 밝군요.')] },
      { text: '아기 어머니의 손을 잡는다', reply: [adapted(null, '아무도 말하지 않았다. 처녀들이 하나둘 다가와 손을 포갰다.')] },
    ],
  }),
  adapted(null, '잔은 어머니 품에서 빈 세례 그릇으로 떨어진 물방울 하나를 바라보았다.'),
];
