import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group37-itzcoatl.js';
import { adapted as say, commentary as explain } from './stories/lines.js';
import { at } from './battles/army.js';
import { brokenBowls, chalkFeathers, godOnBack, greensSeller, landShare, livingHead, openedCage, steamBath, twoNights, veiledSun, whiteCotton } from './stories/itzcoatl/revolt.js';
import { bentMaize, burnedBooks, fourNames, lockOfHair, sickTooth, skirtEnvoys, smellWar, stolenBaskets, tableHands, wideRoad } from './stories/itzcoatl/lords.js';
import { boysReturn, carvedFaces, danceGirls, goldSnake, threeSeats } from './stories/itzcoatl/crown.js';
import { antHill, canalDock, hillFire, smallDrum, threeDayDike } from './battles/itzcoatl/tepanec.js';
import { acolhuaBridge, coyoacanTemple, ocolcoField, piercedWall, snakeWall, swordDance } from './battles/itzcoatl/lake.js';
import { boysCanoes, warmValley } from './battles/itzcoatl/crown.js';

// 이츠코아틀 편의 순서. 책마다 차례가 달라 아스카포찰코까지는 익스틀릴소치틀과 뒤란을 엮고, 그 뒤는 뒤란과 치말파인을 따른다. 직접 지휘를 확인하지 못한 옛 임무는 별도 재현으로 분리한다.
export const steps = [
  { id: 'greensSeller', name: '까만 유리 뱀', lines: greensSeller },
  { id: 'twoNights', name: '두 가지 밤', lines: twoNights },
  { id: 'veiledSun', name: '가렸던 해', lines: veiledSun },
  { id: 'livingHead', name: '상자와 살아 있는 사람', lines: livingHead },
  { id: 'godOnBack', name: '신을 업고', lines: godOnBack },
  { id: 'chalkFeathers', name: '흰 흙과 깃털', lines: chalkFeathers },
  { id: 'brokenBowls', name: '깨진 그릇', lines: brokenBowls },
  { id: 'openedCage', name: '문을 연 사람', lines: openedCage },
  { id: 'canalDock', name: '틀라텔롤코의 부두', battle: at(canalDock, 1, 2.25) },
  { id: 'threeDayDike', name: '사흘의 흙담', battle: at(threeDayDike, 2, 5.25) },
  { id: 'smallDrum', name: '등에 진 작은 북', battle: at(smallDrum, 5, 4) },
  { id: 'whiteCotton', name: '재스민 군대', lines: whiteCotton },
  { id: 'hillFire', name: '산 위의 불', battle: at(hillFire, 7, 6.25) },
  { id: 'antHill', name: '개미 언덕의 도시', battle: at(antHill, 8, 8.25) },
  { id: 'steamBath', name: '따뜻한 한증막', lines: steamBath },
  { id: 'landShare', name: '나눈 땅', lines: landShare },
  { id: 'snakeWall', name: '뱀 담의 테나유칸', battle: at(snakeWall, 11, 9.5) },
  ...mission('izTepano','테파노아얀의 길목','snakeWall','plain','pair','테파넥','길목 대장',[
    explain('익스틀릴소치틀 1권 229쪽',null,'테나유칸을 지나도 행군은 끝나지 않았다. 두 왕의 군대는 테파노아얀으로 향했다.',{scene:'izLand'}),
    say('nezahualIz','가까이서 보니 아이들까지 짐을 지고 있습니다. 어제는 저도 저런 짐을 졌는데요.'),
    say('itzcoatl','짐을 지고 나오는 사람과 길에 버틴 전사들을 나누어 보아라. 길목부터 맡겠다.')
  ],'먼저 달려오는 선봉대와 길목 대장을 쳐라. 떠나는 이들의 길은 열어 두고.'),
  ...mission('izToltitlan','톨티틀란의 파수꾼','snakeWall','grove','beat','테파넥','톨티틀란 파수장',[
    explain('익스틀릴소치틀 2권 31장',null,'두 왕은 군대를 이끌고 테파넥 도시들을 돌며 공격을 이어 갔다. 다음 차례는 톨티틀란이었다.',{scene:'izCotton'}),
    say('itzcoatl','앞서 테나유칸까지 온 창잡이들이 이곳 사람이라 하더구나. 우리가 온다는 것도 벌써 알겠지.'),
    say('nezahualIz','파수꾼이 걸친 망토 보이십니까? 아까부터 나뭇가지 위에서 펄럭입니다.')
  ],'숲을 빠져나가는 길을 막은 파수장을 찾아라. 손을 쓸 새 없이 에워싸야 한다.'),
  ...mission('izCuauhtitlan','콰우티틀란 물가','snakeWall','river','hold','테파넥','물가의 창대장',[
    explain('익스틀릴소치틀 1권 229쪽',null,'톨티틀란 다음에 적힌 곳은 콰우티틀란이다. 멕시카와 텟스코코 군대가 함께 움직였다.',{scene:'izAqueduct'}),
    say('nezahualIz','먼저 나간 사람들이 돌아오는군요. 창을 든 무리가 바로 뒤까지 쫓아옵니다.'),
    say('itzcoatl','물가에서 흩어지면 누가 누군지 모른다. 우리 편이 모일 때까지 내가 남으마.')
  ],'네 차례 동안 물가를 지킨다. 우리 쪽으로 달려오는 창병부터 막아라.'),
  ...mission('izXaltocan','샬토칸의 얕은 물','snakeWall','river','pair','테파넥','물길 대장',[
    explain('익스틀릴소치틀 2권 31장',null,'테파넥의 세력이 미치던 북부 호수의 샬토칸도 두 왕의 공격을 받았다.',{scene:'izCauseway'}),
    say('itzcoatl','물속에 말뚝이 있구나. 여긴 섬에서 자란 내가 앞장을 서겠다.'),
    say('nezahualIz','삼촌이 디딘 곳을 잘 보고 따라가겠습니다. 걸음을 조금만 짧게 해 주시지요.')
  ],'물길 대장과 선봉대가 길을 나눠 막았다. 앞이 트이는 데서 둘을 끊어라.'),
  ...mission('izTexcoco','텟스코코의 새벽','acolhuaBridge','fort','beat','아콜우아 반란군','울타리 수비장',[
    explain('익스틀릴소치틀 1권 229~230쪽',null,'네사우알코요틀이 보낸 사신이 거절당했다. 이츠코아틀과 모테쿠소마가 그와 함께 새벽에 텟스코코에 닿았다.',{scene:'izBox'}),
    say('nezahualIz','저 울타리 안쪽에 어린 시절 제게 활을 가르친 사람이 있을 겁니다. 우리를 겨누고 있겠지요.'),
    say('itzcoatl','지금이라도 답을 바꿀 사람이 있으면 앞으로 보내라. 활까지 들고 올 필요는 없다.')
  ],'울타리를 지키는 수비장을 몰아내라. 안쪽 집들에 불화살을 쏘지 마라.'),
  ...mission('izCoatlichan','코아틀리찬의 첫 저항','acolhuaBridge','plain','beat','아콜우아 반란군','코아틀리찬 대장',[
    explain('익스틀릴소치틀 1권 231쪽',null,'텟스코코 밖에서는 여러 고을이 계속 버텼다. 네사우알코요틀과 외삼촌 이츠코아틀, 모테쿠소마가 군사를 나누어 맡았다.',{scene:'izCouncil'}),
    say('moctezumaIz','지척에서 저렇게 버티는데도 성에서는 다 끝났다며 잔치를 청했습니다.'),
    say('itzcoatl','잔치에 들고 갈 대답은 여기서 구해야겠구나. 너는 왼편에서 우리를 엄호해라.')
  ],'앞선 부대 뒤에 코아틀리찬 대장이 있다. 화살이 닿기 전에 거리를 좁혀라.'),
  ...mission('izSecond','네포우알코의 두 번째 길목','acolhuaBridge','gorge','pair','아콜우아 반란군','길목의 전사장',[
    explain('익스틀릴소치틀 1권 231쪽',null,'코아틀리찬에서 한 차례 맞붙은 군대가 네포우알코에서 다시 저항에 부딪혔다. 그 너머에는 강을 건너는 길이 있었다.',{scene:'izCotton'}),
    say('nezahualIz','뒤로 물러서는 전사들이 자꾸 돌아봅니다. 저쪽에서 오는 깃발을 기다린 겁니다.'),
    say('itzcoatl','급히 따라잡지 마라. 앞서 보낸 사람들부터 불러 모으자.')
  ],'다가오는 선봉대를 먼저 막고, 길목의 전사장까지 몰아내라.'),
  { id: 'acolhuaBridge', name: '아콜우아칸의 다리', battle: at(acolhuaBridge, 13, 11.25) },
  ...mission('izAcolman','아콜만의 피난 장수들','acolhuaBridge','fort','pair','아콜우아 반란군','아콜만 수비장',[
    explain('익스틀릴소치틀 1권 232쪽',null,'강변에서 밤을 보낸 군대가 아콜만에 이르렀다. 테파넥의 장수들이 패전 뒤 이곳으로 피신해 방어를 돕고 있었다.',{scene:'izThrone'}),
    say('itzcoatl','무너뜨린 왕궁의 담장이 이곳에 다시 서 있구나. 저 기를 기억한다.'),
    say('nezahualIz','저쪽에서도 삼촌이 든 방패를 알아봤나 봅니다. 창끝이 일제히 돌아갑니다.')
  ],'성 밖 선봉대가 안으로 물러서기 전에 끊고 아콜만 수비장을 쳐라.'),
  ...mission('izNortheast','오툼판으로 가는 길','acolhuaBridge','plain','hold','아콜우아 반란군','추격대장',[
    explain('익스틀릴소치틀 1권 232쪽',null,'아콜만을 지나 테오티우아칸과 오툼판으로 향하는 일대에서도 작은 교전이 이어졌다. 기록은 어느 마을에서 몇 번 싸웠는지 구별하지 않는다.',{scene:'izLand'}),
    say('moctezumaIz','앞에서는 먹을 것을 가지고 왔고 뒤에서는 창을 들고 옵니다. 같은 고을에서 왔다는데요.'),
    say('itzcoatl','창을 든 사람을 막되 먹을 것을 든 사람까지 쫓아가지는 마라.')
  ],'네 차례만 버텨라. 흩어져 오는 적을 하나씩 쫓다가는 이곳을 비우게 된다.'),
  { id: 'stolenBaskets', name: '찢어진 바구니', lines: stolenBaskets },
  { id: 'sickTooth', name: '어금니가 아픈 사람', lines: sickTooth },
  { id: 'skirtEnvoys', name: '웃옷 열둘, 치마 열둘', lines: skirtEnvoys },
  { id: 'smellWar', name: '냄새 전쟁', lines: smellWar },
  { id: 'swordDance', name: '쿠에쿠엑스의 칼춤', battle: at(swordDance, 15, 15.5) },
  { id: 'coyoacanTemple', name: '코요아칸의 신전', battle: at(coyoacanTemple, 16, 17) },
  { id: 'lockOfHair', name: '머리칼 한 줌', lines: lockOfHair },
  { id: 'fourNames', name: '네 사람의 칭호', lines: fourNames },
  { id: 'burnedBooks', name: '불탄 그림책', lines: burnedBooks },
  { id: 'tableHands', name: '잔칫상의 손', lines: tableHands },
  { id: 'bentMaize', name: '꺾인 옥수수', lines: bentMaize },
  { id: 'ocolcoField', name: '오콜코 들판', battle: at(ocolcoField, 19, 18.25) },
  { id: 'piercedWall', name: '구멍 뚫린 담', battle: at(piercedWall, 20, 20.5) },
  { id: 'wideRoad', name: '양쪽에서 걷는 길', lines: wideRoad },
  { id: 'threeSeats', name: '세 자리', lines: threeSeats },
  { id: 'goldSnake', name: '제 몸을 문 금뱀', lines: goldSnake },
  { id: 'danceGirls', name: '춤추러 오라', lines: danceGirls },
  { id: 'boysCanoes', name: '소년들의 배', battle: at(boysCanoes, 22, 22.5) },
  { id: 'boysReturn', name: '돌아온 아이들', lines: boysReturn },
  { id: 'warmValley', name: '골짜기 너머의 도시', battle: at(warmValley, 25, 25.75) },
  { id: 'carvedFaces', name: '돌에 새긴 얼굴', lines: carvedFaces },
];
prepareCampaign(steps);
