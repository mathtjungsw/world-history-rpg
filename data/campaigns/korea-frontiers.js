// 4단계 첫 묶음. 기존 편성으로 시작했던 전투는 field-revision의 priorField로 복원한다.
const ansi = ['우리역사넷 · 안시성전투', 'https://contents.history.go.kr/front/hm/view.do?levelId=hm_014_0020'];
const tang = ['구당서 권109 · 흑치상지전','https://zh.wikisource.org/wiki/舊唐書/卷109'];
const chase = ['신당서 권219 · 발해','https://zh.wikisource.org/wiki/新唐書/卷219'];
const charge = ['선조수정실록 · 충주 전투','https://sillok.history.go.kr/id/knb_12504014_016'];

// 출전 전 대사의 지시를 유지하고, 2턴에 한 번만 발생하도록 같은 국면에 묶는다.
const phases = {
  ep134night:['밧줄이 흔들리는 밤',ansi,
    '당 태종은 성 안의 짐승 울음소리를 듣고 야습에 대비했다. 성을 내려간 고구려군은 기습을 당했다.',
    '당군 궁병 두 부대가 지금 자리에서만 쏴요. 사거리를 살피며 통로를 지켜 남은 턴을 버티세요.',
    [{type:'order',units:['archer-1','archer-2'],ai:'guard'}]],
  ep135Liangjing:['고개마다 번지는 불빛',tang,
    '흑치상지는 병사들에게 나무를 베어 곳곳에 불을 밝히게 했다. 멀리서 보면 지원군이 당도한 듯했다.',
    '불빛에 놀란 적 기병 한 부대가 한 차례 쉬어요. 두 깃발은 불을 밝힌 자리예요.',
    [{type:'confuse',units:['cavalry-1']},{type:'flags',side:'baekje',cells:[[2,2],[3,7]]}]],
  ep136x0:['고개를 넘은 추격군',chase,
    '이해고가 천문령을 넘어 추격했다. 대조영은 고구려와 말갈 병력을 모아 맞섰다.',
    '뒤에 있던 당군 지휘대도 이제 전진해요. 선봉을 상대하면서 뒤쪽 통로를 지키세요.',
    [{type:'order',units:['infantry-1'],ai:'advance'}]],
  ep137x2:['강을 등진 기병',charge,
    '신립은 기병이 달릴 들을 원했지만 진 앞에 논이 많았다. 강을 등진 진형에서는 뒤로 물러서기도 어려웠다.',
    '일본 조총병은 자리를 지키며 사거리 안에 들어온 부대를 쏴요. 강가의 좁은 길에 몰리지 않게 하세요.',
    [{type:'order',units:['musket-1'],ai:'guard'}]],
};

// 아군이 성 안에서 시작한다. 밧줄로 돌아올 때는 북쪽 길이 좁아진다.
function defense(data,night) {
  const rows=[
    'mm.c.....f..','...c......m.','...c...f....','...c........','...c........',
    '...c.......f','...c..f.....','.f.c....f...','mm.c.....mm.',
  ];
  const gates=night ? [3,6] : [3,4,6];
  const walls=rows.flatMap((_,y)=>gates.includes(y)?[]:[3+y*12]);
  const passages=[
    {name:night?'북쪽 밧줄':'정문',breach:true,cells:night?[[3,3]]:[[3,3],[3,4]]},
    {name:night?'남쪽 밧줄':'쪽문',breach:true,cells:[[3,6]]}
  ];
  return {...data,rows,siege:{version:1,walls,passages}};
}

export function frontierField(key,battle) {
  const [,id]=key.split('/');
  let data=battle;
  if (id==='ep134x0'||id==='ep134night'||id==='ep135x0') data=defense(data,id==='ep134night');
  if (id==='ep137x2') {
    // 조선군 배후를 강으로 옮긴다. 칸 수와 공격 위치는 전투 연출용이다.
    const rows=['dr.....f....','dr........f.','d...f.......','d..........f','d...........',
      'd...........','d.......f...','dr........f.','ddrr........'];
    const units=data.units.map(u=>u.id==='archer-1' ?
      {...u,id:'musket-1',officer:'soldierMusket',name:'조총병',x:6,y:4} : u);
    data={...data,rows,units};
  }
  if (Object.hasOwn(phases,id)) {
    const [title,source,text,detail,effects]=phases[id];
    const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects,
      talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
    data={...data,turns};
  }
  return data;
}
