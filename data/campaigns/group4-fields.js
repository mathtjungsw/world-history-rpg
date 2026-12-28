// 현장 지휘가 확인된 싸움의 전술을 게임으로 옮긴다. 배치·턴·수치는 각색이다.
const tactics={
  ep148x1:['양쪽 날개를 펴다',['사기 권81 · 이목 대목','https://zh.wikisource.org/wiki/史記/卷081'],
    '흉노의 선우가 본대를 이끌고 오자 이목은 미리 익혀 둔 진형을 펼쳤다. 좌우 날개가 동시에 움직였다.',
    '두 깃발이 양쪽 날개를 나타내요. 포위에 걸린 적 선봉대는 한 차례 쉬어요.',
    [{type:'flags',side:'zhao',cells:[[4,2],[4,6]]},{type:'confuse',units:['spear-1']}]],
  ep149x2:['말 위의 세 발',['구당서 권83 · 설인귀전','https://zh.wikisource.org/wiki/舊唐書/卷83'],
    '구당서는 설인귀가 활을 세 번 쏘아 세 사람을 쓰러뜨렸다고 전한다. 이 일은 군사들이 부르는 노래에도 남았다.',
    '화살을 맞은 적 선봉대가 최대 병력의 20%를 잃어요. 이 효과만으로 퇴각하지는 않아요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep150Changzhou:['숲에 나눠 둔 두 부대',['명사 권125 · 서달전','https://zh.wikisource.org/wiki/明史/卷125'],
    '서달이 성에서 떨어진 두 곳에 군사를 숨겼다. 직접 맞서 싸우자 물러나는 구원군이 복병에 걸렸다.',
    '매복에 걸린 적 선봉대의 공격력과 방어력이 20%씩 줄어요. 지휘대가 가까이 오기 전에 선봉을 노리세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep151x1:['보루 앞에 모인 군사들',['후쿠이시 향토역사박물관 · 오사카 겨울 전투','https://www.history.museum.city.fukui.fukui.jp/tenji/kaisetsusheets/98.pdf'],
    '오사카성 남쪽을 공격하던 군사들이 수비군의 총격 등을 받아 물러났다. 일부는 돌출된 사나다마루 쪽으로 향했다.',
    '보루의 일제 사격으로 적 창병 한 부대가 최대 병력의 20%를 잃어요. 마지막 한 명은 남아요.',
    [{type:'hurt',unit:'spear-2',rate:.2}]],
  ep152x0:['숲 너머 깃발의 주인',['아이라시 · 시마즈 요시히로와 기자키바루','https://www.city.aira.lg.jp/airaview/hakken/shimazu.html'],
    '아이라시는 요시히로가 여러 곳에 군사를 숨기고 주민들에게 깃발을 들게 해 병력이 많아 보이도록 했다고 소개한다.',
    '주민들이 숲가에 깃발을 세워요. 적 지휘대가 앞으로 나오니 선봉을 상대할 때 거리를 살피세요.',
    [{type:'flags',side:'wa',cells:[[3,1],[4,2],[3,6]]},{type:'order',units:['infantry-1'],ai:'advance'}]]
};

const approaches={
  ep148x1:['m..ff...ff.m','..f..ff...ff','...f....f...','.f........f.','...........f',
    '.f........f.','...f....f...','..f..ff...ff','m..ff...ff.m'],
  ep149x2:['mmm....mmmmm','.mm....f..mm','..ff..mm...f','....m.......','...........f',
    '..f.....ff..','...mm.......','.mmm...f...m','mmm...f..mmm'],
  ep150Changzhou:['..fff.....rr','.ff..fff...r','..f.fff...f.','.f........f.','..........f.',
    'f.........f.','....fff...f.','r..ff..f....','rr..f..ff...'],
  ep152x0:['m..ffff....m','..ff..f..ff.','...ff....ff.','.f..........','.....f......',
    '..ff....f...','...f.f...ff.','.ff...f...f.','ff...fff...m'],
  ep151Echizen:['.ff.dd....ff','....rr...ff.','...f........','....f.......','......f.....',
    'f..........f','..fff.....ff','....m....f..','mm..m..ff...']
};

// 공성은 우측, 수성은 아군이 선 좌측에 성을 둔다. 돌출 보루의 옆면도 통과할 수 없다.
const attacks=new Set(['ep148Fangcheng','ep149Shicheng','ep149Three','ep149x4',
  'ep150Taiping','ep150Ningguo','ep150Luzhou','ep150Gaoyou','ep150Qingyang',
  'ep152Matsu','ep152Yokogawa','ep152Takaharu','ep152Minamata','ep152Kuma','ep152Jinju','ep152Namwon','ep152Fushimi']);
const defensive={
  ep151x1:['m...ff....mm','cc...ff..f..','.cccc.......','........f..f','....c.......',
    '........f...','....c.....ff','ccccc.f.....','m....ff...mm'],
  ep152x3:['.f..c...ff..','....c....f..','....c.......','......f...f.','....c.......',
    '.........f..','....c....ff.','r...c...f..r','ddrrcrrrrddd']
};

export function rampart(rows,x){
  const width=rows[0].length;
  return {version:1,
    walls:rows.flatMap((row,y)=>[...row].flatMap((t,i)=>t==='c'?[y*width+i]:[])),
    passages:[{name:'북문',cells:[[x,3]]},{name:'남문',cells:[[x,5]]}]};
}

export function fourthGroupField(key,data){
  const id=key.split('/')[1];
  if(!data.siege && attacks.has(id))return {...data,siege:rampart(data.rows,7)};
  if(Object.hasOwn(defensive,id)){
    const rows=defensive[id];
    data={...data,rows,siege:rampart(rows,4)};
  } else if(Object.hasOwn(approaches,id)){
    data={...data,rows:approaches[id]};
  }
  if(!Object.hasOwn(tactics,id))return data;
  const [title,source,text,detail,effects]=tactics[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
