import { rampart } from './group4-fields.js';

// 2턴에 일어나는 변화와 두 갈래 통로는 기록의 전개를 살린 전술 각색이다.
const turns={
  ep115Irye:['함께 성을 향한 부자',['삼국사기 신라본기 · 이례성 공격','https://db.history.go.kr/ancient/level.do?levelId=sg_005r_0040_0450'],
    '무열왕이 태자 법민과 여러 부대를 이끌고 이례성을 공격했다. 두 사람이 각각 어느 곳에 섰는지는 전하지 않는다.',
    '두 문을 동시에 위협하자 적 선봉대가 한 차례 멈춰요. 성 안의 지휘대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep116x5:['병사마다 마른 풀 한 줌',['삼국지 권58 · 육손전','https://zh.wikisource.org/wiki/三國志/卷58'],
    '앞서 한 영채를 쳤다가 돌아선 육손은 이번엔 병사마다 마른 풀 한 줌씩을 들고 가게 했다. 불길이 번지자 각 부대가 함께 공격했다.',
    '불길에 휘말린 적 선봉대의 병력이 20% 줄어요. 숲을 지나 지휘대와 선봉대를 모두 노리세요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep117x7:['비가 그치고 쌓은 흙산',['삼국지 권8 · 공손도전의 공손연 기사','https://zh.wikisource.org/wiki/三國志/卷08'],
    '한 달 넘게 비가 내려 배가 양평성 아래까지 닿았다. 비가 그치자 위군은 흙산과 누대를 쌓고 돌과 쇠뇌 화살을 쏟아부었다.',
    '사격을 받은 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 물가를 돌아 성문을 돌파하세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep118x2:['맨 뒤가 맨 앞이 되는 순간',['폴리비오스 『역사』 1권 75~76장','https://www.yorku.ca/inpar/polybius_one.pdf#page=62'],
    '하밀카르가 코끼리와 기병을 뒤로 빼자 추격대가 몰려왔다. 뒤에 있던 중무장 보병이 방향을 돌려 줄을 맞췄다.',
    '갑자기 보병과 마주친 적 선봉대가 한 차례 멈춰요. 물 위로 드러난 모래톱을 건너 지휘대와 선봉대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]]
};

const terrain={
  ep115Irye:['m..ff..ccccc','mm..f..c...c','..f....c...c','....f......c','.......c...c','...........c','...ff..c...c','m......c...c','mm..f..ccccc'],
  ep115South:['mmmmffmm.mmm','mf...mmc...m','..ff...c..fm','.....f......','m......c...m','....f.......','..ff...c..fm','m..mf..c...m','mmm..mm.mmmm'],
  ep115Wang:['f...dd.ccccc','...dr..c...c','...r...c...c','...........c','...r...c...c','...........c','...r...c...c','.fr....c...c','fdd.ff.ccccc'],
  ep116x5:['mmmm...mmmmm','mm..ffff..mm','m..ff.f..ffm','.f.......f..','...f...ff..f','..f.........','m...f.f...ff','rrr....rrr..','rrrrrrrrrrrr'],
  ep117x7:['...rrrrccccc','.f..rr.c...c','....r..c...c','...........c','..rr...c...c','...........c','..ff.r.c...c','...rrr.c...c','..rrrr.ccccc'],
  // 하구의 모래톱으로 우회한다. 다리와 다리 옆 성읍은 다음 임무다.
  ep118x2:['ff...ddddd..','....drr...ff','...rr......f','............','...rr.......','............','....rr...f..','..f..rd.....','....ddddd...'],
  ep118Bridge:['...rr....m..','..f.rr....ff','.....rr.....','......bb....','...f...r....','.......r....','..f.........','....rr...ff.','m..rr.....m.']
};

export function eleventhGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['gimchunchu','luxun','simayi','hamilcar'].includes(book))return data;
  // 고갯길과 여울에서 증원 부대가 처음부터 산봉우리나 물 위에 놓이지 않게 한다.
  const rows=terrain[id]??data.rows.map((row,y)=>row.replace(/[mr]/g,(mark,x)=>
    data.units.some(u=>u.x===x&&u.y===y)?'.':mark));
  const build=id==='ep115South'?'stockade':book==='hamilcar'?'classic':data.build;
  data={...data,rows,build};
  if(rows.some(row=>row.includes('c'))&&(!data.siege||terrain[id]))data.siege=rampart(rows,7);
  if(!Object.hasOwn(turns,id))return data;
  const [title,source,text,detail,effects]=turns[id];
  return {...data,turns:data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]})};
}
