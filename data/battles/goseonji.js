import { fight } from './gyeonhwon/kit.js';
import { guideBy } from './lines.js';
import { adapted, commentary } from '../stories/lines.js';
import { sources } from '../history/goseonji-sources.js';

const hero = 'goseonji';
const order = guideBy(hero);
const crew = 'liuGS zhaoGS jiangGS lanGS';

function route(from,cells,to,finish,retreat=false) {
  return {
    kind:retreat?'retreat':'flank',label:retreat?'철수':'돌파',unit:hero,leader:'고선지',
    brief:from+'에서 적 차례를 한 번 넘긴 뒤 '+to+'까지 이동하세요.',
    stages:[{name:from,action:'방어',cells,hold:1},{name:to,action:retreat?'철수':'집결',cells:finish,hold:0}],
  };
}

// 철수 전장에서는 보급대와 함께 전방에서 출발한다. 실존 동행자는 확인한 전장에만 고정한다.
function field(title,ref,history,sight,command,map,side,name,foe,{via,company=[],win}={}) {
  const x=via?.kind==='retreat'?6:2;
  const spots=[[x-1,4],[x-1,6],[x,3],[x,7],[x-1,5]];
  const me=[[hero,x,5],...company.map(id=>[id,...spots.shift()])];
  const last=via?.stages.at(-1);
  const reserve=company.length===0?' maGS chenGS':(side==='turgesh'||side==='abbasid')?' chenGS':' maGS';
  const data=fight(title,side,map,{
    mine:'tang',us:'당군',name,build:'classic',
    me,foe,spots,choose:crew+reserve,size:[5,6],
    win:last?{to:last.name,reach:last.cells}:win??foe[0][0],
    turns:[[1,[],commentary(ref[0],null,history),adapted(null,sight),order(command)]],
  });
  data.muster.suggest=crew.split(' ').slice(0,5-me.length);
  if(via) {
    data.route=via;
    data.goal='목표: 고선지가 '+via.stages.map(s=>s.name+' '+s.action).join(' → ')+' · 고선지 퇴각 시 패배 · 도전: 장수 전원 생존';
  }
  return data;
}

export const fields = {
  daxi:field('달해부 추격전',sources.feng,
    '달해부가 흑산을 떠나 쇄엽으로 향했다. 부몽영찰은 고선지에게 기병 이천을 주어 가로막게 했다.',
    '능령 기슭. 눈에 젖은 말굽 자국이 버드나무 숲 양쪽으로 갈라진다.',
    '왼쪽 길로 가면 놈들보다 늦어. 말을 돌려라. 골짜기 입구에서 기병장을 잡는다!',`
    mmmmm.m..mmmmm
    m..m...f...mmm
    .......ff..m..
    ........ff....
    .....f........
    ..............
    .......ff.....
    ......ff......
    mm.......mm...
    mmm..mmm....mm
    mmmmmmmmmmmmmm`,'steppe','달해부',[
      ['daxiGS',11,5,2],['cavalry',8,3,0,'advance'],['cavalry',8,7,0,'advance'],['horsearcher',9,4],
      ['archer',11,6],['spear',7,5,0,'advance'],['infantry',9,6],
    ],{company:['fengGS']}),

  lianyun:field('연운보 전투',sources.march,
    '토번이 지키는 연운보 아래에서 세 갈래의 당군이 만났다. 물이 불어난 파륵천 너머로 절벽이 솟았다.',
    '물가에 내린 병사들이 안장의 가죽끈을 더 짧게 조인다. 고지에서 돌이 구른다.',
    '먼저 여울 건너편을 지켜라. 뒤가 다 건너면 이사업의 깃발을 따라 높은 터로 올라간다!',`
    mmmmdmmmmmmmmm
    m..mdd..mm..mm
    ....md..m..mmm
    .....r...m....
    ....rr.....m..
    .....r......cc
    .....r.......c
    .....d.mmm....
    m....d.....mm.
    mm..ddmmmm..mm
    mmmmdmmmmmmmmm`,'tubo','토번군',[
      ['cliffGS',12,5,2],['spear',8,4,0,'advance'],['infantry',8,6,0,'advance'],['archer',10,4,0,'guard'],
      ['archer',10,6,0,'guard'],['infantry',11,5],['cavalry',8,8],['spear',9,3],
    ],{company:['lisiye','fengGS'],via:route('건너편 물가',[[6,4],[6,5],[6,6]],'보루 앞 고지',[[11,5],[11,6]])}),

  qieshi:field('갈사국 원정',sources.westwar,
    '토화라가 당에 군사를 청했다. 갈사국이 토번과 손잡고 소발률로 보내는 군량을 위협한다는 말이었다.',
    '안개 사이로 두 개의 고갯길이 드러난다. 짐말이 지나갈 너비가 되는 길은 아래쪽뿐이다.',
    '앞장선 자가 내려오면 그 뒤에 창이 따라붙는다. 돌아 들어가 수비장을 쳐라!',`
    mmmmmm.mmmmmmm
    mm..m....mmmmm
    m......m...m..
    .....mmm......
    ....mmmmm..m..
    ...f.....mm...
    ..............
    ..........f...
    mm.ff.mmm.....
    mmmm.mmmmm..mm
    mmmmmmmmmmmmmm`,'steppe','갈사국군',[
      ['passGS',11,6,2],['infantry',7,2,0,'advance'],['archer',9,3],['spear',7,6,0,'advance'],
      ['archer',8,7],['cavalry',10,8],['infantry',9,6],['spear',12,4],
    ]),

  shash:field('석국 기습',sources.westwar,
    '석국왕과 화친을 맺은 고선지가 군대를 돌려 석국을 기습했다. 이사업이 공격에 앞장섰다.',
    '열려 있던 말시장의 문이 닫힌다. 성문장이 문밖에 남은 사람들을 작은 문으로 이끈다.',
    '이사업, 앞길을 열어라. 성문장이 부대를 다 모으기 전에 친다!',`
    ....f.....c...
    ....ff....c..c
    ...f......c...
    ..........c...
    f......f......
    ..............
    .......f..c...
    ..........c..c
    ..n.rr....c...
    rrrr..rrrrbrrr
    ..........c...`,'sogd','석국군',[
      ['wallGS',10,4,2],['infantry',7,3,0,'advance'],['spear',7,5,0,'advance'],['archer',9,3],
      ['archer',10,6],['cavalry',8,7],['infantry',11,4],['spear',9,5],
    ],{company:['lisiye']}),

  turgesh:field('돌기시 토벌',sources.li,
    '이사업의 전기는 그가 석국과 돌기시를 칠 때 고선지를 따랐다고 전한다. 두 싸움의 간격과 순서는 분명하지 않다.',
    '긴 풀 사이로 깃대들이 누웠다가 일어난다. 좌우의 말 탄 궁수들이 활을 꺼낸다.',
    '말을 달리는 대로 따라가지 마라. 저 높은 깃대 아래에 기병장이 있다!',`
    ....f.........
    ........ff....
    ...ff.........
    ..............
    .......f......
    ..............
    ..........ff..
    .....f........
    ....ff........
    .........f....
    ff....fff.....`,'turgesh','돌기시군',[
      ['riderGS',11,5,2],['cavalry',7,3,0,'advance'],['cavalry',7,7,0,'advance'],['horsearcher',9,2],
      ['horsearcher',9,8],['spear',7,5],['archer',10,5],['infantry',10,4],
    ],{company:['lisiye']}),

  talas:field('탈라스 전투',sources.westwar,
    '탈라스에서 아바스군과 닷새째 대치했다. 뒤편에는 당군을 따라온 카를루크 기병이 자리를 잡고 있었다.',
    '퇴로가 될 산길에 짐말이 쌓여 간다. 누군가가 밤에 들 등잔을 나눠 준다.',
    '가운데 깃발 아래 모여 한 차례 막는다. 불을 들면 왼쪽 협곡 입구로 빠져라!',`
    mm...mmm....rr
    mmm...m....rr.
    m..m.......r..
    ..mm.......r..
    ..m.........r.
    ...f........r.
    ..fm........r.
    ..m........rr.
    ...m......nr..
    mm........r...
    mmm.mmmm..rr..`,'abbasid','아바스 연합군',[
      ['ziyadAm',11,5,2],['cavalry',3,4,0,'guard','카를루크 기병'],['cavalry',3,7,0,'guard','카를루크 기병'],
      ['infantry',9,4,0,'advance'],['spear',9,6,0,'advance'],['horsearcher',8,3,0,'advance'],['horsearcher',8,8,0,'advance'],['archer',10,3,0,'advance'],['archer',10,7,0,'advance'],['infantry',10,5],
    ],{company:['lisiye'],via:route('중군 깃발',[[7,4],[7,5],[7,6]],'협곡 입구',[[0,5],[0,6]],true)}),

  shan:field('섬주 철수전',sources.rebel,
    '섬주에서 동관으로 물러나기 전, 고선지는 태원창을 열어 군사들에게 재물을 나누어 주었다.',
    '불붙은 비단 꾸러미가 굴러떨어진다. 창고에 마지막으로 들어간 병사들이 빈 수레를 밀고 나온다.',
    '창고 앞을 지켜라. 수레를 밀어 길을 비운 다음 서쪽 관도로 나간다!',`
    dddddddddddddd
    rrrdddrnrrrddd
    .....rc....rrr
    .......c......
    ...f...c......
    ...f..........
    ...f.f........
    ...f...cc..ff.
    .........ff...
    mmm..mm....mmm
    mmmmmmmmmmmmmm`,'dayan','안녹산군',[
      ['chaseGS',11,5,2],['cavalry',9,4,0,'advance'],['cavalry',9,6,0,'advance'],['horsearcher',10,3,0,'advance'],
      ['horsearcher',10,7,0,'advance'],['cavalry',12,4],['spear',11,6],['infantry',10,5],
    ],{company:['fengGS'],via:route('태원창 앞',[[7,5],[7,6]],'서쪽 관도',[[0,4],[0,5],[0,6]],true)}),

  tong:field('동관 방어전',sources.new,
    '동관으로 들어온 고선지는 흩어진 병사를 모아 성벽을 손보고 수비를 갖췄다. 뒤쫓던 반군이 관문에 다가왔다.',
    '성 아래서 나무를 찍는 소리가 난다. 새로 끼운 빗장이 흔들릴 때마다 흙먼지가 떨어진다.',
    '여기서 여섯 턴을 견딘다. 성 밖으로 깊이 쫓아가다 관문을 비우지 마라!',`
    dddddddddddddd
    rrrrrddrrrdddd
    ...c......rrrr
    ...c..........
    ...c.....f....
    ..c...........
    ...c..........
    ...c...m......
    ...c..mm...ff.
    mmmmmmmmm..mmm
    mmmmmmmmmmmmmm`,'dayan','안녹산군',[
      ['vanguardGS',11,5,2,'advance'],['cavalry',7,4,0,'advance'],['infantry',7,6,0,'advance'],
      ['spear',9,5,0,'advance'],['archer',8,3,0,'advance'],['archer',8,7,0,'advance'],
      ['infantry',11,3,0,'advance'],['cavalry',10,7,0,'advance'],['horsearcher',10,6,0,'advance'],
    ],{win:{hold:6}}),
};
