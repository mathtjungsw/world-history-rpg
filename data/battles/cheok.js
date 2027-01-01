import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/cheok-sources.js';

const hero = 'cheok';
const signal = guideBy(hero);
const foot = 'shieldCK bowCK spearCK aidCK';
const column = foot+' riderCK scoutCK';
const riders = 'riderCK scoutCK shieldCK spearCK aidCK bowCK';
const start = {
  west:[[2,5],[1,4],[1,6],[2,3],[2,7]],
  east:[[11,5],[12,4],[12,6],[11,3],[11,7]],
  south:[[7,8],[5,8],[9,8],[6,9],[8,9]],
  north:[[7,2],[5,2],[9,2],[6,1],[8,1]],
};
const stage = (name,action,cells,hold=0)=>({name,action,cells,hold});
const route = (kind,label,brief,...stages)=>({kind,label,unit:hero,leader:'척준경',brief,stages});

// 구출 대상과 첫 경유지가 같은 칸이다. 두 사람을 한 부대로 표시한 정주도 한 번만 처리한다.
function escort(id,name,action,x,y,to,cells,words) {
  return {
    pickups:[{id,x,y,by:hero,label:name+' '+action,text:'척준경이 이 칸에서 행동을 마치세요.',talk:[adapted(null,words)]}],
    route:route('rescue','호위','척준경이 ‘'+name+'’ 칸에서 행동을 마치고 '+to+'까지 일행을 호위하세요.',
      stage(name,action,[[x,y]]),stage(to,'호위',cells)),
  };
}

function field(title,ref,history,view,order,map,foe,options={}) {
  const {from='west',choose=column,ally,opponent,win=foe[0][0],route:mission,...rest}=options;
  const [[x,y],...spots]=start[from];
  const me=[[hero,x,y]];
  if(ally)me.push([ally,...spots.shift()]);
  const last=mission?.stages.at(-1);
  const data=fight(title,opponent?'warlord':'jurchen',map,{
    mine:'goryeo',us:opponent?'척준경 일행':'고려군',name:opponent??'여진',
    me,foe,choose,size:[4,5],spots,
    win:last?{to:last.name,reach:last.cells}:win,
    turns:[[1,[],commentary(sources[ref][0],null,history),adapted(null,view),signal(order)]],
    ...rest,
  });
  if(mission){
    data.route=mission;
    data.goal='목표: 척준경이 '+mission.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 척준경 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  jeongju:field('정주성 밖의 두 사람','life',
    '임간의 군대가 흩어졌다. 척준경은 임간에게 무기와 갑옷을 입힌 말을 청했다. 붙잡혀 가는 고려 병사가 둘이었다.',
    '한 사람은 뒤를 돌아본다. 다른 하나는 땅에 발이 제대로 닿지 않는다.',
    '준민은 활을 들어라. 두 사람을 풀어 왼쪽 성문으로 데려가겠다.',`
    mm....f.......
    m.....f.....ff
    .........f....
    c...ff........
    c..........f..
    c.............
    c..f..........
    c......f.....m
    ..ff........mm
    .......mm.....
    m....mmmm.....`,[
    ['chaseCK',11,5,2],['cavalry',10,3,0,'guard'],['cavalry',10,7,0,'guard'],
    ['infantry',8,4],['spear',7,6],['archer',9,5],['infantry',5,4],
  ],{ally:'junminCK',...escort('pairCK','포로 두 명','구출',7,5,'정주성 문',[[0,4],[0,5],[0,6]],
    '둘이 번갈아 한쪽 어깨에 매달린다. 방패 끈이 손목을 파고든다.')}),

  stone:field('석성에 닿는 마지막 빛','stone',
    '문관의 좌군이 화살과 돌에 막혔다. 해가 기울자 윤관이 척준경에게 이관진과 함께 석성을 치라 명했다.',
    '돌이 날 때마다 방패 밑에서 신발 두 짝이 뒷걸음친다. 한 걸음을 내디뎌 그 틈에 왼발을 끼웠다.',
    '이관진 장군! 두 입구 가운데 빈 곳으로 들어갑시다. 성 안쪽 수비장까지 갑니다!',`
    mmm...cc...mmm
    mm...c..c...mm
    m............m
    cccc.cccc.cccc
    .......f......
    ..ff......f...
    ....m....m....
    m...........mm
    mf..........fm
    .....f........
    mmm........mmm`,[
    ['rockCK',7,1,3,'guard'],['archer',5,2],['archer',9,2],['spear',4,4],
    ['infantry',9,4],['infantry',6,5],['spear',10,6],['infantry',3,6],
  ],{from:'south',choose:foot,ally:'gwanjinCK',theme:'snow',siege:{
    version:1,walls:Array.from({length:14},(_,i)=>42+i).filter(i=>i!==46&&i!==51),
    passages:[{name:'서쪽 바윗길',cells:[[4,3]]},{name:'동쪽 바윗길',cells:[[9,3]]}],
  }}),

  gahan:field('병목 안의 원수','gahan',
    '가한촌 좁은 길 양옆에 복병이 일어났다. 윤관과 오연총 주변에 남은 사람은 겨우 열 남짓이었다. 척준경도 용사 십여 명을 모았다.',
    '가시덤불 사이로 긴 창 하나가 반 바퀴 돌았다. 창 끝에 걸린 고려 군기가 다시 낮아졌다.',
    '저 깃발로 곧장 간다! 원수와 부원수를 모시고 아래 골짜기로 빠지자.',`
    mmmmm..mmmmmmm
    mmfff..ffffmmm
    ..m...f...fffm
    ...f.....f..mm
    ...m..f......m
    .............m
    ....f....ff..m
    ......f....fmm
    mmff.....f..mm
    mmm.f.....mmmm
    mmmm.....mmmmm`,[
    ['brushCK',10,4,3],['infantry',7,4],['infantry',8,6],['spear',6,5],
    ['archer',9,3],['horsearcher',10,7],['cavalry',6,8],['spear',11,5],
  ],{choose:foot+' scoutCK',theme:'snow',...escort('commandCK','두 원수','구출',8,5,'남쪽 골짜기',[[6,9],[7,9],[8,9]],
    '화살을 맞은 오연총이 한 손으로 고삐를 잡는다. 두 원수의 말이 함께 움직이기 시작한다.')}),

  yeong:field('성 위에서 보십시오','yeong',
    '영주성 남쪽에 모인 여진군이 싸움을 걸었다. 윤관과 임언은 성을 지키려 했다. 척준경은 군량이 떨어지고 구원이 끊길까 걱정했다.',
    '문이 활짝 열리기까지 기다릴 수 없어 방패를 옆으로 세우고 틈새로 나왔다.',
    '성에서 내려다볼 때 저 기병대가 한 덩이로 보일 거다. 갈라지는 틈을 타서 기장을 친다!',`
    ...cccccccc...
    .c..........c.
    .c..........c.
    ..ccc....ccc..
    ...f......f...
    ..............
    f....f..f....f
    ff..........ff
    ..f........f..
    ..............
    mm.......mm...`,[
    ['plainCK',7,9,3],['cavalry',5,7],['cavalry',9,7],['horsearcher',3,8],
    ['horsearcher',11,8],['infantry',7,6],['spear',6,8],['spear',8,8],['archer',10,6],
  ],{from:'north',choose:foot+' scoutCK'}),

  road:field('빈 안장','aid',
    '공험성에서 중성대도독부로 향하던 왕자지가 여진 추장 사현의 군대를 만나 말을 잃었다. 척준경이 정예병을 이끌고 길을 되짚어 나갔다.',
    '길을 거슬러 오는 병사마다 말이 다르다. 왕자지의 말이 달아났다는 이야기만 같다.',
    '오른쪽 둔덕에서 내려간다. 사현이 물가를 따라 올라오기 전에 막아라.',`
    f...mmm.......
    .......m....ff
    ..ff....mm....
    .........f....
    ..f...f.......
    ..............
    .......ff.....
    .....r........
    ....rr...f...f
    rrrrr..fff....
    rrr......mm...`,[
    ['sahyeonCK',3,5,3],['horsearcher',4,6],['cavalry',4,4],['spear',5,5],
    ['infantry',6,3],['archer',3,7],['infantry',6,7],['spear',8,4],
  ],{from:'east',choose:riders}),

  gilju:field('야등포에서 길주로','gil',
    '정주로 돌아가 군사를 모은 척준경이 통태진을 거쳤다. 야등포에서 길주로 향하는 길에 여진군과 부딪쳤다.',
    '기다리던 성은 아직 보이지 않는다. 포구에 늘어선 창 너머로 수레 한 대가 지나갔다.',
    '선봉장을 밀어내고 길주 방면으로 길을 내자. 뒤에 오는 병사들도 지나야 한다.',`
    rrrrrrr....m..
    rrrrrr.....mm.
    .rrr....ff..m.
    .......f......
    ....rr........
    ..............
    .......f...ff.
    ...ff....m....
    .mm.....mm..mm
    ........f....m
    f..mm.......mm`,[
    ['inletCK',10,5,4,'guard'],['archer',11,3],['spear',8,5],['spear',9,4],
    ['cavalry',6,6],['archer',9,7],['infantry',6,3],['infantry',8,6],['horsearcher',10,2],
  ],{theme:'fog'}),

  hamyeong:field('두 고을의 물길','ham',
    '예종 3년 8월, 병마판관 왕자지와 척준경이 함주와 영주에서 여진과 맞붙었다. 세가는 두 고을의 전과를 함께 적었다.',
    '얕은 물 한 줄기를 가운데 두고 깃발 두 개가 펄럭인다. 물가의 기병이 왕자지 쪽으로 움직인다.',
    '여울을 건너는 동안 서로 등 뒤를 봐주시오. 도하장이 병력을 합치기 전에 몰아냅시다!',`
    ff....rr...mm.
    ......rrr.....
    ...f...r......
    ......f.......
    .....fr...ff..
    ......rr......
    ...f...rr.....
    ..............
    ....f...r...ff
    .ff....rr.....
    mm....rrr...mm`,[
    ['fordCK',11,5,4],['cavalry',9,3],['cavalry',9,7],['infantry',8,3],
    ['spear',8,7],['horsearcher',11,6],['infantry',5,3],['archer',10,2],['archer',9,8],
  ],{choose:riders,ally:'jajiCK'}),

  saji:field('사지령의 활시위','saji',
    '한 달 뒤 행영병마판관 왕자지와 척준경이 사지령에서 다시 여진을 공격했다. 고갯길의 모양과 양쪽 부대의 위치는 각색했다.',
    '선두의 외침이 양편 봉우리에 부딪쳤다. 한마디가 세 번 들리니 누가 대답했는지 알 수 없다.',
    '소리로 찾지 말고 화살이 날아오는 쪽을 보시오. 궁장을 찾아 고개 위로 밀어붙입시다.',`
    mmmm......mmmm
    mmm...f....mmm
    mm...f..f...mm
    m..f...mm....m
    m....mm....f.m
    m...........mm
    mmf..mf....mmm
    m.....f....fmm
    mm..........mm
    mmm........mmm
    mmmm.....mmmmm`,[
    ['passCK',7,1,4,'guard'],['archer',5,2],['archer',9,3],['infantry',6,3],
    ['spear',4,4],['infantry',8,5],['horsearcher',10,4],['spear',5,5],['cavalry',9,6],
  ],{from:'south',ally:'jajiCK',choose:foot}),

  palace:field('좌액문 앞에서','fire',
    '척준경은 무기를 놓으라는 인종의 뜻을 거슬렀다. 이자겸의 회답도 기다리지 않고 동화문 행랑에 불을 붙였다. 저녁 무렵 이지보와 함께 춘덕문에 이르렀다.',
    '연기에 젖은 눈을 비비자 칼 두 자루가 보였다. 별장 이작과 장군 송행충이 좌액문 앞에 섰다.',
    '좌액문 앞에서 뒷사람을 기다린다. 한 차례 막고 춘덕문으로 물러서라!',`
    cc..ccc..cccc.
    .c..c....c..c.
    ....c....c....
    ...cc....c..c.
    .c......c...c.
    ..............
    .c...c..c.....
    .c...c......c.
    ...ccc....ccc.
    .........c....
    ccc..cccccc...`,[
    ['jakCK',10,5,5],['infantry',9,4],['spear',9,6],['archer',11,5],['infantry',8,3],
    ['spear',6,6],['archer',9,7],['infantry',7,4],['spear',5,5],
  ],{choose:foot+' riderCK',opponent:'금위군',theme:'fog',
    route:route('retreat','철수','척준경이 좌액문 앞에서 적 차례를 한 번 넘기고 왼쪽 춘덕문으로 돌아오세요.',
      stage('좌액문 앞','방어',[[7,4],[7,5],[7,6]],1),stage('춘덕문','귀환',[[1,4],[1,5],[1,6]]))}),

  escort:field('천복전의 칼 한 자루','escort',
    '인종이 천복전 문밖에 나와 기다렸다. 갑옷을 갖춰 입고 다가서는 척준경과 임금을 향해 이자겸의 무리가 활을 들었다.',
    '석 달 전에도 화살 끝에 임금이 있었다. 이번에는 그 앞에 내가 서 있다.',
    '김 상서, 전하께서 걸으실 길을 비워 주시오. 천복전 문에서 왼편 군기감까지 곁을 지키겠소.',`
    .ccc.....cccc.
    .c....c.....c.
    ......c.......
    .ccc......ccc.
    ............c.
    ...f..........
    ......c...c...
    ..c...c.....c.
    ......c...ccc.
    .cc.......f...
    ..cc...ccc....`,[
    ['arrowCK',10,4,5,'guard'],['archer',9,2],['archer',11,6],['archer',5,4],['spear',4,6],
    ['infantry',8,4],['infantry',9,6],['spear',5,3],['infantry',3,5],['spear',11,3],
  ],{from:'south',choose:foot,ally:'hyangCK',opponent:'이자겸 일당',
    ...escort('kingCK','천복전 문','합류',8,5,'군기감',[[1,4],[1,5],[1,6]],
      '왕이 발을 떼자마자 화살이 문설주에 꽂혔다. 이제 왼편 군기감으로 갈 길을 열어야 한다.')}),
};
