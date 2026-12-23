import { at } from '../battles/army.js';
import { azaka, honkokuji, katata, ochikubo, usayama } from '../battles/nobunaga/capital.js';
import { marune, nakaichiba } from '../battles/nobunaga/early.js';
import { hirata, iga, joroduka, kizu2, kumano, naganuma, nijo, nonoichi, takatenjin, takato, tanba, torii } from '../battles/nobunaga/last.js';
import { imakatata, mikata, minoura, toragoze, wakae, yodo } from '../battles/nobunaga/ring.js';
import { iwamura, kanki, kataoka, kizu1, kozuki, shigisan, tobinosu } from '../battles/nobunaga/tenka.js';
import { mikiSong, tottoriHunger, twoBoys } from '../stories/nobunaga/dream.js';

// 노부나가 편에서 빼어 따로 모아 둔 차례. 노부나가가 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'nakaichiba', name: '기요스 나카이치바', next: 'oura', battle: at(nakaichiba, 18, 20.5, 'moriY sassa sakumaM iwamuro murai sakumaN maeda ikeda kawajiri') },
  { id: 'marune', name: '마루네와 와시즈의 새벽', next: 'okehazama', battle: at(marune, 34, 34.25) },
  { id: 'honkokuji', name: '혼코쿠지를 지킨 사람들', next: 'bridgeFather', battle: at(honkokuji, 101, 101.75) },
  { id: 'azaka', name: '아자카의 성벽', next: 'okawachi', battle: at(azaka, 104, 109.25, 'niwa sakumaN sassa ikeda murai shibata otaG inaba hachiya') },
  { id: 'ochikubo', name: '야스강과 오치쿠보', next: 'hachiso', battle: at(ochikubo, 129, 133.5, 'niwa takigawa moriY sassa ikeda murai hanbei hachiya otaG gamo') },
  { id: 'usayama', name: '우사야마 언덕의 세 사람', next: 'hieiPromise', battle: at(usayama, 156, 155.25, 'otaG kawajiri hachiya takigawa murai niwa ikeda inaba kyusaku') },
  { id: 'katata', name: '가타타, 눈 속의 하룻밤', next: 'otaguchi', battle: at(katata, 159, 158.75, 'kawajiri hachiya takigawa hashiba kyusaku murai niwa ikeda otaG') },
  { id: 'minoura', name: '미노우라로 달린 백 기', next: 'otaguchi', battle: at(minoura, 162, 165.25) },
  { id: 'toragoze', name: '도라고젠산의 둑', next: 'shingenWill', battle: at(toragoze, 178, 178.75) },
  { id: 'mikata', name: '미카타가하라의 겨울 해', next: 'shingenWill', battle: at(mikata, 182, 189.75, 'tadatsugu honda sakakibara ishikawaK murai sakumaN otaG kawajiri takigawa') },
  { id: 'imakatata', name: '이마카타타의 호수', next: 'shingenWill', battle: at(imakatata, 186, 185.5, 'niwa hanbei hachiya takigawa murai hosokawa otaG kawajiri') },
  { id: 'yodo', name: '요도 성의 맞붙이', next: 'ozuku', battle: at(yodo, 191, 194, 'murai hanbei akechi niwa hachiya araki otaG gamo ikeda') },
  { id: 'wakae', name: '와카에의 마지막 미요시', next: 'ekeiLetter', battle: at(wakae, 215, 213.75, 'murai hanbei akechi araki gamo hosokawa niwa hachiya otaG') },
  { id: 'tobinosu', name: '도비노스산으로 돌아간 밤', next: 'nagashino', battle: at(tobinosu, 231, 238) },
  { id: 'iwamura', name: '이와무라의 야습', next: 'azuchiStones', battle: at(iwamura, 246, 247.25, 'murai ikeda inaba hachiya kanemori satoKii otaG moriN takigawa') },
  { id: 'kizu1', name: '기즈강 어귀의 불 항아리', next: 'neneLetter', battle: at(kizu1, 255, 255.25, 'hosokawa murai niwa hanbei hachiya numano takigawa hori otaG') },
  { id: 'twoBoys', name: '마쓰나가의 두 아이', next: 'burnedBoats', lines: twoBoys },
  { id: 'kataoka', name: '가타오카의 두 형제', next: 'burnedBoats', battle: at(kataoka, 265, 268) },
  { id: 'shigisan', name: '시기산의 불', next: 'burnedBoats', battle: at(shigisan, 270, 272) },
  { id: 'kozuki', name: '고즈키의 이레', next: 'burnedBoats', battle: at(kozuki, 274, 276, 'hanbei murai kyusaku shikanosuke otaG hidenaga hachisuka hachiya araki') },
  { id: 'kumano', name: '구마노 앞바다의 큰 배', next: 'leftBehind', battle: at(kumano, 279, 285.25) },
  { id: 'kanki', name: '간키 성의 망루', next: 'leftBehind', battle: at(kanki, 287, 291, 'niwa takigawa murai sakumaN gamo hosokawa hanbei araki akechi inaba') },
  { id: 'kizu2', name: '기즈강 어귀, 다시', next: 'kukiReturns', battle: at(kizu2, 292, 294) },
  { id: 'tanba', name: '단바의 구로이 성', next: 'dashiSong', battle: at(tanba, 306, 309.75) },
  { id: 'hirata', name: '미키로 가는 군량', next: 'dashiSong', battle: at(hirata, 312, 314.75) },
  { id: 'joroduka', name: '조로즈카의 문', next: 'dashiSong', battle: at(joroduka, 318, 325.25) },
  { id: 'mikiSong', name: '미키 성의 노래', next: 'elevenYearGate', lines: mikiSong },
  { id: 'nonoichi', name: '노노이치의 강 건너', next: 'elevenYearGate', battle: at(nonoichi, 327, 329.25, 'sassa fuwa murai hori inaba maeda kanemori otaG hachiya') },
  { id: 'takatenjin', name: '다카텐진의 마지막 밤', next: 'islandTrip', battle: at(takatenjin, 331, 330.25, 'tadatsugu honda sakakibara ishikawaK okudaira otaG murai niwa inaba') },
  { id: 'iga', name: '이가의 네 고을', next: 'roundEarth', battle: at(iga, 334, 339.25, 'takigawa niwa gamo murai ikeda otaG hori tsutsui hachiya inaba') },
  { id: 'tottoriHunger', name: '돗토리의 굶주림', next: 'roundEarth', lines: tottoriHunger },
  { id: 'torii', name: '도리이 고개의 눈', next: 'lastTakeda', battle: at(torii, 341, 344.25, 'murai kanemori otaG hori gamo inaba satoKii hachiya dan') },
  { id: 'takato', name: '다카토 성의 벚나무', next: 'lastTakeda', battle: at(takato, 345, 345, 'takigawa murai hori otaG satoKii kanemori kawajiri dan inaba hachiya') },
  { id: 'naganuma', name: '가와나카지마의 봉기', next: 'fujiRoad', battle: at(naganuma, 347, 347.75, 'dan murai otaG hori satoKii inaba hachiya kanemori kawajiri') },
  { id: 'nijo', name: '니조의 새 궁', next: 'embers', battle: at(nijo, 353, 348.5, 'saitoShingo mouri murai ozawa shimoishi dan nonomura fukuzumi') },
];
