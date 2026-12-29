import { adapted, record } from '../lines.js';

// 626년부터 649년까지
const tang = (by, text, more) => record('구당서 태종본기', by, text, more);
const mirror = (by, text, more) => record('자치통감', by, text, more);
const tales = (by, text, more) => record('수당가화', by, text, more);

export const weiBridge = [
  mirror(null, '황제가 된 지 스무 날. 힐리와 돌리가 십여만 기를 이끌고 위수 편교 북쪽에 이르렀다. 힐리의 사자 집실사력이 궁에 들어왔다.', { scene: 'eastPalace' }),
  mirror('zhishisili', '두 카간이 백만 군사를 이끌고 이미 와 있습니다!'),
  mirror('lishimin', '나는 너희 카간과 만나 화친을 맺고 금과 비단을 셀 수 없이 주었다. 큰 은혜를 잊고 강함을 자랑하니, 너부터 베겠다!'),
  mirror(null, '집실사력을 가두고, 황제는 고사렴과 방현령 등 여섯 기만 데리고 현무문을 나가 곧장 위수로 갔다. 물을 사이에 두고 힐리를 꾸짖었다.', { scene: 'weiBridge' }),
  mirror('xiaoyu', '폐하, 적을 너무 가벼이 여기십니다!'),
  adapted(null, '강 건너에서 십만 기의 말이 땅을 찼다.', {
    choices: [
      { text: '“문을 닫고 지키면 약함을 보이는 것이다.”', reply: [adapted('fangxuanling', '그럼 저희 여섯이라도 크게 보이게 서 있겠습니다.')] },
      { text: '말고삐를 놓고 다리로 다가간다', reply: [adapted('jieli', '저 사람이... 오롱판의 그 진왕이로구나.')] },
    ],
  }),
  mirror(null, '뒤이어 여러 군대가 이르러 깃발과 갑옷이 들을 덮었다. 힐리의 얼굴에 두려운 빛이 돌았다.'),
  mirror(null, '이틀 뒤 편교 위에서 흰 말을 잡아 맹세했다. 돌궐은 물러갔다. 이때 창고를 기울여 재물을 주었다고 전하는 책도 있다.'),
];

export const locust = [
  mirror(null, '628년, 서울 둘레에 메뚜기 떼가 일었다. 황제가 동산에 들어가 메뚜기 몇 마리를 집어 들었다.', { scene: 'tangLocust' }),
  mirror('lishimin', '백성은 곡식으로 목숨을 삼는데 네가 그것을 먹는구나. 차라리 내 폐와 창자를 먹어라.'),
  mirror(null, '손을 들어 삼키려 하자 곁에서 말렸다. “더러운 것이라 병이 될까 두렵습니다.”'),
  adapted(null, '메뚜기는 손안에서 아직 꿈틀거렸다.', {
    choices: [
      { text: '“백성을 위해 재앙을 받는데 병을 어찌 피하겠는가!”', reply: [adapted('fangxuanling', '...의원을 부르겠습니다.')] },
      { text: '굶주려 자식을 판 이들을 떠올린다', reply: [adapted('weizheng', '창고에 아직 비단이 있습니다. 쓰실 곳은 거기입니다.')] },
    ],
  }),
  mirror(null, '마침내 삼켰다. 그해 메뚜기는 재앙이 되지 않았다고 한다.'),
  mirror(null, '황제는 궁중의 금과 비단을 내어 팔려 간 아이들을 도로 사서 부모에게 돌려보내게 했다.'),
  adapted('fangxuanling', '메뚜기가 폐하를 두려워하지는 않겠지만, 지방관들은 두려워할 것입니다.'),
];

export const bowMaker = [
  adapted(null, '백성의 어려움을 묻던 황제는 지난해 소우에게 들려준 활 이야기를 떠올렸다.', { scene: 'eastPalace' }),
  mirror('lishimin', '나는 어려서부터 활을 좋아해 좋은 활 열 개 남짓을 얻고 이보다 나은 것은 없다고 여겼소. 얼마 전 활 만드는 장인에게 보였소.', { scene: 'eastPalace' }),
  mirror('bowyer', '모두 좋은 재목이 아닙니다. 나무의 속이 곧지 않으면 결이 모두 비뚤어져, 활이 아무리 세도 화살이 곧게 나가지 않습니다.'),
  mirror('lishimin', '나는 활과 화살로 천하를 정했는데도 활을 다 알지 못했소. 하물며 천하의 일을 어찌 두루 알겠소!'),
  adapted('bowyer', '그 활들도 버리지는 마십시오. 폐하를 살린 활입니다.', {
    choices: [
      { text: '신하들을 궁 안에 묵게 하며 묻는다', reply: [adapted('fangxuanling', '폐하께서 밤마다 물으시니 신하들이 낮잠을 잡니다.')] },
      { text: '장인에게 새 활을 부탁한다', reply: [adapted('bowyer', '곧은 나무부터 찾겠습니다. 한 삼 년 걸립니다.')] },
    ],
  }),
  mirror(null, '오품 이상의 관리를 번갈아 궁중에 묵게 하고, 자주 불러 백성의 괴로움과 정치의 잘잘못을 물었다.'),
];

export const hawk = [
  tales(null, '태종이 빼어난 새매를 얻어 몰래 팔에 앉히고 놀다가, 멀리서 위징이 오는 것을 보고 품속에 감추었다.', { scene: 'palaceGarden' }),
  tales(null, '위징은 이를 알아채고 앞에 나아가 일을 아뢰었다. 놀이에 빠진 옛 임금들의 이야기를 길게 늘어놓았다.'),
  adapted('weizheng', '...또 진나라의 이세황제는 말입니다.', {
    choices: [
      { text: '품속을 누르며 끝까지 듣는다', reply: [adapted('weizheng', '폐하, 품속이 불편하십니까?')] },
      { text: '“오늘은 이쯤 하지.”', reply: [adapted('weizheng', '아직 네 분의 임금이 남았습니다.')] },
    ],
  }),
  tales(null, '말은 끝나지 않았고, 새매는 품속에서 죽었다.'),
  mirror(null, '또 하루는 황제가 조정에서 돌아와 위징을 두고 시골 늙은이를 죽이고 말겠다며 분을 냈다. 장손황후가 물러나 예복을 갖추고 뜰에 섰다.', { scene: 'innerPalace' }),
  mirror('empressZhangsun', '임금이 밝으면 신하가 곧다고 들었습니다. 위징이 바른말을 하는 것은 폐하가 밝으시기 때문이니, 어찌 하례드리지 않겠습니까?'),
  adapted(null, '황제가 말없이 자리에서 일어났다. 황후가 뜰에 서 있던 자리까지 걸어가는 동안 화가 가라앉았다.'),
];

export const heavenKhan = [
  mirror(null, '630년, 이정이 눈 덮인 정양과 음산에서 돌궐을 깨뜨리고, 힐리 카간이 사로잡혀 장안에 왔다. 황제는 목숨을 살려 주었다.', { scene: 'heavenKhan' }),
  mirror(null, '여러 나라의 군장들이 궐 아래에 나와 황제를 천가한이라 부르기를 청했다.'),
  mirror('lishimin', '나는 대당의 천자인데 카간의 일까지 하란 말인가?'),
  adapted(null, '군장들은 엎드려 대답을 기다렸다.', {
    choices: [
      { text: '고개를 끄덕인다', reply: [adapted('yuchijingde', '이제 제 창이 심심하겠습니다.')] },
      { text: '힐리를 돌아본다', reply: [adapted('jieli', '...위수의 다리에서 이미 알았소. 이런 날이 올 것을.')] },
    ],
  }),
  mirror(null, '신하들과 사방의 사람들이 모두 만세를 불렀다.'),
  mirror('liyuan', '한나라 고조는 백등에서 곤욕을 치르고도 갚지 못했다. 이제 내 아들이 돌궐을 없앴으니 내가 사람을 제대로 골랐구나.', { scene: 'nightBanquet' }),
  mirror(null, '능연각의 잔치. 술이 거나해지자 상황이 몸소 비파를 타고 황제가 일어나 춤추었다. 신하들은 번갈아 일어나 축수했고, 밤이 되어서야 그쳤다.'),
];

export const prisoners = [
  mirror(null, '632년 12월, 황제가 옥을 살피다가 죽게 된 죄수들을 가엾게 여겨 집에 다녀오게 했다. 이듬해 가을에 돌아와 형을 받기로 약속했다.', { scene: 'tangPrison' }),
  adapted('prisonerTang', '정말 보내 주십니까? 도망치면 어쩌시려고요?', {
    choices: [
      { text: '“돌아올 것을 믿는다.”', reply: [adapted('prisonerTang', '...어머니 얼굴만 보고 오겠습니다.')] },
      { text: '“가을걷이는 하고 오너라.”', reply: [adapted('prisonerTang', '예. 밭은 다 갈아 놓고 오겠습니다.')] },
    ],
  }),
  mirror(null, '이듬해 9월, 감독하는 사람도 없이 삼백아흔 명이 모두 때맞추어 돌아왔다. 도망친 사람이 하나도 없었다. 황제는 모두 풀어 주었다.'),
  adapted('weizheng', '아름다운 일입니다. 다만 해마다 하실 일은 아닙니다.'),
];

export const keepOrFound = [
  mirror('lishimin', '창업과 수성 가운데 어느 쪽이 어려운가?', { scene: 'changanCourt' }),
  mirror('fangxuanling', '처음에는 여러 영웅과 함께 일어나 힘을 겨룬 뒤에야 신하로 삼았습니다. 창업이 어렵습니다.'),
  mirror('weizheng', '예부터 제왕은 어려움 속에서 얻고 편안함 속에서 잃지 않은 이가 없습니다. 지키는 일이 어렵습니다.'),
  adapted('zhangsunwuji', '이러다 날이 새겠습니다. 폐하께서 판결해 주시지요.', {
    choices: [
      { text: '“두 사람의 말이 다 옳다.”', reply: [adapted('fangxuanling', '위 공에게 한 걸음 물러나겠습니다.')] },
      { text: '“그럼 이제 남은 것은 어려운 쪽이구나.”', reply: [adapted('weizheng', '끝이 없는 일이라 더 어렵습니다.')] },
    ],
  }),
  mirror('lishimin', '방현령은 나와 함께 백 번 죽을 고비를 넘겨 창업의 어려움을 알고, 위징은 나와 함께 천하를 편안하게 하며 교만이 부귀에서 나옴을 늘 두려워하오.'),
  mirror('lishimin', '창업의 어려움은 이미 지나갔소. 지키는 어려움은 그대들과 함께 삼가야 할 것이오.'),
  adapted('empressZhangsun', '...저는 그 말을 끝까지 듣지 못했습니다. 다만 외척에게 큰 권세를 주지 마시고, 제 무덤을 크게 만들지 마십시오.', { scene: 'innerPalace' }),
  mirror(null, '장손황후는 636년, 서른여섯에 세상을 떠났다. 창업과 수성을 물은 것은 두 해 뒤의 일이다.'),
];

export const oneMirror = [
  mirror(null, '643년 정월, 위징이 세상을 떠났다. 황제는 서쪽 누각에 올라 상여를 바라보며 슬피 울고, 비문을 몸소 짓고 썼다.', { scene: 'snowTower' }),
  mirror('lishimin', '구리로 거울을 만들면 옷차림을 바로잡고, 옛일로 거울을 삼으면 흥하고 망함을 알며, 사람으로 거울을 삼으면 잘잘못을 알 수 있다. 위징이 갔으니 나는 거울 하나를 잃었다.'),
  mirror(null, '2월, 황제는 장손무기부터 진숙보까지 공신 스물네 사람을 능연각에 그리게 했다.', { scene: 'lingyan' }),
  adapted('yuchijingde', '저를 너무 순하게 그렸습니다.', {
    choices: [
      { text: '“그림 앞에서 창 피하는 법을 보여 주겠나?”', reply: [adapted('yuchijingde', '허리가 아파서 이제 문이나 지키겠습니다.')] },
      { text: '먼저 떠난 이들의 얼굴을 오래 본다', reply: [adapted('chengzhijie', '숙보는 여전히 화가 난 얼굴이군요. 저 녀석은 웃어도 저랬습니다.')] },
    ],
  }),
  mirror(null, '그해 봄 태자 이승건이 모반하려다 폐해졌고, 얼마 지나지 않아 황제는 위징을 의심해 비석을 쓰러뜨렸다.'),
];

export const eastward = [
  mirror(null, '644년. 고구려의 연개소문이 임금을 죽이고 권력을 잡은 뒤 신라를 쳤다. 말리는 사신을 보냈으나 듣지 않자 황제가 몸소 치겠다고 했다.', { scene: 'changanCourt' }),
  mirror('chusuiliang', '폐하께서 손짓하시면 중원이 맑아지고 돌아보시면 사방이 엎드립니다. 이제 바다를 건너 작은 나라를 치시다가 만에 하나 넘어지시면, 위엄이 상하고 다시 분이 나 군사를 일으키시게 됩니다. 안위를 헤아리기 어렵습니다.'),
  mirror(null, '수 양제를 따라 고구려를 쳤던 정원숙도 말했다. “요동은 길이 멀어 양식 나르기가 어렵고, 저들은 성을 잘 지켜 쉽게 떨어뜨릴 수 없습니다.”'),
  mirror('lishimin', '오늘은 수나라와 견줄 때가 아니오. 공은 듣기만 하시오.'),
  adapted(null, '신하들은 더 말하지 못했다.', {
    choices: [
      { text: '“내가 늙기 전에 끝내겠다.”', reply: [adapted('yuchijingde', '저도 따라가겠습니다. 말렸는데 안 들으셨으니 옆에라도 있어야지요.')] },
      { text: '빈 위징의 자리를 본다', reply: [adapted('chusuiliang', '...그분이 계셨다면 옷자락을 잡고 놓지 않으셨을 것입니다.')] },
    ],
  }),
  mirror(null, '645년 봄, 황제는 입고 있던 갈색 도포를 태자에게 가리켰다. “너를 다시 볼 때에야 이 옷을 갈아입겠다.”'),
];

export const godolbalFree = [
  mirror(null, '백암성 싸움에서 계필하력이 창에 찔렸다. 황제가 몸소 약을 발라 주고, 찌른 사람 고돌발을 찾아 하력에게 주어 죽이게 했다.', { scene: 'liaoCamp' }),
  mirror('qibiheli', '그는 자기 임금을 위해 흰 칼날을 무릅쓰고 저를 찔렀으니 충성스럽고 용맹한 사람입니다. 서로 알지도 못하는 사이인데 무슨 원한이 있겠습니까?'),
  adapted('godolbal', '...죽이지 않는가?', {
    choices: [
      { text: '“풀어 주어라.”', reply: [adapted('godolbal', '...은혜를 갚지는 못한다. 나는 고구려 사람이다.')] },
      { text: '“하력의 뜻대로 하라.”', reply: [adapted('qibiheli', '다음에 만나면 또 싸우자. 이번에는 내가 찌르겠다.')] },
    ],
  }),
  mirror(null, '마침내 놓아주었다.'),
  mirror(null, '군대는 안시성으로 갔다. 산이 험하고 군사가 날랬으며, 성주는 연개소문이 쳐도 굴복하지 않은 사람이었다. 그 이름은 역사책에 전하지 않는다.'),
];

export const ansiFarewell = [
  mirror(null, '645년 9월. 요동은 일찍 추워 풀이 마르고 물이 얼었다. 양식도 떨어져 가자 황제는 군대를 돌리게 했다. 고구려는 안시성을 지켜 냈다.', { scene: 'ansiFortress' }),
  mirror(null, '떠나는 군대가 성 아래에서 위세를 보이자 성안은 조용했다. 성주가 성에 올라 절하며 작별했다.'),
  adapted('ansiLord', '먼 길 조심히 가십시오. 다시 오셔도 이 성은 여기 있을 것입니다.', {
    choices: [
      { text: '비단 백 필을 보낸다', reply: [adapted('ansiLord', '적에게서 받는 상은 처음입니다.')] },
      { text: '말없이 성을 바라본다', reply: [adapted('lishiji', '제가 뒤를 막겠습니다. 저 성에서는 쫓아 나오지 않을 것입니다.')] },
    ],
  }),
  mirror(null, '황제는 굳게 지킨 것을 기리고, 임금 섬기는 이를 북돋우려고 비단 백 필을 주었다.'),
  mirror(null, '10월, 요택의 진흙길. 황제가 몸소 땔나무를 말안장에 묶어 날랐다. 눈보라에 젖은 병사들이 많이 죽자 길가에 불을 피우고 기다렸다.', { scene: 'liaoSnow' }),
];

export const ifWeizheng = [
  mirror('lishimin', '위징이 있었다면 내가 이 길을 떠나게 두지 않았을 것이다!', { scene: 'liaoSnow' }),
  mirror(null, '황제는 사람을 달려 보내 위징에게 제사하고, 쓰러뜨린 비석을 다시 세우게 했다.'),
  mirror(null, '도포는 여름부터 가을까지 해어지고 구멍이 났다. 갈아입으라고 하자 황제가 말했다. “군사들의 옷도 많이 해어졌는데 나만 새 옷을 입겠는가?”'),
  adapted('lizhi', '아버님, 제가 왔습니다. 이제 옷을 갈아입으셔도 됩니다.', {
    choices: [
      { text: '새 옷을 받는다', reply: [adapted('lizhi', '약속을 지키셨습니다.')] },
      { text: '“너는 나처럼 하지 마라.”', reply: [adapted('lizhi', '...예. 아버님의 책에도 그렇게 쓰여 있습니다.')] },
    ],
  }),
  mirror(null, '태자가 새 옷을 올리자 그제야 갈아입었다.'),
  mirror('lishimin', '내 장수들은 모두 늙었다. 요동을 얻은 것은 기쁘지 않으나 그대를 얻은 것이 기쁘다.'),
  adapted('xuerengui', '흰옷은 이제 그만 입겠습니다. 눈에 띄어서 부르신 것 아닙니까.'),
];

export const lastSpring = [
  mirror(null, '648년, 황제는 태자를 위해 『제범』 열두 편을 지었다. 몸을 닦고 나라를 다스리는 일이 모두 그 안에 있다고 했다.', { scene: 'snowTower' }),
  mirror('lishimin', '옛 어진 임금을 스승으로 삼아라. 나는 본받을 만하지 못하다. 나는 자리에 오른 뒤 잘못한 일이 많다. 비단과 구슬이 앞에서 끊이지 않았고, 궁전을 자주 지었으며, 먼 길을 다니며 백성을 번거롭게 했다.'),
  adapted('lizhi', '그 일들을 왜 책에 적으셨습니까?', {
    choices: [
      { text: '“숨기면 네가 똑같이 할 것이기 때문이다.”', reply: [adapted('lizhi', '...잊지 않겠습니다.')] },
      { text: '“위징이 시켰다.”', reply: [adapted('lizhi', '돌아가신 지 다섯 해가 지났습니다, 아버님. ...그분이라면 그러셨겠지요.')] },
    ],
  }),
  tang(null, '649년 5월, 태종이 함풍전에서 세상을 떠났다. 쉰두 살이었다.', { scene: 'zhaoling' }),
  mirror(null, '아사나사이와 계필하력은 함께 묻히기를 청했다. 황제가 미리 말려 두었다는 말을 듣고서야 그만두었다.'),
  adapted(null, '무덤 북쪽에는 그가 싸움터에서 탄 여섯 마리 말이 돌에 새겨졌다. 화살이 박힌 채로, 아직 달리고 있다.'),
];
