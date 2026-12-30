import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group38-bayinnaung.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import { earring, kingsBrother, letter, lordsLetter, paganCrown, rings, toddy } from './stories/bayinnaung/youth.js';
import { boatBridge, dampHides, monks, noKingdom, queenBN, refusal, twoElephants, whiteForest, wine } from './stories/bayinnaung/road.js';
import { bronzeBell, forgiven, goblet, lacquer, lastConfession, thirtyNine, villageGirl } from './stories/bayinnaung/crown.js';
import { ashes, bambooCages, crows, fourElephants, kamani, littleHostage, monkKing, onlyOne, twentyGates } from './stories/bayinnaung/empire.js';
import { buddhaTooth, evening, goldFetters, newKing, thatchGrass } from './stories/bayinnaung/dusk.js';
import { martaban, naungyo, padaung, peguRiver, promeNorth, sevenLords } from './battles/bayinnaung/rise.js';
import { lakeElephant, mrohaung, yazathein } from './battles/bayinnaung/siam.js';
import { delta, duel, lowTide, prome, taungoo } from './battles/bayinnaung/throne.js';
import { ava, chiangmai, hsipaw, salween, snowPass } from './battles/bayinnaung/shan.js';
import { dalla, kamphaeng, longkali, phitsanulok, warBoats } from './battles/bayinnaung/elephants.js';
import { bends, lastSnow, mekong, mound, openGate } from './battles/bayinnaung/last.js';

// 바인나웅 편의 순서. 부하들이 이끈 싸움과 싸우지 않고 들어간 성은 이야기로 넘기고, 바인나웅이 몸소 싸우거나 이끈 싸움만 전투로 담는다.
export const steps = [
  { id: 'toddy', name: '종려나무 아래', lines: toddy },
  { id: 'earring', name: '귀 뚫는 날', lines: earring },
  { id: 'peguRiver', name: '페구의 강', battle: at(peguRiver, 1, 2.5) },
  { id: 'letter', name: '흘리고 간 편지', lines: letter },
  { id: 'naungyo', name: '나웅요의 뗏목', battle: at(naungyo, 2, 1.75) },
  { id: 'kingsBrother', name: '왕의 형', lines: kingsBrother },
  ...mission('bnPromeBank','프롬 강변의 길','naungyo','river','hold','아바 원군','강변 지휘관',[
    explain('페이어 『버마사』 96~97쪽',null,'페구의 왕을 받아들인 프롬으로 따빈슈웨티의 배가 향했다. 육군은 바인나웅이 이끌었다. 위쪽 강을 따라 아바의 원군이 내려오고 있었다.',{scene:'byBrother'}),
    say('raftBN','배가 보입니다. 우리 왕의 배도, 적군의 배도 노를 접습니다. 서로 닿을 만큼 가까운가 봅니다.'),
    say('bayinnaung','저 배들이 강가로 밀려나면 노를 잡던 손으로 무엇을 붙들겠나. 밧줄부터 풀어 놓게.')
  ],'배가 맞붙은 동안 이 강변을 네 턴 지켜라. 물에서 올라오는 동료들을 받아야 한다.'),
  ...mission('bnMartabanDitch','해자에 빠진 사다리','martaban','fort','hold','마르타반군','토루 수비장',[
    explain('페이어 『버마사』 98쪽',null,'바인나웅이 육군을 지휘해 마르타반을 에워쌌다. 바다 쪽에는 큰 배 일곱 척이, 뭍에는 넓은 해자와 흙벽이 있었다. 여러 차례 해자를 넘으려 했다.',{scene:'byLords'}),
    say('doctorBN','사다리 끝을 붙든 채로 물에 들어갔습니다. 다친 사람이 많은데 사다리를 버리라는 말은 아무도 못 하더군요.'),
    say('bayinnaung','아까 그 사다리를 눕혀서 두 사람이 들게. 이제부터는 들것이네.')
  ],'해자 앞에서 네 턴을 버텨라. 다친 병사를 모두 거둔 뒤 물러난다.'),
  { id: 'martaban', name: '마르타반의 대나무 탑', battle: at(martaban, 4, 3) },
  { id: 'lordsLetter', name: '밤에 온 편지', lines: lordsLetter },
  ...mission('bnPromeRing','담장과 뱃길 사이','promeNorth','fort','pair','프롬 수비군','성채 지휘관',[
    explain('페이어 『버마사』 99쪽',null,'지난번 프롬에서 돌아선 뒤 다시 강을 거슬러 올랐다. 바인나웅이 동쪽 제방을 따라 진을 펴자 성 위의 포구가 이쪽을 향했다.',{scene:'byRings'}),
    say('scribeBN','성벽 곁에 군량을 쌓으라고 적었다가 지웠습니다. 저기까지 포탄이 떨어지더군요.'),
    say('bayinnaung','그렇다면 저들의 수레도 거기까지밖에 못 오게 하세. 물 쪽의 배와 우리 줄이 만나야 하네.')
  ],'성 밖의 길을 닫아라. 선봉과 성채 지휘관을 몰아내고 강의 수군과 손을 맞춘다.'),
  { id: 'promeNorth', name: '프롬의 북쪽 길', battle: at(promeNorth, 5, 3.5) },
  { id: 'padaung', name: '빠다웅 고개의 편지', battle: at(padaung, 6, 6.75) },
  { id: 'rings', name: '반지와 방석', lines: rings },
  { id: 'sevenLords', name: '일곱 소브와', battle: at(sevenLords, 8, 7.25) },
  ...mission('bnAvaGates','북쪽으로 달아난 군대','sevenLords','plain','leader','샨 연합군','후위 기병장',[
    explain('페이어 『버마사』 99~100쪽',null,'프롬을 떠난 샨군의 배들은 강을 거슬러야 했다. 바인나웅은 땅으로 달아난 군사들의 뒤를 따랐다. 그 길 끝에 아바가 있었다.',{scene:'byPagan'}),
    say('mahoutBN','길과 강이 한참 벌어집니다. 배에서 우리가 보이지 않겠어요.'),
    say('bayinnaung','강이 이쪽을 잃으면 우리도 양식을 잃는다. 앞에서 싸우는 놈들에게 아바 성벽만 바라보지 말라고 해라.')
  ],'뒤를 막아선 기병장을 격파하라. 우리 수군과 다시 만날 길은 남겨 두어라.'),
  { id: 'paganCrown', name: '버강의 왕관', lines: paganCrown },
  { id: 'mrohaung', name: '므라욱우의 물', battle: at(mrohaung, 10, 6.5) },
  { id: 'monks', name: '물 위의 스님들', lines: monks },
  { id: 'boatBridge', name: '배로 이은 다리', lines: boatBridge },
  { id: 'yazathein', name: '야자테인의 숲', battle: at(yazathein, 11, 9.5) },
  { id: 'queenBN', name: '왕비의 코끼리', lines: queenBN },
  { id: 'dampHides', name: '젖은 가죽', lines: dampHides },
  { id: 'lakeElephant', name: '못에 들어간 코끼리', battle: at(lakeElephant, 13, 13) },
  { id: 'twoElephants', name: '흰 코끼리 두 마리', lines: twoElephants },
  { id: 'wine', name: '꿀을 탄 술', lines: wine },
  { id: 'refusal', name: '왕위를 거절하다', lines: refusal },
  { id: 'delta', name: '삼각주의 스밈 토', battle: at(delta, 15, 14) },
  { id: 'whiteForest', name: '없는 흰 코끼리', lines: whiteForest },
  { id: 'noKingdom', name: '왕국 없는 왕', lines: noKingdom },
  { id: 'thirtyNine', name: '서른아홉 사람', lines: thirtyNine },
  { id: 'taungoo', name: '따웅우, 아우의 성', battle: at(taungoo, 16, 18) },
  { id: 'forgiven', name: '어머니의 잔소리', lines: forgiven },
  { id: 'prome', name: '프롬의 성문', battle: at(prome, 18, 20.75) },
  { id: 'goblet', name: '금잔의 물', lines: goblet },
  { id: 'duel', name: '페구의 코끼리 결투', battle: at(duel, 22, 21) },
  { id: 'lastConfession', name: '디오구의 마지막', lines: lastConfession },
  { id: 'lowTide', name: '썰물의 갯골', battle: at(lowTide, 23, 24.5) },
  { id: 'villageGirl', name: '산골의 남편', lines: villageGirl },
  { id: 'ava', name: '아바의 황금 오리', battle: at(ava, 26, 28) },
  { id: 'hsipaw', name: '산 위의 소브와들', battle: at(hsipaw, 28, 30.5) },
  { id: 'snowPass', name: '눈 덮인 고개', battle: at(snowPass, 32, 31) },
  { id: 'bronzeBell', name: '세 나라 말의 종', lines: bronzeBell },
  ...mission('bnMone','모네의 산길','salween','gorge','pair','모네군','산길 수비장',[
    explain('흐마난 야자윈 · 북부 시암 원정 14~15쪽',null,'띠보의 일에 끼어든 모네의 소브와를 치러 바인나웅의 군대가 산으로 향했다. 큰길은 좁아지고 양쪽 계곡으로 가는 샛길만 늘어났다.',{scene:'byBell'}),
    say('spearBN','산을 오를 때면 늘 아랫마을을 한 번은 돌아봅니다. 길이 올라갈 때와 내려올 때가 달라 보이거든요.'),
    say('bayinnaung','네 눈에 보이는 마을들을 그려 두어라. 산을 하나 넘을 때마다 먹일 사람 수와 함께.')
  ],'산길을 지키는 적장과 선봉을 밀어내고 모네 방면을 열어라.'),
  { id: 'chiangmai', name: '치앙마이의 붉은 벽', battle: at(chiangmai, 33, 35.25) },
  { id: 'salween', name: '끊어진 살윈의 다리', battle: at(salween, 35, 32) },
  { id: 'lacquer', name: '옻칠하는 사람', lines: lacquer },
  { id: 'onlyOne', name: '한 마리만', lines: onlyOne },
  { id: 'kamphaeng', name: '깜팽펫의 붉은 흙벽', battle: at(kamphaeng, 36, 33.25) },
  { id: 'phitsanulok', name: '핏사눌록의 엿새', battle: at(phitsanulok, 37, 38.75) },
  { id: 'warBoats', name: '마힌의 싸움배', battle: at(warBoats, 39, 41.5) },
  { id: 'longkali', name: '롱깔리의 목책', battle: at(longkali, 43, 46.75) },
  { id: 'fourElephants', name: '흰 코끼리 네 마리', lines: fourElephants },
  { id: 'littleHostage', name: '닭을 안은 볼모', lines: littleHostage },
  { id: 'ashes', name: '불탄 페구', lines: ashes },
  { id: 'dalla', name: '보석 신발의 왕', battle: at(dalla, 46, 46.5) },
  { id: 'bambooCages', name: '대나무 우리', lines: bambooCages },
  { id: 'twentyGates', name: '문이 스무 개인 도시', lines: twentyGates },
  { id: 'monkKing', name: '가사를 벗은 왕', lines: monkKing },
  ...mission('bnTimber','물에 띄워 온 통나무','mound','fort','hold','아유타야군','성벽 방어장',[
    explain('흐마난 야자윈 · 아유타야 공성 55~56쪽',null,'아유타야에 도착한 군대가 물 위로 흘려보낸 통나무를 건져 사방에 포대를 세웠다. 밤이 가기 전에 사다리들이 물가에 놓였다.',{scene:'byMonkKing'}),
    say('kamaniBN','나무는 물 위에 뜨지. 그래서 오늘은 성벽까지 가는 것보다 저 사다리를 물 밑으로 눌러 놓는 게 더 어려워.'),
    say('bayinnaung','저쪽에도 나무를 아는 사람이 있네. 저들이 불을 밝히기 전에 밧줄을 붙들게.')
  ],'첫 강습에 나선 병사들이 돌아올 자리를 네 턴 동안 지켜라.'),
  { id: 'mound', name: '성벽보다 높은 흙산', battle: at(mound, 49, 50.5) },
  { id: 'kamani', name: '벗의 가마', lines: kamani },
  { id: 'bends', name: '굽은 길의 란상군', battle: at(bends, 51, 49.75) },
  { id: 'crows', name: '까마귀의 진영', lines: crows },
  { id: 'openGate', name: '밤에 열린 문', battle: at(openGate, 53, 54.75) },
  { id: 'newKing', name: '무거운 왕관', lines: newKing },
  { id: 'mekong', name: '메콩의 배 오백 척', battle: at(mekong, 56, 57.5) },
  { id: 'thatchGrass', name: '풀을 먹는 군대', lines: thatchGrass },
  { id: 'lastSnow', name: '예순에 오른 눈 산', battle: at(lastSnow, 60, 60.5) },
  { id: 'goldFetters', name: '금 족쇄', lines: goldFetters },
  { id: 'buddhaTooth', name: '부처의 이', lines: buddhaTooth },
  { id: 'evening', name: '페구의 저녁', lines: evening },
];
prepareCampaign(steps);
