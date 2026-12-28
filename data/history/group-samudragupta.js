// 사무드라굽타 편의 시점·결과·전투 뒤 장면·탐구. 왕들의 자리를 정한 근거와 빼 놓은 사람은 docs/samudragupta.md에 정리했다.
const pillar = ['알라하바드 기둥 글 · 플리트 영역 『굽타 비문집』(1888)', 'https://archive.org/stream/in.ernet.dli.2015.180677/2015.180677.Corpus-Inscriptionum-Indicarum--Vol-3_djvu.txt'];
const vakataka = ['마줌다르·알테카르 편 『바카타카-굽타 시대』(1946)', 'https://archive.org/stream/in.ernet.dli.2015.189951/2015.189951.The-Vakataka-Gupta-Age_djvu.txt'];
const political = ['라이차우두리 『고대 인도 정치사』(1938)', 'https://archive.org/stream/dli.calcutta.10535/cu_pub421_djvu.txt'];
const banerji = ['바네르지 『굽타 제국의 시대』(1933)', 'https://archive.org/stream/in.ernet.dli.2015.126573/2015.126573.The-Age-Of-The-Imperial-Guptas_djvu.txt'];
const coins = ['앨런 『굽타 왕조 동전 목록』(1914)', 'https://archive.org/stream/dli.csl.5234/5234_djvu.txt'];
const raghu = ['칼리다사 『라구의 왕조』 · 라이더 영역', 'https://www.gutenberg.org/ebooks/16659'];
export const samudraguptaSources = { pillar, vakataka, political, banerji, coins, raghu };

const prince = '왕자 사무드라굽타', king = '왕 사무드라굽타', old = '늙은 왕 사무드라굽타';
const south = '때는 전하지 않음 · 340년대 남쪽 원정으로 가정';
const north = '때는 전하지 않음 · 350년 무렵으로 가정';

export const samudraguptaEvents = {
  samudragupta: {
    courtDay: [335,'335년 무렵으로 가정','파탈리푸트라의 궁정',prince,pillar],
    vinaString: [335,'335년 무렵으로 가정','파탈리푸트라',prince,coins],
    ahichhatra: [340,'340년 무렵으로 가정','아히차트라로 봄',king,pillar],
    kotaRope: [340,'340년 무렵으로 가정','꽃의 도시(파탈리푸트라로 보기도 함)',king,pillar],
    oldPillar: [341,'341년 무렵으로 가정','카우샴비로 보는 강가의 도시',king,pillar],
    southRoad: [344,south,'남쪽으로 가는 길',king,political],
    kosala: [345,south,'남쪽 코살라(오늘날의 시르푸르 둘레)',king,political],
    firstKnot: [345,south,'남쪽 코살라',king,pillar],
    mahakantara: [345,south,'마하칸타라, 큰 숲',king,political],
    tigerCoin: [345,south,'큰 숲을 나오는 길',king,coins],
    kaurala: [345,south,'카우랄라(손푸르 둘레로 본 설)',king,vakataka],
    wetLedger: [345,south,'마하나디강 가',king,vakataka],
    kottura: [346,south,'마헨드라산 기슭의 코투라',king,political],
    seaView: [346,south,'마헨드라산',king,raghu],
    eranda: [346,south,'에란다팔라(치카콜 가까운 바닷가)',king,political],
    devarashtra: [346,south,'데바라슈트라(엘라만칠리 둘레)',king,political],
    debtBook: [346,south,'데바라슈트라의 곳간',king,pillar],
    pishtapura: [346,south,'피슈타푸라(피타푸람)',king,political],
    tideNight: [346,south,'고다바리강 어귀',king,vakataka],
    avamukta: [346,south,'아바묵타(고다바리강 어귀로 놓음)',king,political],
    vengi: [347,south,'벵기(페다베기)',king,vakataka],
    sunLamp: [347,south,'벵기',king,vakataka],
    palakka: [347,south,'팔라카(넬로르 둘레)',king,political],
    kanchi: [347,south,'칸치로 가는 길목',king,political],
    farthest: [347,south,'칸치로 가는 길목',king,vakataka],
    kusthala: [347,south,'쿠스탈라푸라(쿠탈루르로 본 설)',king,political],
    twelveKnots: [347,south,'북쪽으로 돌아가는 길',king,pillar],
    northNews: [348,north,'파탈리푸트라',king,pillar],
    matila: [349,north,'불란드샤르 둘레로 놓음',king,political],
    sealClay: [349,north,'불란드샤르',king,political],
    mathura: [350,north,'마투라',king,vakataka],
    cutRope: [350,north,'마투라',king,pillar],
    susunia: [351,north,'벵골 서쪽의 수수니아 언덕',king,political],
    atavika: [352,north,'빈디아의 숲 나라',king,political],
    forestGate: [352,north,'빈디아의 숲',king,pillar],
    borderLetters: [355,'355년 무렵으로 가정','파탈리푸트라',king,pillar],
    lankaGuest: [360,'360년 무렵으로 가정 · 메가바르나의 때','파탈리푸트라와 붓다가야',king,vakataka],
    horseDay: [363,'363년 무렵으로 가정','파탈리푸트라',king,coins],
    lyreCoin: [365,'365년 무렵으로 가정','파탈리푸트라의 돈 만드는 곳',king,coins],
    stoneWords: [368,'368년 무렵으로 가정','아소카의 돌기둥 앞',old,pillar],
    lastNote: [375,'375년 무렵','파탈리푸트라',old,vakataka],
  },
};

const few = '날짜와 부대의 수, 싸움의 경과는 글에 없다.';
export const samudraguptaOutcomes = {
  'samudragupta/ahichhatra': ['왕이 제 힘으로 아추타와 나가세나를 뿌리째 뽑았다고 적혔다. 두 이름은 뒤에 북쪽 왕들의 목록에 다시 나온다.','왕은 이어 코타 집안의 사람을 붙잡게 했다. 갠지스와 야무나 사이의 길이 열렸다.',pillar],
  'samudragupta/kosala': ['코살라의 마헨드라가 사로잡혔다가 풀려났다. '+few,'남쪽 길의 첫 문이 열렸다. 이 땅에서는 뒷날에도 다른 왕들이 이어 다스렸다.',pillar],
  'samudragupta/mahakantara': ['마하칸타라의 비야그라라자가 사로잡혔다가 풀려났다. '+few,'숲을 지나자 동쪽 바다로 흐르는 큰 강이 나왔다.',political],
  'samudragupta/kaurala': ['카우랄라의 만타라자가 사로잡혔다가 풀려났다. '+few,'왕의 군대는 마헨드라산 쪽으로 내려간 것으로 본다.',vakataka],
  'samudragupta/kottura': ['산의 코투라를 다스리던 스와미닷타가 사로잡혔다가 풀려났다. '+few,'원정군이 동쪽 바닷가에 이르렀다.',political],
  'samudragupta/eranda': ['에란다팔라의 다마나가 사로잡혔다가 풀려났다. '+few,'바닷가 길을 따라 남쪽으로 갈 수 있게 되었다.',political],
  'samudragupta/devarashtra': ['데바라슈트라의 쿠베라가 사로잡혔다가 풀려났다. '+few,'왕의 관리들이 이긴 왕들의 재산을 돌려주느라 바빴다는 말이 글의 뒤쪽에 있다.',pillar],
  'samudragupta/pishtapura': ['피슈타푸라의 마헨드라기리가 사로잡혔다가 풀려났다. '+few,'고다바리강 어귀로 가는 길이 열렸다.',political],
  'samudragupta/avamukta': ['아바묵타의 닐라라자가 사로잡혔다가 풀려났다. '+few,'강을 건너 벵기의 땅으로 들어갔다.',political],
  'samudragupta/vengi': ['벵기의 하스티바르만이 사로잡혔다가 풀려났다. '+few,'살랑카야나 집안은 그 뒤로도 벵기를 다스렸다. 굽타의 관리가 이 땅을 다스린 흔적은 없다.',vakataka],
  'samudragupta/palakka': ['팔라카의 우그라세나가 사로잡혔다가 풀려났다. '+few,'칸치의 왕이 다스리는 땅이 눈앞에 있었다.',political],
  'samudragupta/kanchi': ['칸치의 비슈누고파가 사로잡혔다가 풀려났다. 싸운 곳이 칸치인지 그 북쪽인지는 알 수 없다.','팔라바 집안은 그대로 칸치를 다스렸다. 뒷날 남쪽의 큰 나라로 자란다.',political],
  'samudragupta/kusthala': ['쿠스탈라푸라의 다난자야가 사로잡혔다가 풀려났다. '+few,'글은 여기에 ‘남쪽의 다른 모든 왕’을 덧붙였다. 왕은 북쪽으로 돌아갔다.',pillar],
  'samudragupta/matila': ['마틸라는 뿌리째 뽑혔다고 적힌 북쪽 왕 아홉 가운데 두 번째다. '+few,'갠지스 위쪽 땅이 굽타의 것이 되었다.',pillar],
  'samudragupta/mathura': ['가나파티나가가 뿌리째 뽑혔다고 적혔다. '+few,'마투라에는 뒷날 굽타 왕들의 글이 남았다. 나가 집안의 딸은 사무드라굽타의 며느리가 되었다.',vakataka],
  'samudragupta/susunia': ['찬드라바르만이 뿌리째 뽑혔다고 적혔다. '+few,'벵골 서쪽이 굽타의 땅이 되었고, 동쪽의 사마타타는 세금을 내는 이웃으로 남았다.',political],
  'samudragupta/atavika': ['숲 나라의 모든 왕이 섬기는 사람이 되었다고 적혔다. 왕들의 이름도 수도 적지 않았다.','북쪽과 남쪽을 잇는 숲길을 쓸 수 있게 되었다.',pillar],
};

const by = (role, note, source) => ['현장', role, note, source];
const made = '전투 뒤에 나눈 말은 게임을 위해 지었다.';
export const samudraguptaAftermath = {
  'samudragupta/ahichhatra': [[null,'바퀴를 새긴 동전이 흙에 떨어져 굴러갔다. 수바드라가 발로 멈춰 세웠다.'],['nagasenaSG','새가 말한 게 맞지? 그 새 지금 어디 있나?',by('파드마바티의 왕',made+' 새 이야기는 『하르샤차리타』에서 가져왔다.',vakataka)],['harishenaSG','저희 진에 있습니다. 전하보다 말이 많습니다.',by('외교를 맡은 신하',made,pillar)]],
  'samudragupta/kosala': [[null,'성문이 안에서 열렸다. 신발 한 짝만 신은 왕이 걸어 나왔다.'],['dhruvabhutiSG','남쪽에서 처음 잡은 왕입니다. 어디에 모실까요?',by('큰 장군',made,pillar)],['samudragupta','우선 앉을 데부터. 그다음은 물어볼 게 있네.',by('굽타의 왕',made,pillar)]],
  'samudragupta/mahakantara': [[null,'벌집 하나가 비라카의 투구 위에 얹혀 있었다. 아무도 먼저 말하지 않았다.'],['honeyHeadSG','말해 줄걸 그랬나. …꿀은 가져가시오.',by('꿀 따는 대장',made,political)],['dhanakaSG','활줄이 겨우 말랐습니다. 이제 나가지요, 이 숲에서.',by('활줄 장인',made,political)]],
  'samudragupta/kaurala': [[null,'뗏목을 빌려 다친 사람들을 건넸다. 이긴 쪽과 진 쪽이 한 뗏목에 탔다.'],['raftHeadSG','건너는 값은 안 받겠소. 이미 걸어서들 건넜으니.',by('뗏목을 맡은 대장',made,vakataka)],['samudragupta','돌아올 때는 타지. 그때는 받게.',by('굽타의 왕',made,vakataka)]],
  'samudragupta/kottura': [[null,'굴러 내려온 돌들이 길 한가운데 쌓여 있었다. 석수 바드라카가 쓸 만한 것을 골랐다.'],['svamidattaSG','산을 가져가지는 못할 테고, 무엇을 가져가겠소?',by('산의 코투라 왕',made,political)],['samudragupta','저 위에서 보이는 것을 한번 보고 가겠소.',by('굽타의 왕',made,raghu)]],
  'samudragupta/eranda': [[null,'야자나무마다 화살이 빼곡했다. 고팔라의 코끼리가 떨어진 열매를 먼저 찾아냈다.'],['damanaSG','나무에 박힌 화살은 두고 가시오. 뽑으면 나무가 죽소.',by('에란다팔라의 왕',made,political)],['tilabhattakaSG','들었나? 나무 건 두고, 땅에 있는 것만 줍게!',by('기병 대장',made,political)]],
  'samudragupta/devarashtra': [[null,'잃어버린 세 번째 열쇠는 자물쇠에 꽂혀 있었다.'],['storeHeadSG','아침에 내가 잠그다가… 아니, 이러면 처음부터 열려 있던 건가?',by('열쇠를 맡은 대장',made,political)],['harishenaSG','그 대목은 글에서 빼겠습니다. 저희도 못 봤으니까요.',by('외교를 맡은 신하',made,pillar)]],
  'samudragupta/pishtapura': [[null,'두 성문이 모두 열리자 시장 사람들이 양쪽에서 내다보았다.'],['giriSG','내 이름은 마헨드라기리요. 받아 적는 분, 붙여서. 붙여서 쓰시오.',by('피슈타푸라의 왕',made+' 이름을 끊어 읽는 문제는 연구자들의 논쟁에서 가져왔다.',political)],['harishenaSG','붙여 쓰겠습니다. 읽는 사람이 끊는 건 저도 못 막습니다.',by('외교를 맡은 신하',made,pillar)]],
  'samudragupta/avamukta': [[null,'물이 빠지자 갈대밭에 신발 수십 짝이 나란히 박혀 있었다.'],['nilaSG','들었으면 나가시오. 다음 물이 곧 들어오니.',by('아바묵타의 왕',made,political)],['jalakaSG','저 왕 말이 맞소. 신발은 두고 뛰시오!',by('강어귀의 어부',made,political)]],
  'samudragupta/vengi': [[null,'구름이 걷히고 해가 났다. 싸움이 끝난 뒤였다.'],['sunGuardSG','조금만 일찍 나오시지.',by('신전을 지킨 대장',made,vakataka)],['hastivarmanSG','해를 탓하지 마라. 나왔으면 됐다. 등불 켤 시간이다.',by('벵기의 왕',made,vakataka)]],
  'samudragupta/palakka': [[null,'저녁이 되어서야 우그라세나의 밥 먹는 부대가 도착했다. 솥이 아직 뜨거웠다.'],['dustHeadSG','대장, 밥 왔습니다! …누가 이겼습니까?',by('뒤따르던 대장',made,political)],['ugrasenaSG','앉아라. 저쪽도 앉으라고 해라. 많이 해 왔구나.',by('팔라카의 왕',made,political)]],
  'samudragupta/kanchi': [[null,'왕이 가마에서 내려 못의 물을 떠 마셨다. 양쪽 군사들이 같은 물가에 앉았다.'],['bankHeadSG','거기는 깊다니까요!',by('못 둑을 맡은 대장',made,political)],['tilabhattakaSG','둑을 누가 쌓았는지 묻고 오겠습니다. 저희 고을에도 하나 있으면 좋겠습니다.',by('기병 대장',made,political)]],
  'samudragupta/kusthala': [[null,'다난자야가 활줄을 풀어 접었다. 단야가 가만히 귀를 기울였다.'],['dhananjayaSG','줄은 저 사람에게 주시오. 싸우면서 내 활 소리를 듣고 웃더군.',by('쿠스탈라푸라의 왕',made,political)],['dhanakaSG','비나에도 쓸 수 있겠습니다. 소리가 깊습니다.',by('활줄 장인',made,coins)]],
  'samudragupta/matila': [[null,'넓은 들에 북소리가 멎었다. 이번에는 아무도 밧줄을 꺼내지 않았다.'],['virakaSG','전하, 이 사람은… 안 묶습니까?',by('밧줄을 맡은 대장',made,pillar)],['samudragupta','묶지 않는다. 풀어 줄 생각이 없으니까.',by('굽타의 왕',made+' 북쪽 왕들을 풀어 주지 않았다는 것만 글에 근거가 있다.',pillar)]],
  'samudragupta/mathura': [[null,'뱀을 그린 깃발이 강물에 떠내려갔다. 아이 하나가 건져서 품에 넣었다.'],['tilabhattakaSG','빼앗아 올까요?',by('기병 대장',made,vakataka)],['samudragupta','두게. 저건 이제 그냥 천일세.',by('굽타의 왕',made,vakataka)]],
  'samudragupta/susunia': [[null,'바드라카가 바위에 새긴 글과 바퀴 그림을 손으로 더듬었다.'],['bhadrakaSG','잘 새겼습니다. 획이 고릅니다. 이건 안 지우는 게 좋겠습니다.',by('돌기둥지기',made,political)],['samudragupta','지우지 말게. 그 사람 부탁도 있었고.',by('굽타의 왕',made+' 바위 글은 지금도 남아 있다.',political)]],
  'samudragupta/atavika': [[null,'북소리가 멈추자 새소리가 들렸다. 숲이 처음부터 이만큼 시끄러웠다는 것을 다들 그제야 알았다.'],['drumHeadSG','물 좀 주시오. 물. 네 군데를 뛰었단 말이오.',by('숲의 북 대장',made,political)],['virakaSG','여기 있소. …한 사람이었다니. 나는 군대가 넷인 줄 알았소.',by('밧줄을 맡은 대장',made,political)]],
};

export const samudraguptaInquiry = {
  'samudragupta/ahichhatra': ['기둥 글이 이 승리를 ‘남의 도움 없이’ 이루었다고 쓴 까닭은 무엇일까?',['왕의 힘을 돋보이게 하려는 찬가의 말투다.','같은 글의 바로 다음 구절은 군대를 시켜 코타 집안 사람을 잡았다고 적었다. 왕에게는 군대가 있었다.'],['왕이 정말 혼자 두 나라와 싸웠다.','그렇게 읽을 수도 있는 말이지만, 왕의 신하가 왕을 기리려고 쓴 글이라는 점을 생각해야 한다.'],0,pillar],
  'samudragupta/kosala': ['‘코살라의 마헨드라’는 어느 코살라의 왕일까?',['갠지스 쪽 아요디아의 코살라다.','그 이름의 옛 나라가 있지만, 이 이름은 남쪽 땅의 왕들 목록에 들어 있다.'],['남쪽, 마하나디강 위쪽의 코살라다.','글이 남쪽 왕들을 적은 대목이고, 뒤이어 큰 숲이 나온다. 이름이 같은 땅이 둘이었다.'],1,political],
  'samudragupta/mahakantara': ['‘호랑이 왕’의 숲이 어디인지 왜 확실히 말할 수 없을까?',['같은 이름이 다른 비문에도 나오고, 글에는 ‘큰 숲’이라고만 적혔기 때문이다.','분델칸드의 비야그라와 같은 사람이라는 의견, 오리사 남쪽의 숲이라는 의견이 맞선다.'],['왕이 숨기라고 했기 때문이다.','그런 말은 없다. 그때 사람들은 다 아는 이름이라 설명하지 않았을 것이다.'],0,vakataka],
  'samudragupta/kaurala': ['‘카우랄라’를 옛 학자는 케랄라라고 고쳐 읽었다. 받아들일 수 있을까?',['글자를 고쳐야 하고 다른 왕들의 땅과도 너무 멀어 조심해야 한다.','케랄라는 서쪽 바다 끝이다. 요즘은 글자를 고치지 않고 동쪽에서 자리를 찾는 의견이 많다.'],['비슷하게 들리면 같은 곳이다.','소리가 닮은 땅 이름은 여럿이다. 플리트의 읽기도 글자를 고친 짐작이었다.'],0,political],
  'samudragupta/kottura': ['‘마헨드라기리 코투라카 스와미닷타’라는 이어진 글자를 어떻게 끊어 읽을까?',['끊는 자리에 따라 왕의 이름과 땅이 바뀐다. 여러 가능성을 견주어야 한다.','‘산의 코투라’라고도 읽고, ‘마헨드라기리’를 앞 도시의 왕 이름이라고도 읽는다. 옛 글에는 띄어쓰기가 없다.'],['글자가 있으니 뜻은 하나뿐이다.','산스크리트의 긴 겹말은 끊는 법이 여럿일 수 있다. 뜻을 정하는 것도 연구의 일이다.'],0,political],
  'samudragupta/eranda': ['에란다팔라를 서쪽으로 볼 때와 동쪽으로 볼 때 무엇이 달라질까?',['원정길 전체가 달라진다.','서쪽 칸데시라면 왕이 데칸을 빙 둘러 돌아온 셈이 되고, 동쪽 바닷가라면 같은 길로 오갔다고 볼 수 있다.'],['왕의 이름이 달라진다.','왕의 이름 다마나는 그대로다. 달라지는 것은 지도에 그릴 길이다.'],0,political],
  'samudragupta/devarashtra': ['이긴 왕들의 재산을 돌려주었다는 말은 무엇을 알려 줄까?',['굽타는 전쟁에서 아무것도 얻지 않았다.','선물과 세금 이야기도 같은 글에 있다. 앨런은 금화가 갑자기 많아진 까닭으로 남쪽 원정을 들었다.'],['땅을 빼앗기보다 왕들을 제자리에 두고 이익을 얻으려 했다.','멀리 있는 땅을 직접 다스리기는 어려웠을 것이다. 다만 얼마를 돌려주었는지는 모른다.'],1,coins],
  'samudragupta/pishtapura': ['왕의 이름이 ‘마헨드라’인지 ‘마헨드라기리’인지가 왜 문제가 될까?',['이름을 어디에서 끊느냐에 따라 다음 도시의 뜻도 달라지기 때문이다.','‘기리’는 산이라는 뜻이다. 왕의 이름에 붙이면 사람이고, 다음 도시에 붙이면 산 위의 코투라가 된다.'],['이름이 길수록 센 왕이기 때문이다.','이름의 길이와 힘은 상관이 없다.'],0,political],
  'samudragupta/avamukta': ['자리를 모르는 나라를 게임의 지도에 놓을 때 무엇을 밝혀야 할까?',['모른다는 것과 어떤 짐작을 골랐는지다.','아바묵타는 땅을 알 수 없다. 이 전투는 왕의 이름과 닮은 닐라팔리 항구에 기대어 강어귀에 놓았다.'],['지도에 그렸으니 확실한 곳으로 적는다.','그림은 근거가 아니다. 지도가 그럴듯할수록 짐작이라고 밝혀야 한다.'],0,political],
  'samudragupta/vengi': ['하스티바르만의 후손이 계속 벵기를 다스렸다는 사실은 무엇을 뒷받침할까?',['기둥 글이 지어낸 이야기라는 것.','왕의 이름은 벵기 쪽 글에도 있어 실제 사람이다. 이름까지 지어낸 것은 아니다.'],['왕을 사로잡았다가 풀어 주었다는 말.','남쪽에 굽타의 관리를 둔 흔적이 없고 옛 집안이 이어졌다. 글의 말과 잘 맞는다.'],1,vakataka],
  'samudragupta/palakka': ['남쪽 왕들이 한데 뭉쳐 싸웠다는 의견은 어떻게 보아야 할까?',['가능한 짐작이지만 글에는 그런 말이 없다.','여러 왕이 칸치의 왕을 도왔다고 본 학자가 있었다. 기둥 글은 이름만 늘어놓았을 뿐이다.'],['이름이 나란히 있으니 함께 싸운 것이 확실하다.','목록은 싸움의 편을 알려 주지 않는다. 자리가 가까운 왕끼리 모아 적었을 수도 있다.'],0,political],
  'samudragupta/kanchi': ['왕이 칸치까지 갔는지를 왜 의심할까?',['칸치의 왕 이름은 있지만 칸치에서 싸웠다는 말은 없기 때문이다.','비슈누고파가 북쪽으로 나와 맞섰을 수도 있다. 왕의 이름이 나온 것과 도시에 간 것은 다르다.'],['칸치라는 도시가 그때 없었기 때문이다.','칸치는 그보다 훨씬 앞서 이름난 도시였다.'],0,political],
  'samudragupta/kusthala': ['‘남쪽의 다른 모든 왕’이라는 말은 어떻게 읽어야 할까?',['남쪽 끝까지 모든 왕을 이겼다.','촐라와 판디야의 이름은 없다. 이름을 대지 않은 승리는 조심해서 읽어야 한다.'],['이름을 댄 열둘 말고는 확인할 수 없는 찬가의 맺음말이다.','시인은 목록을 크게 끝맺고 싶었을 것이다. 확실한 것은 이름이 나온 왕들뿐이다.'],1,pillar],
  'samudragupta/matila': ['북쪽 왕들은 왜 풀어 주지 않았을까?',['글에는 까닭이 없다. 도읍과 가까워 직접 다스리려 했을 것이라고 짐작한다.','갠지스 평야는 세금과 길이 모인 땅이었다. 그래도 이것은 결과를 보고 한 짐작이다.'],['북쪽 왕들이 더 나쁜 사람이었기 때문이다.','이긴 쪽의 글에도 그런 말은 없다. 진 쪽의 말은 남아 있지 않다.'],0,vakataka],
  'samudragupta/mathura': ['동전이 많이 나온 곳을 왕의 땅으로 보아도 될까?',['좋은 실마리지만 확실한 증거는 아니다.','돈은 장사를 따라 멀리 가기도 한다. 그래서 가나파티나가를 비디샤의 왕으로 보는 의견도 있다.'],['동전이 나온 곳은 모두 그 왕의 땅이다.','로마의 금화도 인도에서 나온다. 로마가 인도를 다스린 것은 아니다.'],0,vakataka],
  'samudragupta/susunia': ['수수니아 바위의 찬드라바르만이 기둥 글의 왕이라고 보는 까닭은 무엇일까?',['이름과 때, 땅이 잘 맞는다.','서쪽 만다소르 집안의 왕이라는 의견도 있었으나, 바위 글을 새로 읽은 뒤로 벵골의 왕이라고 보는 사람이 많다.'],['바위에 사무드라굽타에게 졌다고 적혀 있다.','바위 글은 비슈누에게 바친 짧은 글이다. 싸움 이야기는 없다.'],0,political],
  'samudragupta/atavika': ['‘섬기는 사람으로 삼았다’는 말은 숲 사람들에게 무슨 뜻이었을까?',['기둥 글만으로는 알 수 없다. 숲 사람들의 말은 남아 있지 않다.','세금인지, 군사인지, 길을 여는 일인지 적지 않았다. 이긴 쪽에서 붙인 말이라는 점을 기억해야 한다.'],['모두 궁궐에서 일하게 되었다.','그런 기록은 없다. 숲은 그 뒤로도 왕의 힘이 잘 닿지 않는 곳이었다.'],0,pillar],
};

export const samudraguptaStoryInquiry = {
  'samudragupta/courtDay': ['아버지가 눈물을 흘린 장면은 왜 글에 넣었을까?',['다른 왕자들이 있었지만 이 아들이 정당하게 골라졌다고 알리려고.','형제들의 시든 얼굴까지 적은 것을 보면 자리를 두고 말이 있었을지도 모른다.'],['아버지가 겁이 많다는 것을 알리려고.','찬가는 왕의 집안을 낮추려는 글이 아니다.'],0,pillar],
  'samudragupta/firstKnot': ['사로잡은 왕을 풀어 준 일은 너그러움이었을까, 셈이었을까?',['둘 다였을 수 있다.','글은 은혜라고 부르지만, 먼 땅을 지키는 데 드는 군대와 돈을 아낀 셈이기도 하다.'],['글에 은혜라고 했으니 셈은 없었다.','글을 쓴 사람은 왕의 대신이다. 까닭을 가장 좋게 적었을 것이다.'],0,pillar],
  'samudragupta/farthest': ['남쪽에서 졌다는 의견을 이 열전은 왜 사실로 적지 않았을까?',['진 왕은 이야기의 주인공이 될 수 없어서.','진 싸움도 근거가 있으면 적는다. 이 열전의 다른 편에도 진 싸움이 많다.'],['짐작을 뒷받침하는 옛 기록이 없어서.','반대로 크게 이겼다는 말도 이긴 쪽 글에만 있다. 그래서 두 가지를 다 밝혔다.'],1,vakataka],
  'samudragupta/borderLetters': ['먼 나라 왕들이 고개를 숙였다는 말을 그대로 믿어도 될까?',['외교 선물을 복종으로 적었을 수 있어 조심해야 한다.','심할라의 왕은 절 지을 허락을 청하며 선물을 보냈다. 중국 쪽 기록에는 싸움도 복종도 없다.'],['돌에 새긴 글이니 틀릴 수 없다.','돌은 오래가지만 새긴 사람의 뜻도 함께 남긴다.'],0,vakataka],
  'samudragupta/stoneWords': ['한 신하의 글이 전쟁의 거의 유일한 기록일 때 어떻게 읽어야 할까?',['이름과 땅은 다른 자료와 견주고, 꾸민 말은 꾸민 말로 읽는다.','하스티바르만과 비슈누고파의 이름은 남쪽 자료와도 맞는다. ‘백 번의 싸움’은 숫자가 아니라 칭찬일 것이다.'],['하나뿐이니 모두 믿거나 모두 버린다.','한 글 안에도 믿을 만한 곳과 부풀린 곳이 섞여 있다.'],0,pillar],
};

export const samudraguptaSites = {
  'samudragupta/ahichhatra': { name:'아추타·나가세나와의 싸움', aliases:['아히차트라','파드마바티','나가세나'] },
  'samudragupta/kosala': { name:'남쪽 코살라 원정', aliases:['코살라','시르푸르','마헨드라'] },
  'samudragupta/mahakantara': { name:'마하칸타라 원정', aliases:['큰 숲','비야그라라자'] },
  'samudragupta/kaurala': { name:'카우랄라 원정', aliases:['만타라자','손푸르','마하나디강'] },
  'samudragupta/kottura': { name:'코투라 원정', aliases:['마헨드라산','스와미닷타','코투르'] },
  'samudragupta/eranda': { name:'에란다팔라 원정', aliases:['다마나','치카콜','스리카쿨람'] },
  'samudragupta/devarashtra': { name:'데바라슈트라 원정', aliases:['쿠베라','엘라만칠리'] },
  'samudragupta/pishtapura': { name:'피슈타푸라 원정', aliases:['피타푸람','마헨드라기리'] },
  'samudragupta/avamukta': { name:'아바묵타 원정', aliases:['닐라라자','닐라팔리','고다바리강'] },
  'samudragupta/vengi': { name:'벵기 원정', aliases:['하스티바르만','살랑카야나','페다베기'] },
  'samudragupta/palakka': { name:'팔라카 원정', aliases:['우그라세나','넬로르'] },
  'samudragupta/kanchi': { name:'칸치의 비슈누고파와의 싸움', aliases:['칸치푸람','팔라바','비슈누고파'] },
  'samudragupta/kusthala': { name:'쿠스탈라푸라 원정', aliases:['다난자야','쿠탈루르'] },
  'samudragupta/matila': { name:'마틸라와의 싸움', aliases:['불란드샤르','마틸라'] },
  'samudragupta/mathura': { name:'가나파티나가와의 싸움', aliases:['마투라','나가','가나파티나가'] },
  'samudragupta/susunia': { name:'찬드라바르만과의 싸움', aliases:['수수니아','푸슈카라나','포카란'] },
  'samudragupta/atavika': { name:'숲 나라 원정', aliases:['아타비카','빈디아','열여덟 숲'] },
};

export const samudraguptaLife = {
  title:'눈물로 고른 아들이 남쪽 왕들은 풀어 주고 북쪽 왕들은 뿌리째 뽑은 뒤, 비나를 타는 모습을 돈에 새기다',
  ties:[['찬드라굽타 1세','아버지. 궁정 사람들 앞에서 아들을 끌어안고 나라를 맡겼다.','courtDay'],
    ['하리셰나','대신이자 시인. 왕의 전쟁을 전하는 거의 하나뿐인 글을 지었다.','stoneWords'],
    ['비슈누고파','칸치의 왕. 가장 먼 곳에서 맞섰고 풀려났다.','farthest'],
    ['가나파티나가','나가 집안의 왕. 풀려나지 못한 아홉 가운데 한 사람.','cutRope'],
    ['찬드라굽타 2세','아들. 굽타 왕조의 가장 이름난 왕이 된다.','lastNote']],
  years:[['335년 무렵으로 가정','아버지의 뒤를 이을 사람으로 골라졌다.'],
    ['340년 무렵으로 가정','아추타와 나가세나를 이겼다.'],
    ['345~347년으로 가정','남쪽의 왕 열둘을 사로잡았다가 풀어 주었다.'],
    ['349~351년으로 가정','북쪽의 왕들을 없애고 땅을 차지했다.'],
    ['352년 무렵으로 가정','숲 나라의 왕들을 섬기게 했다.'],
    ['360년 무렵으로 가정','심할라의 왕에게 붓다가야에 절을 짓도록 허락했다.'],
    ['360년대로 가정','말 제사를 지내고 금화를 나누어 주었다.'],
    ['375년 무렵','세상을 떠났다.']],
  impact:'갠지스 평야를 하나로 묶고, 둘레의 왕과 부족들은 제자리에 둔 채 선물과 세금을 받았다. 아들과 손자의 때에 이 땅에서 문학과 수학, 조각이 꽃피었다. 그러나 그 넓은 나라의 시작에는 뿌리째 뽑힌 왕과 이름조차 적히지 않은 숲의 왕들이 있었다. 그들의 말은 전하지 않는다.',
  question:'먼 곳에는 너그럽고 가까운 곳에는 가혹했던 왕을 너그러운 왕이라고 부를 수 있을까?',
  reading:'이 열전의 뼈대는 하리셰나가 지은 돌기둥 글 하나다. 왕의 신하가 왕을 기리려고 쓴 글이고, 첫머리의 시는 돌이 벗겨져 많이 깨졌다. 왕들의 이름은 있지만 해와 날짜, 싸움의 경과는 없다. 그래서 전투의 순서와 연도는 땅의 차례를 따라 정한 가정이며, 자리를 모르는 나라는 짐작이라고 밝혔다. 왕이 자리에 오른 해도 325년에서 350년까지 의견이 갈린다. 루드라데바, 나가닷타, 난딘, 발라바르만은 땅조차 짐작하기 어려워 전투로 만들지 않았다.',
  sources:[pillar,vakataka,political,banerji,coins,raghu],
};
