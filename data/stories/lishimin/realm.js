import { adapted, record } from '../lines.js';

// 620년부터 626년까지
const tang = (by, text, more) => record('구당서 태종본기', by, text, more);
const mirror = (by, text, more) => record('자치통감', by, text, more);
const jade = (by, text, more) => record('구당서 위지경덕전', by, text, more);

export const acrossRiver = [
  mirror(null, '620년 8월, 낙양 청성궁. 왕세충이 물을 사이에 두고 세민에게 말을 걸었다.', { scene: 'luoRiver' }),
  mirror('wangshichong', '수나라가 기울어 당은 관중의 황제가 되고 정은 하남의 황제가 되었소. 나는 서쪽을 친 적이 없는데 왕은 어찌 갑자기 군사를 끌고 동쪽으로 왔소?'),
  mirror('yuwenshiji', '온 세상이 황제의 덕을 우러르는데 공만 홀로 막고 있기에 왔소.'),
  mirror('wangshichong', '서로 군사를 쉬게 하고 사이좋게 지내면 좋지 않겠소?'),
  adapted(null, '강물 소리만 들렸다. 양쪽 군사가 모두 세민을 바라보았다.', {
    choices: [
      { text: '“동도를 얻으라는 명만 받았소.”', reply: [adapted('wangshichong', '...그 명을 받은 것을 후회할 날이 있을 것이오.')] },
      { text: '대답하지 않고 강물을 본다', reply: [adapted('yuwenshiji', '화친하라는 명은 받지 못했소. 그것이 우리 왕의 대답이오.')] },
    ],
  }),
  mirror(null, '해가 저물자 양쪽 모두 군사를 이끌고 돌아갔다.'),
];

export const freeJingde = [
  jade(null, '심상을 비롯한 항복한 장수들이 잇달아 달아났다. 장수들은 위지경덕도 달아날 것이라 의심해 군중에 가두었다.', { scene: 'tangTent' }),
  jade('qututong', '경덕은 용맹이 남다른데 이미 가두었으니 틀림없이 원망할 것입니다. 남겨 두면 후회가 될까 두렵습니다. 죽이십시오.'),
  jade('lishimin', '내 생각은 다르다. 경덕이 배반하려 했다면 어찌 심상보다 늦었겠는가!'),
  jade(null, '곧 풀어 주게 하고 침실로 불러들여 금을 내놓았다.'),
  adapted('yuchijingde', '...이 금은 무엇입니까?', {
    choices: [
      { text: '“대장부는 뜻과 기개로 만난다. 작은 의심을 마음에 두지 마라.”', reply: [adapted('yuchijingde', '아침에는 묶이고 저녁에는 침실이라니, 알 수 없는 분입니다.')] },
      { text: '금을 밀어 놓고 손을 내민다', reply: [adapted('lishimin', '의심한 것은 우리다. 떠나도 탓하지 않겠다.')] },
    ],
  }),
  jade('lishimin', '꼭 떠나겠거든 이 금으로 노자를 삼아라. 한때 함께 일한 정이다.'),
  adapted('yuchijingde', '...금은 두십시오. 갚을 것이 이미 너무 많습니다.'),
];

export const spearTaken = [
  jade(null, '위지경덕은 창을 잘 피해서, 홀로 적진에 들어가면 여럿이 찔러도 맞지 않았고, 적의 창을 빼앗아 도로 찔렀다. 창을 잘 쓰는 제왕 이원길이 듣고 우습게 여겼다.', { scene: 'tangCamp' }),
  jade('liyuanji', '날을 뺀 창으로 겨루어 보자. 다치면 안 되지 않느냐.'),
  jade('yuchijingde', '날이 있어도 저를 다치게 하지 못합니다. 빼실 것 없습니다. 제 창의 날만 빼겠습니다.'),
  jade('lishimin', '창을 빼앗는 것과 피하는 것 가운데 어느 쪽이 어려운가?'),
  adapted('yuchijingde', '빼앗는 것이 어렵습니다.', {
    choices: [
      { text: '“원길의 창을 빼앗아 보라.”', reply: [adapted('yuchijingde', '명이라면 하겠습니다.')] },
      { text: '“다치기 전에 그만두자.”', reply: [adapted('liyuanji', '형님은 빠지시오! 한 번만 더!')] },
    ],
  }),
  jade(null, '이원길은 창을 들고 말을 달리며 꼭 찌르려 했으나, 위지경덕은 잠깐 사이에 세 번이나 그 창을 빼앗았다.'),
  jade(null, '이원길은 겉으로 놀라며 칭찬했지만 몹시 부끄러워했다.'),
];

export const xueshouPlan = [
  mirror(null, '621년 봄, 낙양을 에워싼 진영. 두건덕이 십여만을 이끌고 왕세충을 구하러 왔다. 장수들은 물러나자고 했다.', { scene: 'tangTent' }),
  mirror('xueshou', '왕세충은 양식만 없을 뿐입니다. 두건덕의 양식이 낙양에 닿으면 싸움은 이제부터 시작입니다. 군사를 나누어 낙양을 지키게 하고, 대왕께서 먼저 성고에 자리 잡고 기다리십시오.'),
  mirror('xueshou', '두건덕을 깨뜨리면 왕세충은 저절로 무너집니다. 스무 날이 못 되어 두 임금이 묶일 것입니다.'),
  mirror('qututong', '우리 군사는 지쳤습니다. 신안으로 물러나 지키며 틈을 보는 것이 낫습니다.'),
  adapted('lishimin', '두 사람의 말을 다 들었다.', {
    choices: [
      { text: '“한 번 움직여 둘을 이긴다. 뜻을 정했다.”', reply: [adapted('xueshou', '그럼 대낮에 떠나시지요. 왕세충이 볼수록 좋습니다.')] },
      { text: '“양식은 며칠이나 남았는가?”', reply: [adapted('fangxuanling', '저희는 한 달, 성안은 이미 풀뿌리와 진흙을 먹고 있습니다.')] },
    ],
  }),
  mirror(null, '날랜 군사 삼천오백만 이끌고 대낮에 북망산을 넘었다. 왕세충은 성에서 바라보고도 까닭을 몰라 나오지 못했다.'),
];

export const riverHorses = [
  mirror(null, '호뢰관에서 한 달. 염탐꾼이 알려 왔다. “두건덕은 당나라 군대의 꼴이 떨어져 말을 강 북쪽에 놓아 기르기를 기다렸다가 호뢰관을 칠 것입니다.”', { scene: 'yellowRiver' }),
  adapted('lishimin', '그렇다면 기다리는 것을 보여 주자.', {
    choices: [
      { text: '말 천여 필을 강가에 풀어 놓는다', reply: [adapted('chengzhijie', '말들이 신이 났습니다. 저놈들은 전쟁을 모릅니다.')] },
      { text: '강가에 연기만 피운다', reply: [adapted('chengzhijie', '말이 없으면 안 속습니다. 제 말도 보태지요. 꼭 되찾아 주셔야 합니다.')] },
    ],
  }),
  mirror(null, '저녁에 세민은 호뢰관으로 돌아왔다. 이튿날 두건덕이 과연 온 군사를 끌고 나왔다.'),
  mirror(null, '이른 아침, 북으로 황하에서 남으로 작산까지 스무 리에 두건덕의 진이 늘어섰다. 북소리가 땅을 울렸다.'),
  adapted('yuchijingde', '저기 금빛 갑옷을 입고 총이말을 탄 놈이 있습니다. 말이 아깝군요. 다녀오겠습니다.'),
];

export const luoyangFalls = [
  mirror(null, '621년 5월, 왕세충이 흰 옷을 입고 이천여 명과 함께 군문에 나와 항복했다. 엎드려 땀을 흘렸다.', { scene: 'luoyangGate' }),
  mirror('lishimin', '그대는 늘 나를 어린아이로 보더니, 이제 어린아이를 보고 어찌 이리 공손한가?'),
  mirror(null, '열 명 남짓한 장수와 신하가 목이 베이게 되었다. 단웅신도 있었다. 이세적은 자신의 벼슬을 모두 바쳐 그 목숨을 사겠다고 울며 청했다.'),
  mirror('lishiji', '저와 단웅신은 함께 살고 함께 죽기로 맹세했습니다.'),
  adapted(null, '이세적은 엎드린 채 일어나지 않았다.', {
    choices: [
      { text: '허락하지 않는다', reply: [adapted('lishiji', '...그러면 마지막 인사를 하게 해 주십시오.')] },
      { text: '아무 말도 하지 못한다', reply: [adapted('lishiji', '...알겠습니다. 형님의 처자는 제가 돌보겠습니다.')] },
    ],
  }),
  mirror(null, '이세적은 울며 물러났다. 다리 살을 베어 단웅신에게 먹이며 말했다. “이 살이 형님을 따라 흙이 되면 옛 맹세를 저버리지 않은 셈입니다.”'),
  mirror('lishimin', '사치스러운 마음을 다 부리고 사람의 욕심을 다 채웠으니, 망하지 않을 수 있었겠는가!', { scene: 'suiPalace' }),
  mirror(null, '수나라 궁전을 본 세민은 단문의 누각을 헐고 건양전을 불태우게 했다. 방현령에게 책과 문서를 거두라고 했지만 왕세충이 이미 없애 버려 얻지 못했다고 『자치통감』은 적었다.'),
];

export const eighteen = [
  tang(null, '621년, 천책상장이라는 새 벼슬이 세민에게 내려졌다. 세상이 차츰 잦아들자 세민은 글에 마음을 쏟아 문학관을 열었다.', { scene: 'literatureHall' }),
  mirror(null, '두여회와 방현령, 설수를 비롯한 열여덟 학사가 세 무리로 나뉘어 날마다 번갈아 묵었다. 염입본이 얼굴을 그리니 사람들은 여기 뽑히는 것을 신선의 섬에 오른다고 했다.'),
  adapted('duruhui', '한나라 문제가 천 리마를 돌려보낸 대목입니다. 왕께서는 어찌 생각하십니까?', {
    choices: [
      { text: '“나라면 타 보고 돌려보냈겠다.”', reply: [adapted('fangxuanling', '그래서 저희가 밤마다 책을 읽어 드리는 것입니다.')] },
      { text: '밤이 깊도록 묻고 또 묻는다', reply: [adapted('xueshou', '전하, 등잔 기름이 떨어졌습니다. 신들의 기름도요.')] },
    ],
  }),
  mirror(null, '그보다 앞서 두건덕은 장안에서 목이 베였다. 하북에서 채소를 가꾸던 유흑달이 밭 가는 소를 잡아 옛 동료들과 먹고 군사를 일으켰다.'),
];

export const burnChangan = [
  mirror(null, '624년, 어떤 이가 고조에게 말했다. “돌궐이 자꾸 쳐들어오는 것은 장안에 사람과 재물이 있어서입니다. 장안을 불태우고 도읍을 옮기면 그칠 것입니다.”', { scene: 'changanCourt' }),
  mirror('lishimin', '곽거병은 한나라의 한 장수였는데도 흉노를 없애겠다 했습니다. 몇 해만 주시면 힐리의 목에 줄을 걸어 궐 아래로 끌고 오겠습니다.'),
  mirror('lijiancheng', '옛날 번쾌도 십만으로 흉노 땅을 휩쓸겠다 했지. 진왕의 말이 그와 비슷하지 않은가!'),
  adapted(null, '대전이 조용해졌다. 모두 진왕을 보았다.', {
    choices: [
      { text: '“십 년이 못 되어 사막 북쪽을 평정하겠습니다.”', reply: [adapted('liyuan', '장하다. 도읍은 그대로 둔다.')] },
      { text: '형의 눈을 똑바로 본다', reply: [adapted('xiaoyu', '...옳은 말씀인데, 아무도 나서지 못하는 것이 더 무섭습니다.')] },
    ],
  }),
  mirror(null, '고조는 도읍 옮기는 일을 그만두었다. 군사를 어디로 보낼 것인지가 당장 결정할 일이었다.'),
  mirror(null, '고조가 성 남쪽에서 사냥할 때 건성은 살졌지만 잘 고꾸라지는 말을 세민에게 주었다. 말이 세 번 넘어졌고, 세민은 그때마다 몇 걸음 밖으로 뛰어내려 섰다.', { scene: 'huntField' }),
  mirror('lishimin', '저 말로 나를 죽이려 하나, 죽고 사는 것은 명이 있으니 어찌 다치겠는가!'),
];

export const poisonCup = [
  mirror(null, '626년, 건성이 밤에 세민을 불러 술을 마셨다. 세민은 갑자기 가슴이 아파 피를 여러 되 토했고, 회안왕 이신통이 부축해 돌아왔다.', { scene: 'nightBanquet' }),
  mirror('liyuan', '진왕은 본디 술을 잘 마시지 못하니 이제 밤에 다시 마시지 마라. ...세민아, 너희 형제가 서로 받아들이지 못하는 것 같구나. 낙양으로 가거라.'),
  mirror(null, '건성과 원길은 금은 그릇 한 수레를 위지경덕에게 몰래 보내 불렀다.', { scene: 'gateNight' }),
  mirror('yuchijingde', '전하께 세운 공이 없으니 무거운 상을 받을 수 없습니다. 몰래 전하와 사귄다면 두 마음이니, 이익을 좇아 충성을 잊는 자를 전하께서도 어디에 쓰시겠습니까!'),
  adapted('lishimin', '그대의 마음은 산과 같다.', {
    choices: [
      { text: '“금이 북두성까지 쌓여도 옮기지 않을 것을 안다. 받아 두지 그랬는가.”', reply: [adapted('yuchijingde', '받았으면 수레가 문을 막아 전하를 지키지 못했을 것입니다.')] },
      { text: '“오늘부터 내 곁에서 자라.”', reply: [adapted('yuchijingde', '문을 열어 놓고 자겠습니다. 올 테면 와 보라지요.')] },
    ],
  }),
  mirror(null, '이원길이 밤에 자객을 보냈다. 위지경덕은 문을 모두 열어 놓고 편히 누워 있었고, 자객은 뜰까지 왔다가 끝내 들어가지 못했다.'),
];

export const tortoise = [
  mirror(null, '방현령과 두여회는 진왕부에서 쫓겨났고, 장수들은 하나씩 멀리 보내졌다. 돌궐이 쳐들어오자 건성은 원길에게 진왕의 군사를 거느리고 나가게 했다.', { scene: 'princeMansion' }),
  mirror('yuchijingde', '왕께서 제 말을 듣지 않으시면 저는 풀숲에 숨겠습니다. 왕 곁에 남아 손을 묶이고 죽을 수는 없습니다.'),
  mirror('lishimin', '형제가 서로 죽이는 것은 예나 지금이나 가장 큰 악이다. 점을 쳐서 물어보자.'),
  adapted('yuchijingde', '거북이 무엇을 안다고 그러십니까.', {
    choices: [
      { text: '거북 껍질을 불에 올린다', reply: [adapted('yuchijingde', '불은 제가 피우지요. 저는 답을 이미 압니다.')] },
      { text: '아내의 얼굴을 본다', reply: [adapted('empressZhangsun', '군사들에게 갑옷을 나누어 주고 오는 길입니다. 모두 떨지 않더군요. 당신도 떨지 마십시오.')] },
    ],
  }),
  mirror('zhanggongjin', '점은 의심스러운 일을 정하는 것입니다. 지금 일은 의심할 것이 없는데 무엇을 점칩니까! 불길하다고 나오면 그만두시겠습니까!'),
  mirror(null, '장공근이 거북 껍질을 집어 땅에 던졌다. 뜻이 정해졌다. 방현령과 두여회는 도사의 옷을 입고 몰래 들어왔다.'),
  adapted('duruhui', '내일 새벽, 두 사람은 현무문으로 들어옵니다. 문을 지키는 장수 상하는 이미 우리 사람입니다.'),
];

export const weizhengAnswer = [
  mirror(null, '세민은 태자가 되었다. 건성의 신하였던 위징을 불렀다. 늘 진왕을 먼저 없애라고 권하던 사람이었다.', { scene: 'eastPalace' }),
  mirror('lishimin', '너는 어찌하여 우리 형제 사이를 갈라놓았느냐?'),
  mirror('weizheng', '돌아가신 태자께서 일찍 제 말을 들으셨다면 오늘 같은 화는 없었을 것입니다.'),
  adapted(null, '곁에 선 사람들이 모두 숨을 죽였다.', {
    choices: [
      { text: '낯빛을 고치고 예로 대한다', reply: [adapted('weizheng', '저는 맡은 사람을 위해 말했을 뿐입니다.')] },
      { text: '“그 혀를 나에게도 쓰겠느냐?”', reply: [adapted('weizheng', '듣기 싫으실 만큼 쓰겠습니다.')] },
    ],
  }),
  mirror(null, '세민은 본디 그 재주를 귀하게 여겨 첨사주부로 삼았다. 다른 신하들도 불러 간의대부로 삼았다.'),
  mirror(null, '현무문의 일로 건성의 다섯 아들과 원길의 다섯 아들도 모두 죽었다.'),
  adapted('empressZhangsun', '이긴 날인데 아무도 웃지 않는군요.'),
  mirror(null, '8월, 고조가 자리를 물려주어 세민이 황제에 올랐다. 스물아홉 살이었다.'),
];
