import { rampart } from './group4-fields.js';

// 문헌에서 확인한 전황과 게임의 턴·대상·수치를 분리한다.
const moments={
  nsDam:['기병이 다가올 때까지',['존스 역 · 나디르 샤의 생애 2절','https://persian.packhum.org/text/014701010/2'],
    '메흐만두스트에서 나디르는 양쪽에 포를 두고 아슈라프의 군대가 총의 사거리 안으로 다가오기를 기다렸다. 일제 사격에 앞줄이 흔들렸다.',
    '적 선봉 기병이 최대 병력의 20%를 잃어요. 이 피해만으로 퇴각하지는 않아요.',
    {type:'hurt',unit:'cavalry-1',rate:.2}],
  eiFalkirk:['창벽 위로 쏟아진 화살',['영국 인명사전 · 에드워드 1세전','https://en.wikisource.org/wiki/Edward_I_%28DNB00%29'],
    '스코틀랜드 창병이 밀집 대형으로 기병의 돌격을 버텼다. 잉글랜드 궁수와 보병이 화살과 돌을 퍼붓자 대열에 틈이 벌어졌다.',
    '적 창병 선봉대의 공격력과 방어력이 20% 줄어요. 창병 선봉대와 지휘대를 모두 제압하세요.',
    {type:'weaken',units:['spear-1'],rate:.8}],
  jzVit:['포도밭을 따라온 지원군',['후스 전쟁사 · 비트코프 전투','https://husitstvi.cz/vojenstvi/bitvy-a-tazeni/i-krizova-vyprava-bitva-na-vitkove-hore-14-07-1420/'],
    '비트코프의 방책이 위험해지자 사제가 앞장서고 도리깨를 든 보병과 사수들이 프라하에서 올라왔다. 반격을 받은 십자군의 대열이 뒤엉켰다.',
    '적 선봉대가 혼란에 빠져 한 차례 쉬어요. 능선을 지키며 부상자를 돌보세요.',
    {type:'confuse',units:['spear-1']}],
  gmDawn:['밤새 아낀 나팔 소리',['살루스티우스 · 유구르타 전쟁기 99장','https://lexundria.com/sal_jug/97-101/r'],
    '마리우스는 보초가 교대할 때도 신호를 내지 못하게 했다. 동틀 무렵 나팔을 일제히 불고 함성을 지르자 갓 잠든 연합군이 우왕좌왕했다.',
    '잠에서 깬 적 기병 선봉대가 한 차례 쉬어요. 그 틈에 지휘대를 노리세요.',
    {type:'confuse',units:['cavalry-1']}]
};

const twoHills=['mm...f..mmmm','.mmm....ffmm','..mm........','...f.....f..','....f.......','.......f....','..mm........','.mm....fff..','mm..fff..mmm'];
const terrain={
  nsDam:['mm.......mmm','m...ff.....m','..f.....f...','....f.......','............','.......f....','.f........f.','..ff...ff...','mm........mm'],
  nsHerNight:['..fff.....ff','....ff.....f','...f....f...','......f.....','............','...f........','.....ff...ff','..ff....ff..','fff...ff..ff'],
  eiFalkirk:['..fff....fff','...rrr..ff..','....rr....f.','...f........','.....f......','............','.....rr...f.','...rrrrr....','..rr...rrfff'],
  eiFleet:['..ssssssssss','...sssssssss','..ssssssssss','.sssssssssss','ssssssssssss','ssssssssssss','.sssssssssss','..ssssssssss','..sssssss...'],
  jzVit:['mmmmmm...mmm','mmm....f..mm','m...ff......','...f....f...','......f.....','........f...','...fff...f..','mm...ff...mm','mmmm....mmmm'],
  gmDusk:twoHills,gmDawn:twoHills,
  gmVine:['fff..ff..fff','..ff..ff...f','....ff....ff','..f.....f...','......f.....','....f....f..','.....f......','..ff..ff....','ff..ff...fff'],
  gmJan:['mmm..ff...mm','m.....rr..mm','..f...rr...m','...f..bb....','......rr....','.....rbb....','......rr....','..mm..rr..ff','.mm...rr.fff']
};

export function seventeenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['nader','edwardI','zizka','marius'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(['nsHerNight','gmDusk'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
