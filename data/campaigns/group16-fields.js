import { rampart } from './group4-fields.js';
import { events as zhao } from '../history/group16-zhaoyun.js';
import { events as epirus } from '../history/group16-pyrrhus.js';
import { events as sultan } from '../history/group16-mehmedII.js';
import { events as prussia } from '../history/group16-frederick.js';

// 시점과 부대 효과는 전술을 알아보기 위한 각색이다. 한수의 기존 약화 수치는 유지한다.
const moments={
  zyHan:['북소리가 돌아오다',zhao.zyHan[4],
    '『운별전』에는 조운이 진영을 열어 둔 채 기다리다가 조조군이 물러설 때 북을 울리고 쇠뇌를 쏘았다고 전한다.',
    '추격하던 창병의 공격력과 방어력이 25% 줄어요. 남은 시간 동안 진영을 지키세요.',
    {type:'weaken',units:['spear-1'],rate:.75}],
  vlNight:['어둠 속의 횃불',sultan.mmNight[4],
    '블라드는 밤을 틈타 오스만 진영을 습격했다. 메흐메트 2세가 살아남으면서 야습대가 빠져나갈 길도 중요해졌다.',
    '혼란에 빠진 적 창병 한 부대가 한 차례 쉬어요. 잠입로를 거쳐 진영 출구로 가세요.',
    {type:'confuse',units:['spear-1']}],
  pyLilybaeum:['바다에서 들어온 보급',epirus.pyLilybaeum[4],
    '카르타고는 바다로 물자를 들여오고 성 앞에 도랑을 팠다. 피로스의 공성 장비는 성벽에 쉽게 다가갈 수 없었다.',
    '성벽 쪽으로 물러나는 적 창병 한 부대가 한 차례 쉬어요. 두 성문 앞에서 전열을 정비하세요.',
    {type:'confuse',units:['spear-1']}],
  mmEast:['골짜기 위의 고지',sultan.mmEast[4],
    '좁은 길에서 적을 만난 오스만군은 고지부터 확보했다. 뒤따르던 군사들이 골짜기에서 올라와 전열을 갖췄다.',
    '고지를 잃은 적 창병 한 부대의 공격력과 방어력이 20% 줄어요.',
    {type:'weaken',units:['spear-1'],rate:.8}],
  frLeuth:['언덕에 가려진 행군',prussia.frLeuth[4],
    '프리드리히는 낮은 언덕을 끼고 병력을 옮겼다. 프로이센군의 공격이 오스트리아군의 왼쪽 날개에 집중됐다.',
    '측면을 공격받은 적 기병 한 부대가 최대 병력의 20%를 잃어요. 이 피해만으로 퇴각하지는 않아요.',
    {type:'hurt',unit:'cavalry-1',rate:.2}]
};
const terrain={
  zyRide:['mm..fff..mmm','m..ff...ff..','..f....ff...','....f.......','.......f....','...f....ff..','.....ff.....','...ff...fff.','ff...ff...ff'],
  zyHan:['..fff....f..','....ff...ff.','.....f......','.........ff.','............','....f.......','...f........','..rrr....rrr','rrrrrrrrrrrr'],
  vlNight:['mmm..ff..mmm','mm.....ff..m','....f....ff.','..f.....f...','.....f......','...f....f...','....ff......','m.....fff..m','mmm..ff..mmm'],
  pyLilybaeum:['ff....ssssss','.....ssccccs','..f....c...s','....f......s','.......c...s','...........s','.f..f..c...s','....sssccccs','...sssssssss'],
  mmEast:['mm......mmmm','m....ff...mm','...mm......m','..f...f.....','....f.......','...ff..f....','....mm......','.ff....mm..m','mmm.....mmmm'],
  frLeuth:['.....fff..mm','...mm....ff.','....mf......','....f.......','...m........','....m.......','.....f......','....ff......','mm.......fff']
};
export function sixteenthGroupField(key,data){
  const [book,id]=key.split('/');
  if(!['zhaoyun','vladIII','pyrrhus','mehmedII','frederick'].includes(book))return data;
  const rows=terrain[id]??data.rows;
  if(rows!==data.rows)data={...data,rows};
  if(!data.siege && rows.some(r=>r.includes('c')))data={...data,siege:rampart(rows,7)};
  if(['vlNight','mmNight'].includes(id))data={...data,theme:'night'};
  if(!moments[id])return data;
  const [title,source,text,detail,effect]=moments[id];
  const turns=data.turns.map(t=>t.turn!==2?t:{...t,title,source,detail,effects:[effect],
    talk:[{by:null,text,from:['해설',source[0]]},...t.talk]});
  return {...data,turns};
}
