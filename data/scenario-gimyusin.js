import { mission, prepareMissions } from './campaigns/group29-missions.js';
import { adapted as X } from './stories/lines.js';
import { kyFog, kyJangsae } from './stories/gimyusin/late.js';
import { at } from './battles/army.js';
import { akseong, dosal, gahye, jinrye, maeripo, musan, myeonghwal, nangbi, okmun, yogeo } from './battles/gimyusin/rise.js';
import { dobicheon, hwangsan, ihyeon, juryu, ongsan, pyoha, sabi } from './battles/gimyusin/unity.js';
import { axeAtGate, bareShoulder, calfAndPhoenix, dogAndMaster, fishAndWater, handfulOfWater, heldHand, houseSlave, hundredShips, starOverHan, threeTreasures, unbrokenCastle, unseenSoldiers, wonsul } from './stories/gimyusin/late.js';
import { bamboo, bittenFinger, fallenStar, lazyGeneral, newKing, ownWell, rabbitLiver, tallHat, threePines, threeThousand, twoBones, waterBird } from './stories/gimyusin/middle.js';
import { caveOldMan, goldenChild, horseNeck, threeGoddesses, tornRibbon } from './stories/gimyusin/youth.js';

// 김유신 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 김유신이 직접 싸우거나 이끈 싸움만 넣었다.
export const steps = [
  { id: 'goldenChild', name: '금빛 갑옷을 입은 아이', lines: goldenChild },
  { id: 'horseNeck', name: '말이 기억한 길', lines: horseNeck },
  { id: 'caveOldMan', name: '돌굴의 노인', lines: caveOldMan },
  { id: 'threeGoddesses', name: '백석과 세 여신', lines: threeGoddesses },
  { id: 'tornRibbon', name: '떨어진 옷고름', lines: tornRibbon },
  { id: 'nangbi', name: '낭비성의 구덩이', battle: at(nangbi, 1, -51.75, 'yongchun heumsun baengnyong daein immalli') },
  { id: 'bamboo', name: '꺾일지언정', lines: bamboo },
  { id: 'bittenFinger', name: '깨문 손가락', lines: bittenFinger },
  { id: 'rabbitLiver', name: '토끼의 간', lines: rabbitLiver },
  { id: 'threeThousand', name: '삼천 명의 맹세', lines: threeThousand },
  { id: 'gahye', name: '가혜 나루를 열다', battle: at(gahye, 2, 3) },
  ...mission('kySeongyeol','성열성으로 가는 길','gahye','fort','beat','백제군','성열성 수비대',[
    X(null,'나루의 젖은 흙이 마르기도 전에 다음 성의 이름이 들려왔다. 성열성이었다.',{scene:'deathOath'}),
    X('heumsun','형님, 나루에 남겨 둔 배를 이쪽으로 돌릴까요?'),
    X('gimyusin','돌아갈 때 쓸 배다. 상한 사람을 태우고 갈 수 있게 사공을 남겨라.'),
  ],'성열성의 길목을 막는 수비대를 무너뜨려라.'),
  ...mission('kyDonghwa','동화성의 봉화','gahye','grove','pair','백제군','동화성 경비대',[
    X(null,'숲 너머로 연기 두 줄기가 번졌다. 동화성을 눈앞에 두고 앞서 간 병사들이 걸음을 멈췄다.',{scene:'nightPass'}),
    X('heumsun','한쪽 불이 먼저 꺼졌습니다. 이제 저쪽은 비었다고 봐도 되겠습니까?'),
    X('gimyusin','우리가 어제 불을 껐을 때를 생각해 보거라. 적이 코앞에 오지 않았더냐.'),
  ],'동화성의 경비대와 그 앞에서 버티는 선봉을 물리쳐라.'),
  { id: 'maeripo', name: '매리포성으로 되돌린 말', battle: at(maeripo, 4, 3.75) },
  { id: 'ownWell', name: '우리 집 물맛', lines: ownWell },
  { id: 'fallenStar', name: '떨어진 별', lines: fallenStar },
  { id: 'myeonghwal', name: '명활성의 반란', battle: at(myeonghwal, 7, 2.75) },
  { id: 'musan', name: '무산성 아래의 소나무', battle: at(musan, 8, 6.75, 'geojin cheonjon milbon jinchun alcheon hapjeol heumsun') },
  { id: 'threePines', name: '세 사람', lines: threePines },
  { id: 'yogeo', name: '세 길로 나눈 군사', battle: at(yogeo, 9, 7.75) },
  ...mission('kyYogeo','흩어진 세 길','yogeo','gorge','beat','백제군','의직의 후위',[
    X(null,'세 갈래로 나눈 신라군 사이로 백제군이 물러났다. 앞선 병사들 눈에는 등을 보이는 적밖에 들어오지 않았다.',{scene:'nightPass'}),
    X('heumsun','고개를 넘어 버리면 옆 골짜기로 들어간 우리 군사를 놓칠 텐데요.'),
    X('gimyusin','앞선 놈들에게 전해라. 나팔 소리가 멀어지면 그 자리에 서서 뒤를 보라고.'),
  ],'골짜기에서 의직의 후위를 따라잡아라.'),
  { id: 'lazyGeneral', name: '게으른 장군', lines: lazyGeneral },
  ...mission('kyDaeryang','대량성 앞의 뒷걸음','okmun','plain','hold','백제군','대량성 출격대',[
    X(null,'대량성이라 부르는 대야성 앞이었다. 신라군이 다다르자 백제군이 성 밖으로 나왔다. 유신은 빈 들을 거쳐 옥문곡으로 이어지는 길을 보았다.',{scene:'burningStores'}),
    X('jinchun','장군, 저 안에 묻힌 사람들을 찾으러 왔는데 왜 성을 등집니까?'),
    X('gimyusin','성벽에다 대고 싸우자는 말은 못 하지. 저들이 우리 뒤를 따라와야 해.'),
  ],'부대가 옥문곡으로 물러날 시간을 벌어라.'),
  { id: 'okmun', name: '옥문곡의 매복', battle: at(okmun, 10, 12) },
  { id: 'twoBones', name: '여덟 장군과 두 사람의 뼈', lines: twoBones },
  { id: 'akseong', name: '악성에 오른 깃발', battle: at(akseong, 13, 12.5) },
  { id: 'jinrye', name: '진례의 아홉 성', battle: at(jinrye, 14, 13.25) },
  { id: 'tallHat', name: '높은 관을 쓴 사람', lines: tallHat },
  ...mission('kySeokto','석토에서 갈라진 다섯 길','dosal','plain','hold','백제군','은상의 전위',[
    X(null,'은상이 이끄는 백제군이 석토 등 일곱 성을 차지했다. 유신과 죽지, 천존과 진춘은 세 군을 다섯 길로 나눠 맞섰다.',{scene:'waterBirdCamp'}),
    X('jukji','이 길의 앞줄은 조금 나갔습니다. 옆에서는 두 번이나 물러났다는군요.'),
    X('gimyusin','빈틈으로 사람이 흘러든다. 내 깃발을 여기다 세워라. 물러나는 자들이 보고 모이게.'),
  ],'흩어진 병사들이 모일 때까지 전열을 지켜라.'),
  { id: 'waterBird', name: '장막 위의 물새', lines: waterBird },
  { id: 'dosal', name: '도살성의 거짓 소식', battle: at(dosal, 16, 14.25, 'cheonjon jinchun heumsun alcheon gimchunchu milbon') },
  { id: 'newKing', name: '세 번 사양한 왕', lines: newKing },
  { id: 'dobicheon', name: '물가의 도비천성', battle: at(dobicheon, 18, 16.75) },
  { id: 'houseSlave', name: '좌평의 집 종', lines: houseSlave },
  { id: 'hundredShips', name: '덕물도의 배', lines: hundredShips },
  ...mission('kyHwangLine','세 진영 앞에서','hwangsan','gorge','hold','백제군','계백의 결사대',[
    X(null,'황산벌 길목마다 백제군의 깃발이 솟았다. 계백이 험한 곳을 골라 세 진영을 차렸다. 당군과 약속한 합류 날짜까지 하루가 남았다.',{scene:'deathOath'}),
    X('pumil','저마다 한 길을 맡아 오르는데, 저쪽은 위에서 우리가 움직이는 게 다 보이겠습니다.'),
    X('gimyusin','우리도 내려올 자리를 봐 두게. 뒤따르는 줄이 그 길을 막지 않도록.'),
  ],'세 길로 나간 신라군이 다시 설 자리를 확보하라.'),
  { id: 'handfulOfWater', name: '한 움큼의 우물물', lines: handfulOfWater },
  { id: 'hwangsan', name: '황산벌의 마지막 북소리', battle: at(hwangsan, 19, 16.75) },
  { id: 'axeAtGate', name: '군문에 짚은 도끼', lines: axeAtGate },
  { id: 'sabi', name: '사비성의 네 길', battle: at(sabi, 22, 19, 'munyeong heumsun inmun cheonjon yangdo pumil milbon') },
  { id: 'dogAndMaster', name: '주인이 다리를 밟으면', lines: dogAndMaster },
  { id: 'starOverHan', name: '북한산성의 별', lines: starOverHan },
  { id: 'ongsan', name: '작은 성의 큰 소리', battle: at(ongsan, 23, 22, 'inmun pumil cheonjon jukji heumsun munyeong yangdo milbon') },
  ...mission('kyOngFence','큰 울타리 아래','ongsan','fort','pair','백제 부흥군','목책 수비대',[
    X(null,'옹산성의 성벽에 닿으려면 큰 나무 울타리를 먼저 넘어야 했다. 나무 틈새가 환해질 때마다 병사들이 바닥에 엎드렸다.',{scene:'imjonSnow'}),
    X('munmu','높은 데 올라 보니 우리 군사들이 고개를 들지 못하오. 내 자리가 너무 먼가 보오.'),
    X('gimyusin','여기서 불러 주십시오. 저들이 돌아보면 전하가 계실 자립니다.'),
  ],'울타리 앞의 선봉과 뒤쪽 수비대를 함께 물리쳐라.'),
  { id: 'heldHand', name: '왕이 잡은 손', lines: heldHand },
  { id: 'ihyeon', name: '쌀 수레와 이현의 적', battle: at(ihyeon, 25, 25.75, 'inmun yangdo wonhyo cheonjon jukji yeolgi') },
  { id: 'bareShoulder', name: '어깨를 드러낸 노장', lines: bareShoulder },
  { id: 'calfAndPhoenix', name: '난새와 송아지', lines: calfAndPhoenix },
  { id: 'pyoha', name: '표하의 쇠뇌', battle: at(pyoha, 27, 20.5, 'yeolgi yangdo cheonjon pumil jukji wonhyo') },
  ...mission('kyPyoTurn','쇠뇌 소리가 그친 뒤','pyoha','river','beat','고구려군','추격군 지휘대',[
    X(null,'표하까지 쫓아온 고구려군이 쇠뇌를 맞고 잠시 주춤했다. 활을 맨 신라군 사이로 지친 말들이 강둑을 올라왔다.',{scene:'bareShoulder'}),
    X('inmun','양식을 다 내주고 오니 말들이 가볍습니다. 그냥 가면 따라잡히지 않을지도 모릅니다.'),
    X('gimyusin','강가에 늘어진 저 발자국들은 누구 것이냐. 말을 못 얻은 사람도 돌아가야지.'),
  ],'추격군이 재정비하기 전에 지휘대를 밀어내라.'),
  ...mission('kyDureung','두릉윤성의 깃발','juryu','fort','pair','백제 부흥군','두릉윤성 수비대',[
    X(null,'사비성이 무너진 지 세 해가 지났다. 부여풍을 받든 여러 성이 버티는 동안, 왜의 배들이 바다 건너에서 오고 있었다.',{scene:'imjonSnow'}),
    X('munmu','웅진에서 당군과 합쳤소. 여러 성에서 한꺼번에 군사를 내면 이 큰 군대도 길이 막히겠지요.'),
    X('gimyusin','저기 들머리를 봐 주십시오. 성에서 나오는 길이 곧 우리가 들어갈 길입니다.'),
  ],'두릉윤성 입구를 지키는 두 부대를 물리쳐라.'),
  { id: 'juryu', name: '주류성의 구원군', battle: at(juryu, 28, 25.25, 'inmun jukji heumsun pumil yangdo wonhyo cheonjon yeolgi') },
  ...mission('kyImjon','성 아래 남은 사람들','juryu','fort','hold','백제 부흥군','지수신의 수비대',[
    X(null,'임존성 아래에서 밤을 지낼 때마다 병사들이 바람을 막으려고 돌담을 쌓았다. 담이 허리까지 올라왔는데도 산 위의 성은 그대로였다.',{scene:'imjonSnow'}),
    X('munmu','어제는 들것을 메고 올라가는 군사가 많더니 오늘은 내려오는 군사가 더 많소.'),
    X('gimyusin','아래 길을 내줄 수는 없습니다. 빈손인 자들은 들것 끝을 잡아라.'),
  ],'성 아래에서 지친 부대가 물러날 길을 지켜라.'),
  { id: 'unbrokenCastle', name: '떨어지지 않은 성', lines: unbrokenCastle },
  { id: 'kyFog', name: '안개 속에서 온 사람', lines: kyFog },
  { id: 'kyJangsae', name: '장새에서 돌아선 말', lines: kyJangsae },
  { id: 'threeTreasures', name: '나라의 세 보배', lines: threeTreasures },
  { id: 'wonsul', name: '돌아온 아들', lines: wonsul },
  { id: 'unseenSoldiers', name: '떠나간 군사들', lines: unseenSoldiers },
  { id: 'fishAndWater', name: '물고기와 물', lines: fishAndWater },
];
prepareMissions(steps);
