import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group35-baiqi.js';
import { adapted as say, commentary as explain } from './stories/lines.js';
import { at } from './battles/army.js';
import { canalDiggers, eastwardExiles, emptyVillage, meiVillage, nightCount, stinkPond, weiranPick, willowArcher, wuanTitle } from './stories/baiqi/young.js';
import { huangxieLetter, lianpoWall, mothersPlea, secretGeneral, seventeenTowns, sharedStream, thousandGold, unblinkingEyes, weiranLeaves } from './stories/baiqi/war.js';
import { bedGeneral, duyouSword, fortyMyriad, plainSoldier, sudaiWords, threeRefusals, twoHundredForty, villageRite } from './stories/baiqi/last.js';
import { fiveTowns, xinchengGate, yiqueChase, yiqueDecoy, yiqueFlank } from './battles/baiqi/yique.js';
import { anyiEast, sixtyTowns, wanForge, yuanAgain, yuanWall } from './battles/baiqi/wei.js';
import { dengTown, guanglangHill, jinglingMarsh, longCanal, wuGorge, yanWater, yilingFire, yingGate } from './battles/baiqi/chu.js';
import { huayangMarch, mangmaoFlight, taihangRoad, twoTowns, xingWall, yellowRiver, yewangSurrender } from './battles/baiqi/east.js';
import { behindArmy, betweenWalls, falseRetreat, lastCharge, lightTroops, reliefRoad } from './battles/baiqi/changping.js';

// 백기 편의 순서. 『사기』 백기 열전의 차례를 따르고, 진본기와 『전국책』, 『수경주』로 보탰다. 백기가 이끌었다고 적힌 싸움만 전투로 담는다.
// 한단 싸움은 백기가 끝까지 거절했으므로 이야기로만 전하고, 장평에서 항복한 군사를 죽인 일도 싸움이 아니므로 이야기로 적는다.
export const steps = [
  { id: 'meiVillage', name: '미현의 아이', lines: meiVillage },
  { id: 'xinchengGate', name: '신성의 문', battle: at(xinchengGate, 1, 5.75) },
  { id: 'weiranPick', name: '위염이 뽑은 사람', lines: weiranPick },
  { id: 'yiqueDecoy', name: '이궐의 거짓 군사', battle: at(yiqueDecoy, 3, 6) },
  { id: 'yiqueFlank', name: '기다리던 쪽을 치다', battle: at(yiqueFlank, 5, 7.75) },
  ...mission('bqHan','맞은편 깃발이 기울 때','yiqueDecoy','plain','pair','한군','한군 전열장',[
    explain('전국책 중산책',null,'위군이 밀리자 한군의 대열도 무너졌다. 한군의 동요를 한쪽 날개에서 따로 본다.',{scene:'bqPick'}),
    say('qinScribe','아까부터 위나라만 보던 자들입니다. 이제야 이쪽으로 고개를 돌립니다.'),
    say('baiqi','그들이 본 게 우리 군사였겠느냐. 오지 않는 자기편이었겠지.')
  ],'물러나는 위군과 합치기 전에 선봉대와 한군 전열장을 끊어라.'),
  { id: 'yiqueChase', name: '용문의 좁은 길', battle: at(yiqueChase, 8, 8) },
  { id: 'nightCount', name: '밤새 세는 수', lines: nightCount },
  { id: 'fiveTowns', name: '이궐 뒤의 다섯 성', battle: at(fiveTowns, 9, 10.25) },
  { id: 'anyiEast', name: '황하를 건너', battle: at(anyiEast, 11, 11.5) },
  { id: 'yuanWall', name: '빼앗고 돌려준 원성', battle: at(yuanWall, 13, 16.75) },
  { id: 'sixtyTowns', name: '예순한 개의 성', battle: at(sixtyTowns, 15, 16.5) },
  { id: 'emptyVillage', name: '감나무가 있는 집', lines: emptyVillage },
  { id: 'wanForge', name: '쇠를 두드리는 고을', battle: at(wanForge, 17, 21.5) },
  { id: 'yuanAgain', name: '사마조와 함께', battle: at(yuanAgain, 21, 23.75) },
  ...mission('bqLin','소려가 짚은 지도','guanglangHill','river','beat','조군','나루 수비장',[
    explain('사기 주본기 · 전국책 서주책',null,'주나라를 걱정하던 소려는 백기가 조의 인(藺)과 이석을 빼앗은 장수라고 말했다. 세 지역의 순서와 전술은 극을 위해 정했다.',{scene:'bqWillow'}),
    say('suli','지도를 돌려 보십시오. 저 사람은 남쪽만 보는 장수가 아닙니다.'),
    say('baiqi','저쪽 언덕에서 배를 세는군. 물에 들어가기 전에 건널 자리를 하나 더 찾는다.')
  ],'건너편의 활을 조심해라. 나루 수비장을 먼저 쳐서 강가에 발을 붙인다.'),
  ...mission('bqLishi','이석으로 난 골짜기','guanglangHill','gorge','pair','조군','이석 수비장',[
    explain('사기 주본기 · 소려의 말',null,'이석은 조와 진이 거듭 다툰 곳이다. 훨씬 앞선 시대에도 같은 두 땅을 잃었다는 말이 조나라 기록에 남았다.',{scene:'bqEmpty'}),
    say('qinScribe','아버지가 베껴 놓으신 옛 문서에도 이 이름이 있습니다. 그때도 우리 땅이 됐다고요.'),
    say('baiqi','그렇다면 그 사이에 누군가 도로 내주었다는 뜻이다. 좁은 데서는 한 줄로 간다.')
  ],'길목의 선봉대와 이석 수비장을 상대한다. 산 아래에 뒤처진 병사를 버려두지 마라.'),
  ...mission('bqQi','한 글자가 더 있다','guanglangHill','fort','beat','조군','기성 수비장',[
    explain('전국책 서주책 · 소려의 말',null,'『전국책』에는 인과 이석 다음에 기(祁)가 더 나온다. 이 판본에 실린 전과를 따라 성 하나를 그린다.',{scene:'bqWillow'}),
    say('suli','이름이 하나 늘면 주군께서 제 말을 들으실까요? 제가 두려운 곳은 정작 저 지도의 남쪽인데요.'),
    say('baiqi','서기는 군사가 돌아온 다음에 부르겠다. 먼저 문 앞에 길을 내라.')
  ],'성문 앞에서 병력을 나누어라. 기성 수비장이 물러서면 안으로 들어간다.'),
  { id: 'willowArcher', name: '버들잎을 쏘는 사람', lines: willowArcher },
  { id: 'guanglangHill', name: '산 위의 광랑성', battle: at(guanglangHill, 23, 23.25) },
  { id: 'dengTown', name: '돌아갈 배를 불사르고', battle: at(dengTown, 24, 24) },
  { id: 'canalDiggers', name: '물길을 파는 사람', lines: canalDiggers },
  { id: 'longCanal', name: '백 리 물길을 지켜라', battle: at(longCanal, 25, 26.25) },
  { id: 'yanWater', name: '물에 무너진 언성', battle: at(yanWater, 27, 31.25) },
  { id: 'stinkPond', name: '냄새나는 못', lines: stinkPond },
  { id: 'yingGate', name: '초나라의 서울', battle: at(yingGate, 29, 29.75) },
  { id: 'eastwardExiles', name: '동쪽으로 가는 사람들', lines: eastwardExiles },
  { id: 'yilingFire', name: '이릉의 불', battle: at(yilingFire, 32, 34.75) },
  { id: 'jinglingMarsh', name: '경릉의 늪', battle: at(jinglingMarsh, 34, 34.5) },
  { id: 'wuanTitle', name: '싸움으로 편안하게 한다', lines: wuanTitle },
  { id: 'wuGorge', name: '무와 검중의 골짜기', battle: at(wuGorge, 35, 38.5) },
  { id: 'twoTowns', name: '무안군이 빼앗은 두 성', battle: at(twoTowns, 38, 40.25) },
  { id: 'huayangMarch', name: '여드레 만에 화양', battle: at(huayangMarch, 41, 45) },
  { id: 'mangmaoFlight', name: '달아나는 망묘', battle: at(mangmaoFlight, 44, 43.75) },
  ...mission('bqJin','세 나라의 인장','mangmaoFlight','grove','pair','삼진 연합군','삼진 지휘관',[
    explain('사기 백기왕전열전',null,'화양에서 망묘가 달아났다는 문장 곁에는 삼진의 장수들이 잡혔다는 말이 붙는다. 같은 전장의 지휘부 쪽으로 시선을 옮긴다.',{scene:'bqCount'}),
    say('qinScribe','포로의 이름 옆에 무슨 나라 사람인지도 적습니까? 깃발이 제각각입니다.'),
    say('baiqi','관직과 이름을 먼저 물어라. 저 갑옷을 입은 까닭도 다 다를 테니.')
  ],'숲 반대편에서 군사를 다시 모으기 전에 선봉대와 지휘관을 제압한다.'),
  { id: 'yellowRiver', name: '황하에 빠진 이만', battle: at(yellowRiver, 45, 47.25) },
  { id: 'huangxieLetter', name: '군대를 멈춘 글', lines: huangxieLetter },
  { id: 'weiranLeaves', name: '수레 천 대', lines: weiranLeaves },
  { id: 'xingWall', name: '분수 가의 형성', battle: at(xingWall, 48, 49.25) },
  { id: 'taihangRoad', name: '태항산의 길을 끊다', battle: at(taihangRoad, 50, 52.75) },
  { id: 'yewangSurrender', name: '야왕의 항복', battle: at(yewangSurrender, 53, 53.5) },
  { id: 'seventeenTowns', name: '열일곱 고을', lines: seventeenTowns },
  { id: 'unblinkingEyes', name: '돌리지 않는 눈길', lines: unblinkingEyes },
  { id: 'lianpoWall', name: '염파의 벽', lines: lianpoWall },
  { id: 'thousandGold', name: '천금의 소문', lines: thousandGold },
  { id: 'mothersPlea', name: '조괄의 어머니', lines: mothersPlea },
  { id: 'secretGeneral', name: '몰래 온 상장군', lines: secretGeneral },
  { id: 'falseRetreat', name: '거짓으로 지다', battle: at(falseRetreat, 55, 55) },
  ...mission('bqRampart','쫓아온 군대 앞에서','falseRetreat','plain','hold','조군','추격대장',[
    explain('사기 백기왕전열전',null,'물러나던 진군 뒤로 조괄의 부대가 따라붙었다. 보루 밖 진군이 그 추격을 막아 내는 동안 두 갈래 별동대가 제자리를 찾아갔다.',{scene:'bqSecret'}),
    say('wangheQin','문짝에 창이 부딪칩니다. 안으로 미처 못 들어온 우리 병사들이 있습니다.'),
    say('baiqi','문 앞까지 함께 나가 맞아들인다. 우리 등이 문을 대신할 때다.')
  ],'네 차례 버텨라. 적이 돌아가는 길로 두 부대가 갈 때까지만이다.'),
  { id: 'behindArmy', name: '이만 오천 명의 뒷길', battle: at(behindArmy, 57, 59.5) },
  { id: 'betweenWalls', name: '기병 오천', battle: at(betweenWalls, 61, 59.5) },
  { id: 'lightTroops', name: '벽 안에 갇힌 군대', battle: at(lightTroops, 63, 61) },
  { id: 'reliefRoad', name: '구원군이 오는 길', battle: at(reliefRoad, 64, 59.5) },
  { id: 'sharedStream', name: '함께 마신 시내', lines: sharedStream },
  ...mission('bqFour','네 갈래로 나뉜 발자국','lastCharge','gorge','hold','조군','돌파대장',[
    explain('사기 백기왕전열전',null,'아홉째 달, 식량이 끊긴 조군은 네 부대로 갈라져 진의 보루를 거듭 공격했다. 아직 조괄이 몸소 나서기 전이다.',{scene:'bqStream'}),
    say('simajin','발자국이 겹쳐 있습니다. 어제 같은 곳을 다녀간 사람들입니다.'),
    say('baiqi','길이 하나라도 열려 있다면 이리로 두 번 오지는 않았겠지.')
  ],'쫓아가지 마라. 골짜기 입구에서 네 차례 동안 부대를 지킨다.'),
  { id: 'lastCharge', name: '마흔엿새', battle: at(lastCharge, 65, 62.5) },
  { id: 'fortyMyriad', name: '장평의 밤', lines: fortyMyriad },
  { id: 'twoHundredForty', name: '이백사십 명', lines: twoHundredForty },
  { id: 'sudaiWords', name: '소대의 말', lines: sudaiWords },
  { id: 'threeRefusals', name: '갈 수 없습니다', lines: threeRefusals },
  { id: 'bedGeneral', name: '누워서라도 이끌라', lines: bedGeneral },
  { id: 'plainSoldier', name: '보통 군사 백기', lines: plainSoldier },
  { id: 'duyouSword', name: '두우의 칼', lines: duyouSword },
  { id: 'villageRite', name: '마을의 밥상', lines: villageRite },
];
prepareCampaign(steps);
