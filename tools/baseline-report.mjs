import { readFileSync,writeFileSync } from 'node:fs';
import { books,battles,simulate } from './simulate.mjs';
import { officers } from '../data/officers.js';
import { recommended,withGuests } from '../src/battle/muster.js';
import { rosterOf } from '../src/battle/growth.js';
import { difficulty } from './balance/target.mjs';

const dir=process.argv[2]??'dist/baseline';
const read=k=>readFileSync(dir+'/'+k+'.jsonl','utf8').trim().split('\n').map(s=>JSON.parse(s));
const rows=read('battles'), guests=read('guests');
const csv=(name,headers,body)=>{
  const quote=x=>'"'+String(x).replaceAll('"','""')+'"';
  writeFileSync(dir+'/'+name+'.csv','\ufeff'+[headers.split(' '),...body].map(line=>line.map(quote).join(',')).join('\n')+'\n');
};
const name=id=>officers[id]?.name??id;
const team=list=>list.map(([id,l,e])=>name(id)+'('+id+') '+l+'+'+e).join(' / ');
csv('battles','열전ID 인물 순번 전투ID 전투 패배 목표범위 승리턴 도전달성 도전수 준피해 받은피해 공격 반격사거리밖 책략 첫출전 승리시도출전 승리후',
  rows.map(r=>[r.book,r.hero,r.index,r.id,r.title,r.losses,difficulty(r.losses)==='target'?'안':'밖',r.turns,r.bonus,r.goals,r.dealt,r.taken,r.attacks,r.safe,r.casts,team(r.first),team(r.win),team(r.end)]));
csv('guests','영입장수 열전 순번 전투ID 누적시도 출전 교체대상 승패 턴 누적승리 레벨 경험치 획득',
  guests.map(r=>[name(r.guest),r.host,r.index,r.id,r.attempt,+r.fielded,r.fielded?name(r.replaced):'',r.win?'승':'패',r.turns,r.wins,r.level,r.exp,r.gain]));
const sum=k=>rows.reduce((s,r)=>s+r[k],0);
console.log(new Set(rows.map(r=>r.book)).size,rows.length,sum('losses'),sum('bonus'),sum('goals'),Math.max(...rows.map(r=>r.turns)));
console.log([5,6,7,8,9].map(n=>rows.filter(r=>r.losses===n).length));
const early=[];
for (const id of new Set(guests.map(r=>r.guest))) {
  const all=guests.filter(r=>r.guest===id), runs=all.filter(r=>r.fielded);
  let gap=0,max=0;
  for (const r of runs) {
    gap=r.gain===0?gap+1:0;
    max=Math.max(max,gap);
  }
  console.log(id,all.length,runs.length,all.at(-1).wins,runs.filter(r=>!r.gain).length,max,
    [10,20,30,40,50,60].map(l=>runs.findIndex(r=>r.level>=l)+1),
    [10,20,30,40,50,60].map(l=>runs.find(r=>r.level>=l)?.wins),
    all.filter(r=>!r.fielded&&r.win).length);
  for (const host of ['caocao','napoleon']) {
    const first=battles(books.find(b=>b.id===host))[0];
    const base=rows.find(r=>r.book===host&&r.id===first.id);
    for (const level of [1,60]) {
      let roster={[id]:{level,exp:0}};
      const data=withGuests(first.battle,officers,roster);
      const picked=recommended(first.battle,officers);
      picked[picked.length-1]=id;
      let losses=0;
      for (;;) {
        const {state}=simulate(data,roster,picked,undefined,80);
        if (state.result==='win') {
          early.push([base.hero,base.title,name(id),level,base.losses,base.turns,losses,state.turn]);
          break;
        }
        if (++losses>60) throw Error('60패 초과');
        roster={...roster,...rosterOf(state)};
      }
    }
  }
}
console.table(early);
csv('opening','열전 전투 영입장수 시작레벨 추천패배 추천승리턴 교체패배 교체승리턴',early);
