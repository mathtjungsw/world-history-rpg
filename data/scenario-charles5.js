import { mission } from './campaigns/group24-missions.js';
import { prepareCampaign } from './campaigns/group37-charles5.js';
import { commentary as explain, adapted as say } from './stories/lines.js';
import { at } from './battles/army.js';
import { ghentBirth, goldenCrown, motherRoom, paviaNews, sevilleWedding, wormsHall } from './stories/charles5/youth.js';
import { bakersOffer, barcelonaFleet, blackClothes, eightMiles, halfPastEleven, lastAshore, lateSeason, tunisGate } from './stories/charles5/sea.js';
import { aliveOrDead, emptyChair, farmersHorses, fifthToast, ghostEmperor, hollowArmor, horsePortrait, lanternRetreat, nowEmperor, parisRoad, rainyPass, winterStays } from './stories/charles5/war.js';
import { boyInGarden, clockRoom, lastSaddle, nowIGo, spectacles, woodenHut } from './stories/charles5/dusk.js';
import { algiersHill, floodRiver, goletta, oliveGrove, stormBridge, wells } from './battles/charles5/africa.js';
import { duren, landrecies, metzSnow, renty, saintDizier } from './battles/charles5/france.js';
import { elbeFord, ingolstadt, lochauWood, nordlingen } from './battles/charles5/empire.js';

// 카를 5세 편의 순서. 파비아처럼 장군들이 대신 이긴 싸움은 이야기로 넘기고, 황제가 몸소 나간 원정의 싸움만 전투로 담는다.
export const steps = [
  { id: 'ghentBirth', name: '겐트의 아이', lines: ghentBirth },
  { id: 'motherRoom', name: '말이 통하지 않는 나라', lines: motherRoom },
  { id: 'goldenCrown', name: '금화로 얻은 왕관', lines: goldenCrown },
  { id: 'wormsHall', name: '보름스의 두 젊은이', lines: wormsHall },
  { id: 'paviaNews', name: '남이 이긴 싸움', lines: paviaNews },
  { id: 'sevilleWedding', name: '세비야의 결혼', lines: sevilleWedding },
  { id: 'barcelonaFleet', name: '바르셀로나의 돛', lines: barcelonaFleet },
  { id: 'oliveGrove', name: '카르타고의 올리브 숲', battle: at(oliveGrove, 1, 0.75) },
  { id: 'bakersOffer', name: '독을 거절하다', lines: bakersOffer },
  { id: 'goletta', name: '골레타의 탑', battle: at(goletta, 2, 2.25) },
  { id: 'eightMiles', name: '진흙물을 빠는 길', lines: eightMiles },
  { id: 'wells', name: '우물가의 싸움', battle: at(wells, 4, 2.75) },
  { id: 'tunisGate', name: '튀니스의 문', lines: tunisGate },
  { id: 'blackClothes', name: '검은 옷', lines: blackClothes },
  { id: 'lateSeason', name: '시월이라는 항구', lines: lateSeason },
  { id: 'algiersHill', name: '알제 위의 언덕', battle: at(algiersHill, 6, 10.25) },
  { id: 'halfPastEleven', name: '열한 시 반', lines: halfPastEleven },
  { id: 'stormBridge', name: '폭풍 속의 다리', battle: at(stormBridge, 10, 7.25) },
  { id: 'floodRiver', name: '돛대로 놓은 다리', battle: at(floodRiver, 11, 9.75) },
  { id: 'lastAshore', name: '마지막까지 남을 사람', lines: lastAshore },
  ...mission('c5Duren','포를 놓을 자리','duren','fort','hold','클레베군','성벽 수비장',[
    explain('카를 5세 회고록 1543년',null,'황제는 본을 떠나 뒤렌에 이르렀다. 흙벽과 그 앞의 땅을 살핀 뒤 포대를 놓고 사격을 시작했다.',{scene:'c5Kneel'}),
    say('gonzagaC5','낮은 담이라 저 너머까지 훤합니다. 우리 포수들도 저쪽에서 훤히 보이겠지요.'),
    say('charles5','포를 조금만 물려 보시오. 포수를 잃으면 높은 담이든 낮은 담이든 다 같은 담이오.')
  ],'포대를 덮칠 병력을 밀어내시오. 흙벽이 패일 때까지 네 턴만 지키시오!'),
  { id: 'duren', name: '뒤렌의 흙벽', battle: at(duren, 12, 10.5) },
  { id: 'ghostEmperor', name: '죽었다던 황제', lines: ghostEmperor },
  { id: 'hollowArmor', name: '헐거운 갑옷', lines: hollowArmor },
  ...mission('c5Supply','안장에 묶인 자루','landrecies','grove','pair','프랑스군','구원 기병장',[
    explain('카를 5세 회고록 57쪽',null,'란드르시의 식량이 바닥을 드러냈다. 프랑스 왕이 보낸 기병대가 성에 접근할 길을 살피자 황제의 두 군대가 합류해 길목에 섰다.',{scene:'c5Litter'}),
    say('quijadaC5','보급 수레가 보이지 않습니다. 하나같이 말을 타고 옵니다.'),
    say('charles5','안장 옆에 자루가 매달려 있군. 성 안에서 기다리는 게 빵뿐일까?')
  ],'큰길로 오는 선봉과 구원 기병장을 막으시오. 숲 가장자리의 말들도 놓치지 마시오.'),
  { id: 'landrecies', name: '란드르시 앞의 네 시간', battle: at(landrecies, 14, 10.75) },
  { id: 'lanternRetreat', name: '등불 하나를 앞세운 왕', lines: lanternRetreat },
  { id: 'saintDizier', name: '생디지에의 성벽', battle: at(saintDizier, 15, 14) },
  { id: 'emptyChair', name: '의자 하나', lines: emptyChair },
  ...mission('c5Chalons','강 건너의 깃발','saintDizier','river','leader','프랑스군','전초대장',[
    explain('카를 5세 회고록 64~66쪽',null,'생디지에를 뒤로한 황제는 샬롱 부근 벌판에 진을 쳤다. 독일 기병들이 짧은 화기를 쏘며 프랑스군과 맞붙었다. 마른강 건너엔 프랑스 본대가 있었다.',{scene:'c5Marne'}),
    say('sandeC5','저기 목교가 보입니다. 부러진 자리에 널빤지만 얹으면 한 줄은 건넙니다.'),
    say('charles5','한 줄씩 건너 넓은 들에서 다시 줄을 세우는 동안, 맞은편 포수들은 무엇을 하겠소?')
  ],'이쪽 강안에서 전초대를 몰아내시오. 좁은 다리에 군대를 다 올려놓지 마시오!'),
  { id: 'parisRoad', name: '파리를 앞에 두고', lines: parisRoad },
  { id: 'aliveOrDead', name: '살든 죽든', lines: aliveOrDead },
  ...mission('c5Night','두 진영 사이의 밤','ingolstadt','plain','pair','슈말칼덴 동맹군','경계대장',[
    explain('카를 5세 회고록 105~106쪽',null,'동맹군이 한층 가까이 다가와 진을 쳤다. 황제가 남긴 회고록에는 포격 전에 야습이 있었고 이튿날도 접전이 이어졌다고 적혀 있다.',{scene:'c5Regensburg'}),
    say('albaC5','돌아온 병사가 적의 천막을 세어 왔습니다. 밤새 또 불어났답니다.'),
    say('charles5','우리는 횃불을 하나 줄입시다. 삽질하는 사람의 그림자까지 세어 갈 테니.')
  ],'어둠을 타고 선봉과 경계대장을 치시오. 새벽까지 참호 앞으로 돌아와야 하오.'),
  { id: 'ingolstadt', name: '잉골슈타트의 낮은 참호', battle: at(ingolstadt, 18, 17) },
  { id: 'fifthToast', name: '산 자들을 위한 잔', lines: fifthToast },
  { id: 'nordlingen', name: '뇌르틀링겐의 안개', battle: at(nordlingen, 19, 18.5) },
  { id: 'winterStays', name: '눈 속에 남은 사람', lines: winterStays },
  { id: 'farmersHorses', name: '한스와 그레테', lines: farmersHorses },
  { id: 'elbeFord', name: '엘베강의 여울', battle: at(elbeFord, 21, 23.25) },
  { id: 'lochauWood', name: '로하우 숲의 저녁', battle: at(lochauWood, 23, 22.5) },
  { id: 'nowEmperor', name: '이제는 황제라 부르시오?', lines: nowEmperor },
  { id: 'horsePortrait', name: '말 위의 그림', lines: horsePortrait },
  { id: 'rainyPass', name: '비 내리는 고개', lines: rainyPass },
  { id: 'metzSnow', name: '메스의 눈밭', battle: at(metzSnow, 25, 27.75) },
  { id: 'woodenHut', name: '나쁜 날씨', lines: woodenHut },
  { id: 'lastSaddle', name: '마지막 안장', lines: lastSaddle },
  { id: 'renty', name: '랑티의 언덕', battle: at(renty, 29, 27) },
  { id: 'spectacles', name: '안경을 쓴 연설', lines: spectacles },
  { id: 'clockRoom', name: '시계 두 개', lines: clockRoom },
  { id: 'boyInGarden', name: '속이 보이는 시계', lines: boyInGarden },
  { id: 'nowIGo', name: '이제 갑니다', lines: nowIGo },
];
prepareCampaign(steps);
