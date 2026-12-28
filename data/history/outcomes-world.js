// 두 시점의 같은 전투도 주인공이 겪은 결과와 당시 자료의 범위를 따로 적는다.
const mohi = ['원사 권121 수부타이전','https://zh.wikisource.org/wiki/元史/卷121'];
const unam = (name,path) => ['멕시코 국립자치대 · '+name,'https://www.noticonquista.unam.mx/'+path];
const siege = unam('틀라텔롤코 함락','amoxtli/2751/2750');
const sea = ['멕시코 국립인류학역사연구소 · 호수의 포위전','https://www.inah.gob.mx/boletines/libro-reconstruye-el-asedio-naval-a-tenochtitlan-y-la-desaparecida-cultura-lacustre-del-centro-de-mexico'];
const city = ['멕시코 국립인류학역사연구소 · 멕시코의 역사 7장','https://mexicograndezaydiversidad.inah.gob.mx/images/fasciculos/MexicoGrandezaDiversidad_F-07.pdf#page=15'];
const flight = unam('오툼바 전투','sites/default/files/2020-07/cervera_-_otumba_-_final.pdf#page=1');

export const worldOutcomes = {
  'subutai/mohi': [
    '『원사』에 따르면 수부타이가 하류에서 뗏목을 엮는 동안 상류의 몽골군이 먼저 강을 건넜다.',
    '뒤늦게 강을 건넌 수부타이는 철수에 반대했고, 몽골군은 진격을 이어 갔다.',mohi
  ],
  'batu/ep167x5': [
    '바투는 다리를 놓고 싸우다 휘하 장수와 병사들을 잃었지만 몽골군은 강을 건너 헝가리군을 물리쳤다.',
    '『원사』는 바투가 뒤늦게야 하류에서 도하한 수부타이의 공을 인정했다고 전한다.',mohi
  ],
  'cortesC5/ep178x0': [
    '코르테스의 원정대는 센틀라에서 마야군을 물리쳤다.',
    '전투 뒤 원정대에 넘겨진 원주민 여성들 가운데 훗날 통역을 맡는 말린친이 있었다.',unam('센틀라','index.php/lugar/39/859')
  ],
  'cortesC5/ep178x1': [
    '여러 차례 싸운 끝에 틀락스칼라의 지도자들은 코르테스와 협상했다.',
    '그때까지 원정대와 맞서 싸웠던 틀락스칼라 사람들이 이제는 동맹군으로 진격에 참여했다.',unam('틀락스칼라와의 동맹','portada/semanal/1723')
  ],
  'cortesC5/ep178x2': [
    '코르테스는 셈포알라에서 자신을 체포하러 온 나르바에스의 병력을 기습해 그를 붙잡았다.',
    '나르바에스 휘하의 병사들까지 합류하면서 원정대의 규모가 커졌다.',unam('셈포알라 전투','index.php/amoxtli/2028/2028')
  ],
  'cortesC5/ep178x3': [
    '코르테스는 밤중에 도시를 빠져나왔지만 둑길에서 에스파냐군과 원주민 동맹군 모두 큰 피해를 입었다.',
    '남은 병사들은 추격을 받으며 틀락스칼라 쪽으로 향했다.',flight
  ],
  'cortesC5/ep178x4': [
    '퇴각하던 원정대와 동맹군은 오툼바에서 추격군을 뚫고 벗어났다.',
    '살아남은 병사들은 틀락스칼라에 도착해 흩어진 전력을 다시 모을 수 있었다.',flight
  ],
  'cortesC5/ep178x5': [
    '에스파냐군과 원주민 동맹군은 둑길에서 싸우는 한편 얕은 호수에 맞춘 배들을 띄웠다.',
    '도시를 먹여 살리던 카누의 뱃길이 좁아지면서 포위망이 물 위로도 뻗었다.',sea
  ],
  'cortesC5/ep178x6': [
    '1521년 8월 13일, 에스파냐군과 원주민 동맹군의 포위 끝에 테노치티틀란이 함락됐다.',
    '쿠아우테목이 포로가 되면서 멕시카가 수도에서 펼치던 조직적인 저항도 끝났다.',city
  ],
  'cuauhtemoc/ep179x0': [
    '멕시카 수비군은 공격군이 둑길을 따라 나아가려고 수로를 메우면 물러난 틈에 다시 파냈다.',
    '공격군은 어제 건넌 길을 오늘 다시 메우며 전진해야 했다.',siege
  ],
  'cuauhtemoc/ep179x1': [
    '수비군은 공격군이 수로를 제대로 메우지 않고 들어온 틈을 타 반격했다.',
    '둑길과 물길 사이에 갇힌 공격군은 병력을 잃고 뒤로 밀려났다.',siege
  ],
  'cuauhtemoc/ep179x2': [
    '도시 북쪽의 틀라텔롤코가 저항의 마지막 거점이 되었다.',
    '육지의 방어선이 좁아진 가운데 호수 북쪽에서도 포위 함대가 다가왔다.',sea
  ],
  'cuauhtemoc/ep179x3': [
    '주민 대피는 게임의 각색이며 실제로는 에스파냐군의 배가 카누를 따라잡아 쿠아우테목을 붙잡았다.',
    '1521년 8월 13일, 테노치티틀란의 포위전은 이렇게 막을 내렸다.',city
  ]
};
