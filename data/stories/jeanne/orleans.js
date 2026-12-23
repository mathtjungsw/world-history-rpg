import { adapted, record } from '../lines.js';

// 1424년부터 1429년 5월까지
const trial = (by, text, more) => record('재판 기록', by, text, more);
const witness = (by, text, more) => record('복권 재판 증언', by, text, more);
const life = (by, text, more) => record('잔 다르크의 생애', by, text, more);

export const gardenVoice = [
  trial(null, '프랑스와 로렌의 경계에 동레미라는 작은 마을이 있었다. 열세 살 난 농부의 딸 잔은 여름 한낮 아버지의 뜰에 있었다. 뒷날 재판에서 그는 이렇게 말했다.', { scene: 'domremyGarden' }),
  trial('jeanne', '오른쪽, 성당 쪽에서 목소리가 들렸어요. 큰 빛이 함께 왔어요. 처음에는 몹시 무서웠어요.'),
  trial('jeanne', '착하게 살고 성당에 자주 가라고 했어요. 그리고 언젠가 프랑스로 가야 한다고 했어요. 저는 말을 탈 줄도, 싸울 줄도 모르는 가난한 아이라고 대답했어요.'),
  adapted(null, '뜰에는 매미 소리뿐이었다. 물동이는 아직 반쯤 비어 있었다.', {
    choices: [
      { text: '성당 쪽을 다시 본다', reply: [adapted(null, '종탑 위로 구름 하나가 지나갔다. 종은 아직 울릴 때가 아니었다.')] },
      { text: '아무 일 없던 듯 물을 긷는다', reply: [adapted('isabelle', '잔, 얼굴이 왜 그러니? 햇볕을 너무 쬔 모양이구나.')] },
    ],
  }),
  trial('jeanne', '실 잣기와 바느질이라면 루앙의 어떤 부인에게도 지지 않아요. 어머니께 배웠어요.'),
];

export const fairyTree = [
  witness(null, '마을 곁에 오래된 너도밤나무가 있었다. 옛날에는 요정들이 와서 춤을 추었다고 했다. 봄이면 아이들이 빵을 싸 들고 가 놀고, 가시나무 샘에서 물을 마시고 돌아왔다.', { scene: 'fairyTree' }),
  witness('hauviette', '우리는 어려서부터 함께 놀았어요. 잔은 착하고 수수한 아이였어요. 성당에 너무 자주 간다고 놀리면 부끄러워했어요.'),
  adapted('hauviette', '잔, 나무에 화환을 걸고 빌면 소원이 이루어진대. 너는 뭘 빌래?', {
    choices: [
      { text: '“비밀이야.”', reply: [adapted('hauviette', '치, 너는 요즘 비밀이 많아졌어.')] },
      { text: '“전쟁이 끝나는 것.”', reply: [adapted('hauviette', '그런 큰 소원은 나무가 무거워서 못 들어줘.')] },
    ],
  }),
  trial('jeanne', '저도 다른 아이들과 화환을 만들었어요. 하지만 요정은 본 적이 없어요.'),
  witness('hauviette', '떠난 줄도 몰랐어요. 나중에 듣고 많이 울었어요. 정말 좋아하는 친구였거든요.'),
];

export const cattleRoad = [
  trial(null, '1428년 여름, 부르고뉴 편 군사들이 온다는 소문이 돌았다. 마을 사람들은 소와 양을 몰고 뇌샤토로 피했다.', { scene: 'burnedVillage' }),
  trial('jeanne', '부르고뉴 군사가 무서워 아버지 집을 떠났어요. 뇌샤토의 라루스라는 아주머니 집에서 보름쯤 집안일을 도우며 지냈어요.'),
  adapted('jacquesArc', '소는 다 있느냐? 한 마리라도 두고 가면 내년에 밭을 못 간다.', {
    choices: [
      { text: '뒤처진 송아지를 안는다', reply: [adapted('jacquesArc', '허, 힘도 세구나. 어서 가자. 뒤는 보지 마라.')] },
      { text: '마을 쪽을 돌아본다', reply: [adapted('jacquesArc', '보지 말라니까. 집은 다시 지으면 된다.')] },
    ],
  }),
  life(null, '돌아와 보니 마을과 성당이 불타 있었다. 그해 가을, 잉글랜드 군이 오를레앙을 에워쌌다는 소식이 왔다.'),
  trial('jeanne', '아버지는 제가 군인들과 함께 떠나는 꿈을 꾸셨대요. 그 꿈이 정말이 될 것 같으면 오빠들더러 저를 강에 던지라고 하셨어요. 그만큼 저를 아끼셨어요.'),
];

export const redDress = [
  witness(null, '잔은 친척 락사르를 따라 보쿨뢰르로 갔다. 성을 맡은 보드리쿠르는 말을 듣지도 않았다. 뺨이나 몇 대 때려 아버지에게 돌려보내라고 했다.', { scene: 'vaucouleursGate' }),
  witness('metz', '낡은 붉은 옷을 입은 아이였소. 내가 물었지. 여기서 무얼 하느냐, 임금은 쫓겨나고 우리는 잉글랜드 사람이 되는 것이냐고.'),
  witness('jeanne', '사순절이 반도 지나기 전에 임금께 가야 해요. 다리가 무릎까지 닳더라도요. 차라리 가난한 어머니 곁에서 실을 잣고 싶어요. 이건 제 일이 아니니까요. 하지만 가야 해요.'),
  witness('metz', '언제 떠나고 싶소?'),
  witness('jeanne', '내일보다는 오늘, 모레보다는 내일요.'),
  adapted('metz', '그 옷으로는 말을 탈 수 없을 텐데.', {
    choices: [
      { text: '“남자 옷을 빌려주세요.”', reply: [adapted('metz', '내 종자의 옷이 맞을 거요. 좀 크겠지만.')] },
      { text: '“걸어서라도 가요.”', reply: [adapted('metz', '하하, 그 고집이면 임금님도 못 당하시겠군. 말을 구해 보겠소.')] },
    ],
  }),
  witness(null, '마을 사람들이 돈을 모아 옷과 말을 사 주었다. 말값은 십몇 프랑이었다.'),
];

export const letCome = [
  trial(null, '떠나는 날, 보드리쿠르는 함께 가는 이들에게 잔을 무사히 데려다주겠다고 맹세하게 했다. 그리고 칼 한 자루를 주었다.', { scene: 'vaucouleursGate' }),
  trial('baudricourt', '가거라, 가. 무슨 일이 생기든 생기겠지!'),
  witness('poulengy', '첫날은 부르고뉴와 잉글랜드 사람에게 잡힐까 두려워 밤새 달렸소.'),
  adapted('laxart', '잔, 어머니께는 뭐라고 전할까?', {
    choices: [
      { text: '“용서해 달라고 전해 주세요.”', reply: [adapted('laxart', '벌써 용서하셨을 게다. 어머니란 그런 분이니까.')] },
      { text: '“금방 돌아온다고 전해 주세요.”', reply: [adapted('laxart', '그래... 그렇게 전하마.')] },
    ],
  }),
  trial('jeanne', '하느님이 시키시는 일이라 백 명의 아버지와 백 명의 어머니가 계셨더라도, 임금님의 딸이었더라도 떠났을 거예요.'),
];

export const chinonHall = [
  witness(null, '시농성의 왕세자 샤를은 만날지 말지 이틀을 망설였다. 돈도 땅도 거의 잃은 임금이었다. 돈을 맡은 관리의 부인은 왕의 것과 남편 것을 합쳐도 금화 네 닢이 없었다고 했다.', { scene: 'chinonHall' }),
  trial('jeanne', '방에는 사람이 많았어요. 목소리가 알려 주어 임금님을 알아보았어요.'),
  witness('jeanne', '고귀한 왕세자님, 저는 처녀 잔이에요. 하늘의 임금께서 저를 보내, 전하가 랭스에서 왕관을 쓰시리라 전하라 하셨어요.'),
  adapted('charles7', '사람들은 네가 미쳤다고 한다. 네 생각은 어떠냐?', {
    choices: [
      { text: '“시험해 보세요.”', reply: [adapted('charles7', '겁이 없구나. 이 방에서 겁이 없는 사람은 오랜만에 본다.')] },
      { text: '“전하는 어떻게 생각하세요?”', reply: [adapted('charles7', '...나에게 그걸 물은 사람은 없었다.')] },
    ],
  }),
  witness(null, '둘은 따로 이야기를 나누었다. 무슨 말이었는지는 전하지 않는다. 방에서 나온 샤를의 얼굴이 밝았다고 한다.'),
];

export const quailHunt = [
  witness('alencon', '나는 메추라기를 잡고 있었소. 심부름꾼이 와서, 하느님이 보냈다는 처녀가 임금께 왔다고 했지. 이튿날 바로 시농으로 갔소.', { scene: 'chinonMeadow' }),
  witness('jeanne', '잘 오셨어요. 프랑스의 피를 가진 분들은 많이 모일수록 좋아요.'),
  witness('alencon', '점심 뒤에 임금 앞에서 잔이 창을 들고 말을 달렸소. 솜씨가 하도 좋아 내가 말 한 필을 주었소.'),
  adapted('alencon', '양치기라더니, 창은 어디서 배웠소?', {
    choices: [
      { text: '“양은 별로 안 쳤어요. 실은 잘 자아요.”', reply: [adapted('alencon', '하하! 물레와 창이라. 둘 다 돌리는 거긴 하군.')] },
      { text: '“오는 길에요. 열하루나 탔거든요.”', reply: [adapted('alencon', '열하루 만에 그만큼이면, 내 기사들은 몇 해를 헛탔소.')] },
    ],
  }),
  witness(null, '공작은 싸움에 져 몇 해나 잉글랜드에 붙잡혀 있다가 몸값을 내고 갓 풀려난 스무 살 남짓한 젊은이였다. 잔은 그를 “멋진 공작님”이라고 불렀다.'),
];

export const notAorB = [
  witness(null, '학자와 성직자들이 푸아티에에서 삼 주 동안 잔을 시험했다. 나라의 형편이 급하니 써 볼 만한지 알아보려는 것이었다.', { scene: 'poitiersRoom' }),
  witness('jeanne', '저를 시험하러 오셨지요? 저는 A도 B도 몰라요.'),
  witness('erault', '하느님이 보내셨다는 표를 보여야 믿을 수 있소.'),
  witness('jeanne', '제가 보여 드릴 표는 오를레앙을 구하는 거예요. 종이와 잉크가 있나요? 받아 적으세요.'),
  adapted('erault', '누구에게 보내는 편지요?', {
    choices: [
      { text: '“잉글랜드의 장수들에게요.”', reply: [adapted('erault', '적장에게? 이거야 원... 이름을 천천히 불러 보시오.')] },
      { text: '“쓰다가 틀리면 다시 말할게요.”', reply: [adapted('erault', '틀리는 건 내 쪽이겠지. 불러 보시오.')] },
    ],
  }),
  witness('jeanne', '서퍽, 글래스데일, 라폴. 하늘의 임금의 이름으로 명하니 잉글랜드로 돌아가라!'),
  witness(null, '학자들은 착한 신자에게 있을 것 말고는 아무것도 찾지 못했다고 보고했다.'),
];

export const buriedSword = [
  trial(null, '투르에서 잔은 갑옷 한 벌을 받았다. 그리고 피에르부아의 성당으로 사람을 보냈다. 제단 뒤 땅속에 칼이 있다는 것이었다.', { scene: 'tourWorkshop' }),
  trial('jeanne', '녹슨 칼에 십자가가 다섯 개 있었어요. 문지르자 녹이 곧 떨어졌대요. 목소리가 어디 있는지 알려 주었어요.'),
  trial('jeanne', '깃발은 흰 천에 백합을 뿌리고, 세상을 손에 든 주님과 두 천사를 그렸어요. 옆에 “예수 마리아”라고 썼어요.'),
  adapted('louisPage', '칼과 깃발 중에 어느 쪽을 제가 들까요?', {
    choices: [
      { text: '깃발을 쥐여 준다', reply: [adapted('louisPage', '와, 생각보다 무거워요! 바람이 불면 제가 날아가겠어요.')] },
      { text: '칼을 맡긴다', reply: [adapted('louisPage', '십자가가 정말 다섯 개네요. 조심히 들게요.')] },
    ],
  }),
  trial('jeanne', '칼보다 깃발이 마흔 배는 더 좋았어요. 사람을 죽이지 않으려고 싸울 때는 제가 깃발을 들었어요. 저는 아무도 죽이지 않았어요.'),
];

export const windTurns = [
  witness(null, '4월 말, 블루아를 떠난 군대가 루아르강 남쪽으로 왔다. 도시는 강 건너인데 배는 바람이 거슬러 올라오지 못했다. 잔은 화가 나 있었다.', { scene: 'loireBoats' }),
  witness('jeanne', '당신이 오를레앙의 서자인가요?'),
  witness('dunois', '그렇소. 와 주어서 기쁘오.'),
  witness('jeanne', '탤벗이 있는 쪽으로 곧장 가지 않고 이쪽으로 오게 한 게 당신인가요?'),
  witness('dunois', '나와, 나보다 슬기로운 이들의 생각이오. 그래야 더 안전하니까.'),
  adapted('jeanne', '...', {
    choices: [
      { text: '“저를 속이셨군요.”', reply: [adapted('dunois', '속였다기보다는, 말씀을 못 드렸소. 화내실 것 같아서.')] },
      { text: '강물을 내려다본다', reply: [adapted('dunois', '바람만 바뀌면 되는데... 응? 방금 바람이...')] },
    ],
  }),
  witness('jeanne', '저를 속였다고 생각하시겠지만 속은 건 당신들이에요. 어떤 장수가 얻은 것보다 나은 도움을 가져왔으니까요. 하늘의 임금의 도움이에요.'),
  witness('dunois', '바로 그때 바람이 바뀌었소. 그 뒤로 나는 그에게 희망을 걸었소.'),
];

export const notWoken = [
  witness(null, '5월 4일 낮. 장수들은 잔에게 아무 말도 없이 생루 요새를 치러 나갔다. 잔은 묵고 있던 부셰의 집에서 잠깐 잠이 들었다.', { scene: 'boucherHouse' }),
  witness('dunois', '패스톨프가 먹을 것과 군사를 데리고 가까이 왔다고 하오.'),
  witness('jeanne', '서자님, 하느님의 이름으로 말하는데, 패스톨프가 오면 바로 알려 주세요. 저 모르게 지나가면 당신 머리를 떼어 놓을 거예요!'),
  witness(null, '잔이 갑자기 벌떡 일어났다. 거리에서 외치는 소리가 들렸다.'),
  witness('jeanne', '이 나쁜 아이야! 프랑스의 피가 흐르고 있는데 왜 말해 주지 않았니!'),
  adapted('louisPage', '저, 저도 몰랐어요! 아무도 안 알려 줬어요!', {
    choices: [
      { text: '“말을 끌고 와!”', reply: [adapted('louisPage', '네! 벌써 가요!')] },
      { text: '“깃발! 깃발은 어디 있니?”', reply: [adapted('louisPage', '위층이요! 창문으로 내려 드릴게요!')] },
    ],
  }),
  witness('louisPage', '저는 창문으로 깃발을 건넸어요. 잔이 부르고뉴 문으로 달려가는데 돌바닥에서 불꽃이 튀었어요.'),
];

export const arrowLetter = [
  witness(null, '이튿날은 예수 승천일이라 싸우지 않았다. 잔은 세 번째이자 마지막 편지를 썼다.', { scene: 'brokenBridge' }),
  witness('jeanne', '“프랑스에 아무 권리도 없는 잉글랜드 사람들아, 하늘의 임금이 나를 시켜 명하신다. 요새를 버리고 너희 나라로 돌아가라.”'),
  witness('jeanne', '“더 점잖게 보내고 싶지만 당신들이 내 전령 기옌을 붙잡아 두었으니 이렇게 보낸다. 돌려주면 나도 생루에서 잡은 사람들을 보내겠다. 다 죽은 것은 아니다.”'),
  adapted('pasquerel', '화살에 묶으라고요? 편지를 이렇게 보내는 건 처음 봅니다.', {
    choices: [
      { text: '실로 단단히 묶는다', reply: [adapted('pasquerel', '이러면 바람에도 안 떨어지겠군요.')] },
      { text: '활잡이에게 건넨다', reply: [adapted('pasquerel', '맞히지는 말고 가까이만 떨어뜨리게!')] },
    ],
  }),
  witness('jeanne', '읽어 보세요! 소식이에요!'),
  witness(null, '화살을 받은 잉글랜드 군사들이 읽고는 더러운 욕을 퍼부었다. 잔은 주저앉아 엉엉 울다가, 하늘에서 소식을 들었다며 눈물을 닦았다.'),
];

export const shadFish = [
  witness(null, '5월 7일 새벽. 전날 밤 장수들은 먹을 것이 넉넉하니 구원군을 기다리며 쉬자고 뜻을 모았다.', { scene: 'boucherHouse' }),
  witness('jeanne', '여러분은 여러분의 회의에 다녀오셨고, 저는 제 회의에 다녀왔어요. 수사님, 내일은 더 일찍 일어나 제 곁에 계세요. 내일은 제 가슴 위에서 피가 날 거예요.'),
  witness(null, '집을 나서는데 누가 물고기 한 마리를 가져왔다.'),
  adapted('boucher', '오늘 아침에 잡은 청어 사촌이라오. 구워 드시고 가시겠소?', {
    choices: [
      { text: '“저녁까지 두세요.”', reply: [adapted('boucher', '저녁이라. 그럼 꼭 돌아오셔야 하오.')] },
      { text: '“맛있겠다! 하지만 지금은 안 돼요.”', reply: [adapted('boucher', '배가 고파야 빨리 이기는 거요?')] },
    ],
  }),
  witness('jeanne', '저녁까지 잘 두세요. 손님으로 고돈 한 사람을 데려올게요. 그리고 다리를 건너 돌아올 거예요.'),
  life(null, '고돈은 잉글랜드 사람을 부르던 별명이다. 그 다리는 아흔아홉 날째 끊겨 있었다.'),
];

export const sundayMass = [
  witness(null, '5월 8일 일요일 아침, 남은 잉글랜드 군이 천막에서 나와 줄을 지었다. 도시 사람들도 맞서 줄을 섰다. 모두가 잔을 보았다.', { scene: 'twoLines' }),
  witness('jeanne', '먼저 치지 마세요. 오늘은 일요일이에요. 저쪽이 치면 그때 막으세요. 우선 미사를 드려요.'),
  witness(null, '들판에 상을 놓고 두 번 미사를 드렸다. 두 군대가 서로 보고 있는 한가운데였다.'),
  adapted('laHire', '이런 전쟁은 처음이군. 저놈들 얼굴이 우리를 보고 있나, 등이 보고 있나?', {
    choices: [
      { text: '고개를 들어 본다', reply: [adapted('laHire', '등이다! 등이야! 가고 있어!')] },
      { text: '기도를 마저 한다', reply: [adapted('laHire', '...좋아. 나도 하나 하지. 하느님, 라 이르가 하느님이고 하느님이 라 이르라면 해 주고 싶은 대로 해 주십시오.')] },
    ],
  }),
  witness('jeanne', '하느님의 이름으로, 저들은 가고 있어요. 가게 두세요. 뒤쫓지 말고 감사 기도를 드려요. 오늘은 일요일이니까요.'),
  life(null, '일곱 달 동안의 포위가 풀렸다. 잔이 온 지 아흐레 만이었다. 오를레앙은 지금도 해마다 5월 8일을 기린다.'),
];
