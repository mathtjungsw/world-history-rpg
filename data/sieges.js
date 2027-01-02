// 벽 번호는 0부터 시작하는 행 × 지도 너비 + 열. 통로는 [열, 행] 좌표다.
// 성문의 첫 칸은 기존 틈, 추가 칸은 인접한 벽을 연 곳이다. 돌파구는 모두 벽에서 연다.
// 1093~1094년 같은 성을 밖에서 포위하다가 안에서 출격한다.
const valenciaGates = {version:1,walls:[4,30,43,44,45,46,48,49,50,51],
  passages:[{name:'서문',cells:[[4,1]]},{name:'남문',cells:[[8,3]]}]};

// 두 문 사이 성벽이 무너져 카스텔누오보 마지막 공세에 길이 하나 더 열린다.
const barbaryGates = {version:1,walls:[42,43,44,45,47,48,49,50,52,53,54,55],
  passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[9,3]]}]};

export const sieges = {
  'lythuongkiet/yong': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'흙자루 비탈',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'lythuongkiet/dien': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/amphipolis': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'충차가 낸 틈',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/pydna': {version:1,walls:[37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/potidaea': {version:1,walls:[37,51,79,107,121],passages:[{name:'북문',cells:[[9,4]]},{name:'남문',cells:[[9,6]]}]},
  'philip/methone': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'사다리',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/pagasae': {version:1,walls:[37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/heraion': {version:1,walls:[37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/zereia': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/olynthus': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'북문',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/pharcadon': {version:1,walls:[9,23,37,65,79,93,121,135,149],passages:[{name:'사다리',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/perinthus': {version:1,walls:[37,65,79,93,121,135,149],passages:[{name:'무너진 틈',cells:[[9,3]]},{name:'남문',cells:[[9,7]]}]},
  'philip/byzantium': {version:1,walls:[37,51,79,107,121],passages:[{name:'북문',cells:[[9,4]]},{name:'남문',cells:[[9,6]]}]},
  'doriaC5/castelletto': barbaryGates,
  'doriaC5/ladder': barbaryGates,
  'doriaC5/breach': barbaryGates,
  'doriaC5/mahdia': barbaryGates,
  'hayreddinC5/penon': barbaryGates,
  'hayreddinC5/lucida': barbaryGates,
  'hayreddinC5/skiathos': barbaryGates,
  'hayreddinC5/upper': barbaryGates,
  'hayreddinC5/breach': {version:1,walls:barbaryGates.walls.filter(i=>i!==49),
    passages:[...barbaryGates.passages,{name:'돌파구',cells:[[7,3]]}]},
  'hayreddinC5/citadel': barbaryGates,
  'elcid/zamora': {version:1,walls:[39,40,41,42,44,45,46,48,49,50,51],passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[8,3]]}]},
  'elcid/escarp': {version:1,walls:[39,40,41,42,44,45,46,47,49,50,51],passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[9,3]]}]},
  'elcid/morella': {version:1,walls:[39,40,41,42,43,45,46,48,49,50,51],passages:[{name:'서문',cells:[[5,3]]},{name:'동문',cells:[[8,3]]}]},
  'elcid/liria': {version:1,walls:[39,40,41,42,44,45,46,48,49,50,51],passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[8,3]]}]},
  'elcid/alfaro': {version:1,walls:[39,40,41,43,44,45,47,48,49,50,51],passages:[{name:'서문',cells:[[3,3]]},{name:'동문',cells:[[7,3]]}]},
  'elcid/yuballa': {version:1,walls:[39,40,41,42,43,45,46,47,49,50,51],passages:[{name:'서문',cells:[[5,3]]},{name:'동문',cells:[[9,3]]}]},
  'elcid/montornes': {version:1,walls:[39,40,41,43,44,45,46,48,49,50,51],passages:[{name:'서문',cells:[[3,3]]},{name:'동문',cells:[[8,3]]}]},
  'elcid/almenara': {version:1,walls:[39,40,41,42,44,45,46,47,48,50,51],passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[10,3]]}]},
  'elcid/murviedro': {version:1,walls:[39,40,41,42,44,45,46,47,49,50,51],passages:[{name:'서문',cells:[[4,3]]},{name:'동문',cells:[[9,3]]}]},
  'elcid/villanueva': valenciaGates,
  'elcid/alcudia': valenciaGates,
  'elcid/valencia': valenciaGates,
  'elcid/cuarte': valenciaGates,
  'yanggyu/heunghwa': {version:1,walls:[65,66,67,69,70,71,72,73,75,76,77],passages:[{name:'서문',cells:[[3,5]]},{name:'동문',cells:[[9,5]]}]},
  'yanggyu/gwakju': {version:1,walls:[39,40,41,43,44,45,46,47,49,50,51],passages:[{name:'서문',cells:[[3,3]]},{name:'동문',cells:[[9,3]]}]},
  'yaqub/heratGate': { version:1, walls:[39,40,41,43,44,45,46,47,49,50,51], passages:[{name:'서쪽 문',cells:[[3,3]]},{name:'동쪽 문',cells:[[9,3]]}] },
  'yaqub/tustar': { version:1, walls:[39,40,41,42,44,45,47,49,50,51], passages:[{name:'서쪽 문',cells:[[4,3]]},{name:'동쪽 문',cells:[[9,3]]}] },
  'ahmadshah/nun': {"version":1,"walls":[0,14,15,29,30,44,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/mashhadFirst': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/mashhadAgain': {"version":1,"walls":[0,14,15,29,30,44,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/dig': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/aligarh': {"version":1,"walls":[0,14,15,29,30,44,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ottokar/devin': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/vineyards': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/rab': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/laa': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'mumin/tlemcen': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/jassarwal': {version:1,walls:[4,10,31,32,33,34,37,38,39,42,43,44],passages:[{name:'서문 왼쪽',cells:[[5,2]]},{name:'서문 오른쪽',cells:[[6,2]]},{name:'동문 왼쪽',cells:[[10,2]]},{name:'동문 오른쪽',cells:[[11,2]]}]},
  'ranjit/gujratFirst': {version:1,walls:[3,11,30,31,32,35,36,37,38,39,42,43,44],passages:[{name:'서문 왼쪽',cells:[[3,2]]},{name:'서문 오른쪽',cells:[[4,2]]},{name:'동문 왼쪽',cells:[[10,2]]},{name:'동문 오른쪽',cells:[[11,2]]}]},
  'ranjit/sujanpur': {version:1,walls:[4,10,32,33,34,37,38,41,42,43],passages:[{name:'서문 왼쪽',cells:[[5,2]]},{name:'서문 오른쪽',cells:[[6,2]]},{name:'동문 왼쪽',cells:[[9,2]]},{name:'동문 오른쪽',cells:[[10,2]]}]},
  'ranjit/bandFort': {version:1,walls:[2,10,30,31,32,35,36,37,40,41,42,43,44],passages:[{name:'서문 왼쪽',cells:[[3,2]]},{name:'서문 오른쪽',cells:[[4,2]]},{name:'동문 왼쪽',cells:[[8,2]]},{name:'동문 오른쪽',cells:[[9,2]]}]},
  'ranjit/dipalpur': {version:1,walls:[3,11,30,31,32,33,36,37,38,39,42,43,44],passages:[{name:'서문 왼쪽',cells:[[4,2]]},{name:'서문 오른쪽',cells:[[5,2]]},{name:'동문 왼쪽',cells:[[10,2]]},{name:'동문 오른쪽',cells:[[11,2]]}]},
  'ranjit/multanTown': {version:1,walls:[3,4,5,6,7,8,9,10,11,18,26,45,46,47,48,51,52,53,56,57,58,59],passages:[{name:'서문 왼쪽',cells:[[4,3]]},{name:'서문 오른쪽',cells:[[5,3]]},{name:'동문 왼쪽',cells:[[9,3]]},{name:'동문 오른쪽',cells:[[10,3]]}]},
  'ranjit/sialkot': {version:1,walls:[3,11,31,32,33,34,37,38,41,42,43,44],passages:[{name:'서문 왼쪽',cells:[[5,2]]},{name:'서문 오른쪽',cells:[[6,2]]},{name:'동문 왼쪽',cells:[[9,2]]},{name:'동문 오른쪽',cells:[[10,2]]}]},
  'afonso/sails': {version:1,walls:[45,46,47,48,51,52,53,54,57,58,59],passages:[{name:'서문 왼쪽',cells:[[4,3]]},{name:'서문 오른쪽',cells:[[5,3]]},{name:'동문 왼쪽',cells:[[10,3]]},{name:'동문 오른쪽',cells:[[11,3]]}]},
  'afonso/tide': {version:1,walls:[30,31,32,33,34,37,38,39,40,43,44],passages:[{name:'서문 왼쪽',cells:[[5,2]]},{name:'서문 오른쪽',cells:[[6,2]]},{name:'동문 왼쪽',cells:[[11,2]]},{name:'동문 오른쪽',cells:[[12,2]]}]},
  'jaume/peniscola': {version:1,walls:[18,19,20,24,25,26],passages:[{name:'서문',cells:[[6,1]]},{name:'중문',cells:[[7,1]]},{name:'동문',cells:[[8,1]]}]},
  'jaume/cervello': {version:1,walls:[46,47,48,49,52,53,54,57,58],passages:[{name:'서문 왼쪽',cells:[[5,3]]},{name:'서문 오른쪽',cells:[[6,3]]},{name:'동문 왼쪽',cells:[[10,3]]},{name:'동문 오른쪽',cells:[[11,3]]}]},
  'jaume/montcada': {version:1,walls:[45,46,47,50,51,52,53,54,57,58,59],passages:[{name:'서문 왼쪽',cells:[[3,3]]},{name:'서문 오른쪽',cells:[[4,3]]},{name:'동문 왼쪽',cells:[[10,3]]},{name:'동문 오른쪽',cells:[[11,3]]}]},
  'jaume/ponsano': {version:1,walls:[45,46,47,48,51,52,55,56,57,58,59],passages:[{name:'서문 왼쪽',cells:[[4,3]]},{name:'서문 오른쪽',cells:[[5,3]]},{name:'동문 왼쪽',cells:[[8,3]]},{name:'동문 오른쪽',cells:[[9,3]]}]},
  'jaume/cellas': {version:1,walls:[45,46,47,50,51,52,53,54,57,58,59],passages:[{name:'서문 왼쪽',cells:[[3,3]]},{name:'서문 오른쪽',cells:[[4,3]]},{name:'동문 왼쪽',cells:[[10,3]]},{name:'동문 오른쪽',cells:[[11,3]]}]},
  'henriIV/masVerdun': {version:1,walls:[18,19,20,31,33,44,46],passages:[{name:'교회 남문',cells:[[6,3]]}]},
  'suppiluliuma/kutmar': {version:1,walls:[2,3,4,5,6,7,8,9,10,15,23,28,36,41,49,54,55,56,59,60,61,62],passages:[
    {name:'남문 서쪽',cells:[[5,4]]},{name:'남문 동쪽',cells:[[6,4]]}
  ]},
  'licunxu/puyang': {version:1,walls:[2,3,4,5,6,7,8,9,10,15,23,28,36,41,49,54,55,56,60,61,62],passages:[
    {name:'남문 서쪽',cells:[[5,4]]},{name:'남문 가운데',cells:[[6,4]]},{name:'남문 동쪽',cells:[[7,4]]}
  ]},
  // 칭기즈 칸 · 사마르칸트 전투
  'genghis/samarkand': {"version":1,"walls":[10,11,12,13,14,24,25,29,39,54,69,99,114,129,144,145,149,160,161,162,163,164],"passages":[{"name":"서쪽 성문","cells":[[9,5]],"turn":5}]},
  // 이세민 · 안시성의 토산
  'lishimin/ansiMound': {"version":1,"walls":[0,1,2,3,4,5,6,14,20,28,34,42,48,56,62,70,84,90,98,104,112,118,126,132,140,141,142,143,144,145,146],"passages":[{"name":"돌파구","cells":[[6,5]]}]},
  // 살라딘 · 빌베이스의 낮은 담
  'saladin/bilbays': {"version":1,"walls":[30,31,32,33,34,44,48,58,72,86,100,104,114,115,116,117,118],"passages":[{"name":"동쪽 성문","cells":[[6,5],[6,4],[6,6]]}]},
  // 살라딘 · 야곱의 여울
  'saladin/jacobsFord': {"version":1,"walls":[34,35,36,38,48,52,66,94,104,108,118,119,120,122],"passages":[{"name":"서쪽 성문","cells":[[6,5],[6,4],[6,6]]},{"name":"동쪽 돌파구","cells":[[10,5],[9,5]],"turn":8,"breach":true},{"name":"측면 돌파구","cells":[[9,2],[9,8]],"breach":true}]},
  // 살라딘 · 베이루트의 사흘
  'saladin/beirut': {"version":1,"walls":[34,35,36,49,79,94,109,110,111],"passages":[{"name":"동쪽 성문","cells":[[7,4],[7,3],[7,5]]},{"name":"측면 돌파구","cells":[[7,2],[4,4],[7,7]],"breach":true}]},
  // 살라딘 · 카우카브의 진흙
  'saladin/kawkab': {"version":1,"walls":[30,31,33,34,43,47,56,60],"passages":[{"name":"남쪽 성문","cells":[[6,5],[5,5],[7,5]],"guard":"infantry-2"},{"name":"측면 돌파구","cells":[[6,2],[4,5],[8,5]],"breach":true}]},
  // 잔 다르크 · 생루 요새
  'jeanne/saintLoup': {"version":1,"walls":[17,18,19,20,30,33,46,59,69,72,82,83,84,85],"passages":[{"name":"서쪽 성문","cells":[[4,4],[4,3]],"guard":"infantry-1"}]},
  // 왕건 · 마리성의 수오
  'wanggeon/mariseong': {"version":1,"walls":[34,35,36,37,38,52,66,80,90,91,92,93,94],"passages":[{"name":"서쪽 성문","cells":[[6,4],[6,3],[6,5]],"guard":"spear-1"}]},
  // 유비 · 고당을 잃던 날
  'liubei/gaotang': {"version":1,"walls":[5,6,7,8,9,20,24,35,39,65,66,68,69],"passages":[{"name":"남쪽 성문","cells":[[7,4]]},{"name":"측면 돌파구","cells":[[5,3],[9,3]],"breach":true}]},
  // 웰링턴 · 세링가파탐의 여섯 분
  'wellington/seringapatam': {"version":1,"walls":[13,27,41,55,69,111,125,139,153],"passages":[{"name":"돌파구","cells":[[7,5]]}]},
  // 리처드 · 샤토루의 열흘
  'richard/chateauroux': {"version":1,"walls":[0,1,2,3,13,16,26,29,30,39,52,65,78,81,82,91,94,104,105,106,107],"passages":[{"name":"동쪽 성문","cells":[[4,4],[4,3],[4,5]]}]},
  // 리처드 · 비단 이불의 쇠뇌
  'richard/silkQuilt': {"version":1,"walls":[49,50,51,64,77,90,100,101,102,103],"passages":[{"name":"서쪽 성문","cells":[[9,5],[9,4],[9,6]]},{"name":"성벽 틈","cells":[[9,3]],"turn":9,"breach":true}]},
  // 리처드 · 카도크의 화살
  'richard/gaillon': {"version":1,"walls":[33,85],"passages":[{"name":"진입로","cells":[[7,4],[7,3],[7,5]]},{"name":"측면 돌파구","cells":[[6,2],[6,6]],"breach":true}]},
  // 한신 · 임치의 늦은 성문
  'hanxin/linziGate': {"version":1,"walls":[3,4,5,6,7,8,9,16,22,29,35,42,43,44,46,47,48],"passages":[{"name":"남쪽 성문","cells":[[6,3]]}]},
  // 술레이만 · 베오그라드의 아랫성
  'suleiman/lowerTown': {"version":1,"walls":[19,20,21,22,23,24,25,31,32,37,38,51,64,77,83,89,90,96,97,101,102],"passages":[{"name":"서쪽 성문","cells":[[5,4],[5,3],[5,5]]}]},
  // 술레이만 · 로도스, 잉글랜드 보루
  'suleiman/englishBastion': {"version":1,"walls":[7,8,21,34,76,90,105,119,120,134,135,136],"passages":[{"name":"돌파구","cells":[[6,4],[6,3]],"turn":3}]},
  // 술레이만 · 왕들의 도시
  'suleiman/fehervar': {"version":1,"walls":[7,8,9,10,11,12,21,22,26,27,35,41,55,69,83,91,97,105,106,110,111,119,120,121,122,123,124],"passages":[{"name":"서쪽 성문","cells":[[7,4],[7,3],[7,5]],"turn":4}]},
  // 술레이만 · 호숫가의 바위산, 반
  'suleiman/van': {"version":1,"walls":[20,21,22,23,24,33,34,38,39,47,53,67,75,81,89,90,94,95,104,105,106,107,108],"passages":[{"name":"서쪽 성문","cells":[[5,4]],"turn":9}]},
  // 벨리사리우스 · 부서지지 않는 저수조
  'belisarius/cistern': {"version":1,"walls":[7,8,9,10,11,12,13,21,27,34,35,41,48,55,62,69,83,90,97,104,105,111,119,125,133,134,135,136,137,138,139],"passages":[{"name":"서쪽 성문","cells":[[6,5]],"turn":3}]},
  // 누르하치 · 아르타이의 산성
  'nurhaci/jecen': {"version":1,"walls":[31,32,33,43,67,79,80,81],"passages":[{"name":"진입로","cells":[[7,4]],"guard":"spear-1"}]},
  // 유유 · 가면 망하는 날
  'liuyu/guangguFall': {"version":1,"walls":[4,5,6,7,8,16,20,28,32,40,44,52,53,56],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"},{"name":"사다리","cells":[[7,4]],"turn":4,"breach":true}]},
  // 곽자의 · 정변군의 주만경
  'guoziyi/jingbianFort': {"version":1,"walls":[4,5,6,7,16,19,28,31,40,42,43],"passages":[{"name":"남쪽 성문","cells":[[5,3]],"guard":"spear-1"}]},
  // 곽자의 · 경양의 기병 이천
  'guoziyi/jingyangRing': {"version":1,"walls":[46,47,48,49,50,51,60,65,74,79,88,89,90,92,93],"passages":[{"name":"남쪽 성문","cells":[[7,6]]}]},
  // 이원호 · 묘우성의 열린 문
  'liyuanhao/maoniuCity': {"version":1,"walls":[5,6,7,8,17,20,29,32,41,42,44],"passages":[{"name":"남쪽 성문","cells":[[7,3]],"turn":7}]},
  // 이원호 · 승평채의 엿새
  'liyuanhao/chengpingSix': {"version":1,"walls":[17,18,19,20,21,30,34,43,47,56,60],"passages":[{"name":"남쪽 성문","cells":[[6,4],[5,4],[7,4]]}]},
  // 이원호 · 인주의 마른 우물
  'liyuanhao/linzhouSiege': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]]}]},
  // 이원호 · 정천채의 끊긴 물
  'liyuanhao/dingchuanDitch': {"version":1,"walls":[33,34,35,36,47,50,61,64,75],"passages":[{"name":"남쪽 성문","cells":[[7,5],[6,5],[8,5]]}]},
  // 크리슈나데바라야 · 콘다비두의 두 달
  'krishnadevaraya/kondavidu': {"version":1,"walls":[17,18,19,20,21,22,23,24,31,38,45,52,59,60,61,62,64,65,66],"passages":[{"name":"남쪽 성문","cells":[[7,4]],"turn":4}]},
  // 바인나웅 · 프롬의 성문
  'bayinnaung/prome': {"version":1,"walls":[4,5,6,7,8,9,16,17,22,23,29,36,42,49,55,56,61,62,69,70,74],"passages":[{"name":"남쪽 성문","cells":[[7,5],[6,5],[8,5]],"turn":7}]},
  // 바인나웅 · 보석 신발의 왕
  'bayinnaung/dalla': {"version":1,"walls":[20,21,22,23,33,36,46,49,59,60,62],"passages":[{"name":"남쪽 성문","cells":[[9,4]],"guard":"spear-1"}]},
  // 칭기즈 칸 · 울자강 전투
  'genghis/ulja': {"version":1,"walls":[23,24,25,26,37,40,51,54,65,67,68],"passages":[{"name":"진입로","cells":[[10,4]]}]},
  // 이성계 · 요성 공성전
  'yiseonggye/yoseong': {"version":1,"walls":[7,8,9,10,11,12,13,14,28,29,44,59,74,104,119,134,148,149,157,158,159,160,161,162,163,164],"passages":[{"name":"서쪽 성문","cells":[[6,5],[6,4],[6,6]]},{"name":"측면 돌파구","cells":[[6,0],[6,1],[6,2],[6,3],[14,5],[6,7],[6,8],[6,9],[6,10]],"breach":true}]},
  // 조조 · 호양의 등제
  'caocao/huyang': {"version":1,"walls":[19,20,21,22,23,32,36,49,58,62,71,72,73,74,75],"passages":[{"name":"서쪽 성문","cells":[[6,3]],"guard":"spear-1"}]},
  // 조조 · 오소의 불길
  'caocao/wuchao': {"version":1,"walls":[38,52,66,80,94,108],"passages":[{"name":"진입로","cells":[[6,5]]}]},
  // 살라딘 · 낙타가 실어 온 배
  'saladin/aila': {"version":1,"walls":[56,57,58,59,69,72,82,95,96,97,98],"passages":[{"name":"동쪽 성문","cells":[[7,6]],"guard":"archer-2"}]},
  // 살라딘 · 아자즈의 칼날
  'saladin/azaz': {"version":1,"walls":[5,6,7,8,9,19,23,33,37],"passages":[{"name":"남쪽 성문","cells":[[7,3],[6,3],[8,3]]},{"name":"측면 돌파구","cells":[[5,3],[9,3]],"breach":true}]},
  // 살라딘 · 마시야프의 노인
  'saladin/masyaf': {"version":1,"walls":[4,5,6,7,8,17,21,30,34],"passages":[{"name":"남쪽 성문","cells":[[6,3],[5,3],[7,3]]},{"name":"측면 돌파구","cells":[[4,3],[8,3]],"breach":true}]},
  // 살라딘 · 신자르의 밤
  'saladin/sinjar': {"version":1,"walls":[30,31,32,33,34,43,47,56,60,73,82,86,95,96,97,98,99],"passages":[{"name":"서쪽 성문","cells":[[4,5]]}]},
  // 살라딘 · 마야파리킨
  'saladin/mayyafariqin': {"version":1,"walls":[5,6,7,8,18,21,31,34,44,45,47],"passages":[{"name":"남쪽 성문","cells":[[7,3]],"guard":"infantry-2"}]},
  // 살라딘 · 티베리아스의 한 시간
  'saladin/tiberias': {"version":1,"walls":[32,33,34,35,36,37,38,46,52,60,66,80,88,94,102,108,116,117,118,119,120,121,122],"passages":[{"name":"서쪽 성문","cells":[[4,5]],"guard":"spear-1"}]},
  // 살라딘 · 부르자이의 세 차례
  'saladin/burzey': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,47],"passages":[{"name":"남쪽 성문","cells":[[6,3],[5,3],[7,3]]}]},
  // 살라딘 · 야파의 무너진 벽
  'saladin/jaffaWall': {"version":1,"walls":[16,17,18,19,20,28,29,33,41,46,54,67,72,80,81,85,94,95,96,97,98],"passages":[{"name":"돌파구","cells":[[7,4]],"turn":4}]},
  // 왕건 · 용주
  'wanggeon/yongju': {"version":1,"walls":[31,32,33,34,35,45,59,63,73,87,91,101,102,103,104],"passages":[{"name":"동쪽 성문","cells":[[7,5]]},{"name":"측면 돌파구","cells":[[7,3],[7,7]],"breach":true}]},
  // 왕건 · 근품성
  'wanggeon/geunpum': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,56,60,61,69,73,83,85],"passages":[{"name":"남쪽 성문","cells":[[6,6]],"guard":"spear-1"},{"name":"측면 돌파구","cells":[[4,6],[8,6]],"breach":true}]},
  // 왕건 · 넘지 못한 삼년산성
  'wanggeon/samnyeon': {"version":1,"walls":[16,17,18,19,20,21,22,23,24,30,38,44,52,58,72,80,86,87,88,89,90,91,92,93,94],"passages":[{"name":"동쪽 성문","cells":[[10,4]],"guard":"spear-2"}]},
  // 왕건 · 일모산성
  'wanggeon/ilmosan': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,56,60,61],"passages":[{"name":"남쪽 성문","cells":[[6,4],[5,4],[7,4]]}]},
  // 오다 노부나가 · 미쓰쿠리 성의 하룻밤
  'nobunaga/mitsukuri': {"version":1,"walls":[4,5,6,7,8],"passages":[{"name":"남쪽 성문","cells":[[6,3],[5,3],[7,3]]}]},
  // 오다 노부나가 · 데즈쓰야마의 하루
  'nobunaga/tezutsu': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,47,56,57,59,60],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-3"}]},
  // 오다 노부나가 · 비바람 속의 에치젠
  'nobunaga/fuchu': {"version":1,"walls":[34,35,36,37,48,51,62,65,79,90,93,104,105,106,107],"passages":[{"name":"서쪽 성문","cells":[[6,5]]}]},
  // 조지 워싱턴 · 9번 보루, 규칙대로
  'washington/redoubt9': {"version":1,"walls":[14,15,16,17,18,25,29,36,40,47,51,58,59,62],"passages":[{"name":"진입로","cells":[[5,5],[6,5]]}]},
  // 조지 워싱턴 · 10번 보루, 총알 없이
  'washington/redoubt10': {"version":1,"walls":[13,14,15,16,17,23,27,33,37,43,47,53,56,57],"passages":[{"name":"진입로","cells":[[5,5],[4,5]]}]},
  // 리처드 · 피에르뷔피에르의 열이틀
  'richard/pierreBuffiere': {"version":1,"walls":[22,23,24,33,37,50,76,85,89,100,101,102],"passages":[{"name":"북쪽 성문","cells":[[8,4],[8,3],[8,5]]},{"name":"측면 돌파구","cells":[[8,1],[8,2],[11,4],[8,6],[8,7]],"breach":true}]},
  // 견훤 · 넘지 못한 대야성
  'gyeonhwon/daeya901': {"version":1,"walls":[24,25,26,27,38,41,52,55,66,69,83,94,97,108,111,122,125,136,137,138,139],"passages":[{"name":"서쪽 성문","cells":[[10,5]]}]},
  // 견훤 · 구사의 산성
  'gyeonhwon/gusa': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,56,60,61],"passages":[{"name":"남쪽 성문","cells":[[6,4],[5,4],[7,4]],"guard":"spear-1"}]},
  // 견훤 · 진례성 앞에서
  'gyeonhwon/jinrye': {"version":1,"walls":[25,26,27,28,40,43,55,58,73,85,88,100,103,115,116,117,118],"passages":[{"name":"서쪽 성문","cells":[[10,4]],"guard":"archer-1"}]},
  // 견훤 · 겨울의 거창
  'gyeonhwon/geochang': {"version":1,"walls":[20,21,22,23,24,34,38,52,62,66,76,80,90,91,92,93,94],"passages":[{"name":"서쪽 성문","cells":[[6,3]],"guard":"spear-1"}]},
  // 견훤 · 불타는 근품성
  'gyeonhwon/geunpumBurn': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,56,60,61,69,73,82,83,85,86],"passages":[{"name":"남쪽 성문","cells":[[6,6]]}]},
  // 제갈량 · 금안교를 건넌 수레
  'zhugeliang/jinyanLure': {"version":1,"walls":[21,22,23,24,34,37,47,50,63,73,76,86,89,99,100,101,102],"passages":[{"name":"서쪽 성문","cells":[[8,4]],"guard":"infantry-1"}]},
  // 제갈량 · 진창의 스무 날
  'zhugeliang/chencangSiege': {"version":1,"walls":[7,8,9,10,11,20,24,32,33,37,38,45,51,64,71,77,84,85,89,90,98,102,111,112,113,114,115],"passages":[{"name":"서쪽 성문","cells":[[6,4]]}]},
  // 한신 · 알여의 하열
  'hanxin/yanyuPass': {"version":1,"walls":[46,94],"passages":[{"name":"서쪽 성문","cells":[[9,5],[9,4],[9,6]]},{"name":"측면 돌파구","cells":[[9,3],[9,7]],"breach":true}]},
  // 광개토대왕 · 아리수를 건너다
  'gwanggaeto/arisu': {"version":1,"walls":[51,52,53,54,65,68,82,93,96,107,108,109,110],"passages":[{"name":"서쪽 성문","cells":[[9,5]]}]},
  // 술레이만 · 쾨세그, 여덟 개의 깃발
  'suleiman/koszeg': {"version":1,"walls":[9,10,11,12,22,23,26,27,36,41,50,55,69,78,83,92,97,106,107,110,111,121,122,123,124],"passages":[{"name":"서쪽 성문","cells":[[8,4]]}]},
  // 바부르 · 사마르칸트의 다리 앞
  'babur/avenueBridge': {"version":1,"walls":[11,12,13,24,25,38,52,94,108,122,123,137,138,139],"passages":[{"name":"서쪽 성문","cells":[[10,5],[10,4]]}]},
  // 도요토미 히데요시 · 미쓰쿠리에 켠 오백 횃불
  'hashiba/mitsukuriTorch': {"version":1,"walls":[4,5,6,7,8,18,22,32,36,46,47,49,50],"passages":[{"name":"남쪽 성문","cells":[[6,3]]}]},
  // 도요토미 히데요시 · 비바람 속의 에치젠
  'hashiba/fuchu': {"version":1,"walls":[34,35,36,37,48,51,62,65,79,90,93,104,105,106,107],"passages":[{"name":"서쪽 성문","cells":[[6,5]]}]},
  // 도요토미 히데요시 · 센고쿠보리의 불꽃
  'hashiba/sengokubori': {"version":1,"walls":[5,6,7,8,9,19,23,32,33,37,38,46,52,60,66,74,80,88,89,93,94,103,106,107],"passages":[{"name":"남쪽 성문","cells":[[7,7],[6,7]]}]},
  // 투트모세 3세 · 다시 찾은 누게스
  'thutmose/nuges': {"version":1,"walls":[34,35,36,37,48,51,65,76,79,90,91,92,93],"passages":[{"name":"서쪽 성문","cells":[[6,4]]}]},
  // 투트모세 3세 · 바닷길의 에르카투
  'thutmose/erkatu': {"version":1,"walls":[49,50,51,52,63,66,80,91,94,105,106,107,108],"passages":[{"name":"서쪽 성문","cells":[[7,5]]}]},
  // 수보로프 · 오차코프의 목덜미
  'suvorov/ochakovSortie': {"version":1,"walls":[0,1,2,3,4,14,28,42,56,57,58,59,60],"passages":[{"name":"동쪽 성문","cells":[[4,2],[4,1],[4,3]]}]},
  // 누르하치 · 말을 밧줄로 끌어 올리고
  'nurhaci/joogiya': {"version":1,"walls":[28,29,30,31,39,42,53,61,64,72,73,74,75],"passages":[{"name":"서쪽 성문","cells":[[6,4]],"guard":"infantry-1"}]},
  // 누르하치 · 연기 속의 열두 사람
  'nurhaci/donggo': {"version":1,"walls":[7,8,9,10,11,19,23,35,83,91,95,103,104,105,106,107],"passages":[{"name":"서쪽 성문","cells":[[7,4],[7,3],[7,5]],"guard":"infantry-1"},{"name":"측면 돌파구","cells":[[7,2],[7,6]],"breach":true}]},
  // 누르하치 · 다시 옹골로성으로
  'nurhaci/onggoloAgain': {"version":1,"walls":[8,9,10,11,12,21,25,34,38,86,90,99,103,112,113,114,115,116],"passages":[{"name":"서쪽 성문","cells":[[8,4],[8,3],[8,5]],"guard":"spear-1"}]},
  // 누르하치 · 별이 떨어진 밤
  'nurhaci/wanggiya': {"version":1,"walls":[33,34,35,36,46,49,62,72,75,85,86,87,88],"passages":[{"name":"서쪽 성문","cells":[[7,4]],"guard":"spear-1"}]},
  // 누르하치 · 갑옷 없이 달려가다
  'nurhaci/joogiyaAgain': {"version":1,"walls":[31,32,33,45,69,79,80,81],"passages":[{"name":"서쪽 성문","cells":[[6,4],[6,3],[6,5]]},{"name":"측면 돌파구","cells":[[6,2],[9,4],[6,6]],"breach":true}]},
  // 누르하치 · 와훈오모의 수레 벽
  'nurhaci/wahunCamp': {"version":1,"walls":[33,34,35,36,46,49,62,72,75,85,86,87,88],"passages":[{"name":"진입로","cells":[[7,4]],"guard":"infantry-1"}]},
  // 곽거병 · 하늘에 제사하는 금인
  'huoqubing/goldenIdol': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]],"guard":"spear-1"}]},
  // 척계광 · 기한 한 달
  'qijiguang/oneMonth': {"version":1,"walls":[16,17,18,19,28,31,43,52],"passages":[{"name":"남쪽 성문","cells":[[6,4],[5,4],[7,4]]},{"name":"측면 돌파구","cells":[[4,3]],"breach":true}]},
  // 척계광 · 백수양의 주씨네 집
  'qijiguang/baishuiyang': {"version":1,"walls":[30,31,32,33,34,43,47,56,60,69,70,72,73],"passages":[{"name":"남쪽 성문","cells":[[6,5]],"guard":"spear-1"}]},
  // 척계광 · 우전의 밤
  'qijiguang/oxField': {"version":1,"walls":[17,18,19,20,21,30,34,43,47,56,57,59,60],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"}]},
  // 척계광 · 남오에 오르다
  'qijiguang/nanaoLanding': {"version":1,"walls":[28,29,30,31,40,43,52,55,64,65,67],"passages":[{"name":"남쪽 성문","cells":[[6,5]]}]},
  // 척계광 · 오평의 누각
  'qijiguang/wupingHall': {"version":1,"walls":[16,17,19,28,31,40,43,52,53,55],"passages":[{"name":"남쪽 성문","cells":[[6,4]]},{"name":"측면 돌파구","cells":[[6,1]],"breach":true}]},
  // 유유 · 산음을 되찾다
  'liuyu/shanyinRoad': {"version":1,"walls":[4,5,6,7,16,19,28,31,40,43,52,53,55],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"}]},
  // 유유 · 영가의 강가
  'liuyu/yongjiaRiver': {"version":1,"walls":[16,17,18,19,28,31,40,43,52,55],"passages":[{"name":"남쪽 성문","cells":[[6,4],[5,4]]}]},
  // 유유 · 비어 있는 임구성
  'liuyu/linquCity': {"version":1,"walls":[16,17,18,19,28,31,40,43,52,53,55],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"}]},
  // 유유 · 양양까지 쫓아서
  'liuyu/xiangyangChase': {"version":1,"walls":[5,6,8,17,20,29,32],"passages":[{"name":"남쪽 성문","cells":[[7,3],[6,3],[8,3]]},{"name":"측면 돌파구","cells":[[7,0],[5,3]],"breach":true}]},
  // 이원호 · 양주로 가는 문
  'liyuanhao/liangzhouGate': {"version":1,"walls":[4,5,6,7,16,19,28,31,40],"passages":[{"name":"남쪽 성문","cells":[[6,3],[5,3],[7,3]]}]},
  // 이원호 · 보안군의 구리 가면
  'liyuanhao/baoanMask': {"version":1,"walls":[5,6,7,8,18,21,31,34,44,45,47],"passages":[{"name":"남쪽 성문","cells":[[7,3]]}]},
  // 이원호 · 득승사의 남쪽 진영
  'liyuanhao/deshengTemple': {"version":1,"walls":[5,6,7,8,19,22,33,36,47,48,50],"passages":[{"name":"진입로","cells":[[7,3]],"guard":"spear-1"}]},
  // 완안아골타 · 투구 없는 스물셋
  'aguda/womuhanWall': {"version":1,"walls":[4,5,6,7,16,19,28,31],"passages":[{"name":"남쪽 성문","cells":[[6,3],[5,3],[7,3]]},{"name":"측면 돌파구","cells":[[4,3]],"breach":true}]},
  // 완안아골타 · 영강주의 동쪽 문
  'aguda/ningjiangFall': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,46,47,56,57,59],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"infantry-1"}]},
  // 양소 · 대나무 채찍
  'yangsu/heyinWall': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,47],"passages":[{"name":"남쪽 성문","cells":[[6,3],[7,3],[5,3]],"guard":"infantry-1"}]},
  // 양소 · 쇠사슬 세 줄
  'yangsu/ironChains': {"version":1,"walls":[30,34,43,47,56,57,59,60],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"}]},
  // 양소 · 여덟 달 버틴 자사
  'yangsu/suzhouRelief': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]]}]},
  // 양소 · 이흡의 목책
  'yangsu/yisheStockade': {"version":1,"walls":[27,31,39,43,51,52,54,55],"passages":[{"name":"진입로","cells":[[5,4]],"guard":"infantry-1"}]},
  // 양소 · 온주의 심효철
  'yangsu/wenzhouXiaoche': {"version":1,"walls":[29,30,31,32,41,44,53,56,67,68],"passages":[{"name":"남쪽 성문","cells":[[6,5],[5,5]],"guard":"spear-1"}]},
  // 양소 · 북쪽 사람의 바닷길
  'yangsu/quanzhouSurprise': {"version":1,"walls":[4,5,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]]},{"name":"측면 돌파구","cells":[[6,0]],"breach":true}]},
  // 양소 · 풀을 깐 배
  'yangsu/grassBoats': {"version":1,"walls":[3,4,5,6,7,16,20,29,33,42,46],"passages":[{"name":"남쪽 성문","cells":[[5,3],[4,3],[6,3]]}]},
  // 야율휴가 · 막주로 가는 길
  'xiuge/mozhouChase': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]],"guard":"archer-3"}]},
  // 야율휴가 · 미신의 삼백 명
  'xiuge/mixinThree': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,43,44,46,47],"passages":[{"name":"남쪽 성문","cells":[[6,3]]}]},
  // 구스타브 아돌프 · 섬 위의 성, 보리홀름
  'gustav/oland': {"version":1,"walls":[18,19,20,21,22,31,35,43,44,48,49,57,61,70,71,74],"passages":[{"name":"남쪽 성문","cells":[[7,5],[8,5]],"guard":"spear-1"}]},
  // 바인나웅 · 치앙마이의 붉은 벽
  'bayinnaung/chiangmai': {"version":1,"walls":[3,4,5,6,7,8,9,10,17,24,31,38,45,52,59,63,64,65],"passages":[{"name":"남쪽 성문","cells":[[5,4],[4,4],[6,4]],"guard":"spear-1"}]},
  // 이스마일 1세 · 굴과 성문으로 연 여섯 성
  'ismail/baku': {"version":1,"walls":[17,18,19,20,21,30,34,47,60,69,70,72,73],"passages":[{"name":"남쪽 성문","cells":[[6,5]],"guard":"spear-1"},{"name":"무너진 망루","cells":[[4,4],[4,3]],"turn":4,"breach":true}]},
  'ismail/gulkhandan': {"version":1,"walls":[29,30,31,32,33,34,35,68,69,70,72,73,74],"passages":[{"name":"남쪽 성문","cells":[[6,5]],"guard":"spear-1"},{"name":"굴로 무너뜨린 서쪽 벽","cells":[[3,4],[3,3]],"turn":5,"breach":true},{"name":"굴로 무너뜨린 동쪽 벽","cells":[[9,4],[9,3]],"turn":5,"breach":true}]},
  'ismail/firuzkuh': {"version":1,"walls":[15,16,17,18,19,20,21,22,23,28,36,41,49,54,56,57,59,60,62],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"},{"name":"내려앉은 성가퀴","cells":[[3,4],[9,4]],"turn":5,"breach":true}]},
  'ismail/yazd': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,11,14,18,20,24,27,31,33,37,40,50,53,55,56,60,61,63,66,76,79,80,81,82,86,87,88,89],"passages":[{"name":"남쪽 성문","cells":[[6,6],[5,6],[7,6]],"guard":"spear-1"}]},
  'ismail/kharput': {"version":1,"walls":[4,5,6,7,8,17,21,30,34,56,57,59,60],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"},{"name":"빈 성문 길","cells":[[4,3],[8,3]],"turn":6,"breach":true}]},
  'ismail/darband': {"version":1,"walls":[3,4,5,6,7,8,9,10,16,23,29,36,42,49,55,58,60,61,62],"passages":[{"name":"남쪽 성문","cells":[[7,4]],"guard":"spear-1"},{"name":"불에 내려앉은 망루","cells":[[5,4],[4,4]],"turn":6,"breach":true}]},
  // 셰르 샤 · 관문과 다섯 성
  'shershah/garhiPass': {"version":1,"walls":[34,40,49,55,79,85,94,100],"passages":[{"name":"배에서 지키는 서쪽 문","cells":[[4,4]],"guard":"vilhalobosSS"},{"name":"배에서 지키는 동쪽 문","cells":[[10,4]],"guard":"correaSS"}]},
  'shershah/rohtasGate': {"version":1,"walls":[3,4,5,6,7,8,9,15,23,28,36,41,49,54,55,56,57,59,60,61,62],"passages":[{"name":"남쪽 산문","cells":[[6,4]],"guard":"spear-1"}]},
  'shershah/banaras': {"version":1,"walls":[14,15,16,17,18,19,20,21,27,34,40,47,53,60,66,67,69,71,72,73],"passages":[{"name":"남쪽 성문","cells":[[5,5]],"guard":"spear-1"},{"name":"사다리를 건 남쪽 벽","cells":[[3,5]],"turn":6,"breach":true}]},
  'shershah/jaunpur': {"version":1,"walls":[3,4,5,6,7,8,9,16,22,27,28,29,35,36,37,40,50,53,63,66,67,69,70,72,73,75,76],"passages":[{"name":"남쪽 성문","cells":[[6,5]],"guard":"spear-1"},{"name":"사다리를 건 남쪽 벽","cells":[[3,5],[9,5]],"turn":7,"breach":true}]},
  'shershah/raisin': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,15,23,27,37,40,50,53,63,66,67,69,70,72,73,75,76],"passages":[{"name":"남쪽 성문","cells":[[6,5]],"guard":"spear-1"},{"name":"놋쇠 박격포가 뚫은 벽","cells":[[3,5],[9,5]],"turn":6,"breach":true}]},
  'shershah/kalinjar': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,14,24,27,37,40,50,53,54,56,57,59,60,62,63],"passages":[{"name":"남쪽 성문","cells":[[6,4]],"guard":"spear-1"},{"name":"흙산에서 허문 성가퀴","cells":[[3,4],[9,4]],"turn":7,"breach":true}]},
  'tuobatao/solstice': {"version":1,"walls":[0,1,2,3,4,5,6,7,8,9,10,11,13,24,26,37,39,50,52,53,54,55,56,57,59,60,61,62,63],"passages":[{"name":"불탈 서궁의 문","cells":[[6,4]],"guard":"spear-1"}]},
  'tuobatao/tongwan': {"version":1,"walls":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,27,28,29,30,31,32,33,36,37,38,39,40,41],"passages":[{"name":"열려 있는 남쪽 성문","cells":[[6,2],[7,2]]}]},
  'tuobatao/helong': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,11,12,15,26,29,40,43,54,57,58,59,60,61,62,64,65,66,67,68,98,99,100,103,104,105,106,109,110,111],"passages":[{"name":"화룡성 남문","cells":[[7,4]],"guard":"spear-1"}]},
  'tuobatao/hugu': {"version":1,"walls":[3,4,5,6,7,8,9,15,23,27,37,40,50,53,54,55,57,58,59,60,62,63],"passages":[{"name":"산채의 동쪽 문","cells":[[9,4]],"guard":"spear-1"},{"name":"무너진 서쪽 목책","cells":[[4,4]],"turn":5,"breach":true}]},
  'tuobatao/guzang': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,11,14,24,27,37,40,50,53,54,55,57,59,60,61,62,63],"passages":[{"name":"고장성 남문","cells":[[6,4]],"guard":"spear-1"},{"name":"조카가 넘어온 서쪽 벽","cells":[[4,4]],"turn":6,"breach":true}]},
  'tuobatao/fenqu': {"version":1,"walls":[66,67,68,69,70,72,73,75,76,79,89,92,102,105,115,118,119,120,121,122,123,124,125,126,127,128],"passages":[{"name":"진영의 북쪽 문","cells":[[6,5]],"guard":"spear-1"},{"name":"밀려 무너진 울타리","cells":[[9,5]],"turn":6,"breach":true}]},
  'tuobatao/xuanhu': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,24,27,37,40,50,53,55,56,57,59,60,61,63,66,76,79,80,81,83,85,86,87,88,89],"passages":[{"name":"현호성 남문","cells":[[6,6]],"guard":"spear-1"},{"name":"충차가 뚫은 벽","cells":[[4,6]],"turn":6,"breach":true}]},
  'tuobatao/huatai': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,14,23,27,28,29,30,32,33,34,35,36],"passages":[{"name":"성안에서 연 남문","cells":[[5,2]],"turn":4,"breach":true}]},
  'tuobatao/xuyi': {"version":1,"walls":[40,41,42,43,44,45,53,58,66,71,79,84,92,93,95,96,97],"passages":[{"name":"우이성 남문","cells":[[3,7]],"guard":"spear-1"}]},
  'licunxu/sanchui': {"version":1,"walls":[39,40,41,42,43,44,46,47,48,49,50,51,91,92,93,94,95,96,98,99,100,102,103],"passages":[{"name":"겹성의 바깥문","cells":[[6,7]],"guard":"spear-1"},{"name":"겹성의 안쪽 문","cells":[[6,3]],"guard":"spear-2"},{"name":"이사원이 무너뜨린 모퉁이","cells":[[10,7]],"turn":5,"breach":true}]},
  'licunxu/weizhou': {"version":1,"walls":[17,18,19,20,21,22,23,30,36,43,49,56,62,69,70,71,73,74,75],"passages":[{"name":"위주의 관음문","cells":[[7,5]],"guard":"spear-1"}]},
  'licunxu/youzhou': {"version":1,"walls":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,25,26,38,39,51,52,53,54,56,57,58,60,61,62,63,64],"passages":[{"name":"유주성 남문","cells":[[7,4]],"guard":"spear-1"},{"name":"사다리가 걸린 벽","cells":[[3,4]],"turn":6,"breach":true}]},
  'licunxu/qingping': {"version":1,"walls":[14,15,16,17,18,27,31,40,53,54,55,56,57],"passages":[{"name":"열려 있는 동쪽 문","cells":[[5,3]]}]},
  'licunxu/liyang': {"version":1,"walls":[67,68,69,70,72,73,74,75,80,88,93,101,106,114],"passages":[{"name":"여양성 남문","cells":[[6,5]],"guard":"spear-1"}]},
  'licunxu/yangliu': {"version":1,"walls":[93,94,96,98,99,100,101,106,114,119,127,132,133,134,135,136,137,138,139,140],"passages":[{"name":"양류성 북문","cells":[[6,7]],"guard":"spear-1"},{"name":"갈대로 메운 해자 앞 벽","cells":[[4,7]],"turn":6,"breach":true}]},
  'licunxu/desheng': {"version":1,"walls":[113,114,115,116,117,118,120,121,122,123,127,137,141,151,155,156,157,158,159,160,161,162,163,164,165],"passages":[{"name":"남쪽 성에서 연 문","cells":[[7,8]],"turn":5,"breach":true}]},
  'licunxu/qicheng': {"version":1,"walls":[15,16,17,18,19,29,33,43,57,58,59,60,61],"passages":[{"name":"열려 있는 척성의 문","cells":[[5,3]]}]},
  'licunxu/zhenzhou': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,15,23,28,36,41,49,54,55,56,57,59,60,61,62],"passages":[{"name":"진주성 남문","cells":[[6,4]],"guard":"spear-1"}]},
  'licunxu/yangliuDitch': {"version":1,"walls":[116,117,118,120,121,122,130,136,144,150,158,159,160,161,162,163,164],"passages":[{"name":"덜 말라 무너진 벽","cells":[[7,8]],"turn":3,"breach":true}]},
  'licunxu/xingjiao': {"version":1,"walls":[42,43,47,48,91,92,93,95,96,98,99,100,101,102,103],"passages":[{"name":"흥교문","cells":[[6,7]],"guard":"spear-1"},{"name":"반란군이 넘은 담","cells":[[3,7]],"turn":5,"breach":true}]},
  'rajendra/tuluva': {"version":1,"walls":[44,45,46,57,59],"passages":[{"name":"후추 창고의 문","cells":[[6,4]],"guard":"harborRJ"}]},
  'rajendra/vanavasi': {"version":1,"walls":[29,30,31,33,34,35,42,48,55,61,68,69,70,72,73,74],"passages":[{"name":"바나바시 남문","cells":[[6,5]],"guard":"gateVanRJ"}]},
  'rajendra/kollipakkai': {"version":1,"walls":[29,30,31,32,33,34,35,42,48,55,61,68,69,70,72,73,74],"passages":[{"name":"가시나무 성벽의 문","cells":[[6,5]],"guard":"thornRJ"}]},
  'rajendra/mannai': {"version":1,"walls":[16,17,18,19,20,21,22,23,24,25,30,39,44,53,58,67,72,73,74,75,78,79,80,81],"passages":[{"name":"만나이의 요새 문","cells":[[6,5]],"guard":"spear-1"},{"name":"만나이의 요새 옆문","cells":[[7,5]],"guard":"spear-2"}]},
  'rajendra/pandya': {"version":1,"walls":[18,19,20,31,33],"passages":[{"name":"열려 있는 산성 문","cells":[[6,2]]}]},
  'rajendra/kandalur': {"version":1,"walls":[46,47,48,49,50,60,64,74,78,88,89,91,92],"passages":[{"name":"살라이의 앞문","cells":[[6,6]],"guard":"spear-1"}]},
  'theodoric/babai': {"version":1,"walls":[17,21,43,47],"passages":[{"name":"수레로 두른 진의 왼쪽 입구","cells":[[5,1]]},{"name":"수레로 두른 진의 가운데 입구","cells":[[6,1]]},{"name":"수레로 두른 진의 오른쪽 입구","cells":[[7,1]]}]},
  'clovis/verdun': {"version":1,"walls":[27,28,29,30,31,32,33,34,35,40,48,53,61,66,74,79,80,81,82,84,85,86,87],"passages":[{"name":"베르됭의 문","cells":[[5,6]],"guard":"gateCL"}]},
  'clovis/dijon': {"version":1,"walls":[2,3,4,5,6,7,8,15,21,28,29,33,34],"passages":[{"name":"디종 성의 앞문 왼쪽","cells":[[4,2]]},{"name":"디종 성의 앞문 가운데","cells":[[5,2]]},{"name":"디종 성의 앞문 오른쪽","cells":[[6,2]]}]},
  'clovis/angouleme': {"version":1,"walls":[15,16,17,18,19,20,21,22,23,28,36,41,49,54,62,67,68,69,73,74,75],"passages":[{"name":"무너진 벽의 왼쪽","cells":[[5,5]]},{"name":"무너진 벽의 가운데","cells":[[6,5]],"guard":"breachCL"},{"name":"무너진 벽의 오른쪽","cells":[[7,5]]}]},
  'yusuf/sus': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,27,36,40,49,53,62,66,67,68,69,70,72,73,74,75],"passages":[{"name":"타루단트의 문","cells":[[6,5]]}]},
  'yusuf/madyuna': {"version":1,"walls":[1,2,3,4,5,7,8,9,10,14,23,27,36,40,41,42,43,44,46,47,48,49],"passages":[{"name":"메디우나의 문","cells":[[6,3]],"guard":"madyunaYU"},{"name":"메디우나의 뒷문","cells":[[6,0]]}]},
  'yusuf/sefrou': {"version":1,"walls":[15,16,17,18,19,20,21,22,28,35,41,48,54,61,67,68,69,71,72,73,74],"passages":[{"name":"세프루의 문","cells":[[5,5]],"guard":"sefrouYU"}]},
  'yusuf/fez': {"version":1,"walls":[14,15,16,17,18,20,21,22,23,24,27,37,40,50,53,63,66,76,79,80,82,83,84,85,87,88,89],"passages":[{"name":"카라위인 쪽 문","cells":[[3,6]]},{"name":"물방앗간 옆 문","cells":[[8,6]],"guard":"millYU"},{"name":"강이 드는 틈","cells":[[6,1]]}]},
  'yusuf/fazaz': {"version":1,"walls":[15,16,17,18,19,20,21,22,28,35,41,48,54,55,56,57,59,60,61],"passages":[{"name":"바위 성의 문","cells":[[6,4]],"guard":"rockYU"}]},
  'yusuf/fez2': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,11,12,15,26,29,40,43,54,57,68,71,82,85,86,87,89,90,91,92,94,95,96],"passages":[{"name":"카라위인 쪽 문","cells":[[4,6]],"guard":"wallYU"},{"name":"안달루스 쪽 문","cells":[[9,6]]}]},
  'yusuf/wattat': {"version":1,"walls":[1,2,3,9,10,11,14,16,22,24,27,29,35,37],"passages":[{"name":"서쪽 성의 열린 앞","cells":[[2,3]]},{"name":"동쪽 성의 열린 앞","cells":[[10,3]]}]},
  'yusuf/demna': {"version":1,"walls":[15,16,17,18,19,20,21,22,23,28,36,41,49,54,55,57,58,59,61,62],"passages":[{"name":"뎀나의 서쪽 문","cells":[[4,4]]},{"name":"뎀나의 동쪽 문","cells":[[8,4]]}]},
  'yusuf/nakur': {"version":1,"walls":[28,29,30,31,32,33,34,35,36,41,49,54,62,67,68,69,70,72,73,74,75],"passages":[{"name":"나쿠르의 문","cells":[[6,5]]}]},
  'yusuf/tlemcen': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,24,27,37,40,50,53,63,66,67,68,69,70,72,73,74,75,76],"passages":[{"name":"틀렘센의 문","cells":[[6,5]],"guard":"tlemcenYU"}]},
  'yusuf/aledo': {"version":1,"walls":[17,18,19,20,21,22,23,24,31,38,45,52,59,60,61,63,64,65,66],"passages":[{"name":"알레도의 문","cells":[[6,4]],"guard":"towerYU"}]},
  'yusuf/toledo': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,15,23,28,36,41,42,43,45,46,47,48,49],"passages":[{"name":"톨레도의 다리 문","cells":[[5,3]]}]},
  'abdrahman/musara': {"version":1,"walls":[11,12,13,24,25,38,66,67,81,82,83],"passages":[{"name":"코르도바의 서쪽 문","cells":[[10,3]]}]},
  'abdrahman/toledo': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,61,68,69,70,72,73,74],"passages":[{"name":"톨레도의 북쪽 문","cells":[[6,5]]}]},
  'abdrahman/toledo2': {"version":1,"walls":[16,17,18,19,20,21,22,29,35,42,48,55,56,58,59,60,61],"passages":[{"name":"톨레도의 북쪽 문","cells":[[5,4]]}]},
  'abdrahman/carmona': {"version":1,"walls":[101,102,103,106,107,108,115,122,129,136,143,150,157,158,159,160,161,162,163,164],"passages":[{"name":"카르모나의 문","cells":[[6,7]]}]},
  'abdrahman/raqwaq': {"version":1,"walls":[15,16,17,18,19,20,21,22,28,35,41,48,54,55,56,58,59,60,61],"passages":[{"name":"칼라아트 라우와크의 문","cells":[[5,4]]}]},
  'abdrahman/bembezar': {"version":1,"walls":[29,30,32,33,36,37,39,40],"passages":[{"name":"울타리의 서쪽 틈","cells":[[3,2]]},{"name":"울타리 가운데","cells":[[6,2]]},{"name":"울타리의 동쪽 틈","cells":[[10,2]]}]},
  'abdrahman/zaragoza': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,24,27,37,40,50,53,63,66,67,68,69,70,72,73,74,75,76],"passages":[{"name":"사라고사의 다리 쪽 문","cells":[[6,5]]}]},
  'abdrahman/zaragoza2': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,24,27,37,40,50,53,54,56,57,58,59,61,62,63],"passages":[{"name":"사라고사의 서쪽 문","cells":[[3,4]]},{"name":"사라고사의 동쪽 문","cells":[[8,4]]}]},
  'abdrahman/cazlona': {"version":1,"walls":[1,2,15,29,30],"passages":[{"name":"무너진 벽의 틈","cells":[[2,1]]}]},
  'suppiluliuma/kummaha': {"version":1,"walls":[5,6,7,18],"passages":[{"name":"쿰마하의 아래쪽 틈","cells":[[6,1]]}]},
  'suppiluliuma/twelve': {"version":1,"walls":[27,28,30,31,40,44,74,75,87],"passages":[{"name":"서쪽 요새의 틈","cells":[[3,2]]},{"name":"동쪽 요새의 틈","cells":[[10,6]]}]},
  'suppiluliuma/tuwanuwa': {"version":1,"walls":[119,120,121,132,134,135,145],"passages":[{"name":"투와누와의 아래쪽 문","cells":[[3,10]]}]},
  'suppiluliuma/tiwatassa': {"version":1,"walls":[5,6,18],"passages":[{"name":"산 위 성채의 틈","cells":[[6,1]]}]},
  'suppiluliuma/isuwa': {"version":1,"walls":[17,18,19,30,32],"passages":[{"name":"이수와 성채의 남쪽 틈","cells":[[5,2]]}]},
  'suppiluliuma/suta': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,10,14,23,27,36,40,49,53,54,55,57,58,60,61,62],"passages":[{"name":"슈타의 서쪽 문","cells":[[4,4]]},{"name":"슈타의 동쪽 문","cells":[[7,4]]}]},
  'suppiluliuma/arahti': {"version":1,"walls":[20,21,22,34],"passages":[{"name":"아라흐티 벽의 틈","cells":[[7,2]]}]},
  'suppiluliuma/kadesh': {"version":1,"walls":[3,4,5,6,7,8,17,22,31,32,34,35,36],"passages":[{"name":"킨자의 남쪽 문","cells":[[5,2]]}]},
  'suppiluliuma/almina': {"version":1,"walls":[74,75,78,79,88,93,102,107,116,117,120,121],"passages":[{"name":"짓다 만 북쪽 문","cells":[[6,5]]},{"name":"짓다 만 남쪽 문","cells":[[6,8]]}]},
  'suppiluliuma/carchemish': {"version":1,"walls":[5,6,7,8,9,10,19,24,33,34,36,37,38,55,59,60,61,62,63,64,66,67,68,69,73,83,87,97,101,102,103,104,106,107,109,110,111],"passages":[{"name":"위쪽 성의 문","cells":[[7,2]]},{"name":"아래 도시와 위쪽 성 사이","cells":[[9,4]]},{"name":"아래 도시의 큰 문","cells":[[7,7]]},{"name":"아래 도시의 동쪽 문","cells":[[10,7]]}]},
  'samudragupta/ahichhatra': {"version":1,"walls":[19,20,21,22,33,36,47,48,50],"passages":[{"name":"아히차트라의 남쪽 문","cells":[[7,3]]}]},
  'samudragupta/mathura': {"version":1,"walls":[19,20,21,22,23,33,37,47,51,61,62,64,65],"passages":[{"name":"마투라의 남쪽 문","cells":[[7,4]]}]},
  'samudragupta/kosala': {"version":1,"walls":[29,30,31,32,33,43,47,57,61,71,72,74,75],"passages":[{"name":"코살라 성의 남쪽 문","cells":[[3,5]]}]},
  'samudragupta/kottura': {"version":1,"walls":[5,6,7,8,9,19,23,33,34,36,37],"passages":[{"name":"산 위 성문","cells":[[7,2]]}]},
  'samudragupta/devarashtra': {"version":1,"walls":[4,5,6,7,8,9,10,18,24,32,38,46,47,48,50,51,52],"passages":[{"name":"곳간 문","cells":[[7,3]]}]},
  'samudragupta/pishtapura': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,11,16,25,30,39,44,45,46,48,49,51,52,53],"passages":[{"name":"피슈타푸라의 서쪽 문","cells":[[5,3]]},{"name":"피슈타푸라의 동쪽 문","cells":[[8,3]]}]},
  'samudragupta/vengi': {"version":1,"walls":[7,8,9,10,11,12,13,21,27,35,41,49,50,52,53,54,55],"passages":[{"name":"벵기의 남쪽 문","cells":[[9,3]]}]},
  'ezana/seda': {"version":1,"walls":[40,41,42,43,44,53,57,66,70,79,80,82,83],"passages":[{"name":"벽돌 마을의 남쪽 문","cells":[[3,6]]}]},
  'ezana/kasu': {"version":1,"walls":[56,57,58,59,60,69,73,82,86,95,96,98,99],"passages":[{"name":"오래된 담의 남쪽 문","cells":[[6,7]]}]},
  'henriIV/eauze': {"version":1,"walls":[0,1,2,3,4,5,6,7,8,9,10,11,12,117,118,119,120,121,122,124,125,126,127,128,129],"passages":[{"name":"쇠창살 문","cells":[[6,9]]}]},
  'henriIV/marmande': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,27,36,40,49,53,54,56,57,58,59,61,62],"passages":[{"name":"강 서쪽 문","cells":[[3,4]]},{"name":"강 동쪽 문","cells":[[8,4]]}]},
  'henriIV/cahors': {"version":1,"walls":[0,2,3,4,5,6,7,8,9,10,12,13,25,26,29,30,32,34,35,38,39,42,48,51,52,55,56,58,60,61,64,65,77,78,90,91,92,93,94,95,96,98,99,100,101,102,103],"passages":[{"name":"다리 쪽 성문","cells":[[6,7]]}]},
  'henriIV/montdemarsan': {"version":1,"walls":[0,1,2,3,4,5,7,8,9,10,11,12,13,25,26,38,39,51,52,53,54,55,57,58,59,61,62,63,64],"passages":[{"name":"강가 서쪽 문","cells":[[4,4]]},{"name":"강가 동쪽 문","cells":[[8,4]]}]},
  'henriIV/fontenay': {"version":1,"walls":[1,2,3,4,5,6,7,8,9,14,22,27,35,40,41,42,43,45,46,47,48,66,67,68,70,72,73,74,79,87,92,93,95,96,97,99,100],"passages":[{"name":"성문","cells":[[5,3]]},{"name":"바깥 마을 서쪽 골목","cells":[[3,7]]},{"name":"바깥 마을 동쪽 골목","cells":[[7,7]]}]},
  'henriIV/nerac': {"version":1,"walls":[130,131,132,133,134,135,137,138,139,140,141,142],"passages":[{"name":"네라크 성문","cells":[[6,10]]}]},
  'henriIV/pontoise': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,27,35,40,48,53,54,56,57,58,60,61],"passages":[{"name":"다리 서쪽 문","cells":[[3,4]]},{"name":"다리 동쪽 문","cells":[[7,4]]}]},
  'henriIV/arques': {"version":1,"walls":[134,135,136,138],"passages":[{"name":"아르크성의 아랫문","cells":[[7,10]]}]},
  'henriIV/faubourg': {"version":1,"walls":[0,1,2,3,4,5,6,8,9,10,11,12,13,14,32,33,35,36,38,39,41,42,47,51,53,57,62,63,64,65,66,68,69,70,71,72,105,106,107,109,110,111,113,114,115,117,118,119],"passages":[{"name":"네슬 문","cells":[[7,0]]},{"name":"수도원 앞문","cells":[[7,4]]},{"name":"마을 가운데 길","cells":[[7,7]]}]},
  'henriIV/chartres': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,23,24,27,37,40,50,53,63,66,67,69,70,71,72,73,75,76],"passages":[{"name":"해자 서쪽 문","cells":[[3,5]]},{"name":"해자 동쪽 문","cells":[[9,5]]}]},
  'henriIV/noyon': {"version":1,"walls":[117,118,119,120,121,123,125,126,127,128,129],"passages":[{"name":"누아용 서쪽 문","cells":[[5,9]]},{"name":"누아용 동쪽 문","cells":[[7,9]]}]},
  'henriIV/rouen': {"version":1,"walls":[1,2,3,4,5,6,7,9,10,11,12,14,25,27,38,40,41,43,44,45,46,48,49,51],"passages":[{"name":"루앙 서쪽 문","cells":[[3,3]]},{"name":"루앙 가운데 문","cells":[[8,3]]},{"name":"생카트린 요새의 문","cells":[[11,3]]}]},
  'henriIV/bures': {"version":1,"walls":[16,17,19,21,22,68,69,71,73,74],"passages":[{"name":"마을 서쪽 골목","cells":[[5,5]]},{"name":"마을 동쪽 골목","cells":[[7,5]]}]},
  'henriIV/yvetot': {"version":1,"walls":[28,29,31,32,33,35,36,41,49,54,55,57,59,61,62],"passages":[{"name":"진영 서쪽 틈","cells":[[4,4]]},{"name":"진영 가운데 틈","cells":[[6,4]]},{"name":"진영 동쪽 틈","cells":[[8,4]]}]},
  'henriIV/epernay': {"version":1,"walls":[14,15,16,17,18,19,20,27,33,40,46,53,54,55,57,58,59],"passages":[{"name":"에페르네 성문","cells":[[4,4]]}]},
  'henriIV/dreux': {"version":1,"walls":[14,15,16,17,18,19,20,27,33,40,41,43,45,46,66,67,68,70,71,72,74,75,76,79,89,92,93,95,96,97,99,100,101],"passages":[{"name":"회색 탑 서쪽 문","cells":[[3,3]]},{"name":"회색 탑 동쪽 문","cells":[[5,3]]},{"name":"바깥 마을 문","cells":[[7,7]]}]},
  'henriIV/laon': {"version":1,"walls":[15,16,17,18,19,20,21,22,28,35,41,42,44,45,47,48],"passages":[{"name":"랑 서쪽 문","cells":[[4,3]]},{"name":"랑 동쪽 문","cells":[[7,3]]}]},
  'henriIV/lafere': {"version":1,"walls":[15,16,17,18,19,20,21,22,23,27,37,40,50,53,54,55,57,58,59,61,62,63],"passages":[{"name":"라페르 서쪽 둑길 문","cells":[[4,4]]},{"name":"라페르 동쪽 둑길 문","cells":[[8,4]]}]},
  'henriIV/amiens': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,17,25,32,40,47,48,50,51,52,54,55],"passages":[{"name":"아미앵 서쪽 문","cells":[[4,3]]},{"name":"아미앵 동쪽 문","cells":[[8,3]]}]},
  'henriIV/charbonnieres': {"version":1,"walls":[5,6,7,16,17,21,22,29,35,42,43,45,47,48],"passages":[{"name":"바위 성 왼쪽 문","cells":[[5,3]]},{"name":"바위 성 오른쪽 문","cells":[[7,3]]}]},
  'seleukos/susa': {"version":1,"walls":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,25,26,30,34,38,39,51,52,53,54,55,57,58,59,61,62,63,64],"passages":[{"name":"성채 서쪽 문","cells":[[4,4]]},{"name":"성채 동쪽 문","cells":[[8,4]]}]},
  'seleukos/erythrai': {"version":1,"walls":[30,31,32,33,35,36,37,38,44,52,58,66,72,73,74,75,77,78,79,80],"passages":[{"name":"산 쪽 문","cells":[[6,2]]},{"name":"바다 쪽 문","cells":[[6,5]]}]},
  'seleukos/kyreneia': {"version":1,"walls":[29,30,31,33,34,35,42,48,55,61,68,69,70,72,73,74],"passages":[{"name":"산 쪽 문","cells":[[6,2]]},{"name":"바다 쪽 문","cells":[[6,5]]}]},
  'seleukos/kition': {"version":1,"walls":[29,30,31,33,34,35,42,48,55,61,68,69,71,73,74],"passages":[{"name":"항구 문","cells":[[6,2]]},{"name":"서쪽 성문","cells":[[5,5]]},{"name":"동쪽 성문","cells":[[7,5]]}]},
  'seleukos/lemnos': {"version":1,"walls":[30,31,32,34,35,37,38,39,44,53,58,67,72,73,74,76,77,79,80,81],"passages":[{"name":"뒤쪽 서문","cells":[[5,2]]},{"name":"뒤쪽 동문","cells":[[8,2]]},{"name":"앞쪽 서문","cells":[[5,5]]},{"name":"앞쪽 동문","cells":[[8,5]]}]},
  'seleukos/babylon': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,15,23,28,31,33,36,41,49,54,55,56,57,59,60,61,62],"passages":[{"name":"강 쪽 문","cells":[[6,2]]},{"name":"성채 앞문","cells":[[6,4]]}]},
  'seleukos/baktria': {"version":1,"walls":[3,4,5,6,7,8,9,10,17,24,31,38,45,46,47,49,50,51,52],"passages":[{"name":"바위 성문","cells":[[6,3]]}]},
  'seleukos/sardeis': {"version":1,"walls":[2,3,4,5,6,7,8,9,10,15,23,28,31,32,33,36,41,49,54,55,56,58,59,60,61,62],"passages":[{"name":"성채의 문","cells":[[5,4]]}]},
  'trinring/yanqi': {"version":1,"walls":[56,57,58,59,61,62,63,64,66,67,68,69],"passages":[{"name":"성문","cells":[[4,4]]},{"name":"둘째 성문","cells":[[9,4]]}]},
  'trinring/lintao': {"version":1,"walls":[42,43,44,45,46,48,49,51,52,53,54,55],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[8,3]]}]},
  'murongke/jicheng': {"version":1,"walls":[112,113,114,115,116,118,119,121,122,123,124,125],"passages":[{"name":"서문","cells":[[5,8]]},{"name":"동문","cells":[[8,8]]}]},
  'murongke/nansu': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'murongke/ji': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"동문","cells":[[10,3]]}]},
  'murongke/zhongshan': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[9,3]]}]},
  'murongke/lukou': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"동문","cells":[[10,3]]}]},
  'murongke/guanggu': {"version":1,"walls":[30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서문","cells":[[4,2]]},{"name":"동문","cells":[[10,2]]}]},
  'murongke/yewang': {"version":1,"walls":[15,16,17,18,19,20,22,24,25,26,27,28,29,109,115],"passages":[{"name":"남문","cells":[[6,1]]},{"name":"작은 문","cells":[[8,1]]}]},
  'murongke/jinyong': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[9,3]]}]},
  'ghorid/gardez': {"version":1,"walls":[46,47,48,49,50,52,53,54,55,56,58],"passages":[{"name":"산문","cells":[[6,3]]},{"name":"작은 문","cells":[[12,3]]}]},
  'ghorid/multan': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[9,3]]}]},
  'ghorid/uch': {"version":1,"walls":[45,46,47,48,49,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[10,3]]}]},
  'ghorid/peshawar': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"동문","cells":[[10,3]]}]},
  'ghorid/debal': {"version":1,"walls":[45,46,47,48,49,51,52,53,54,55,57,58,59],"passages":[{"name":"육지 문","cells":[[5,3]]},{"name":"부두 문","cells":[[11,3]]}]},
  'ghorid/khusrau': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[9,3]]}]},
  'ghorid/tabarhinda': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"동문","cells":[[10,3]]}]},
  'ghorid/thangir': {"version":1,"walls":[46,47,48,49,50,52,53,55,56,57,58],"passages":[{"name":"큰 문","cells":[[6,3]]},{"name":"작은 문","cells":[[9,3]]}]},
  'ghorid/shadyakh': {"version":1,"walls":[45,46,47,48,50,51,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"무너진 곳","cells":[[7,3]]},{"name":"동문","cells":[[10,3]]}]},
  'ghorid/quhistan': {"version":1,"walls":[46,47,48,49,51,52,53,54,56,57,58],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[10,3]]}]},
  'ghorid/karasu': {"version":1,"walls":[15,16,17,18,20,21,22,23,24,26,27,28,29],"passages":[{"name":"서문","cells":[[4,1]]},{"name":"동문","cells":[[10,1]]}]},
  'ghorid/andkhud': {"version":1,"walls":[135,136,137,138,140,141,142,143,144,146,147,148,149],"passages":[{"name":"서문","cells":[[4,9]]},{"name":"동문","cells":[[10,9]]}]},
  'ghorid/jud': {"version":1,"walls":[46,47,48,49,51,52,53,55,56,57,58],"passages":[{"name":"서문","cells":[[5,3]]},{"name":"동문","cells":[[9,3]]}]},
  'sonniali/barkana': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서문","cells":[[4,3]]},{"name":"동문","cells":[[10,3]]}]},
  'sonniali/jenne': {"version":1,"walls":[30,31,32,33,35,36,38,39,41,42,43,44],"passages":[{"name":"서문","cells":[[4,2]]},{"name":"큰 문","cells":[[7,2]]},{"name":"동문","cells":[[10,2]]}]},
  'sonniali/djondjo': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"낮은 문","cells":[[5,3]]},{"name":"시장 문","cells":[[9,3]]}]},
  'sonniali/silla': {"version":1,"walls":[45,46,47,48,50,51,52,53,55,56,57,58,59],"passages":[{"name":"윗문","cells":[[4,3]]},{"name":"나루 문","cells":[[9,3]]}]},
  'svyatoslav/sarkel': {"version":1,"walls":[30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'svyatoslav/pereyaslavets': {"version":1,"walls":[30,31,32,33,34,36,37,38,40,41,42,43,44],"passages":[{"name":"강 쪽 문","cells":[[5,2]]},{"name":"시장 문","cells":[[9,2]]}]},
  'svyatoslav/philippopolis': {"version":1,"walls":[30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"아랫문","cells":[[4,2]]},{"name":"언덕 문","cells":[[10,2]]}]},
  'svyatoslav/riders': {"version":1,"walls":[135,136,137,138,139,141,142,143,145,146,147,148,149],"passages":[{"name":"서쪽 문","cells":[[5,9]]},{"name":"동쪽 문","cells":[[9,9]]}]},
  'svyatoslav/engines': {"version":1,"walls":[135,136,137,138,140,141,142,143,144,146,147,148,149],"passages":[{"name":"서쪽 문","cells":[[4,9]]},{"name":"동쪽 문","cells":[[10,9]]}]},
  'charlesbold/poucques': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"왼쪽 탑의 틈","cells":[[5,3]]},{"name":"오른쪽 탑의 틈","cells":[[9,3]]}]},
  'charlesbold/dinant': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,55,57,58,59],"passages":[{"name":"강 쪽 문","cells":[[4,3]]},{"name":"바위 쪽 문","cells":[[11,3]]}]},
  'charlesbold/liegeStorm': {"version":1,"walls":[32,35,39,42,75,76,77,78,80,81,82,83,84,86,87,88,89],"passages":[{"name":"서쪽의 무너진 문","cells":[[4,5]]},{"name":"동쪽의 무너진 문","cells":[[10,5]]}]},
  'charlesbold/amiens': {"version":1,"walls":[2,12,45,46,47,48,50,51,52,53,54,55,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[11,3]]}]},
  'charlesbold/beauvais': {"version":1,"walls":[3,11,45,46,47,49,50,51,52,53,54,55,57,58,59],"passages":[{"name":"브렐 문","cells":[[3,3]]},{"name":"리마송 문","cells":[[11,3]]}]},
  'charlesbold/nijmegen': {"version":1,"walls":[34,40,60,61,62,63,64,66,67,68,70,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[5,4]]},{"name":"언덕 문","cells":[[9,4]]}]},
  'charlesbold/neussStorm': {"version":1,"walls":[3,11,45,46,47,48,49,50,54,55,56,57,58,59],"passages":[{"name":"성벽 틈의 왼쪽","cells":[[6,3]]},{"name":"성벽 틈의 가운데","cells":[[7,3]]},{"name":"성벽 틈의 오른쪽","cells":[[8,3]]}]},
  'charlesbold/charmes': {"version":1,"walls":[19,25,45,46,47,48,49,51,52,53,54,56,57,58,59],"passages":[{"name":"강 쪽 문","cells":[[5,3]]},{"name":"들 쪽 문","cells":[[10,3]]}]},
  'charlesbold/nancy1': {"version":1,"walls":[3,7,11,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"크라프 문","cells":[[4,3]]},{"name":"생니콜라 문","cells":[[10,3]]}]},
  'charlesbold/grandsonCastle': {"version":1,"walls":[19,25,60,61,62,63,64,66,67,68,70,71,72,73,74],"passages":[{"name":"호수 쪽 문","cells":[[5,4]]},{"name":"산 쪽 문","cells":[[9,4]]}]},
  'charlesbold/moratStorm': {"version":1,"walls":[34,40,60,61,62,63,64,65,69,70,71,72,73,74],"passages":[{"name":"무너진 틈의 왼쪽","cells":[[6,4]]},{"name":"무너진 틈의 가운데","cells":[[7,4]]},{"name":"무너진 틈의 오른쪽","cells":[[8,4]]}]},
  'charlesbold/nancy2': {"version":1,"walls":[3,7,11,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"크라프 문","cells":[[4,3]]},{"name":"생니콜라 문","cells":[[10,3]]}]},
  'jagiello/vilnius': {"version":1,"walls":[105,106,107,108,110,111,113,114,116,117,118,119],"passages":[{"name":"서쪽 문","cells":[[4,7]]},{"name":"가운데 문","cells":[[7,7]]},{"name":"동쪽 문","cells":[[10,7]]}]},
  'jagiello/trakai83': {"version":1,"walls":[35,39,62,63,64,65,69,70,71,72],"passages":[{"name":"무너진 틈의 왼쪽","cells":[[6,4]]},{"name":"무너진 틈의 가운데","cells":[[7,4]]},{"name":"무너진 틈의 오른쪽","cells":[[8,4]]}]},
  'jagiello/marienwerder': {"version":1,"walls":[35,37,39,63,64,65,67,69,70,71],"passages":[{"name":"섬의 왼쪽 문","cells":[[6,4]]},{"name":"섬의 오른쪽 문","cells":[[8,4]]}]},
  'jagiello/brest': {"version":1,"walls":[2,12,45,46,47,48,50,51,52,53,54,55,57,58,59],"passages":[{"name":"강 쪽 문","cells":[[4,3]]},{"name":"들 쪽 문","cells":[[11,3]]}]},
  'jagiello/grodno': {"version":1,"walls":[19,25,60,61,62,63,65,66,69,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[4,4]]},{"name":"언덕 문의 왼쪽","cells":[[7,4]]},{"name":"언덕 문의 오른쪽","cells":[[8,4]]},{"name":"강 쪽 문","cells":[[10,4]]}]},
  'jagiello/wielun': {"version":1,"walls":[18,19,20,21,23,24,25,26,49,55,75,76,77,78,79,81,82,83,85,86,87,88,89],"passages":[{"name":"크라쿠프 문","cells":[[5,5]]},{"name":"칼리시 문","cells":[[9,5]]}]},
  'jagiello/opole': {"version":1,"walls":[35,39,75,76,77,78,80,81,83,84,86,87,88,89],"passages":[{"name":"오데르강 문","cells":[[4,5]]},{"name":"가운데 문","cells":[[7,5]]},{"name":"동쪽 문","cells":[[10,5]]}]},
  'jagiello/bydgoszcz': {"version":1,"walls":[2,12,45,46,47,48,49,51,52,54,55,56,57,58,59],"passages":[{"name":"물레방아 문","cells":[[5,3]]},{"name":"강 쪽 문","cells":[[8,3]]}]},
  'jagiello/dabrowno': {"version":1,"walls":[20,24,60,61,62,63,65,66,68,69,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[4,4]]},{"name":"가운데 문","cells":[[7,4]]},{"name":"호수 쪽 문","cells":[[10,4]]}]},
  'jagiello/malbork': {"version":1,"walls":[3,7,11,46,47,48,49,51,52,53,55,56,57,58],"passages":[{"name":"강 쪽 문","cells":[[5,3]]},{"name":"들 쪽 문","cells":[[9,3]]}]},
  'jagiello/radzyn': {"version":1,"walls":[3,11,45,46,47,48,49,50,52,54,55,56,57,58,59],"passages":[{"name":"문의 왼쪽","cells":[[6,3]]},{"name":"문의 오른쪽","cells":[[8,3]]}]},
  'jagiello/nidzica': {"version":1,"walls":[4,10,35,39,60,61,62,63,65,66,68,69,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[4,4]]},{"name":"가운데 문","cells":[[7,4]]},{"name":"동쪽 문","cells":[[10,4]]}]},
  'jagiello/heilsberg': {"version":1,"walls":[2,7,12,45,46,47,48,49,51,52,53,54,55,57,58,59],"passages":[{"name":"다리 문","cells":[[5,3]]},{"name":"주교의 문","cells":[[11,3]]}]},
  'jagiello/holland': {"version":1,"walls":[3,11,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"정원 문","cells":[[4,3]]},{"name":"언덕 문","cells":[[10,3]]}]},
  'jagiello/bischofswerder': {"version":1,"walls":[34,40,60,61,62,63,64,66,67,68,70,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[5,4]]},{"name":"동쪽 문","cells":[[9,4]]}]},
  'jagiello/brodnica': {"version":1,"walls":[3,11,45,46,47,49,50,51,52,53,54,55,57,58,59],"passages":[{"name":"강 쪽 문","cells":[[3,3]]},{"name":"들 쪽 문","cells":[[11,3]]}]},
  'jagiello/golub': {"version":1,"walls":[3,5,7,9,11,52,75,76,77,78,80,81,82,83,84,86,87,88,89],"passages":[{"name":"아랫도시 문","cells":[[4,5]]},{"name":"강가 문","cells":[[10,5]]}]},
  'jagiello/kowalewo': {"version":1,"walls":[4,10,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jagiello/lutsk': {"version":1,"walls":[4,10,46,47,48,49,51,52,53,55,56,57,58],"passages":[{"name":"다리 문","cells":[[5,3]]},{"name":"언덕 문","cells":[[9,3]]}]},
  'askia/donogha': {"version":1,"walls":[1,13,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'askia/zalen': {"version":1,"walls":[1,6,8,13,45,46,47,48,50,51,52,54,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"가운데 문","cells":[[8,3]]}]},
  'askia/kilanbut': {"version":1,"walls":[0,6,8,14,45,46,47,48,49,51,52,53,54,55,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[11,3]]}]},
  'askia/katsina': {"version":1,"walls":[2,6,8,12,45,46,47,48,49,50,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'askia/agadez': {"version":1,"walls":[3,11,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"소금 문","cells":[[5,3]]},{"name":"우물 문","cells":[[9,3]]}]},
  'jaume/lizana': {"version":1,"walls":[1,13,45,46,47,48,49,53,54,55,56,57,58,59],"passages":[{"name":"무너진 곳","cells":[[6,3]]}]},
  'jaume/albarracin': {"version":1,"walls":[46,47,48,49,51,52,53,55,56,57,58],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'jaume/albelda': {"version":1,"walls":[1,13,45,46,47,48,49,50,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/linyola': {"version":1,"walls":[0,4,10,14,45,46,47,48,51,52,53,54,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/balaguer': {"version":1,"walls":[2,6,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/mallorca': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,52,53,54,57,58,59],"passages":[{"name":"무너진 곳","cells":[[5,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/burriana': {"version":1,"walls":[1,5,9,13,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/moncada': {"version":1,"walls":[20,21,22,23,24,48,49,50,51,53,54,55,56],"passages":[{"name":"울타리 문","cells":[[7,3]]}]},
  'jaume/museros': {"version":1,"walls":[19,20,21,22,23,24,25,49,50,51,53,54,55],"passages":[{"name":"탑 문","cells":[[7,3]]}]},
  'jaume/boatella': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,50,52,53,54,56,57,58,59,94,95,96,98,99,100],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"보아테야 문","cells":[[10,3]]}]},
  'jaume/xativa': {"version":1,"walls":[46,47,48,49,51,52,53,55,56,57,58],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'jaume/biar': {"version":1,"walls":[45,46,47,48,50,51,52,53,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'jaume/alcala': {"version":1,"walls":[46,47,48,50,51,52,53,54,56,57,58],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'jaume/murcia': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,54,55,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[11,3]]}]},
  'jaume/brigola': {"version":1,"walls":[1,13,45,46,47,48,49,50,51,53,54,55,56,57,58,59],"passages":[{"name":"가운데 문","cells":[[7,3]]}]},
  'jaume/calabuig': {"version":1,"walls":[1,13,45,46,47,48,49,51,52,53,54,55,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[11,3]]}]},
  'davit/zeda': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'davit/gishi': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'davit/lore': {"version":1,"walls":[0,6,8,14,45,46,47,48,49,50,52,54,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"동쪽 문","cells":[[8,3]]}]},
  'davit/agarani': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'davit/qabala': {"version":1,"walls":[0,4,10,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'davit/tbilisi': {"version":1,"walls":[0,4,10,14,36,37,38,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'davit/gulistan': {"version":1,"walls":[3,11,45,46,47,48,49,50,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'davit/dmanisi': {"version":1,"walls":[0,6,8,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'davit/gagi': {"version":1,"walls":[3,11,45,46,47,49,50,51,52,53,54,55,57,58,59],"passages":[{"name":"서쪽 문","cells":[[3,3]]},{"name":"동쪽 문","cells":[[11,3]]}]},
  'davit/bigrit': {"version":1,"walls":[3,11,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'alooma/yamta': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'alooma/amsaka': {"version":1,"walls":[0,5,9,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'alooma/majia': {"version":1,"walls":[45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'alooma/mawa': {"version":1,"walls":[0,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'alooma/agham': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'alooma/bani': {"version":1,"walls":[0,14,19,25,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'alooma/ngajim': {"version":1,"walls":[0,3,11,14,35,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'alooma/aghafi': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'kaloyan/constantia': {"version":1,"walls":[45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'kaloyan/varna': {"version":1,"walls":[0,5,9,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'kaloyan/serres': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'kaloyan/philippopolis': {"version":1,"walls":[0,5,9,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'kaloyan/apros': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'kaloyan/herakleia': {"version":1,"walls":[15,20,24,29,60,61,62,63,65,66,67,68,69,71,72,73,74],"passages":[{"name":"서쪽 문","cells":[[4,4]]},{"name":"동쪽 문","cells":[[10,4]]}]},
  'kaloyan/didymo': {"version":1,"walls":[4,10,30,44,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'kaloyan/breach': {"version":1,"walls":[4,10,30,44,45,46,50,51,52,53,54,56,58,59],"passages":[{"name":"무너진 벽","cells":[[3,3]]},{"name":"동쪽 틈","cells":[[10,3]]},{"name":"작은 문","cells":[[12,3]]}]},
  'kaloyan/engines': {"version":1,"walls":[0,5,9,14,45,46,47,50,51,52,53,54,57,58,59],"passages":[{"name":"서쪽 틈","cells":[[3,3]]},{"name":"동쪽 틈","cells":[[11,3]]}]},
  'afonso/seia': {"version":1,"walls":[5,9,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/allariz': {"version":1,"walls":[21,23,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/tui': {"version":1,"walls":[0,5,9,14,32,42,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/trancoso': {"version":1,"walls":[4,10,45,46,47,50,51,53,54,57,58,59],"passages":[{"name":"서쪽 틈","cells":[[3,3]]},{"name":"가운데 틈","cells":[[7,3]]},{"name":"동쪽 틈","cells":[[10,3]]}]},
  'afonso/vineyard': {"version":1,"walls":[0,4,10,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/santarem': {"version":1,"walls":[0,5,9,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/lisboa': {"version":1,"walls":[0,5,9,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/alcacer': {"version":1,"walls":[0,4,10,14,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'afonso/moura': {"version":1,"walls":[0,4,10,14,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'afonso/badajoz': {"version":1,"walls":[0,4,10,14,15,29,30,44,45,59,60,74,75,89,90,104,105,119,120,121,122,123,124,125,126,127,129,130,131,132,133,134],"passages":[{"name":"성문","cells":[[8,8]]}]},
  'ranjit/miani': {"version":1,"walls":[32,36,38,42,47,48,49,51,52,53,55,56,57],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'ranjit/lahore': {"version":1,"walls":[5,7,9,20,21,22,23,24,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/akalgarh': {"version":1,"walls":[6,8,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/gujrat': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ranjit/chiniot': {"version":1,"walls":[5,9,20,24,35,36,37,39],"passages":[{"name":"성문","cells":[[8,2]]}]},
  'ranjit/kasur': {"version":1,"walls":[5,9,20,24,35,36,38,39],"passages":[{"name":"성문","cells":[[7,2]]}]},
  'ranjit/amritsar': {"version":1,"walls":[0,5,7,9,14,20,24,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/jhang': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ranjit/kasurfort': {"version":1,"walls":[0,5,7,9,14,20,24,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/naraingarh': {"version":1,"walls":[20,22,24,35,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/kangra': {"version":1,"walls":[5,9,20,24,35,36,38,39],"passages":[{"name":"성문","cells":[[7,2]]}]},
  'ranjit/sahiwal': {"version":1,"walls":[0,4,10,14,30,31,32,33,34,36,37,38,40,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[5,2]]},{"name":"동쪽 문","cells":[[9,2]]}]},
  'ranjit/multan': {"version":1,"walls":[0,4,10,14,15,29,30,44,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ranjit/daska': {"version":1,"walls":[0,5,7,9,14,15,20,21,22,23,24,29,30,44,45,46,47,48,49,51,52,53,55,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[5,3]]},{"name":"동쪽 문","cells":[[9,3]]}]},
  'ranjit/mankera': {"version":1,"walls":[18,20,24,26,33,41,48,49,50,52,54,55,56],"passages":[{"name":"서쪽 문","cells":[[6,3]]},{"name":"동쪽 문","cells":[[8,3]]}]},
  'bela/bodon': {"version":1,"walls":[5,9,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'bela/halics': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'bela/luck': {"version":1,"walls":[4,10,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'bela/jaroslav': {"version":1,"walls":[4,10,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'bela/sopron': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'bela/krislo': {"version":1,"walls":[5,9,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'bela/pettau': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'bela/olmutz': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'bela/vidin': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/nerodim': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/axios': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/ser': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/serres': {"version":1,"walls":[0,4,10,14,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'dusan/janina': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/novi': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'dusan/edessa': {"version":1,"walls":[4,10,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/lahore': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ahmadshah/manupur': {"version":1,"walls":[105,106,107,108,110,111,112,113,114,116,117,118,119,154,160],"passages":[{"name":"서쪽 문","cells":[[4,7]]},{"name":"동쪽 문","cells":[[10,7]]}]},
  'ahmadshah/herat': {"version":1,"walls":[0,4,7,10,14,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/nisha': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ahmadshah/cannon': {"version":1,"walls":[0,4,10,14,35,36,37,38,39,45,46,47,48,50,51,52,53,54,56,57,58,59],"passages":[{"name":"서쪽 문","cells":[[4,3]]},{"name":"동쪽 문","cells":[[10,3]]}]},
  'ahmadshah/ballabh': {"version":1,"walls":[0,4,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ahmadshah/kalat': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ahmadshah/mashhad': {"version":1,"walls":[0,4,7,10,14,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/brux': {"version":1,"walls":[15,16,17,18,20,21,22,23,24,26,27,28,29],"passages":[{"name":"서쪽 문","cells":[[4,1]]},{"name":"동쪽 문","cells":[[10,1]]}]},
  'ottokar/rudau': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/muhldorf': {"version":1,"walls":[90,91,92,93,95,96,97,98,99,101,102,103,104],"passages":[{"name":"서쪽 문","cells":[[4,6]]},{"name":"동쪽 문","cells":[[10,6]]}]},
  'ottokar/stauf': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/laibach': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/pressb': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/sopron': {"version":1,"walls":[4,10,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'ottokar/drosen': {"version":1,"walls":[5,9,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"서쪽 문","cells":[[4,2]]},{"name":"동쪽 문","cells":[[10,2]]}]},
  'eupator/laodi': {"version":1,"walls":[30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[10,2]]}]},
  'eupator/strato': {"version":1,"walls":[22,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[10,2]]}]},
  'eupator/rhodos': {"version":1,"walls":[2,12,17,18,19,20,22,24,25,26,27],"passages":[{"name":"왼쪽 문","cells":[[6,1]]},{"name":"오른쪽 문","cells":[[8,1]]}]},
  'eupator/patara': {"version":1,"walls":[16,17,18,19,21,22,23,25,26,27],"passages":[{"name":"왼쪽 문","cells":[[5,1]]},{"name":"오른쪽 문","cells":[[9,1]]}]},
  'eupator/pitane': {"version":1,"walls":[75,76,77,78,80,81,82,83,84,86,87,88,89],"passages":[{"name":"왼쪽 문","cells":[[4,5]]},{"name":"오른쪽 문","cells":[[10,5]]}]},
  'eupator/chalke': {"version":1,"walls":[15,16,17,18,20,21,22,23,24,26,27,28,29],"passages":[{"name":"왼쪽 문","cells":[[4,1]]},{"name":"오른쪽 문","cells":[[10,1]]}]},
  'eupator/perin': {"version":1,"walls":[5,7,9,34,40,49,50,52,54,55],"passages":[{"name":"왼쪽 문","cells":[[6,3]]},{"name":"오른쪽 문","cells":[[8,3]]}]},
  'mumin/bahira': {"version":1,"walls":[1,5,7,11,26,27,28,29,31,32,33,35,36,37,38],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[8,2]]}]},
  'mumin/tasha': {"version":1,"walls":[6,8,31,32,33,34,36,37,38,40,41,42,43],"passages":[{"name":"왼쪽 문","cells":[[5,2]]},{"name":"오른쪽 문","cells":[[9,2]]}]},
  'mumin/sebta': {"version":1,"walls":[5,9,18,26,33,34,36,37,38,40,41],"passages":[{"name":"왼쪽 문","cells":[[5,2]]},{"name":"오른쪽 문","cells":[[9,2]]}]},
  'mumin/muluya': {"version":1,"walls":[1,5,9,13,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[10,2]]}]},
  'mumin/fas': {"version":1,"walls":[0,1,2,3,4,10,11,12,13,14,15,29,30,44,45,59,60,61,62,63,65,66,67,68,69,71,72,73,74],"passages":[{"name":"왼쪽 문","cells":[[4,4]]},{"name":"오른쪽 문","cells":[[10,4]]}]},
  'mumin/miknasa': {"version":1,"walls":[1,6,8,13,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[10,2]]}]},
  'mumin/sala': {"version":1,"walls":[2,6,8,12,32,33,34,35,37,39,40,41,42],"passages":[{"name":"왼쪽 문","cells":[[6,2]]},{"name":"오른쪽 문","cells":[[8,2]]}]},
  'mumin/marrakush': {"version":1,"walls":[1,5,9,13,30,31,32,33,35,36,37,38,39,41,42,43,44],"passages":[{"name":"왼쪽 문","cells":[[4,2]]},{"name":"오른쪽 문","cells":[[10,2]]}]},
  'mumin/tunis': {"version":1,"walls":[4,10,31,32,33,34,36,37,38,40,41,42,43],"passages":[{"name":"왼쪽 문","cells":[[5,2]]},{"name":"오른쪽 문","cells":[[9,2]]}]},
  'mumin/mahdia': {"version":1,"walls":[48,49,50,52,54,55,56],"passages":[{"name":"왼쪽 문","cells":[[6,3]]},{"name":"오른쪽 문","cells":[[8,3]]}]},
  'theodoric/singidunum': {"version":1,"walls":[14,15,16,17,18,19,20,21,22,27,35,40,48,53,61,66,74,79,80,81,82,83,85,86,87],"passages":[{"name":"싱기두눔의 문","cells":[[6,6]],"guard":"gateTH"}]},
  'theodoric/stobi': {"version":1,"walls":[28,29,30,31,32,33,34,41,47,54,60,67,73,80,81,82,84,85,86],"passages":[{"name":"스토비의 문","cells":[[5,6]],"guard":"centurionTH"}]},
  'theodoric/isonzo': {"version":1,"walls":[28,29,30,31,32,33,34,35,36,41,49,54,62,67,68,69,73,74,75],"passages":[{"name":"강가 진의 왼쪽 입구","cells":[[5,5]]},{"name":"강가 진의 가운데 입구","cells":[[6,5]]},{"name":"강가 진의 오른쪽 입구","cells":[[7,5]]}]},
  'theodoric/pineta': {"version":1,"walls":[80,81,82,83,85,86,87,88,93,101,106,114,119,127,132,133,134,135,137,138,139,140],"passages":[{"name":"소나무 숲 참호의 앞문","cells":[[6,6]]},{"name":"소나무 숲 참호의 뒷문","cells":[[6,10]]}]},
};
