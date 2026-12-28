import { rampart } from './group4-fields.js';

// 이 다섯 전장의 둘째 턴에만 적용한다. 병력·행동 수치는 모두 전술 각색이다.
const turns={
  ep168x1:['파르완의 북소리',['주바이니 · 세계정복자사 2권 407쪽','https://www.cristoraul.org/ENGLISH/readinghall/Doors-of-Wisdom/HISTORY-OF-THE-MONGOLS/pdf/The-History-Of-The-World-Conqueror-Vol2.pdf#page=51'],
    '말에서 내려 화살을 쏘던 병사들이 북소리를 듣고 일제히 안장에 올랐다. 잘랄 웃딘이 돌격을 명했다.',
    '반격을 맞은 적 선봉의 공격력과 방어력이 20%씩 줄어요. 왼쪽 길로 빠져나가 지휘대도 노리세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep169Lohkot:['고갯길에 쌓인 눈',['튀르키예 이슬람 백과사전 · 마흐무드','https://islamansiklopedisi.org.tr/mahmud-i-gaznevi'],
    '산길에 눈이 내렸다. 성 아래 오래 머문 군대의 걱정은 되돌아갈 길이었다.',
    '눈에 묶인 적 선봉이 한 차례 행동하지 못해요. 후위대가 고개를 지킬 시간을 버세요.',
    [{type:'confuse',units:['spear-1']}]],
  ep170x4:['남쪽으로 떠난 두 통의 편지',['『페슈와 바지 라오 1세』 · 보팔','https://ignca.gov.in/Asi_data/4317.pdf#page=162'],
    '니잠은 아들에게 원군을 청했다. 바지 라오는 동생 치마지 아파에게 남쪽에서 올라올 그 원군을 견제하라고 썼다.',
    '지원을 기다리는 적 선봉의 공격력과 방어력이 20%씩 줄어요. 호수 옆 좁은 길을 지키세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep171x0:['폴릴루르의 탄약 수레',['하산 · 티푸 술탄사 17~18쪽','https://www.rarebooksocietyofindia.org/book_archive/196174216674_10153641676551675.pdf#page=26'],
    '동인도회사군의 탄약이 터지고 행렬이 흐트러졌다. 하산은 랄리의 포격으로 폭발이 일어났다고 서술했다.',
    '폭발에 휘말린 적 선봉의 병력이 20% 줄어요. 다시 모이기 전에 지휘대와 선봉을 노리세요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep172x0:['두 방향에서 다가오는 말발굽',['튀르키예 이슬람 백과사전 · 우준 하산','https://islamansiklopedisi.org.tr/uzun-hasan'],
    '흑양군의 병력이 흩어지고 날이 추워졌다. 하산은 골라 뽑은 군사로 오전에 두 방향에서 진영을 덮쳤다.',
    '양쪽의 기습에 흔들린 적 선봉이 한 차례 행동하지 못해요. 산등성이 뒤의 지휘대를 노리세요.',
    [{type:'confuse',units:['spear-1']}]]
};

const terrain={
  ep168x1:['mmmm....mm..','m..f..m....m','...fm......m','..........f.','...m....f...','.....f......','m..f......mm','m.......f..m','mmm...mmmmmm'],
  ep168x4:['ff...rrcccc.','..f..rrc....','....rr.c....','....bb......','....rr.c....','....bb......','....rr.c....','...rr..cccc.','..rr....f...'],
  ep168x6:['mm...f.cccc.','..mf...c....','....f..c....','.........f..','....f..c....','............','...ff..c....','..f....cccc.','..rrrrrrrrrr'],
  ep169x6:['rrr....cccc.','rr..ff.c....','r..f...c....','............','...ff..c....','............','....f..c....','rrr....cccc.','rrrrrrrrrrrr'],
  ep169Lohkot:['mmmm....mmmm','m....mf...mm','...f....m...','..........f.','....f.......','...m....f...','m..mf....mm.','mm....m..mmm','mmm....mmmmm'],
  ep170x4:['...f..rrrrrr','..ff....rrrr','....f.....rr','...........r','...f.f.....r','.........f.r','.f........rr','m...f...rrrr','mm.....rrrrr'],
  ep171x0:['mm...ff...mm','..m..f...f..','..f........m','............','.........f..','....f.......','..f...m....f','..ff....mm..','m....ff....m'],
  ep172x0:['mmm....mmmm.','m....m..f..m','..ff...m....','............','....mm......','...........f','...f.....ff.','m....m.ff...','mm..mm....mm']
};

export function eighthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['jalal','ghazniM','bajirao','tipu','uzunAq'].includes(book)||id==='ep169x5')return data;
  const india=book==='bajirao'||book==='tipu'||/^ep168(?:Punjab|Balala|Pasrur|Multan|Uch)$/.test(id)
    ||(book==='ghazniM'&&!/^ep169(?:Ispahbud|Taq|Uq|GhurWest|Qusdar)$/.test(id));
  const rows=terrain[id]??data.rows;
  data={...data,rows,build:india?'indic':/^ep168(?:First|Ani|Lori|x4)$/.test(id)?'west':'islam'};
  if(!data.siege && rows.some(row=>row.includes('c')))data.siege=rampart(rows,7);
  // 기존 열전의 병종·진영을 보존하고 전장에서 읽는 장비 이름만 고친다.
  if(['ep172Center','ep172x2'].includes(id)||book==='tipu'&&(id==='ep171x4'||data.sides[1]!=='england')){
    data.units=data.units.map(u=>u.name==='궁병'?{...u,name:'화승총병'}:u.name==='총검 보병'?{...u,name:'창병'}:u);
  }
  if(!Object.hasOwn(turns,id))return data;
  const [title,source,text,detail,effects]=turns[id];
  return {...data,turns:data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]})};
}
