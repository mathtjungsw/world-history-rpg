import { rampart } from './group4-fields.js';

// 둘째 턴에 보여 줄 사건과 전술 효과. 기록에서 전장 수치를 추론하지 않는다.
const tactics={
  ep163Wall:['무너진 성벽에서의 반격',['큼페아누 · 베오그라드 방어','https://dergipark.org.tr/tr/download/article-file/3697222#page=31'],
    '밤새 무너진 방어선을 보수하는 사이 오스만군이 밀고 들어왔다. 후냐디가 기병을 이끌고 반격했다.',
    '돌파를 시도한 적 선봉의 공격력과 방어력이 20%씩 줄어요. 안쪽 두 통로를 지키세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep164Gran:['안개 속 좌익의 구원병',['주리치치 · 외젠의 대튀르크 전쟁','https://hrcak.srce.hr/file/242506#page=12'],
    '새벽 안개에 좌익이 흔들렸다. 바이에른군이 지원에 나서자 외젠은 흩어진 대열을 수습했다.',
    '지원군과 맞닥뜨린 적 선봉이 한 차례 움직이지 못해요. 남은 턴 동안 길목을 지키세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep165Berezina:['다리 서쪽의 지휘권',['히스토리 오브 워 · 베레지나강','https://www.historyofwar.org/articles/battles_berezina.html'],
    '우디노가 부상으로 물러났다. 서쪽 강둑에서 지휘를 넘겨받은 네가 기병의 반격으로 추격군을 밀어냈다.',
    '반격에 휘말린 적 선봉의 병력이 20% 줄어요. 다리 서쪽의 퇴로를 확보하세요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep166x0:['말머리를 돌리는 자리',['『신원사』 권123 · 제베전','https://zh.wikisource.org/wiki/新元史/卷123'],
    '거짓으로 물러난 제베를 뒤쫓느라 금군이 거용관을 나왔다. 추격하던 쪽이 좁은 길에 길게 늘어섰다.',
    '관문을 등진 적 선봉의 공격력과 방어력이 20%씩 줄어요. 선봉대와 지휘대를 모두 노리세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep167x4:['랴드스키 문에 쏟아진 돌',['갈리치아·볼히니아 연대기 · 키이우','https://izbornyk.org.ua/litop/lit23.htm'],
    '공성기가 밤낮으로 성벽을 때렸다. 성벽이 무너진 자리로 키이우 사람들이 몰려와 맞섰다.',
    '성벽 앞 적 선봉의 병력이 20% 줄어요. 무너진 두 곳을 이용해 지휘대와 선봉대를 치세요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]]
};

const approaches={
  ep163Wall:['.cccc...rr..','....c....rrr','....c.....ff','............','....c.......',
    '............','....c....f..','.cccc...fff.','...fffff....'],
  ep164Gran:['ff..rrr..mm.','..ff.rr..ff.','.....rr.....','.....bb.....','...f.rr.....',
    '.....bb.....','..f..rr.....','....rrr..ff.','m..rr.....mm'],
  ep165Berezina:['..rrr....ff.','..rrr..fff..','...rr.......','...bb.......','...rr.......',
    '...bb.......','...rr.......','..rrr..ff...','..rr....fff.'],
  ep166x0:['mmmm..mmmmmm','m....m..m..m','....m.....mm','...........m','.....ff.....',
    '............','mf.....m...m','mm.mmm..mmmm','mmmm..mm.mmm'],
  ep167x4:['...ff..cccc.','....f..c....','..f....c....','............','.......c....',
    '............','....f..c....','...ff..cccc.','..rrr....ff.']
};

const westernCities=new Set(['ep167x0','ep167x2','ep167x3','ep167x4','ep167Moscow','ep167Kolod','ep167Volod','ep167Halych']);
export function seventhGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['hunyadi','savoyE','ney','jebe','batu'].includes(book) || id==='ep163x0')return data;
  const build=book==='jebe'?(/^ep166(Wusha|x0|x1|Second)$/.test(id)?'greatwall':['ep166Naiman','ep166Kipchak','ep166x5'].includes(id)?'yurt':'islam'):'west';
  const region=book==='jebe'&&/^ep166(Zava|x3|Amol|Ardabil|Hamadan|Maragha)$/.test(id)?'arid':undefined;
  data={...data,build,...(region&&{region})};
  if (Object.hasOwn(approaches,id)) data.rows=approaches[id];
  if (!data.siege && westernCities.has(id) && !data.rows.some(r=>r.includes('c')))
    data.rows=data.rows.map((r,y)=>r.slice(0,7)+([3,5].includes(y)?'.':'c')+r.slice(8));
  if (!data.siege && data.rows.some(r=>r.includes('c')))data.siege=rampart(data.rows,id==='ep163Wall'?4:7);
  if(!Object.hasOwn(tactics,id))return data;
  const [title,source,text,detail,effects]=tactics[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
