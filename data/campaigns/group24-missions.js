import { alive, beat, fall, foes, within } from '../battles/army.js';
import { adapted, note } from '../stories/lines.js';
import { rampart } from './group4-fields.js';

// 원형의 합류 기준과 명단만 공유한다. 지형, 진입 방향과 적 배치는 새 임무에 맞춘다.
export function mission(id,name,model,map,task,enemy,leader,lines,order) {
  return [{id:id+'Story',name:name+' · 배경',lines},{id,name,plan:{model,map,task,enemy,leader,order}}];
}

const ground={
  plain:['mm...ff.....m','.f.......ff..','....f........','......ff.....','.............','....f...f....','.....f.......','...ff....f...','...mm......mm'],
  gorge:['mmmmmmmmmmmmm','mmm.....mmmmm','....f...f..mm','....m.......m','.............','.......m.....','...ff.......m','mmm..mm.....m','mmmmmmmmmmmmm'],
  grove:['ffffff...ffff','fff...ffff...','...ff..f...ff','....f...ff...','......f......','...f...f.....','....ff.....ff','ff.....ff..ff','ffff..fffffff'],
  river:['...rr.....ff.','....rr.......','.....rrr.....','.............','....f..r.....','......rr.....','.............','....rrr.ff...','...rr....mmm.'],
  fort:['.....ff.c...m','...f....c....','.....f..c....','.............','....f...c....','.............','.....ff.c....','....f...c....','mm......c...m'],
  sea:['mm..sssssss..','f..ssssssssss','sssssssssssss','sssssssssssss','sssssssssssss','sssss.sssssss','sssssssssssss','ssssssss..sss','..sssss.mm.ss'],
  bay:['..mmmmmmmmm..','sss..mm...sss','sssssssssssss','ssssssss.ssss','sssssssssssss','sssss.sssssss','sssssssssssss','ssssss...ssss','...ss..mmm...'],
  strait:['mmmmmmmmmmmmm','ss.mmmmmmm..s','sssss...sssss','sssssssssssss','sssssswwsssss','sssssswssssss','ssssswwssssss','sss..mmmm.sss','..mmmmmmmmm..']
};

// 중심의 두 통로와 강의 여울은 항상 비워 둔다. 같은 공성전이라도 접근로와 엄호 위치가 다르다.
const details={
  lbFirst:[[5,4],[4,6]],lbXia:[[5,2],[4,3]],lbDing:[[4,4],[6,4]],lbWai:[[5,5],[5,4]],
  lbChen:[[4,3],[6,2]],lbKai:[[5,6],[6,5]],lbHu:[[4,2],[6,3]],lbFirstYuan:[[5,3],[6,6]],
  xyCheng:[[5,4],[6,3]],xyDing:[[4,6],[5,5]],xyHuang:[[4,4],[6,3]],xyChen:[[5,3],[4,5]],
  xyYong:[[4,2],[6,4]],xyLiang:[[4,3],[6,5]],xyLine:[[5,5],[6,5]],
  hbArbocala:[[4,4],[6,4]],hbTaurini:[[5,4],[6,5]],hbNuceria:[[4,6],[6,3]],hbCumae:[[4,3],[6,6]],
  hbSalapia:[[4,3],[4,4]],hbLocriAgain:[[4,6],[6,4]],hbNolaTwo:[[4,6],[6,4]],hbNolaThree:[[5,4],[6,3]],
  yiSally:[[5,5],[5,6]],yiHwajun:[[6,2],[7,2]],yiSeopyeong:[[6,6],[7,6]],yiJeoryeong:[[4,2],[5,2]],
  yiRescue:[[4,3],[4,4]],yiDay:[[6,2],[6,3]],yiJangdo:[[6,6],[7,6]],yiMyo:[[4,6],[5,6]]
};
const starts=[[1,4],[2,4],[1,3],[1,5],[2,3],[2,5],[1,2],[1,6],[2,2],[2,6]];
const leaders={liubang:'유방',xiangyu:'항우',hannibal:'한니발',yisunsin:'이순신'};

function prepareField(id,title,{map,task,enemy,leader,order},template,variant={}) {
  const {focus,sides:[side,enemySide],muster}=template;
  const foe=variant.foe??enemySide;
  const rows=[...ground[map]],sea=['sea','bay','strait'].includes(map);
  for(const [x,y] of variant.tiles??details[id]??[]){
    const tile=rows[y][x];
    if(sea && tile==='s' || !sea && ['.','f'].includes(tile))
      rows[y]=rows[y].slice(0,x)+(sea?'.':tile==='f'?'.':'f')+rows[y].slice(x+1);
  }
  const names={infantry:'보병',spear:'창병',cavalry:'기병',archer:'궁병',atake:'큰 왜선',seki:'왜선'};
  const pair=task==='pair',hold=task==='hold';
  const front=sea?'선봉선':'선봉대';
  const positions=[
    [sea?'atake':'infantry',10,4,1,hold?'advance':'hold',leader],
    [sea?'seki':'spear',7,3,0,'advance',front],
    [sea?'seki':'archer',9,6,0,'guard'],
    [sea?'seki':map==='fort'?'spear':'cavalry',5,3],
    [sea?'atake':'infantry',6,5],
    [sea?'seki':'archer',10,2,0,'guard'],
    [sea?'seki':'spear',9,5],
    [sea?'seki':'cavalry',4,5],
    [sea?'atake':'infantry',11,3]
  ];
  const allies=template.units.filter(u=>u.side===side && !variant.omit?.includes(u.officer)).map(({officer,level},i)=>({
    officer:id==='yiRescue'&&officer==='yieonryang'?'yimonggu':officer,
    side,level,x:starts[i][0],y:starts[i][1]
  }));
  const omit=focus==='hannibal'?['magilus','ducarius',...(['hbSalapia','hbLocriAgain','hbVenusia'].includes(id)?['carthalo']:[])]:[];
  const choose=muster.choose.filter(u=>!omit.includes(u.officer) && !variant.omit?.includes(u.officer));
  if(id==='yiSally')choose.unshift({officer:'hwangsedeuk',level:muster.level});
  // 불참자를 빼도 후보 중 최소 한 명은 남겨 실제로 편성을 고를 수 있게 한다.
  const max=Math.min(muster.size[1],allies.length+choose.length-1);
  const army={level:muster.level,size:[Math.min(muster.size[0],max-1),max],choose,
    spots:starts.slice(allies.length,max)};
  const line=positions.slice(0,Math.min(max+1,9));
  variant.deploy?.(line,names,rows);
  const guards=foes(foe,Math.max(2,2*muster.level),names,line);
  const commander=variant.name??leaders[focus];
  const objective=hold?'4턴 버티거나 적 전멸':leader+(pair?' 및 '+front:'')+' 격파';
  const bonus=hold?alive(side):within(8);
  return {
    title,rows,focus,sides:[side,foe],sideNames:{[side]:template.sideNames?.[side]??commander+'군',[foe]:enemy},
    ...(map==='fort' && {siege:rampart(rows,8)}),...(sea && {sea:true,...((variant.ship??template.ship) && {ship:variant.ship??template.ship})}),...(template.build && {build:template.build}),
    goal:'목표: '+objective+' · '+commander+' 퇴각 시 패배 · 도전: '+bonus[0].text,
    units:[...allies,...guards],muster:army,bonus,
    win:hold?[{type:'after',turn:4},{type:'rout',side:foe}]:beat(...guards.slice(0,pair?2:1).map(u=>u.id??u.officer)),
    lose:fall(focus),
    turns:[{turn:1,talk:[adapted(focus,order),note(objective+' 작전입니다.')]}]
  };
}

export function prepareMissions(steps,planFor) {
  const templates=new Map(steps.filter(s=>s.battle).map(s=>[s.id,s.battle]));
  for(const [i,{id,name,plan}] of steps.entries()){
    if(!plan)continue;
    const base=templates.get(plan.model);
    if(!base)throw Error('출전 명단 없음 '+id+' / '+plan.model);
    steps[i]={id,name,battle:prepareField(id,name,plan,base,planFor?.(id,plan,base))};
  }
}
