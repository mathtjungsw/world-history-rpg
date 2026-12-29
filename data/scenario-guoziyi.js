import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group36-guoziyi.js';
import { adapted as say, commentary as explain } from './stories/lines.js';
import { at } from './battles/army.js';
import { bingzhouGuest, brokenPass, lingwuCourt, princeBows, sameTable, sandFort, seenAgain, sonAtFerry, threeDayFeast, weaverNight, wugongVow } from './stories/guoziyi/rise.js';
import { cutBridge, drumStreet, fakeFarewell, lastAudience, nineArmies, ratPrice, thousandEdicts, twentyRiders, wrongReward } from './stories/guoziyi/fall.js';
import { blueFace, brokenTomb, deafFather, farWest, headOnShoulders, helmetOff, hundredMu, motherBlade, nodding, openGates, qianlingDawn, usedTooLate, zhangtanCase } from './stories/guoziyi/peace.js';
import { jiashanNoon, jingbianFort, jiumenField, seventhousand, shaheFord, sleeplessHengyang, xingtangRiders, yulinRiver, zhaoCity, zhenwuPost } from './battles/guoziyi/hebei.js';
import { anyiGate, clearCanal, hedongNight, tongguanRoad, twentyThousand, whiteCanal, xiangjiTemple, xindianDust } from './battles/guoziyi/capital.js';
import { anyangWind, huojiaCrossing, jingyangRing, lingtaiPlain, lingzhouRoad, riverbankCaptive, sorrowRidge, wallArchers } from './battles/guoziyi/north.js';

// 곽자의 편의 순서. 『자치통감』의 차례를 따르고 『구당서』와 『신당서』로 보탰다. 곽자의가 직접 싸우거나 지휘한 싸움만 전투로 담는다.
export const steps = [
  { id: 'bingzhouGuest', name: '병주의 나그네', lines: bingzhouGuest },
  { id: 'weaverNight', name: '직녀를 만난 밤', lines: weaverNight },
  { id: 'sandFort', name: '모래바람 속의 성', lines: sandFort },
  { id: 'zhenwuPost', name: '진무군의 겨울', battle: at(zhenwuPost, 1, 2.5) },
  { id: 'jingbianFort', name: '정변군의 주만경', battle: at(jingbianFort, 2, 4.25) },
  { id: 'seventhousand', name: '되돌아온 기병 칠천', battle: at(seventhousand, 4, 5) },
  ...mission('gzYun','운중에서 돌아서다','jingbianFort','fort','hold','연군','운중 성문장',[
    explain('자치통감 권217',null,'정변 전선에서 승기를 잡은 곽자의는 운중을 포위했다. 다른 길로 간 공손경암은 기병을 이끌고 마읍으로 향했다.',{scene:'gzSandFort'}),
    say('ordosGuide','동쪽 길에 작은 말발굽만 남았습니다. 공손 장군이 수레도 두고 가신 모양입니다.'),
    say('guoziyi','그쪽 답을 기다리다가 우리 등이 비겠군. 성 밖부터 단단히 지켜라.')
  ],'성이 열릴 때까지라는 말은 잊어라. 네 차례 동안 포위선을 지킨다.'),
  { id: 'sameTable', name: '한 상의 두 사람', lines: sameTable },
  { id: 'jiumenField', name: '구문성 남쪽', battle: at(jiumenField, 5, 5) },
  ...mission('gzXian','열린 성의 이름','jiumenField','fort','pair','연군','성채 수비장',[
    explain('신당서 곽자의전',null,'구문에서 사사명과 싸운 다음, 신당서는 한 성을 더 평정했다고 적는다. 헌성(幰城)으로 적힌 대목을 따라 구문 일대의 수습을 그린다.',{scene:'gzTable'}),
    say('liguangbi','담장 뒤에서 등불을 흔들고 있소. 성 밖 군사들에게 길을 보이는 건지 집으로 오라는 건지.'),
    say('guoziyi','우리가 지나가면 저들은 누가 보호하겠소. 성 앞의 군사부터 걷어 냅시다.')
  ],'선봉대와 수비장을 제압한다. 성을 떠나는 사람의 길은 열어 두게.'),
  { id: 'zhaoCity', name: '하루 만의 조군', battle: at(zhaoCity, 6, 8) },
  { id: 'xingtangRiders', name: '기병 오백의 사흘', battle: at(xingtangRiders, 8, 8.25) },
  { id: 'shaheFord', name: '사하의 물가', battle: at(shaheFord, 10, 14.5) },
  ...mission('gzHeng','북쪽에서 온 증원','shaheFord','grove','beat','연군','증원군 지휘관',[
    explain('신당서 곽자의전',null,'사하에서 물러났던 사사명의 진영에 새 부대가 들어왔다. 신당서에는 밤마다 진영을 치기 전 승부를 내지 못한 접전이 따로 나온다.',{scene:'gzSandFort'}),
    say('liguangbi','숲 뒤에서 방패들이 번쩍이오. 사흘이나 우리 뒤를 밟고 온 자들의 장비 같지 않구려.'),
    say('guoziyi','이쪽이 지친 줄 믿으니 저들도 새로 왔다는 티를 내는 게지요.')
  ],'숲 양쪽으로 벌어져 증원군 지휘관을 찾는다.'),
  { id: 'sleeplessHengyang', name: '잠 못 드는 항양', battle: at(sleeplessHengyang, 11, 12.25) },
  { id: 'jiashanNoon', name: '가산의 대낮', battle: at(jiashanNoon, 13, 13.75) },
  { id: 'brokenPass', name: '동관이 무너진 날', lines: brokenPass },
  { id: 'lingwuCourt', name: '서른 명의 조정', lines: lingwuCourt },
  { id: 'yulinRiver', name: '유림하의 북쪽', battle: at(yulinRiver, 15, 15.25) },
  { id: 'hedongNight', name: '하동의 밤 성문', battle: at(hedongNight, 17, 19.5) },
  ...mission('gzCounter','성 북쪽에서 돌아온 적','hedongNight','plain','hold','연군','포주 북영장',[
    explain('자치통감 권219',null,'성벽을 넘은 최건우가 북쪽 병력을 일으켰다. 이미 성 안에서 문을 연 사람들과 밖에서 다가온 군대가 위험해졌다.',{scene:'gzFerry'}),
    say('zhaofu','밤새 문빗장을 뽑아 놓았습니다. 지금이라도 도로 걸까요?'),
    say('guoziyi','그러면 우리를 들여보내 준 사람들이 바깥에 남소. 저들을 먼저 맞읍시다.')
  ],'성 밖에 남은 이들이 들어올 때까지 네 차례 버틴다.'),
  { id: 'anyiGate', name: '안읍의 내린 문', battle: at(anyiGate, 19, 20.25) },
  { id: 'sonAtFerry', name: '돌아오지 않은 아들', lines: sonAtFerry },
  { id: 'twentyThousand', name: '안수충의 기병 이만', battle: at(twentyThousand, 21, 21.25) },
  { id: 'whiteCanal', name: '백거의 유운교', battle: at(whiteCanal, 22, 25) },
  { id: 'clearCanal', name: '청거의 긴 뱀', battle: at(clearCanal, 24, 32.25) },
  ...mission('gzWugong','무공으로 난 틈','clearCanal','gorge','hold','연군','추격 기장',[
    explain('구당서 곽자의전',null,'청거에서 당군이 무너졌다. 곽자의는 남은 사람들을 수습해 무공으로 물러서야 했다. 같은 패전의 퇴각을 좁은 길에 옮긴다.',{scene:'gzVow'}),
    say('puguhuaien','깃대가 없습니다. 저 멀리 떨어진 사람들에게 무엇으로 길을 보입니까?'),
    say('guoziyi','내 말을 끌고 저기 서시오. 빈 안장을 보면 누군가 고삐부터 잡겠지.')
  ],'뒤따라오는 자를 모은다. 네 차례만 길을 지켜라.'),
  { id: 'wugongVow', name: '이기지 못하면', lines: wugongVow },
  { id: 'threeDayFeast', name: '사흘 잔치', lines: threeDayFeast },
  ...mission('gzChang','중군이 흔들리다','xiangjiTemple','plain','hold','연군','돌입 기병장',[
    explain('구당서 곽자의전',null,'향적사 북쪽에서 이귀인이 당군을 유인했다. 선두가 돌아서자 뒤에서 오던 병사까지 한데 엉켰다. 중군을 맡은 곽자의가 그 사이에 있었다.',{scene:'gzFeast'}),
    say('lisiye','가운데가 밀리면 제 칼을 보고 물러서는 자도 있을 겁니다.'),
    say('guoziyi','그때는 길을 내주시오. 도로 나가 싸울 사람들이오.')
  ],'앞에서 밀려오는 아군을 받아들인다. 네 차례 중군을 지키게.'),
  { id: 'xiangjiTemple', name: '향적사의 북쪽', battle: at(xiangjiTemple, 25, 23.5) },
  { id: 'princeBows', name: '말 앞의 절', lines: princeBows },
  { id: 'tongguanRoad', name: '동관까지', battle: at(tongguanRoad, 26, 28.5) },
  ...mission('gzRoute','뒤로 간 삼천','xindianDust','grove','beat','연군','차단군 기장',[
    explain('구당서 곽자의전',null,'신점에서 곽자의의 정면 공격이 막혔다. 약속한 시각에 회흘군은 보이지 않았고 적 삼천 명이 당군의 뒤로 향했다.',{scene:'gzReturn'}),
    say('yehu','우리도 산속에서 적을 만났소. 약속보다 시간이 걸릴 것이오.'),
    say('guoziyi','그럼 저 아래부터 뚫읍시다. 돌아갈 길이 있어야 앞으로도 나설 수 있소.')
  ],'뒤를 막는 적장을 몰아내고 산을 돌아오는 군사와 길을 잇는다.'),
  { id: 'xindianDust', name: '신점의 흙먼지', battle: at(xindianDust, 27, 29.25) },
  { id: 'seenAgain', name: '다시 지은 나라', lines: seenAgain },
  { id: 'riverbankCaptive', name: '황하 가의 안수충', battle: at(riverbankCaptive, 29, 32) },
  { id: 'nineArmies', name: '사공 아홉에 배 한 척', lines: nineArmies },
  { id: 'huojiaCrossing', name: '행원 나루 건너', battle: at(huojiaCrossing, 33, 37.5) },
  ...mission('gzWei','위주를 두르다','huojiaCrossing','fort','hold','연군','위주 성문장',[
    explain('구당서 곽자의전',null,'황하를 건넌 군대가 위주를 에워쌌다. 성 안과 밖의 적을 함께 상대하려면 뒤에서 오는 군사가 어디까지 왔는지 알아야 했다.',{scene:'gzNine'}),
    say('gzSoldier','저녁마다 성 위에서 먼 쪽을 향해 불을 듭니다. 저희가 보든 말든 아랑곳하지 않습니다.'),
    say('guoziyi','저 불에 답하는 불빛이 보이는 곳을 찾아라.')
  ],'우리 등 뒤에 새 진을 세우는 동안 네 차례 포위선을 유지한다.'),
  { id: 'wallArchers', name: '담 안쪽의 삼천 명', battle: at(wallArchers, 35, 36.25) },
  { id: 'sorrowRidge', name: '수사강의 두 번째 진', battle: at(sorrowRidge, 37, 35.75) },
  ...mission('gzYe','두 겹의 벽과 세 줄의 도랑','sorrowRidge','fort','hold','연군','업성 수비장',[
    explain('자치통감 권221',null,'아홉 절도사의 군대가 업성을 두 겹으로 에워싸고 도랑 세 줄을 팠다. 장수(漳水)의 물길을 성으로 돌리는 긴 포위전이었다.',{scene:'gzRat'}),
    say('gzSoldier','위쪽에서 물을 막으면 이쪽 논에도 물이 들어오지 않습니다.'),
    say('guoziyi','봄이 오기 전에 끝내겠다 했는데 벌써 논에 물 댈 일을 걱정하는군.')
  ],'흙을 나르는 군사를 지켜라. 네 차례 동안 성 밖의 진을 유지한다.'),
  { id: 'ratPrice', name: '쥐 한 마리 사천 전', lines: ratPrice },
  { id: 'anyangWind', name: '안양하의 큰바람', battle: at(anyangWind, 39, 39.25) },
  { id: 'cutBridge', name: '끊은 다리', lines: cutBridge },
  { id: 'fakeFarewell', name: '배웅만 한다더니', lines: fakeFarewell },
  { id: 'lastAudience', name: '침상 곁의 부름', lines: lastAudience },
  { id: 'wrongReward', name: '왕원진의 공', lines: wrongReward },
  { id: 'thousandEdicts', name: '천 통의 조서', lines: thousandEdicts },
  { id: 'twentyRiders', name: '스무 명의 기병', lines: twentyRiders },
  { id: 'drumStreet', name: '주작대로의 북소리', lines: drumStreet },
  { id: 'usedTooLate', name: '일찍 쓰지 않아', lines: usedTooLate },
  { id: 'motherBlade', name: '칼을 든 어머니', lines: motherBlade },
  { id: 'qianlingDawn', name: '건릉의 새벽', lines: qianlingDawn },
  { id: 'headOnShoulders', name: '머리를 이고 온 사람', lines: headOnShoulders },
  { id: 'jingyangRing', name: '경양의 기병 이천', battle: at(jingyangRing, 42, 44) },
  { id: 'helmetOff', name: '투구를 벗다', lines: helmetOff },
  { id: 'lingtaiPlain', name: '영대의 서쪽 벌판', battle: at(lingtaiPlain, 44, 46.25) },
  { id: 'hundredMu', name: '백 이랑의 밭', lines: hundredMu },
  { id: 'deafFather', name: '귀먹은 어른', lines: deafFather },
  { id: 'lingzhouRoad', name: '영주로 가는 길목', battle: at(lingzhouRoad, 47, 49) },
  { id: 'brokenTomb', name: '파헤쳐진 무덤', lines: brokenTomb },
  { id: 'openGates', name: '열어 둔 대문', lines: openGates },
  { id: 'zhangtanCase', name: '장담의 죽음', lines: zhangtanCase },
  { id: 'blueFace', name: '푸른 얼굴의 손님', lines: blueFace },
  { id: 'nodding', name: '끄덕임', lines: nodding },
  { id: 'farWest', name: '안서에서 온 사신', lines: farWest },
];
prepareCampaign(steps);
