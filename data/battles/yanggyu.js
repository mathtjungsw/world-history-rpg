import { fight } from './gyeonhwon/kit.js';
import { come } from './army.js';
import { guideBy } from './lines.js';
import { adapted, record } from '../stories/lines.js';

const direct = guideBy('yanggyu');
const bio = '『고려사』 권94 양규전';
const annals = '『고려사절요』 권3 현종 2년 정월';
const foot = 'shieldYG bowYG spearYG healerYG';
const column = foot+' riderYG scoutYG';
const west = [[1,4],[2,6],[1,5],[1,6],[2,3],[0,5]];
const south = [[5,7],[7,7],[6,8],[4,8],[8,8],[5,9]];

// 포로를 상징하는 한 사람과 만나는 칸을 경유지로도 쓴다. 이동을 확정해야 구출과 경유가 동시에 성립한다.
function captive(x,y,words) {
  return {
    id:'villagerYG',x,y,by:'yanggyu',label:'포로 구출',
    text:'붙잡힌 사람들 · 양규가 이 칸에서 행동을 마치면 구출합니다.',
    talk:[adapted(null,words)],
  };
}
function escort(name,person,to,cells,brief) {
  return {
    win:{ reach:cells,to }, pickups:[person],
    route:{ kind:'rescue',label:'구출',unit:'yanggyu',leader:'양규',brief,
      stages:[
        {name,action:'구출',cells:[[person.x,person.y]],hold:0},
        {name:to,action:'호위',cells,hold:0},
      ] },
  };
}

function field(title,map,{source=annals,context,signal,order,turns=[],foe,me=[['yanggyu',2,5]],
  spots=west,choose=column,win=foe[0][0],challenge,...rest}) {
  const data=fight(title,'khitan',map,{
    mine:'goryeo',name:'거란',us:'고려군',theme:'snow',me,foe,win,spots,choose,size:[4,5],
    turns:[[1,[],record(source,null,context),adapted(null,signal),direct(order)],...turns],
    ...rest,
  });
  if (data.route) data.goal='목표: 양규가 '+data.route.stages.map(s=>s.name+' '+s.action).join(' → ')+
    ' · 양규가 퇴각하면 패배 · 도전: 장수 전원 생존';
  // 공통 전장 도구의 bonus는 제한 턴 수다. 구출 도전은 목표 자료를 직접 연결한다.
  if (challenge) data.bonus=[challenge];
  return data;
}

export const heunghwa = field('흥화진의 두 문',`
  ff.........ff
  .......m.....
  ...f.....f...
  ..f........f.
  .............
  ccc.ccccc.ccc
  .............
  ......c......
  ..c.......c..
  .f..........f`,{
  source:bio,me:[['yanggyu',6,7],['jeongseongYG',3,6]],spots:south,
  choose:'suwaYG janghoYG '+foot,win:{hold:5},
  foe:[['siegeYG',6,2,2],['archer',4,2],['archer',8,2],['spear',3,3],['infantry',9,3],
    ['cavalry',1,2],['horsearcher',10,2],['infantry',6,1,0,'guard']],
  context:'거란 임금이 흥화진을 에워쌌다. 양규와 진사 정성, 부사 이수화, 판관 장호가 함께 지켰다.',
  signal:'서문과 동문에서 번갈아 북이 울린다. 활을 나눠 줄 병사가 어느 쪽으로 갈지 망설인다.',
  order:'다섯 턴을 버틴다. 두 문 앞을 방패로 받치고 궁수는 성벽 너머를 쏴라.',
  turns:[[3,[come('infantry-2')],adapted('jeongseongYG','맨 뒤의 깃발도 움직입니다. 문 앞에 설 사람을 바꾸겠습니다!')]],
});

export const gwakju = field('곽주의 밤',`
  mm.........mm
  ....c...c....
  .f.........f.
  ccc.ccccc.ccc
  .............
  ..f.....ff...
  ....f........
  .............
  .............
  m..........mm`,{
  source:bio,me:[['yanggyu',6,7]],spots:south,bonus:8,
  foe:[['watchYG',7,1,3,'guard'],['infantry',3,3],['spear',9,3],['archer',4,2],
    ['archer',8,2],['horsearcher',10,4],['cavalry',2,4],['infantry',6,5]],
  context:'거란군이 곽주를 점령한 뒤 수비대를 남겼다. 양규는 통주에서 군사를 더 모아 밤중에 곽주로 들어갔다.',
  signal:'성 안에 불이 하나씩 꺼진다. 맨 앞의 병사가 칼집이 부딪치지 않게 허리를 손으로 누른다.',
  order:'두 문 중 한 곳으로 들어가 곽주 수비장을 물리쳐라. 집에 불을 놓아서는 안 된다.',
  turns:[[4,[come('watchYG')],adapted('yanggyu','수비장이 움직인다. 살림집을 겨누지 말고 저 깃발을 쳐라.')]],
});

export const murodae = field('무로대의 수레',`
  ff.........mm
  ..ff...f....m
  ........f....
  ...f.........
  .............
  .............
  .....ff...f..
  ......f......
  .......f.....
  mm.........mm`,{
  ...escort('수레 곁 사람들',captive(7,4,'수레를 옆으로 밀었다. 묶인 손을 푼 사람들이 양규의 말 뒤로 모여들었다. 뒤쪽 빈터로 돌아가야 한다.'),
    '서쪽 빈터',[[1,3],[1,4],[1,5]],'양규가 수레 곁에 멈춰 사람들을 구한 다음, 서쪽 출발지 쪽으로 데리고 돌아오세요.'),
  foe:[['ropeYG',8,4,2],['spear',6,3],['spear',6,5],['archer',7,2],['cavalry',10,6],
    ['horsearcher',9,7],['infantry',5,4],['cavalry',10,2,0,'guard']],
  context:'개경을 떠난 거란군이 북쪽으로 향한다. 양규는 무로대에서 포로를 끌고 가는 군대를 덮쳤다.',
  signal:'수레가 기울어 대열 한쪽이 멎었다. 짐더미 사이에서 누군가 두 팔을 높이 쳐들었다.',
  order:'내가 직접 수레 곁 사람들 칸에서 행동을 마쳐 구하겠다. 그 뒤 서쪽 빈터까지 돌아갈 길을 지켜라!',
  turns:[[3,[come('cavalry-2')],adapted('yanggyu','뒤에서 말발굽 소리가 난다. 구한 이들을 우리 대열 안쪽으로 들여라!')]],
});

export const isu = field('이수에서 석령까지',`
  mmm..m....mmm
  ..mm.r.......
  .....r..m....
  .f...B..m....
  .....r.......
  .....B.......
  .....r...m...
  ...f.r.......
  ..mm.r..f...m
  mmmm.r......m`,{
  pickups:[captive(4,4,'물가의 사람들이 고려군의 손을 잡고 비탈을 기어올랐다. 석령 쪽에서 다시 활이 날아왔다.')],
  foe:[['ridgeYG',10,4,3,'guard'],['spear',6,3],['infantry',6,5],['cavalry',7,6],
    ['archer',7,3],['horsearcher',9,2],['infantry',4,5],['spear',9,5]],
  context:'무로대에서 싸운 다음 날, 양규는 이수에서 거란군과 다시 맞붙어 석령까지 뒤쫓았다.',
  signal:'물가에 남은 이들이 손을 흔든다. 물 건너편 고개로 후위대의 말들이 올라간다.',
  order:'석령 후위장을 물리쳐라. 물가 사람들을 구하려면 내가 그 칸에 멈춰서 행동을 마쳐야 한다.',
  goal:'목표: 석령 후위장 격파 · 양규가 퇴각하면 패배 · 도전: 양규가 물가의 포로 구출',
  challenge:{type:'rescue',pickup:'villagerYG',text:'양규가 물가의 포로 구출'},
  turns:[[3,[],adapted('yanggyu','다리를 건넌 병사부터 흩어진다. 고갯길 입구에서 뒤를 기다려라!')]],
});

export const yeori = field('여리참의 빈 안장',`
  .ff........mm
  ......ff.....
  ....f........
  .......f....c
  ........ff...
  ...f.........
  .............
  .........f...
  ...f..ff.f...
  mm.........mm`,{
  ...escort('말매는 곳의 포로',captive(5,6,'꼬인 고삐를 풀어 부상자를 태웠다. 역참까지 앞장설 사람이 말갈기를 단단히 잡았다.'),
    '북동쪽 역참',[[10,2],[10,3],[11,3]],'양규로 말매는 곳에 멈추고, 구한 사람들을 북동쪽 역참까지 데려가세요.'),
  foe:[['relayYG',8,5,2],['infantry',7,6],['spear',5,5],['cavalry',10,6],['archer',9,3],
    ['horsearcher',7,2],['spear',8,7],['infantry',10,3,1,'guard']],
  context:'이수와 석령에서 싸우고 사흘이 지났다. 양규가 여리참에서 거란군과 다시 맞섰다.',
  signal:'역참 아래 빈터. 병사가 뒤에 따라오던 빈 말을 앞으로 끌어냈다.',
  order:'내가 말매는 곳의 포로 칸에서 행동을 마쳐 사람들을 태운다. 이번엔 북동쪽 역참까지 길을 뚫어라!',
  turns:[[3,[come('infantry-2')],adapted('yanggyu','역참 쪽 병사가 내려온다. 숲 사이 좁은 길에서 엇갈리지 않게 하라.')]],
});

export const aejeon = field('애전의 마지막 화살',`
  mm.........mm
  .........f...
  ..f..........
  ..........f..
  ...f.........
  ........f....
  .f.........f.
  .............
  ......f......
  mm.........mm`,{
  me:[['yanggyu',6,7],['sukheungYG',7,7]],spots:[[5,7],[5,8],[7,8],[4,8],[8,8]],choose:column,
  win:{hold:6},
  foe:[['vanYG',6,4,2],['guardYG',6,0,3,'guard'],['cavalry',3,1,1,'guard'],['cavalry',9,1,1,'guard'],
    ['horsearcher',5,1,0,'guard'],['horsearcher',7,1,0,'guard'],['spear',4,4],['infantry',7,3],['archer',8,4],['cavalry',2,4]],
  context:'정월 임인일, 양규가 애전에서 돌아가는 거란의 선봉을 가로막았다. 이 싸움에는 귀주 별장 김숙흥도 있었다.',
  signal:'김숙흥이 두 마리씩 엮어 놓은 말을 한 마리씩 떼어 길 밖으로 보낸다. 안장마다 사람이 앉았다.',
  order:'선봉의 발을 묶고 여섯 턴 동안 버틴다. 말에 탄 사람들이 저 너머 골짜기를 빠져나갈 때까지다.',
  turns:[[2,[],adapted('sukheungYG','말이 놀라 고삐를 놓치면 제 쪽으로 보내십시오. 뒤에서 받겠습니다.')]],
});
