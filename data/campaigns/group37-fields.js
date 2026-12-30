import { reviseFormation } from './revise-formation.js';

// 추천 편성, 초빙 없음, 패배 경험치 누적 조건으로 조정한 고정값이다.
const settings={
  'surena/seleuciaWall':[73],
  'surena/wallTop':[100],
  'surena/drumsAndArmor':[100],
  'surena/suSquare':[211],
  'surena/lightTroops':[131],
  'surena/suWheel':[219],
  'surena/arrowCamels':[171],
  'surena/publiusLured':[187],
  'surena/gaulsBelow':[181],
  'surena/sandHill':[171],
  'surena/suCouriers':[163],
  'surena/drumsAgain':[223,9],
  'surena/abgarBehind':[218,6],
  'surena/untilNight':[223],
  'surena/marshDawn':[191,3],
  'surena/octaviusDown':[199],
  'surena/goldenBridle':[152],
  'abumuslim/mervWall':[100],
  'abumuslim/theReturn':[83],
  'abumuslim/bareHorses':[100],
  'abumuslim/platformMonths':[86,3],
  'abumuslim/strippedWing':[119],
  'krishnadevaraya/kdDiwani':[195],
  'krishnadevaraya/kdRaichur':[206,3],
  'krishnadevaraya/kdGulbarga':[225,3],
  'krishnadevaraya/kdBidar':[206,6],
  'krishnadevaraya/kdUmmattur':[224,6],
  'krishnadevaraya/riverIsland':[203],
  'krishnadevaraya/boulderRoad':[131],
  'krishnadevaraya/saltFord':[140],
  'krishnadevaraya/kondavidu':[101,3],
  'krishnadevaraya/kondapalli':[147],
  'krishnadevaraya/kdMeduru':[219],
  'krishnadevaraya/fiftyChannels':[110,6],
  'krishnadevaraya/stonePrice':[131],
  'krishnadevaraya/ringOath':[123],
  'krishnadevaraya/lastFiveHundred':[115],
  'krishnadevaraya/twentyMuskets':[100],
  'krishnadevaraya/kdSagar':[131],
  'krishnadevaraya/gulbargaFort':[206,12],
  'itzcoatl/canalDock':[100],
  'itzcoatl/threeDayDike':[100],
  'itzcoatl/smallDrum':[123],
  'itzcoatl/hillFire':[100],
  'itzcoatl/antHill':[100],
  'itzcoatl/snakeWall':[96,3],
  'itzcoatl/izTepano':[131],
  'itzcoatl/izToltitlan':[195],
  'itzcoatl/izCuauhtitlan':[224,6],
  'itzcoatl/izXaltocan':[216,3],
  'itzcoatl/izTexcoco':[219],
  'itzcoatl/izCoatlichan':[211],
  'itzcoatl/izSecond':[186,3],
  'itzcoatl/acolhuaBridge':[213,12],
  'itzcoatl/izAcolman':[226,3],
  'itzcoatl/izNortheast':[224,9],
  'itzcoatl/coyoacanTemple':[211],
  'charles5/oliveGrove':[100],
  'charles5/goletta':[100],
  'charles5/wells':[100],
  'charles5/algiersHill':[100],
  'charles5/stormBridge':[100],
  'charles5/floodRiver':[100],
  'charles5/c5Duren':[163],
  'charles5/duren':[211],
  'charles5/c5Supply':[179],
  'charles5/landrecies':[211],
  'charles5/saintDizier':[225],
  'charles5/c5Chalons':[195],
  'charles5/c5Night':[147],
  'charles5/ingolstadt':[206,9],
  'charles5/nordlingen':[187,9],
  'charles5/elbeFord':[156,3],
  'charles5/lochauWood':[164,3],
  'charles5/metzSnow':[171],
  'charles5/renty':[185],
};
const moments={
  'surena/arrowCamels':{
    title:'꿰뚫린 방패',source:['플루타르코스 「크라수스」 24~25장','https://www.gutenberg.org/cache/epub/14140/pg14140.txt'],
    text:'화살이 손과 방패를 한꺼번에 꿰뚫었다. 병사가 걸음을 멈춘다. 뒤에서 밀려오는 병사들이 멈춰 선 앞줄을 돌아 나간다.',
    detail:'대열이 엉킨 로마 보병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['infantry-1','infantry-2']}
  },
  'abumuslim/strippedWing':{
    title:'맞은편의 빈자리',source:['타바리 『역사』 7권 478쪽 · 니시빈 결전','https://shamela.ws/book/9783/4174'],
    text:'하산이 군사를 왼쪽으로 옮기자 맞은편 시리아군도 병력을 빼기 시작한다. 호라산의 중군이 그 틈을 노린다.',
    detail:'대열을 옮기느라 흩어진 적 보병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['infantry-1','infantry-2'],rate:0.9}
  },
  'krishnadevaraya/boulderRoad':{
    title:'산을 울리는 망치 소리',source:['누니스 연대기 제5장 · 우다야기리','https://www.gutenberg.org/cache/epub/3310/pg3310.txt'],
    text:'한 사람이 겨우 지나던 산길 옆에서 또 망치 소리가 들린다. 새 길이 탑 가까이까지 뻗자 성벽 위의 궁수들이 활을 돌린다.',
    detail:'새 길을 경계하느라 적 궁병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['archer-1','archer-2'],rate:0.9}
  },
  'itzcoatl/smallDrum':{
    title:'북소리에 뒤따른 함성',source:['뒤란 『누에바에스파냐 인디아사』 9장','https://archive.org/details/historiadelasind01dur/page/76/mode/2up'],
    text:'왕이 등에 멘 작은 북을 치자 줄지어 선 전사들이 일제히 고함을 지르고 휘파람을 불었다. 맞은편 대열이 흔들린다.',
    detail:'함성에 놀란 테파넥 궁병 두 부대가 한 차례 움직이지 못해요.',
    effect:{type:'confuse',units:['archer-1','archer-2']}
  },
  'charles5/ingolstadt':{
    title:'흙을 나르는 손',source:['카를 5세 『회고록』 · 1546년 잉골슈타트','https://archive.org/details/cu31924075437412'],
    text:'맞은편 포구에 불꽃이 번진다. 참호에서 퍼 올린 흙이 포탄을 받고 무너진다. 병사들이 다시 흙을 끌어다 빈 곳을 메운다.',
    detail:'흙벽에 가로막힌 동맹 포병 두 부대의 공격력과 방어력이 10% 낮아져요.',
    effect:{type:'weaken',units:['cannon-1','cannon-2'],rate:0.9}
  }
};
const books=new Set(["surena","abumuslim","krishnadevaraya","itzcoatl","charles5"]);
const archives=new Set(["surena/returnRoad","surena/winterTowns","surena/scoutsLost","surena/twentySwords","abumuslim/firstRiders","abumuslim/tusanVillage","abumuslim/nasrCamp","abumuslim/nightChase","abumuslim/sogdRoad","abumuslim/oxusCrossing","abumuslim/emptyCamp","abumuslim/lastCamp","krishnadevaraya/tentRopes","krishnadevaraya/ghatArchers","itzcoatl/swordDance","itzcoatl/ocolcoField","itzcoatl/piercedWall","itzcoatl/boysCanoes","itzcoatl/warmValley"]);

export function group37Field(key,previous,officers){
  if(!books.has(key.split('/')[0])||archives.has(key))return previous;
  return reviseFormation(key,previous,officers,settings,moments);
}
