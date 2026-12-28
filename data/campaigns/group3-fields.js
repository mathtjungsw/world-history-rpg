// 143~147편. 출처는 각 사건의 근거다. 타일과 발생 시점, 병력 변화는 게임 설정이다.
const sg=(vol,name)=>['삼국지 권'+Number(vol)+' · '+name,'https://zh.wikisource.org/wiki/三國志/卷'+vol];
const phases={
  ep143Ruxu:['진을 짓기 전의 선봉',sg('54','여몽전'),
    '여몽은 유수의 보루에 강한 쇠뇌를 배치했다. 조조군 선봉이 진을 갖추기 전에 공격했다.',
    '보루에서 날아온 화살이 적 선봉대에 닿아요. 선봉대가 최대 병력의 20%를 잃지만 이 효과만으로 퇴각하지는 않아요.',
    [{type:'hurt',unit:'spear-1',rate:.2}]],
  ep144Lejia:['한밤의 부교',sg('28','등애전'),
    '등애가 먼저 낙가에 이르러 부교를 놓았다. 문흠이 도착했을 때는 사마사의 군대까지 합류한 뒤였다.',
    '다리 건너편에서 대군을 본 적 선봉대가 한 차례 쉬어요. 깃발 두 개가 선 곳은 아군의 합류를 나타내요.',
    [{type:'flags',side:'wei',cells:[[2,2],[3,5]]},{type:'confuse',units:['spear-1']}]],
  ep145x5:['참호 대신 북소리',sg('09','하후연전'),
    '하후연은 멀리서 온 군사들을 다시 땅 파는 일에 동원하면 지칠 것이라고 보고, 북을 울리며 곧장 진격했다.',
    '급습을 받은 선봉대의 공격력과 방어력이 각각 20% 줄어요. 선봉대와 지휘대 사이로 파고들어 보세요.',
    [{type:'weaken',units:['spear-1'],rate:.8}]],
  ep146x8:['위두에 보인 깃발',sg('17','서황전'),
    '서황은 위두를 공격한다고 소문을 내고 실제로는 사총으로 향했다. 관우가 병력을 이끌고 직접 나왔다.',
    '위쪽에 위두를 겨냥한 깃발이 떠요. 적 궁병 한 부대가 그곳을 경계하고 적 지휘대가 전진해요.',
    [{type:'flags',side:'wei',cells:[[3,2],[4,2]]},{type:'order',units:['archer-2'],ai:'guard'},
      {type:'order',units:['infantry-1'],ai:'advance'}]],
  ep147x6:['돌을 던지던 병사들',['사기 권73 · 백기왕전열전','https://zh.wikisource.org/wiki/史記/卷073'],
    '오래 쉬며 힘을 비축한 병사들이 뛰는 모습을 전해 들은 왕전은 초군이 움직이기를 기다렸다가 추격했다.',
    '이동하던 초군의 뒤쪽 두 부대가 한 차례 쉬어요. 그 틈에 지휘대와 선봉대를 상대하세요.',
    [{type:'confuse',units:['archer-1','archer-2']}]],
};

const forts=new Set(['ep143x5','ep145Daling','ep145Hu','ep145Fuhan','ep146x1',
  'ep146Nanpi','ep146Daling','ep146Xiangyang','ep147Liaoyang','ep147Ji']);

export function thirdGroupField(key,data) {
  const id=key.split('/')[1];
  if (forts.has(id) && !data.siege) {
    // 지도에서 북문과 남문은 한 칸씩 비어 있다. 성 위의 시작 위치를 두지 않는다.
    const walls=data.rows.flatMap((row,y)=>[...row].flatMap((t,x)=>t==='c'?[y*row.length+x]:[]));
    data={...data,siege:{version:1,walls,passages:[
      {name:'북문',cells:[[7,3]]},{name:'남문',cells:[[7,5]]}
    ]}};
  }
  if (id==='ep144Lejia') {
    const rows=['..f.dd...m..','....dd....ff','....rr......','....bb......','...fbb......',
      '....dd......','..f.rr......','....dd...ff.','m...dd....m.'];
    data={...data,rows};
  }
  if (id==='ep143Ruxu') {
    const rows=['...m.dd.....','..f..dd...ff','...ccrr.....','...c........','...c.rr....f',
      '...c........','...ccrr.....','..f..dd..ff.','m....dd...m.'];
    data={...data,rows};
  }
  if (id==='ep145x5') {
    // 장리로 달려온 군대가 산 사이의 좁은 입구에서 한수의 진영으로 곧장 쇄도한다.
    const rows=['mmm....mmmmm','.mmm...f..mm','..fmmm....f.','...f.......f','.........f..',
      'f...m...f...','...mmf....ff','mm.mmm..f..m','mmm..mm..mmm'];
    data={...data,rows};
  }
  if (id==='ep146x8') {
    // 위두 쪽 깃발이 보이는 북쪽과 물가의 사총 쪽으로 갈라지는 두 진입로.
    const rows=['mm..fff.....','..f....f..ff','.....f....c.','...f.......f','.....ff.....',
      'f.......f.c.','...fff......','r....rr...rr','ddrrddddrrdd'];
    data={...data,rows};
  }
  if (id==='ep147x6') {
    // 진영에서 나온 초군을 쫓는다. 숲에 가린 남쪽으로 돌아가거나 중앙을 곧장 가로지른다.
    const rows=['..fff....mmm','..ff..ff...m','...f...f....','..........f.','............',
      'f.......f...','ff..fff.....','...fff...ff.','f......fffff'];
    data={...data,rows};
  }
  if (!Object.hasOwn(phases,id)) return data;
  const [title,source,text,detail,effects]=phases[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
