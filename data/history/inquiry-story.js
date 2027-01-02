import { thirtyEighthStories } from './group38.js';
import { thirtySeventhStories } from './group37.js';
import { thirtySixthStories } from './group36.js';
import { thirtyFifthStories } from './group35.js';
import { thirtyFourthStories } from './group34.js';
import { thirtyThirdStories } from './group33.js';
import { thirtyFirstStories } from './group31.js';
import { thirtiethStories } from './group30.js';
import { twentyNinthStories } from './group29.js';
import { twentyEighthStories } from './group28.js';
import { twentySeventhStories } from './group27.js';
import { twentySixthStories } from './group26.js';
import { twentyFifthStories } from './group25.js';
import { twentyFourthStories } from './group24.js';
import { twentyThirdStories } from './group23.js';
import { twentySecondStories } from './group22.js';
import { twentyFirstStories } from './group21.js';
import { twentiethStories } from './group20.js';
import { nineteenthStories } from './group19.js';
import { group32Stories } from './group32.js';
import { murongkeStoryInquiry } from './group-murongke.js';
import { eighteenthStories } from './group18.js';
import { seventeenthStories } from './group17.js';
import { sixteenthStories } from './group16.js';
import { fifteenthStories } from './group15.js';
import { fourteenthStories } from './group14.js';
import { thirteenthStories } from './group13.js';
import { twelfthStories } from './group12.js';
import { eleventhStories } from './group11.js';
import { tenthStories } from './group10.js';
import { eighthStories } from './group8.js';
import { seventhStories } from './group7.js';
import { ninthStories } from './group9.js';
import { sixthStories } from './group6.js';
import { fifthStories } from './group5.js';
import { fourthStories } from './group4.js';
import { thirdStories } from './group3.js';
import { secondStories } from './group2.js';
// 일반 이야기의 마지막 대사까지 읽었을 때만 표시한다. 전투 결과를 빌려 쓰지 않는다.
import { ismailStoryInquiry } from './group-ismail.js';
import { shershahStoryInquiry } from './group-shershah.js';
import { tuobataoStoryInquiry } from './group-tuobatao.js';
import { licunxuStoryInquiry } from './group-licunxu.js';
import { rajendraStoryInquiry } from './group-rajendra.js';
import { theodoricStoryInquiry } from './group-theodoric.js';
import { clovisStoryInquiry } from './group-clovis.js';
import { yusufStoryInquiry } from './group-yusuf.js';
import { abdrahmanStoryInquiry } from './group-abdrahman.js';
import { suppiluliumaStoryInquiry } from './group-suppiluliuma.js';
import { samudraguptaStoryInquiry } from './group-samudragupta.js';
import { ezanaStoryInquiry } from './group-ezana.js';
import { henriIVStoryInquiry } from './group-henriIV.js';
import { seleukosStoryInquiry } from './group-seleukos.js';
import { kulteginStoryInquiry } from './group-kultegin.js';
import { trinringStoryInquiry } from './group-trinring.js';
import { ghoridStoryInquiry } from './group-ghorid.js';
import { sonnialiStoryInquiry } from './group-sonniali.js';
import { svyatoslavStoryInquiry } from './group-svyatoslav.js';
import { charlesboldStoryInquiry } from './group-charlesbold.js';
import { jagielloStoryInquiry } from './group-jagiello.js';
import { askiaStoryInquiry } from './group-askia.js';
import { jaumeStoryInquiry } from './group-jaume.js';
import { davitStoryInquiry } from './group-davit.js';
import { aloomaStoryInquiry } from './group-alooma.js';
import { kaloyanStoryInquiry } from './group-kaloyan.js';
import { afonsoStoryInquiry } from './group-afonso.js';
import { ranjitStoryInquiry } from './group-ranjit.js';
import { belaStoryInquiry } from './group-bela.js';
import { dusanStoryInquiry } from './group-dusan.js';
import { ahmadshahStoryInquiry } from './group-ahmadshah.js';
import { ottokarStoryInquiry } from './group-ottokar.js';
import { eupatorStoryInquiry } from './group-eupator.js';
import { muminStoryInquiry } from './group-mumin.js';
import { yaqubStoryInquiry } from './group-yaqub.js';
import { elcidStoryInquiry } from './group-elcid.js';
import { hayreddinC5StoryInquiry } from './group-hayreddinC5.js';
import { doriaC5StoryInquiry } from './group-doriaC5.js';
import { cordobaADStoryInquiry } from './group-cordobaAD.js';
import { bayardStoryInquiry } from './group-bayard.js';
import { cheokStoryInquiry } from './group-cheok.js';
import { ganningStoryInquiry } from './group-ganning.js';
import { masayukiStoryInquiry } from './group-masayuki.js';
import { xenophonStoryInquiry } from './group-xenophon.js';
import { bayezidYStoryInquiry } from './group-bayezidY.js';
import { koxingaStoryInquiry } from './group-koxinga.js';
import { aurelianStoryInquiry } from './group-aurelian.js';
import { goseonjiStoryInquiry } from './group-goseonji.js';
import { deruyterStoryInquiry } from './group-deruyter.js';
import { philipStoryInquiry } from './group-philip.js';
import { lythuongkietStoryInquiry } from './group-lythuongkiet.js';
import { yanggyuStoryInquiry } from './group-yanggyu.js';

const sg = (volume, section) => ['삼국지 권'+volume+' '+section,'https://zh.wikisource.org/wiki/三國志/卷'+volume];
export const storyInquiries = {
  ...seventhStories, ...eighthStories, ...group32Stories, ...twentyThirdStories, ...twentySecondStories, ...twentyFirstStories, ...twentiethStories, ...nineteenthStories, ...eighteenthStories, ...seventeenthStories, ...sixteenthStories, ...fifteenthStories, ...fourteenthStories, ...thirteenthStories, ...twelfthStories, ...eleventhStories, ...tenthStories, ...ninthStories, ...sixthStories, ...fifthStories,
  ...fourthStories,
  ...thirdStories,
  ...secondStories,
  'kimjong/ep133x1': [
    '육진 개척에서 새 고을의 숫자만으로는 읽기 어려운 변화는?',
    ['새 고을에 살게 된 사람과 그 땅을 떠난 사람의 사정이다.', '조선은 남쪽 주민을 이주시켰다. 압력을 느낀 여진 집단 중에는 서쪽으로 옮겨 간 이들도 있었다. 사발은 이 두 움직임을 떠올리도록 지어낸 물건이다.'],
    ['김종서가 한 해에 여섯 성을 다 쌓은 방법이다.', '고을을 옮기고 승격한 일도 있었다. 1434년부터 이어진 작업은 1449년 부령부가 설치될 때까지 계속됐다.'],0,['한국민족문화대백과사전 · 육진','https://encykorea.aks.ac.kr/Article/E0042168']],
  'kimjong/ep133order': [
    '세종의 지시를 읽고 1437년 봄에 관해 말할 수 있는 범위는?',
    ['김종서가 바로 강을 건너 야전에서 승리했다.', '싸울 준비를 한다는 말은 전투 보고와 다르다. 출전 날짜와 전과는 별도의 근거가 필요하다.'],
    ['출병할 때를 살피면서 정보를 더 모으게 했다.', '왕은 날씨와 사람의 형편을 살폈다. 기회를 놓치지 않으려는 지휘관에게 준비와 보고를 계속하라고 했다.'],1,['세종실록 · 세종 19년 4월 13일','https://sillok.history.go.kr/id/kda_11904013_003']],
  'kimjong/ep133history': [
    '『고려사』를 올린 뒤 『고려사절요』를 더 편찬한 이유는?',
    ['같은 시기에 있었던 여러 일을 해마다 이어서 읽기 위해서다.', '인물과 제도 등에 따라 나눈 기전체와 연도순으로 사건을 이어 간 편년체는 같은 시대를 다르게 보여 준다.'],
    ['고려 말의 역사를 전부 지우기 위해서다.', '편찬 방식에 관한 건의가 남아 있다. 고려 말의 일을 지우려 했다고 볼 근거는 없다.'],0,['한국민족문화대백과사전 · 김종서','https://encykorea.aks.ac.kr/Article/E0010494']],
  'luxun/ep116x3': [
    '의도에 들어간 육손이 금·은·동으로 만든 관인을 청한 까닭은?',
    ['공을 세운 자기 부하에게 전리품을 나눠 주려 했다.', '금과 은이라는 재료만 보면 포상처럼 보인다. 하지만 육손전은 관인을 받을 사람을 새로 귀순한 이들이라고 명시한다.'],
    ['새로 귀순한 이들에게 맡길 지위를 인정해 주려 했다.', '여러 성의 관리와 지역 우두머리가 항복한 뒤 육손이 청한 것은 관직을 나타내는 도장이었다. 점령 뒤 현지 사람들을 통해 다스릴 준비로 읽을 수 있다.'],
    1,sg(58,'육손전')
  ],
  'luxun/ep116x8': [
    '양양 앞에서 전령을 잃고 물까지 줄었는데 왜 육손은 성 쪽으로 나아갔을까?',
    ['위군의 눈을 성벽으로 돌려 배를 뺄 틈을 벌려고 했다.', '성으로 급히 돌아간 위군이 오군의 속셈을 알아차리기 전에 제갈근이 배를 정돈할 수 있었다.'],
    ['육지로 성을 점령해 줄어든 물길을 대신 쓰려고 했다.', '육손은 성을 향해 갔다가 배로 돌아왔다. 위군은 대오를 갖춘 오군을 덮칠 기회를 잡지 못했다.'],
    0,sg(58,'육손전')
  ],
  'gimchunchu/ep115x0': [
    '고구려에 붙잡힌 김춘추에게 김유신의 목소리가 들리는 까닭은?',
    ['김유신도 평양에 함께 갇혀 있었다.', '두 사람이 한 자리에서 말을 주고받은 듯 들리지만 이 장면은 회상이다. 김유신은 신라에서 움직였다.'],
    ['김춘추가 신라에 있는 벗과의 약속을 떠올렸다.', '『삼국사기』에는 예순 날이 지나자 김유신이 신라에서 용사를 모았다고 나온다. 문밖의 발소리와 대사의 표현은 각색이다.'],
    1, ['삼국사기 권41 · 김유신 상','https://db.history.go.kr/id/sg_041r_0020_0190']
  ],
  'jiangwei/ep132x7Story': [
    '강유와 함께 도수로 향한 장수에게는 어떤 사정이 있었을까?',
    ['장익은 출병에 반대했지만 강유를 따라갔다.', '장익은 나라가 작고 백성이 지쳤다고 간언했다. 강유는 뜻을 바꾸지 않았고 장익도 함께 길을 떠났다.'],
    ['지난해 싸운 장억이 생각을 바꿔 찬성했다.', '장억과 장익은 다른 장수다. 지난해 전사한 장억과 달리 이번 출병에 반대하고도 동행한 이는 장익이다.'],
    0, sg('45','장익전')
  ],
  'kimsimin/farewell': [
    '상여가 지나갈 때 들린 “돌아오시오”라는 말은 어떤 자료로 읽어야 할까?',
    ['김시민이 마지막 순간에 남긴 유언이다.', '사람들이 옛일을 떠올리는 장면이다. 유언의 문구가 전해진다는 뜻으로 읽으면 시간과 말의 성격을 모두 놓치게 된다.'],
    ['피란민을 불러 모은 일을 되살린 대사다.', '전란 중 흩어진 백성을 모아 진주를 지키던 일을 바탕으로 했다. 집을 함께 고치자는 말은 게임에서 지었다.'],
    1, ['한국민족문화대백과사전 · 김시민','https://encykorea.aks.ac.kr/Article/E0009658']
  ],
  'sunjian/farewell': [
    '손견이 전사한 해를 두고 『삼국지』 본문과 주석의 연도가 다르다. 어떻게 옮기면 좋을까?',
    ['본문과 주석이 인용한 기록의 연도를 나눠 적는다.', '본문의 초평 3년과 주석이 인용한 『영웅기』의 초평 4년은 한 해 차이가 난다. 어느 기록을 따랐는지 밝혀야 한다.'],
    ['주석에 적힌 해가 본문의 연도를 바로잡았다고 적는다.', '주석은 다른 기록을 인용하기도 한다. 다른 연도를 함께 실었다는 사실만으로 어느 쪽이 확정됐다고 할 수 없다.'],
    0, sg('46','손견전과 배송지 주')
  ],
  'staufen/farewell': [
    '살레프강에서 황제가 숨진 뒤에도 프리드리히가 군대를 이끌었다는 말은 어떻게 이해할까?',
    ['아버지와 같은 이름을 쓴 아들이 남은 병력을 이끌었다.', '슈바벤 공작 프리드리히는 황제의 아들이었다. 아버지의 말고삐를 제 안장에 매는 모습은 지휘가 이어지는 과정을 그린 각색이다.'],
    ['다른 기록에서는 황제가 강을 건너 살아남았다는 뜻이다.', '같은 이름이 거듭 나온다고 해서 생존을 뜻하지는 않는다. 황제와 그 아들인 슈바벤 공작을 구별해야 한다.'],
    0, ['프리드리히 6세 · 십자군 원정 (영문 개설)','https://en.wikipedia.org/wiki/Frederick_VI,_Duke_of_Swabia']
  ],
  'sunce/niuzhuStory': [
    '주유가 손책에게 배에 탄 군사들의 끼니를 묻는다. 두 사람의 관계를 보여 주는 기록은?',
    ['주유는 손책에게 창고의 위치만 전했다.', '우저의 창고를 바라보는 대사는 각색이다. 손책이 주유에게 고마워한 일은 훨씬 구체적인 지원이었다.'],
    ['주유가 군사와 배, 군량까지 마련해 주었다.', '주유전에 인용된 『강표전』은 손책이 어린 시절부터의 우정과 단양에서 받은 지원을 함께 언급했다고 전한다.'],
    1, sg('54','주유전 주석의 강표전')
  ],
  'lvbu/lbFinalStory': [
    '진궁이 성 안팎에서 협공하자고 했다. 여포가 출격했으니 그 계책이 실행된 걸까?',
    ['출격 기록만으로 진궁과의 협공까지 입증되지는 않는다.', '주석에 인용된 『위씨춘추』에 따르면 여포는 한때 수긍했으나 끝내 그만두었다. 제안과 실행은 구별해야 한다.'],
    ['기병이 성 밖으로 나갔으니 안팎의 협공이 이뤄졌다.', '협공이라면 안에 남은 부대가 어떻게 호응했는지도 살펴야 한다. 진궁의 대사는 계획을 들려주는 장면이다.'],
    0, sg('07','여포전 주석의 위씨춘추')
  ],
  'xiahouyuan/ep145x4Story': [
    '기산을 구하러 가면서 하후연이 장합을 앞세웠다. 기록으로 확인할 수 있는 범위는?',
    ['장합이 마초와 싸우는 동안 하후연이 군량을 날랐다.', '장합이 먼저 도착했지만 마초는 맞붙기 전에 물러났다. 구원군의 교전은 별도 재현에서만 체험한다.'],
    ['장합이 앞장서고 하후연이 뒤에서 군량을 맡았다.', '『삼국지』는 선발대와 보급을 나누어 맡은 일을 전한다. 군대를 보낸 사실과 실제로 맞붙었는지는 별개의 문제다.'],
    1, sg('09','하후연전')
  ],
  ...ismailStoryInquiry,
  ...shershahStoryInquiry,
  ...tuobataoStoryInquiry,
  ...licunxuStoryInquiry,
  ...rajendraStoryInquiry,
  ...theodoricStoryInquiry,
  ...clovisStoryInquiry,
  ...yusufStoryInquiry,
  ...abdrahmanStoryInquiry,
  ...suppiluliumaStoryInquiry,
  ...samudraguptaStoryInquiry,
  ...ezanaStoryInquiry,
  ...henriIVStoryInquiry,
  ...seleukosStoryInquiry,
  ...kulteginStoryInquiry,
  ...trinringStoryInquiry,
  ...murongkeStoryInquiry,
  ...ghoridStoryInquiry,
  ...sonnialiStoryInquiry,
  ...svyatoslavStoryInquiry,
  ...charlesboldStoryInquiry,
  ...jagielloStoryInquiry,
  ...askiaStoryInquiry,
  ...jaumeStoryInquiry,
  ...davitStoryInquiry,
  ...aloomaStoryInquiry,
  ...kaloyanStoryInquiry,
  ...afonsoStoryInquiry,
  ...ranjitStoryInquiry,
  ...belaStoryInquiry,
  ...dusanStoryInquiry,
  ...ahmadshahStoryInquiry,
  ...ottokarStoryInquiry,
  ...eupatorStoryInquiry,
  ...yaqubStoryInquiry, ...yanggyuStoryInquiry, ...elcidStoryInquiry, ...hayreddinC5StoryInquiry, ...doriaC5StoryInquiry, ...cordobaADStoryInquiry, ...bayardStoryInquiry, ...cheokStoryInquiry, ...ganningStoryInquiry, ...masayukiStoryInquiry, ...xenophonStoryInquiry, ...bayezidYStoryInquiry, ...koxingaStoryInquiry, ...aurelianStoryInquiry, ...goseonjiStoryInquiry, ...deruyterStoryInquiry, ...philipStoryInquiry, ...lythuongkietStoryInquiry, ...muminStoryInquiry,
  ...twentyFourthStories,
  ...twentyFifthStories,
  ...twentySixthStories,
  ...twentyEighthStories,
  ...twentyNinthStories,...thirtiethStories,...thirtyFirstStories,...thirtyThirdStories,...thirtyFourthStories,...thirtyFifthStories,...thirtySixthStories,...thirtySeventhStories,...thirtyEighthStories,
  ...twentySeventhStories,
};
