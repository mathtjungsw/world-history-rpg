// 138~142편. 병종과 지형, 두 번째 턴의 작전 효과는 기록을 토대로 한 게임 연출이다.
// 이전 판에서 시작한 전투는 field-revision에 보관한 원래 편성을 쓴다.
const orders = {
  ep138x1:['물길을 아는 사람들',['한국민족문화대백과사전 · 곽재우','https://encykorea.aks.ac.kr/Article/E0004695'],
    '의병은 남강을 건너려는 일본군을 정암진에서 막았다.',
    '여울에 먼저 들어선 적 창병이 한 차례 쉬어요. 물가에 떨어진 선봉대를 노려 보세요.',
    [{type:'confuse',units:['spear-2']}]],
  ep139Seonjin:['수습을 기다리는 해안',['한국민족문화대백과사전 · 사천 조명군총','https://encykorea.aks.ac.kr/Article/E0026032'],
    '사천에서 조명 연합군이 크게 패했다. 이 장면은 그날의 퇴각을 엄호하는 임무다.',
    '조총병이 멈춰 사격하고 적 지휘대가 뒤따라와요. 사선에서 벗어나 남은 턴을 버티세요.',
    [{type:'order',units:['archer-1'],ai:'guard'},{type:'order',units:['infantry-1'],ai:'advance'}]],
  ep140x0:['앞군이 무너진 뒤',['한국민족문화대백과사전 · 부차전투','https://encykorea.aks.ac.kr/Article/E0024571'],
    '유정의 군대를 격파한 후금군이 조선군의 좌영으로 말을 몰았다.',
    '후방의 기병과 궁기병이 전진해요. 궁기병의 사거리를 살피며 좌영을 지키세요.',
    [{type:'order',units:['infantry-1','archer-4'],ai:'advance'}]],
  ep141Xihua:['빈 말이 돌아왔다',['삼국지 권46 · 손파로토역전','https://zh.wikisource.org/wiki/三國志/卷46'],
    '서화에서 손견이 부상해 쓰러졌을 때 말이 혼자 돌아왔다. 병사들이 풀숲을 뒤져 손견을 찾아냈다.',
    '수색대를 표시한 깃발이 떠요. 숲 쪽 적 선봉대가 한 차례 쉬는 동안 부대를 모으세요.',
    [{type:'flags',side:'wu',cells:[[2,2],[3,6]]},{type:'confuse',units:['spear-1']}]],
  ep142x8:['물동이가 오르던 길',['삼국지 권17 · 장합전','https://zh.wikisource.org/wiki/三國志/卷17'],
    '장합은 산에 진을 친 마속군의 물길을 끊고 공격했다.',
    '물길이 끊겨 적 지휘대와 선봉대가 한 차례 쉬어요. 이 틈에 두 부대를 집중 공격하세요.',
    [{type:'confuse',units:['infantry-1','spear-1']}]]
};

export function secondGroupField(key,battle) {
  const [book,id]=key.split('/');
  let data=battle;
  if (id==='ep138x0') data={...data,ship:'kwaeseon'};
  if (book==='giryong'||(book==='gwakjaeu'&&!data.sea)) {
    data={...data,units:data.units.map(u=>u.id==='archer-1'?{...u,officer:'soldierMusket',name:'조총병'}:u)};
  }
  if (book==='eungha') {
    data={...data,units:data.units.map(u=>{
      if (u.side!=='jurchen') return u;
      if (u.officer==='soldierArcher') return {...u,officer:'soldierHorsearcher',name:'궁기병'};
      return {...u,officer:'soldierCavalry',name:['보병','창병'].includes(u.name)?'기병':u.name};
    })};
  }
  if (['ep139OldFort','ep142Yongnu','ep142Song'].includes(id)) {
    // 두 출입구 안쪽에 있는 지휘대에 남북으로 접근한다.
    const walls=data.rows.flatMap((row,y)=>[...row].flatMap((tile,x)=>tile==='c'?[y*row.length+x]:[]));
    data={...data,siege:{version:1,walls,passages:[
      {name:'북문',cells:[[7,3]]},{name:'남문',cells:[[7,5]]}
    ]}};
  }
  if (Object.hasOwn(orders,id)) {
    const [title,source,text,detail,effects]=orders[id];
    const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
      talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
    data={...data,turns};
  }
  return data;
}
