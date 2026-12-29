import { mission, prepareMissions } from './campaigns/group30-missions.js';
import { adapted as A } from './stories/lines.js';
import { at } from './battles/army.js';
import { boyaca, gameza, vargas } from './battles/bolivar/andes.js';
import { araure, barbula, carabobo1814, chiriguana, cucuta, ingenio, laPuerta, sanMateo, taguanes, vigirima } from './battles/bolivar/liberator.js';
import { calabozo, casacoima, rincon, semen } from './battles/bolivar/plains.js';
import { bombona, carabobo, ibarra, junin } from './battles/bolivar/south.js';
import { angosturaHall, ayacucho, bogotaEntry, floodedPlain, frozenPass, guayaquil, homeAgain, lastRoom, pascoReview, piarTrial, ploughedSea, potosiPeak, quitoBalcony, riverHorses, rookArm, santaAna, saviours, septemberNight } from './stories/bolivar/colombia.js';
import { disobeyed, falseLetter, februaryPyres, flagBearer, jamaicaNight, liberatorName, lostFortress, petionPromise, princesGame, rainyExodus, richOrphan, romanHill, shakenEarth, teresa, warToDeath } from './stories/bolivar/young.js';

// 시몬 볼리바르 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 볼리바르가 몸소 지휘한 싸움만 담는다.
// 라스트린체라스는 델루야르가, 케세라스 델 메디오는 파에스가, 피친차와 아야쿠초는 수크레가 이끌어 이야기로 다룬다.
export const steps = [
  { id: 'richOrphan', name: '부잣집 고아', lines: richOrphan },
  { id: 'princesGame', name: '왕자와의 공놀이', lines: princesGame },
  { id: 'teresa', name: '여덟 달의 결혼', lines: teresa },
  { id: 'romanHill', name: '로마 언덕의 맹세', lines: romanHill },
  ...mission('bvValencia','골목 저편의 동포','chiriguana','grove','hold','발렌시아 왕당파','골목의 수비대',[
    A(null,'1811년 여름. 독립을 선언한 카라카스와 달리 발렌시아에서는 왕을 따르는 사람들이 무기를 들었다. 미란다가 이끄는 진압군에 볼리바르도 합류했다.',{scene:'caracasEntry'}),
    A(null,'골목 안에서 총성이 나자 창문 하나가 닫혔다. 그 옆집 창문은 꼼짝도 하지 않았다.'),
    A('bolivar','같은 나라 안에서 내 편이 어느 집에 있는지도 모르겠군. 모퉁이를 돌 때마다 앞사람에게 신호를 보내게.'),
  ],'미란다의 부대가 나아가는 동안 골목 입구를 지키시오.'),
  { id: 'shakenEarth', name: '성목요일의 지진', lines: shakenEarth },
  ...mission('bvCabello','도시로 향한 포구','chiriguana','fort','hold','산펠리페 반란군','항구의 반란군',[
    A(null,'1812년 6월 말. 푸에르토카베요를 맡은 볼리바르에게 포성이 들렸다. 바다를 지켜야 할 산펠리페 요새에서 시가지를 향해 쏘는 대포였다.',{scene:'mirandaArrest'}),
    A(null,'먼지가 가라앉은 식탁 위에 성벽에서 튄 돌멩이 하나가 굴렀다.'),
    A('bolivar','요새에서 나온 사람은 따로 불러 주게. 안에 갇혔던 포로들이 어떻게 포를 잡았는지 들어야겠네.'),
  ],'시가지를 향한 공격을 견디며 흩어진 수비병이 모일 시간을 버시오.'),
  { id: 'lostFortress', name: '잃어버린 요새와 미란다', lines: lostFortress },
  { id: 'disobeyed', name: '움직이지 말라는 명령', lines: disobeyed },
  ...mission('bvGuamal','몸포스에서 받은 노','chiriguana','river','beat','강변 왕당파','과말의 초병대',[
    A(null,'테네리페가 항복했다. 물길이 열린 줄 알았더니 몸포스의 사공들이 노를 내려놓고 상류 쪽을 가리켰다.',{scene:'magdalenaRiver'}),
    A(null,'그들이 강바닥에 그리는 지도에 마을이 하나씩 늘었다. 과말, 엘방코, 그리고 늪을 끼고 도는 길.'),
    A('bolivar','오늘 얻은 노에 그 지명을 하나씩 새겨 두게. 강을 아는 사람을 반드시 한 배에 한 명씩 태우고.'),
  ],'강을 건널 길을 확보하고 과말 초병대를 물리치시오.'),
  ...mission('bvBanco','물굽이의 두 번째 진지','chiriguana','plain','pair','강변 왕당파','엘방코 수비대',[
    A(null,'1812년 12월 28일 엘방코. 들판 저편에 줄지어 선 수레가 보였다. 배에서 내린 사람들은 짐을 실은 채 기다렸다.',{scene:'magdalenaRiver'}),
    A(null,'먼저 온 사공이 자기 노에 새긴 두 번째 금을 손가락으로 짚었다.'),
    A('bolivar','수레를 가져가는 쪽이 어느 쪽인지 잘 봐 두게. 물길을 막아도 대포는 땅으로 움직일 수 있네.'),
  ],'엘방코 수비대와 전위를 쳐 강변 진지를 확보하시오.'),
  { id: 'chiriguana', name: '사파토사 늪의 추격', battle: at(chiriguana, 1, 0.75) },
  ...mission('bvTamalameque','다시 강으로','chiriguana','grove','beat','강변 왕당파','타말라메케 수비대',[
    A(null,'치리과나로 가는 길에서 노획한 화약을 젖지 않게 싸느라 배 한 척이 늦었다. 강가에 왕당파의 거점이 하나 더 남아 있었다.',{scene:'magdalenaRiver'}),
    A(null,'가장 늦은 배의 사공이 노를 뒤집었다. 어제 새긴 마을 이름 바로 아래에 새 이름을 적었다.'),
    A('bolivar','타말라메케까지 가면 이 노는 자네가 갖게. 손잡이에 자네 이름도 새겨 주고 싶군.'),
  ],'수풀 속 타말라메케의 수비대를 물리치시오.'),
  { id: 'falseLetter', name: '있지도 않은 부대', lines: falseLetter },
  ...mission('bvAguada','고개를 막은 부대','cucuta','gorge','beat','왕당파','고갯길 수비대',[
    A(null,'1813년 2월, 오카냐를 떠난 군대가 아과다 고개에 닿았다. 길이 꺾이는 곳에서 앞사람이 멈췄다.',{scene:'gorgeTrail'}),
    A(null,'바람이 잠잠해지자 산길에서 돌 구르는 소리가 들렸다.'),
    A('bolivar','저 너머에 모인 군사가 몇인지는 몰라도 이 좁은 길을 지키는 데 많은 사람은 필요 없을 걸세.'),
  ],'아과다 고갯길을 막는 부대를 몰아내고 살라사르로 나아가시오.'),
  { id: 'cucuta', name: '쿠쿠타의 언덕', battle: at(cucuta, 2, 0.75, 'girardot briceno elhuyar montillaM palacios carabano') },
  { id: 'warToDeath', name: '죽음의 전쟁', lines: warToDeath },
  { id: 'taguanes', name: '타과네스 들판의 여섯 시간', battle: at(taguanes, 3, 1.75, 'elhuyar urdaneta palacios briceno ribas ricaurte villapol') },
  { id: 'liberatorName', name: '해방자라는 이름', lines: liberatorName },
  ...mission('bvSolano','지난해 등진 항구','barbula','fort','pair','왕당파','목책 수비대',[
    A(null,'1813년 8월 30일 밤. 볼리바르는 이제 푸에르토카베요를 바깥에서 바라보았다. 앞에는 목책이 놓였고 위로는 솔라노 언덕이 솟아 있었다.',{scene:'mirandaArrest'}),
    A(null,'별이 물에 비친 자리에 작은 불빛이 나타났다. 지난해 성 안에서 밤마다 지켜보던 빛이었다.'),
    A('bolivar','저기서 신호를 본 사람은 저쪽에서도 우리를 보았을 걸세. 언덕 쪽으로 사람을 보내게.'),
  ],'목책 방어대와 전위를 압박해 솔라노 고지로 갈 길을 여시오.'),
  { id: 'barbula', name: '바르불라 언덕의 깃발', battle: at(barbula, 4, 8.25, 'urdaneta palacios briceno ricaurte villapol elhuyar ribas') },
  { id: 'flagBearer', name: '깃발을 든 사람', lines: flagBearer },
  ...mission('bvBarquisimeto','누가 나팔을 불었나','araure','plain','hold','세바요스군','코로의 왕당파',[
    A(null,'1813년 11월 10일. 바르키시메토 동쪽 벌판. 코로에서 온 세바요스의 군대가 공화파를 기다리고 있었다.',{scene:'caracasEntry'}),
    A(null,'전열 중간에서 나팔 소리가 났다. 행군하던 발이 흙을 차며 한꺼번에 멎었다.'),
    A('bolivar','앞에서는 전진하는데 뒤에서는 돌아서고 있군. 저들이 무슨 신호를 들었는지부터 알아보게.'),
  ],'흩어진 보병들이 다시 모일 때까지 추격을 막으시오.'),
  { id: 'vigirima', name: '비히리마 고지의 학생들', battle: at(vigirima, 5, 7.5, 'elhuyar palacios villapol ricaurte urdaneta briceno montillaM') },
  { id: 'araure', name: '아라우레의 이름 없는 부대', battle: at(araure, 8, 6.25, 'palacios briceno villapol ricaurte ribas montillaM elhuyar campoElias') },
  { id: 'februaryPyres', name: '어두운 2월', lines: februaryPyres },
  { id: 'sanMateo', name: '산마테오 농장', battle: at(sanMateo, 10, 11) },
  { id: 'ingenio', name: '화약고의 리카우르테', battle: at(ingenio, 13, 12.5) },
  { id: 'carabobo1814', name: '카라보보의 첫 싸움', battle: at(carabobo1814, 15, 15.5, 'palacios bermudez valdesM briceno elhuyar cedeno marino ribas') },
  { id: 'laPuerta', name: '라푸에르타의 골짜기', battle: at(laPuerta, 18, 21.75, 'palacios ribas briceno bermudez valdesM cedeno montillaM') },
  { id: 'rainyExodus', name: '빗속의 피난', lines: rainyExodus },
  ...mission('bvAragua','숲을 비울 것인가','laPuerta','river','hold','모랄레스군','아라과 도하대',[
    A(null,'1814년 8월. 베네수엘라의 아라과 데 바르셀로나에서 지원 요청이 왔다. 베르무데스는 적이 건널 만한 곳마다 수비병을 보내려 했다.',{scene:'rainyExodus'}),
    A(null,'볼리바르는 땅에 나뭇가지를 놓아 물길을 짚었다. 한 줄로 뿔뿔이 흩어진 병사들을 다시 모아 보았다.'),
    A('bolivar','주요 나루 앞 숲을 쓰세. 다른 길에도 사람이 필요하겠지만, 어느 쪽이든 도울 수 있는 사람이 남아야 해.'),
  ],'나루에서 모랄레스의 선두를 가로막아 퇴로를 지키시오.'),
  ...mission('bvBogota','두 공화파의 싸움','laPuerta','fort','beat','쿤디나마르카군','산타페의 방어대',[
    A(null,'동부에서 밀려난 볼리바르는 누에바그라나다로 건너왔다. 1814년 12월 연합 의회는 독자 노선을 걷는 쿤디나마르카를 복속하라고 그를 보냈다.',{scene:'bogotaEntry'}),
    A(null,'산타페 데 보고타의 바리케이드 저편에서 독립을 외쳤다. 이편에서도 같은 함성이 울렸다.'),
    A('bolivar','내가 누구와 싸우는지 카라카스의 벗들이 알면 뭐라고 할까. 성 안에 다시 한 번 항복을 권하겠네.'),
  ],'연합 의회군을 이끌고 산타페 방어선을 돌파하시오.'),
  { id: 'jamaicaNight', name: '자메이카의 편지와 칼', lines: jamaicaNight },
  { id: 'petionPromise', name: '페시옹과 한 약속', lines: petionPromise },
  ...mission('bvCarupano','인쇄기를 실은 배','casacoima','plain','beat','왕당파','피니요스의 수비대',[
    A(null,'자메이카를 떠나 아이티로 갔던 이들이 베네수엘라 해안으로 돌아왔다. 카루파노 앞바다에서 작은 배들이 돛을 접었다.',{scene:'haitiPalace'}),
    A(null,'상륙할 순서를 묻는 선원이 활자가 든 상자를 들어 올렸다. 파도가 칠 때마다 안에서 쇳소리가 났다.'),
    A('bolivar','총을 든 사람들이 먼저 내리게. 저 상자는 마른 땅이 생길 때까지 아무도 움직이지 말고.'),
  ],'카루파노의 수비대를 몰아내고 인쇄기를 내릴 자리를 확보하시오.'),
  ...mission('bvAguacates','언덕으로 오르는 지원대','casacoima','gorge','hold','모랄레스군','왕당파 돌격대',[
    A(null,'카루파노에서 해방령을 인쇄한 사람들이 배에 활자 상자를 다시 실었다. 부대는 바닷길로 오쿠마레에 옮겨 갔다.',{scene:'gorgeTrail'}),
    A(null,'내륙으로 나간 수블레테에게서 사람이 왔다. 모랄레스의 군대가 로스아과카테스 언덕으로 밀고 온다고 했다.'),
    A('bolivar','나와 함께 갈 사람은 앞에 서게. 마중 나온 사람에게 길을 두 번이나 걷게 해서는 안 되지.'),
  ],'지원군으로 언덕을 지키며 해안으로 물러날 시간을 버시오.'),
  ...mission('bvClarines','두 번째 귀환','casacoima','grove','hold','히메네스군','클라리네스의 왕당파',[
    A(null,'1816년 아이티로 돌아온 볼리바르에게 페시옹은 다시 손을 내밀었다. 그해 마지막 날 베네수엘라의 바르셀로나에 내린 장군은 이듬해 1월 클라리네스로 향했다.',{scene:'haitiPalace'}),
    A(null,'이 길에서 적군을 끌어내야 카라카스 쪽이 비었다. 그런데 먼저 길을 막은 것은 왕당파의 히메네스였다.'),
    A('bolivar','이제 적이 어디 있는지는 알았네. 병사들에게 우리가 돌아갈 길부터 알려 주게.'),
  ],'클라리네스에서 후속 부대가 물러나도록 길목을 지키시오.'),
  ...mission('bvBarcelona','수도원의 방어선','casacoima','fort','hold','레알의 왕당파','수도원 공격대',[
    A(null,'1817년 2월 8일. 레알의 부대가 바르셀로나로 다가왔다. 바다 쪽에서 배까지 들어오면 좁은 시가지에 갇힐 터였다.',{scene:'angosturaWall'}),
    A(null,'수도원에 들어온 병사가 짐을 내려놓았다. 마지막으로 남은 말은 마리뇨에게 전갈을 가지고 간 사람에게 내주었다고 했다.'),
    A('bolivar','그럼 그 사람이 돌아올 문을 비워 두게. 성벽 위에 눈 밝은 사람도 하나 세워 주고.'),
  ],'산프란시스코 수도원 일대에서 적의 공세를 버티시오.'),
  ...mission('bvAngostura','강으로 난 성문','casacoima','river','hold','과야나 왕당파','강변 경비대',[
    A(null,'산펠릭스에서 피아르가 왕당파를 크게 무찔렀다는 소식이 왔다. 볼리바르가 맡은 일은 오리노코강의 앙고스투라를 에워싸는 일이었다.',{scene:'angosturaWall'}),
    A(null,'병사들은 강 한쪽에서만 모닥불을 피웠다. 맞은편으로는 매일 돛이 지나갔다.'),
    A('bolivar','사방이 막혔다고 보고했나? 저쪽에도 성문이 하나 있지. 흐르는 물로 만든 문 말일세.'),
  ],'오리노코 강변의 포위선을 지키며 함대가 올 시간을 버시오.'),
  { id: 'casacoima', name: '카사코이마의 늪', battle: at(casacoima, 19, 18, 'arismendi lara torresP briceno palacios') },
  { id: 'piarTrial', name: '피아르의 재판', lines: piarTrial },
  { id: 'riverHorses', name: '헤엄치는 기병', lines: riverHorses },
  { id: 'calabozo', name: '칼라보소의 아침', battle: at(calabozo, 20, 23, 'aramendi cedeno torresP briceno valdesM anzoategui urdaneta palacios soublette') },
  ...mission('bvSombrero','모리요를 좇아서','calabozo','river','beat','모리요군','강가의 왕당파',[
    A(null,'칼라보소를 빠져나간 왕당파를 추격하던 기병들이 엘솜브레로에 닿았다. 말을 강물에 들인 지 얼마 되지도 않아 나팔 소리가 났다.',{scene:'swimmingHorses'}),
    A(null,'고개를 숙인 말 한 마리가 고삐만 팽팽하게 당겼다.'),
    A('bolivar','저쪽도 밤새 달렸겠지. 거리가 좁혀졌다는 것이 그들이 기운을 못 차린다는 뜻은 아닐세.'),
  ],'엘솜브레로에서 길을 막는 왕당파 부대를 물리치시오.'),
  { id: 'semen', name: '세멘 골짜기의 세 시간', battle: at(semen, 23, 21.5, 'torresP valdesM palacios soublette briceno cedeno lara anzoategui') },
  ...mission('bvOrtiz','양쪽으로 난 길','semen','gorge','hold','라토레군','라토레의 전위대',[
    A(null,'세멘에서 다친 모리요를 대신해 라토레가 지휘를 맡았다. 반격에 나선 볼리바르는 칼라보소로 다가오던 적을 오르티스까지 밀어붙였다.',{scene:'gorgeTrail'}),
    A(null,'첫 번째로 보낸 정찰대가 적의 옆구리를 따라가다 험한 길에 가로막혔다.'),
    A('bolivar','좁은 길에서는 맨 앞줄만 싸우게 되네. 힘을 다 쓰고도 한 걸음도 못 나갈 수 있지.'),
  ],'오르티스의 좁은 길에서 전열을 지키시오.'),
  { id: 'rincon', name: '링콘 데 로스 토로스의 밤', battle: at(rincon, 26, 28.5) },
  { id: 'angosturaHall', name: '앙고스투라의 연설', lines: angosturaHall },
  ...mission('bvGamarra','사탕수수를 찧던 곳','calabozo','grove','hold','페레이라군','왕당파 전진대',[
    A(null,'앙고스투라에서 의회를 연 볼리바르가 아푸레 전선에 돌아왔다. 1819년 3월 말, 가마라의 사탕수수 압착장에 페레이라의 군대가 모습을 드러냈다.',{scene:'swimmingHorses'}),
    A(null,'바람이 불자 키 큰 줄기가 휘었다. 순간 반대편에 선 병사들의 모자가 보였다.'),
    A('bolivar','오늘은 깃발이 어디 있는지보다 우리 병사들이 서로를 놓치지 않는 게 중요하네.'),
  ],'페레이라의 공세를 견디고 흩어진 부대가 강가로 모일 시간을 버시오.'),
  { id: 'floodedPlain', name: '물에 잠긴 초원', lines: floodedPlain },
  { id: 'frozenPass', name: '얼어붙은 고개', lines: frozenPass },
  { id: 'gameza', name: '가메사의 다리', battle: at(gameza, 27, 30.5, 'anzoategui palacios soublette paris rondon cordova lara briceno') },
  { id: 'vargas', name: '바르가스 늪의 창기병', battle: at(vargas, 29, 31.25, 'infante palacios foley olearyD soublette anzoategui santander cordova paris lara') },
  { id: 'rookArm', name: '룩의 농담', lines: rookArm },
  { id: 'boyaca', name: '보야카의 다리', battle: at(boyaca, 32, 27.25, 'rondon palacios foley cordova soublette infante olearyD lara paris') },
  { id: 'bogotaEntry', name: '보고타의 저녁', lines: bogotaEntry },
  { id: 'santaAna', name: '산타아나의 포옹', lines: santaAna },
  { id: 'carabobo', name: '카라보보, 골짜기로 난 길', battle: at(carabobo, 33, 31.75, 'palacios foley briceno marino soublette olearyD cedeno plaza aramendi silva') },
  { id: 'saviours', name: '조국을 구한 이들', lines: saviours },
  { id: 'bombona', name: '봄보나, 화산 기슭', battle: at(bombona, 35, 38.25, 'sandes palacios foley paris salom barreto cordova olearyD') },
  { id: 'quitoBalcony', name: '키토의 월계관', lines: quitoBalcony },
  { id: 'guayaquil', name: '과야킬의 닫힌 문', lines: guayaquil },
  { id: 'ibarra', name: '이바라의 거리', battle: at(ibarra, 39, 30.5, 'flores palacios foley paris sandes lara barreto olearyD') },
  { id: 'pascoReview', name: '파스코 고원의 사열', lines: pascoReview },
  { id: 'junin', name: '후닌, 총소리 없는 싸움', battle: at(junin, 40, 40.5) },
  { id: 'ayacucho', name: '아야쿠초에서 온 편지', lines: ayacucho },
  { id: 'potosiPeak', name: '포토시의 산꼭대기', lines: potosiPeak },
  { id: 'septemberNight', name: '9월의 밤', lines: septemberNight },
  { id: 'ploughedSea', name: '바다에 쟁기질하기', lines: ploughedSea },
  { id: 'lastRoom', name: '산타마르타의 방', lines: lastRoom },
  { id: 'homeAgain', name: '돌아온 해방자', lines: homeAgain },
];
prepareMissions(steps);
