import { at } from '../battles/army.js';
import { adour, aire, bayonne, croixDorade } from '../battles/wellington/france.js';
import { albueraFusiliers, albueraHill, arroyo, barbaPuerco, barrosa, campoMayor, coa, usagre } from '../battles/wellington/lines.js';
import { benavente, cacabelos, corunna, sahagun } from '../battles/wellington/portugal.js';
import { arcangues, beunza, maya, morales, osma, roncesvalles, sanMillan, sebastianFirst, sebastianLast, tolosa, veraBridge } from '../battles/wellington/pyrenees.js';
import { almaraz, villagarcia } from '../battles/wellington/spain.js';
import { mooreGrave } from '../stories/wellington/peninsula.js';

// 웰링턴 편에서 빼어 따로 모아 둔 차례. 웰링턴이 직접 싸우거나 지휘하지 않은 전투와, 그 전투에 딸린 이야기다.
// next는 원래 자리의 바로 다음에 있는 차례다. 레벨은 빼기 전 순서에서 맞춘 값이라, 다른 열전에 쓸 때는 다시 맞춘다.
export const steps = [
  { id: 'sahagun', name: '사아군의 언 손', next: 'mooreNews', battle: at(sahagun, 71, 74, 'grantC vivian mooreJ slade pagetE somersetE cotton') },
  { id: 'benavente', name: '에슬라강의 추격기병', next: 'mooreNews', battle: at(benavente, 74, 77.25) },
  { id: 'cacabelos', name: '카카벨로스의 돌담', next: 'mooreNews', battle: at(cacabelos, 78, 80.25, 'beckwith mooreJ grantC colborne guthrie plunket craufurd kincaid') },
  { id: 'corunna', name: '라코루냐의 엘비냐 마을', next: 'mooreNews', battle: at(corunna, 80, 80.75, 'baird napierC mackinnon guthrie macara pagetE hardinge colborne') },
  { id: 'mooreGrave', name: '성벽 위의 무덤', next: 'mooreNews', lines: mooreGrave },
  { id: 'barbaPuerco', name: '바르바 델 푸에르코의 다리', next: 'bussacoPicton', battle: at(barbaPuerco, 107, 113.25) },
  { id: 'coa', name: '코아강의 외다리', next: 'bussacoPicton', battle: at(coa, 112, 130.75) },
  { id: 'barrosa', name: '바로사 언덕의 독수리', next: 'pombal', battle: at(barrosa, 125, 130.25, 'goughH barnard ponsonbyF duncanA guthrie colborne langwerth pack') },
  { id: 'campoMayor', name: '캄푸마요르의 달아난 기병', next: 'sabugal', battle: at(campoMayor, 148, 151, 'beresford cole stewartW colborne guthrie madden ponsonbyF hardinge') },
  { id: 'albueraHill', name: '알부에라의 비바람', next: 'downVictory', battle: at(albueraHill, 167, 167.75) },
  { id: 'albueraFusiliers', name: '퓨질리어의 진격', next: 'downVictory', battle: at(albueraFusiliers, 172, 176.75, 'stewartW dickson colborne beresford lumley guthrie zayas altenC') },
  { id: 'usagre', name: '우사그레의 다리 뒤 언덕', next: 'elBodon', battle: at(usagre, 177, 180.5, 'madden longR vivian beresford guthrie cotton ponsonbyF') },
  { id: 'arroyo', name: '아로요의 아침밥', next: 'winterGuns', battle: at(arroyo, 190, 195, 'cadogan cameronJ stewartW morillo alava guthrie longR lumley ashworth') },
  { id: 'villagarcia', name: '비야가르시아의 새벽 기병', next: 'salamancaForts', battle: at(villagarcia, 210, 210.25, 'ponsonbyF anson graham slade altenV vivian guthrie') },
  { id: 'almaraz', name: '알마라스의 배다리', next: 'salamancaForts', battle: at(almaraz, 212, 217.25, 'cadogan cameronJ dickson mcgrigor longR stewartW ashworth') },
  { id: 'morales', name: '모랄레스의 후사르', next: 'vitoriaPuebla', battle: at(morales, 271, 277, 'vivian ponsonby anson graham altenV ramsayN mcgrigor cotton') },
  { id: 'sanMillan', name: '산미얀의 바윗길', next: 'vitoriaPuebla', battle: at(sanMillan, 274, 278.25, 'barnard rossH colborne mcgrigor cameronP vandeleur kempt harrySmith kincaid') },
  { id: 'osma', name: '오스마의 갈림길', next: 'vitoriaPuebla', battle: at(osma, 278, 283, 'oswald hayA pack longa burgoyneJF mcgrigor robinsonF anson dickson spryW') },
  { id: 'tolosa', name: '톨로사의 닫힌 문', next: 'passesLost', battle: at(tolosa, 291, 301.25, 'anson dickson mendizabal burgoyneJF mcgrigor longa halkettC robinsonF pack') },
  { id: 'sebastianFirst', name: '썰물의 산세바스티안', next: 'passesLost', battle: at(sebastianFirst, 300, 304.5, 'fletcherR dickson burgoyneJF jonesJ mcgrigor hayA robinsonF oswald') },
  { id: 'maya', name: '마야 고개의 붉은 킬트', next: 'passesLost', battle: at(maya, 304, 301, 'stewartW pringleW walkerG barnes ashworth mcgrigor hill morillo grattan') },
  { id: 'roncesvalles', name: '론세스바예스의 안개', next: 'passesLost', battle: at(roncesvalles, 306, 306) },
  { id: 'beunza', name: '베운사의 힐', next: 'echalar', battle: at(beunza, 316, 313.5, 'ashworth cameronJ pringleW walkerG mcgrigor morillo stewartW lecor campbellA2') },
  { id: 'sebastianLast', name: '산세바스티안의 불타는 화약', next: 'sanMarcial', battle: at(sebastianLast, 321, 324.75, 'fletcherR dickson burgoyneJF mcgrigor jonesJ snodgrass robinsonF hayA oswald') },
  { id: 'veraBridge', name: '베라 다리의 캐두', next: 'bidassoa', battle: at(veraBridge, 331, 336.25) },
  { id: 'arcangues', name: '아르캉그 교회 마당', next: 'saintPierreHill', battle: at(arcangues, 363, 363, 'colborne barnard kincaid harrySmith rossH mcgrigor napierW kempt skerrett') },
  { id: 'adour', name: '아두르강 어귀의 로켓', next: 'orthez', battle: at(adour, 371, 375) },
  { id: 'aire', name: '에르의 능선', next: 'vic', battle: at(aire, 377, 378, 'stewartW dacosta cameronJ lecor rossH mcgrigor barnes byng ashworth') },
  { id: 'croixDorade', name: '크루아도라드의 다리', next: 'toulouseCalvinet', battle: at(croixDorade, 388, 388.75, 'beresford arentsschildt ponsonbyF mcgrigor hughesJ somersetE clinton') },
  { id: 'bayonne', name: '바욘의 마지막 밤', next: 'comradesPart', battle: at(bayonne, 399, 401, 'hinuber stopford hayA halkettC dickson robinsonF burgoyneJF mcgrigor') },
];
