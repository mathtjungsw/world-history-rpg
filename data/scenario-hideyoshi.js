import { addSorties } from './campaigns/group31-hideyoshi.js';
import { at } from './battles/army.js';
import { enmyoji, kameyama, kitanosho, shizugatake, yamazaki, yanagase } from './battles/hideyoshi/heir.js';
import { backPath, hiraiyama, kanmuriyama, mitsukuriTorch, sunomata, takamatsuDam } from './battles/hideyoshi/climb.js';
import { ganjaku, kaganoi, odawara, otaCastle, ryusenji, sengokubori, yamanaka } from './battles/hideyoshi/realm.js';
import { azaka, kanegasaki } from './battles/nobunaga/capital.js';
import { hirata } from './battles/nobunaga/last.js';
import { minoura, odani, toragoze } from './battles/nobunaga/ring.js';
import { fuchu, kozuki } from './battles/nobunaga/tenka.js';
import { emptyTeaRoom, lastDew, orderAcrossSea, sixYears } from './stories/hideyoshi/dusk.js';
import { coldRice, kanpakuDay, kitanoTea, lostNephew, motherHostage, nailsOfSwords, negoroNight, openedGate, overnightCastle, stoneOsaka, taiheiji, threeSisters, threeYearOld, torchRoad } from './stories/hideyoshi/realm.js';
import { boatDance, gourdBanner, greatReturn, hanbeiLast, lakeCastle, lakeOnMarsh, leftNorth, needleBoy, strawWedding, strayLetter, warmSandals } from './stories/hideyoshi/rise.js';
import { mikiSong, tottoriHunger } from './stories/nobunaga/dream.js';

// 도요토미 히데요시 편의 순서. id는 저장에 쓰므로 바꾸지 않는다. 히데요시가 직접 싸우거나 총대장으로 지휘한 일본 안의 전투만 넣었다.
// 전투 여덟과 이야기 둘은 노부나가 편에서 만든 것을 다시 쓴다. 임진왜란은 전투로 만들지 않고 이야기로만 넘긴다.
export const steps = [
  { id: 'needleBoy', name: '바늘을 파는 아이', lines: needleBoy },
  { id: 'warmSandals', name: '품속의 짚신', lines: warmSandals },
  { id: 'strawWedding', name: '짚 위의 혼례', lines: strawWedding },
  { id: 'sunomata', name: '스노마타의 하룻밤 성', battle: at(sunomata, 1, 0.75) },
  { id: 'backPath', name: '이나바산의 뒷길', battle: at(backPath, 2, 6) },
  { id: 'gourdBanner', name: '표주박 하나', lines: gourdBanner },
  { id: 'mitsukuriTorch', name: '미쓰쿠리산의 야간 공격', battle: at(mitsukuriTorch, 6, 7.25) },
  { id: 'azaka', name: '아자카의 성벽', battle: at(azaka, 8, 8.5, 'murai sassa otaG inaba niwa sakumaN shibata ikeda hachiya') },
  { id: 'kanegasaki', name: '가네가사키에 남은 사람', battle: at(kanegasaki, 10, 10.5, 'akechi ikeda murai niwa maeda hanbei takigawa sassa otaG') },
  { id: 'minoura', name: '미노우라로 달린 백 기', battle: at(minoura, 12, 11.75) },
  { id: 'toragoze', name: '도라고젠산의 둑', battle: at(toragoze, 14, 13.5) },
  { id: 'odani', name: '오다니, 가운데 성곽', battle: at(odani, 22, 21.25, 'hanbei kyusaku murai shibata gamo niwa kawajiri otaG hachiya inaba') },
  { id: 'lakeCastle', name: '나가하마의 호수 성', lines: lakeCastle },
  { id: 'fuchu', name: '비바람 속의 에치젠', battle: at(fuchu, 23, 22.75) },
  { id: 'leftNorth', name: '말없이 걷은 진', lines: leftNorth },
  { id: 'kozuki', name: '고즈키의 이레', battle: at(kozuki, 25, 23.5, 'hanbei murai kyusaku shikanosuke otaG hidenaga hachisuka hachiya araki') },
  { id: 'hiraiyama', name: '히라이산으로 온 미키의 창', battle: at(hiraiyama, 27, 26.5, 'hachisuka tani maenoN asanoN sugiharaI hidenaga sengokuH miyabeK katoM') },
  { id: 'hanbeiLast', name: '한베에의 마지막 진', lines: hanbeiLast },
  { id: 'hirata', name: '미키로 가는 군량', battle: at(hirata, 29, 29.75) },
  { id: 'mikiSong', name: '미키 성의 노래', lines: mikiSong },
  { id: 'tottoriHunger', name: '돗토리의 굶주림', lines: tottoriHunger },
  { id: 'kanmuriyama', name: '간무리야마의 작은 성', battle: at(kanmuriyama, 31, 33.5) },
  { id: 'lakeOnMarsh', name: '늪을 호수로', lines: lakeOnMarsh },
  { id: 'takamatsuDam', name: '다카마쓰의 포위선', battle: at(takamatsuDam, 34, 34, 'hidenaga sengokuH ukitaH maenoN sugiharaI kiyomasaK fukushimaM horioY asanoN') },
  { id: 'strayLetter', name: '길 잃은 밀사', lines: strayLetter },
  { id: 'boatDance', name: '배 위의 춤', lines: boatDance },
  { id: 'greatReturn', name: '비바람을 뚫고 이백 리', lines: greatReturn },
  { id: 'yamazaki', name: '야마자키, 덴노산 기슭', battle: at(yamazaki, 37, 36.5) },
  { id: 'enmyoji', name: '엔묘지강을 건너서', battle: at(enmyoji, 39, 37.5, 'niwa hori takayama hidenaga kanbei kiyomasaK nobutaka katoM nakagawa hachisuka fukushimaM') },
  { id: 'threeYearOld', name: '세 살 난 주인', lines: threeYearOld },
  { id: 'kameyama', name: '가메야마 성의 땅굴', battle: at(kameyama, 41, 43.5, 'gamo yamauchiK kiyomasaK sengokuH katoM kanbei hidenaga hori hachisuka fukushimaM tadaoki') },
  { id: 'torchRoad', name: '횃불이 켜진 열세 리', lines: torchRoad },
  { id: 'shizugatake', name: '시즈가타케의 일곱 창', battle: at(shizugatake, 43, 42.75, 'kiyomasaK katagiriK hiranoN hidenaga hori ishidaM kanbei fukushimaM katoyoshiaki wakizaka kasuyaT otaniY') },
  { id: 'yanagase', name: '야나가세의 금빛 고헤이', battle: at(yanagase, 46, 45.75) },
  { id: 'coldRice', name: '물에 만 찬밥', lines: coldRice },
  { id: 'kitanosho', name: '기타노쇼, 아홉 층의 성', battle: at(kitanosho, 48, 49.5, 'hori katoM kanbei otaniY ishidaM maedaT hidenaga kiyomasaK fukushimaM niwa hachisuka katagiriK') },
  { id: 'threeSisters', name: '두 번째 불타는 성', lines: threeSisters },
  { id: 'stoneOsaka', name: '돌을 실은 배 천 척', lines: stoneOsaka },
  { id: 'ryusenji', name: '류센지로 가는 길, 사슴뿔 오백 기', battle: at(ryusenji, 52, 49.75, 'hidenaga fukushimaM katoyoshiaki otaniY tadaoki gamo horioY hori kiyomasaK hidetsuguT ishidaM') },
  { id: 'kaganoi', name: '가가노이 성을 에워싸고', battle: at(kaganoi, 54, 55, 'tadaoki hidenaga hori hidetsuguT katagiriK otaniY asanoN gamo fukushimaM kiyomasaK ishidaM') },
  { id: 'lostNephew', name: '조카에게 쓴 편지', lines: lostNephew },
  { id: 'sengokubori', name: '센고쿠보리의 불꽃', battle: at(sengokubori, 56, 59, 'hori nakamuraK takayama hachiya otaniY ishidaM tadaoki gamo hidenaga sengokuH fukushimaM kiyomasaK') },
  { id: 'negoroNight', name: '네고로의 붉은 하늘', lines: negoroNight },
  { id: 'otaCastle', name: '오타 성, 강을 건넌 뒤', battle: at(otaCastle, 59, 59.25, 'hidenaga hachisuka maenoN fukushimaM gamo otaniY konishi ukitaH kiyomasaK tadaoki nakamuraK ishidaM') },
  { id: 'kanpakuDay', name: '관백이 된 히데요시', lines: kanpakuDay },
  { id: 'motherHostage', name: '누이와 어머니를 보내다', lines: motherHostage },
  { id: 'ganjaku', name: '간자쿠 성의 하루', battle: at(ganjaku, 61, 63.75, 'tadaoki ukitaH kobayakawaT otaniY ishidaM kanbei maedaT hidetsuguT fukushimaM kurodaN') },
  { id: 'taiheiji', name: '다이헤이지의 검은 옷', lines: taiheiji },
  { id: 'kitanoTea', name: '솔밭의 찻자리 팔백', lines: kitanoTea },
  { id: 'nailsOfSwords', name: '칼로 만든 못', lines: nailsOfSwords },
  { id: 'yamanaka', name: '하코네의 문, 야마나카 성', battle: at(yamanaka, 63, 61) },
  { id: 'overnightCastle', name: '하룻밤에 나타난 흰 성', lines: overnightCastle },
  { id: 'odawara', name: '오다와라를 둘러싼 군대', battle: at(odawara, 65, 64.25, 'iiN ukitaH hidetsuguT kobayakawaT ikedaT ishidaM otaniY kuki gamo ieyasu tadaoki') },
  { id: 'openedGate', name: '열린 문', lines: openedGate },
  { id: 'emptyTeaRoom', name: '빈 찻방', lines: emptyTeaRoom },
  { id: 'orderAcrossSea', name: '바다를 건너라는 명령', lines: orderAcrossSea },
  { id: 'sixYears', name: '여섯 해의 불길', lines: sixYears },
  { id: 'lastDew', name: '꿈속의 또 꿈', lines: lastDew },
];
addSorties(steps);
