import { mission, prepareMissions } from './campaigns/group24-missions.js';
import { adapted as say, commentary } from './stories/lines.js';
import { at } from './battles/army.js';
import { diaghanNight, kitaMountain } from './battles/sundiata/empire.js';
import { kirinaArrow, kirinaMorning, koulikoro, sossoCity } from './battles/sundiata/kirina.js';
import { kankigne, memaHills, negueboria, tabonValley } from './battles/sundiata/return.js';
import { baobabLeaf, buffaloDo, burnedNiani, crawlingBoy, ghanaCourt, griotOpening, huntersShells, ironBar, marketGreens, memaKing, nineWitches, potsherds, secretRoom, stolenGriot, viceroy, woriGame } from './stories/sundiata/exile.js';
import { blackCave, bouncedSpear, cockSpur, emptySosso, fakoliComes, griotClosing, horseSkins, jinnPool, kurukanFuga, nianiReturn, sankaraniRiver, sibiMuster, tabonFriend } from './stories/sundiata/king.js';

// 순디아타 케이타 편의 순서. 키리나 전투의 두 국면과 쿰비 살레 원정. 전승만 남은 전장은 재현으로 분리한다.
// 파콜리와 티라마칸이 따로 이끈 싸움은 이야기로 넘어간다.
export const steps = [
  { id: 'griotOpening', name: '그리오의 첫마디', lines: griotOpening },
  { id: 'huntersShells', name: '조개껍질 열두 개', lines: huntersShells },
  { id: 'buffaloDo', name: '도의 들소', lines: buffaloDo },
  { id: 'crawlingBoy', name: '기어다니는 왕자', lines: crawlingBoy },
  { id: 'baobabLeaf', name: '바오바브 잎 한 줌', lines: baobabLeaf },
  { id: 'ironBar', name: '휘어진 쇠 지팡이', lines: ironBar },
  { id: 'nineWitches', name: '아홉 마녀의 자루', lines: nineWitches },
  { id: 'stolenGriot', name: '빼앗긴 그리오', lines: stolenGriot },
  { id: 'woriGame', name: '목숨을 건 놀이', lines: woriGame },
  { id: 'ghanaCourt', name: '가나의 궁궐', lines: ghanaCourt },
  { id: 'memaKing', name: '메마의 왕', lines: memaKing },
  { id: 'memaHills', name: '메마의 첫 출전', battle: at(memaHills, 1, 3.75, 'memaRider kolonkan memaBowman moussaTounkara mandingBory') },
  { id: 'viceroy', name: '왕 다음의 자리', lines: viceroy },
  { id: 'secretRoom', name: '일곱 층 탑의 방', lines: secretRoom },
  { id: 'burnedNiani', name: '불타는 니아니', lines: burnedNiani },
  { id: 'marketGreens', name: '장터의 푸성귀', lines: marketGreens },
  { id: 'potsherds', name: '깨진 질그릇과 깃털', lines: potsherds },
  { id: 'tabonValley', name: '타본의 골짜기', battle: at(tabonValley, 5, 5.25) },
  { id: 'tabonFriend', name: '기다리던 벗', lines: tabonFriend },
  { id: 'negueboria', name: '언덕 위의 검은 옷', battle: at(negueboria, 7, 4.5) },
  { id: 'bouncedSpear', name: '튕겨 나간 창', lines: bouncedSpear },
  { id: 'kankigne', name: '캉키녜의 밤', battle: at(kankigne, 9, 8.75, 'kolonkan singbinMara wagadouRider memaRider memaBowman kountounManian franKamara mandingBory manjanBerete') },
  { id: 'sibiMuster', name: '시비의 평원', lines: sibiMuster },
  { id: 'cockSpur', name: '흰 수탉의 비밀', lines: cockSpur },
  { id: 'fakoliComes', name: '거꾸로 든 창', lines: fakoliComes },
  { id: 'kirinaMorning', name: '키리나의 아침', battle: at(kirinaMorning, 11, 7.5, 'franKamara kamandjan kolonkan ballaFasseke nanaTriban singbinMara tiramakan mandingBory siaraKonate faonyConde wagadouRider memaRider') },
  { id: 'kirinaArrow', name: '흰 수탉의 발톱', battle: at(kirinaArrow, 12, 13.5, 'tiramakan franKamara kamandjan kolonkan nanaTriban singbinMara mandingBory siaraKonate faonyConde wagadouRider memaRider') },
  { id: 'koulikoro', name: '쿨리코로로 가는 길', battle: at(koulikoro, 13, 15, 'tiramakan kolonkan ballaFasseke franKamara siaraKonate mandingBory memaRider kamandjan wagadouRider nanaTriban') },
  { id: 'blackCave', name: '검은 동굴', lines: blackCave },
  { id: 'sossoCity', name: '소소의 하루아침', battle: at(sossoCity, 15, 16.25) },
  { id: 'emptySosso', name: '사라진 도시', lines: emptySosso },
  { id: 'diaghanNight', name: '디아간의 기병', battle: at(diaghanNight, 17, 17) },
  { id: 'kitaMountain', name: '키타의 산', battle: at(kitaMountain, 19, 17.75) },
  { id: 'jinnPool', name: '산속의 못', lines: jinnPool },
  { id: 'horseSkins', name: '신발이나 지어라', lines: horseSkins },
  { id: 'kurukanFuga', name: '열두 자루의 창', lines: kurukanFuga },
  { id: 'nianiReturn', name: '돌아온 니아니', lines: nianiReturn },
  ...mission('sdKumbi','옛 가나로 가는 길','kirinaMorning','fort','single','옛 가나의 수비군','길목 수비장',[
    commentary('OpenStax 세계사 15.2 · 말리의 확장',null,'1240년 무렵. 말리의 군대가 옛 가나의 중심지 쿰비 살레로 향한다. 옛 노래에서는 피난 온 소골론의 가족을 가나의 왕이 맞아 주었다.',{scene:'sdGhana'}),
    say('mandingBory','형님, 그때 우리가 들어간 문은 어디였습니까? 어머니가 앉아 쉬시던 자리가 보이지 않습니다.'),
    say('sundiata','말 머리를 돌려라. 짐을 지고 나오는 사람들이 다 나간 뒤에 들어간다.'),
    commentary('옛 가나와 말리',null,'피난길의 환대는 전승이다. 옛 가나 땅에 말리의 힘이 미친 과정을 두고는 견해가 갈린다. 수비진과 성문은 각색했다.')
  ],'성문이 둘이다. 사람이 몰리는 길을 비워 두고 수비장이 지키는 길목을 뚫자.'),
  { id: 'sankaraniRiver', name: '상카라니강', lines: sankaraniRiver },
  { id: 'griotClosing', name: '다시 시작하는 노래', lines: griotClosing },
];

prepareMissions(steps,()=>({name:'순디아타',tiles:[[4,2],[5,5],[6,6]],omit:['wagadouRider','tiramakan']}));
