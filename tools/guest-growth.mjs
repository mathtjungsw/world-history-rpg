import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import { books, battles, campaign, simulate } from './simulate.mjs';
import { officers } from '../data/officers.js';
import { createCollection } from '../src/collection.js';
import { EXP, rosterOf } from '../src/battle/growth.js';
import { guestsIn, recommended, withGuests } from '../src/battle/muster.js';

const out = process.argv[2] ?? 'dist/baseline';
mkdirSync(out,{recursive:true});
const find = id => books.find(b=>b.id===id);
const total = u => (u.level-1)*EXP.level + u.exp;
const log = [];
const incidents = [];

for (const guest of ['gyebaek','ganggamchan']) {
  const completed = campaign(find(guest));
  assert.ok(completed.length && completed.every(r=>r.turns>0));
  const store = new Map();
  const collection = createCollection({getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},[guest]);
  collection.add(guest);
  assert.deepEqual(collection.all()[guest],{level:1,exp:0});
  const hosts = ['caocao','napoleon'].map(id=>({id,roster:{},stages:battles(find(id))}));
  let attempt = 0, wins = 0;
  // 각 편의 같은 순번 전투를 번갈아 진행하고 패배 시 그 전투를 재도전한다.
  for (let i=0;i<Math.min(...hosts.map(h=>h.stages.length));i++) {
    for (const host of hosts) {
      const step = host.stages[i];
      const data = withGuests(step.battle,officers,collection.all());
      assert.ok(data.muster.choose.some(p=>p.officer===guest && p.guest));
      const picked = recommended(step.battle,officers);
      const replaced = picked.pop();
      picked.push(guest);
      let lost = 0, timedOut = false;
      const initial = structuredClone({...host.roster,...collection.all()});
      for (;;) {
        const before = collection.all()[guest];
        const fielded = lost < 10 && !timedOut;
        let state;
        try {
          ({state} = simulate(data,{...host.roster,[guest]:before},
            fielded ? picked : recommended(step.battle,officers), undefined, 80));
        } catch (error) {
          if (!fielded || !(error instanceof RangeError) || !error.message.endsWith('턴 제한 초과')) throw error;
          incidents.push({guest,host:host.id,id:step.id,reason:'80 turns',lost});
          timedOut = true;
          continue; // 중단한 시도의 경험치는 반영하지 않는다.
        }
        const grown = rosterOf(state);
        collection.grow(guestsIn(data,grown));
        delete grown[guest];
        Object.assign(host.roster,grown);
        const after = collection.all()[guest];
        const win = state.result==='win';
        if (win) wins++;
        log.push({guest,host:host.id,index:i+1,id:step.id,turns:state.turn,attempt:++attempt,wins,win,fielded,replaced,
          level:after.level,exp:after.exp,gain:total(after)-total(before)});
        if (win) break;
        if (++lost>60) throw Error(host.id+'/'+step.id+' 60패 초과');
      }
      if (guest==='gyebaek' && host.id==='caocao' && step.id==='neihuang') {
        let n=0, team=initial;
        while (n<41) {
          const trial=simulate(data,team,picked).state;
          if (trial.result==='win') break;
          team={...team,...rosterOf(trial)};
          n++;
        }
        incidents.push({guest,host:host.id,id:step.id,reason:'fixed lineup',lost:n});
      }
    }
  }
  console.log(guest,attempt,collection.all()[guest]);
}
writeFileSync(out+'/incidents.json',JSON.stringify(incidents,null,2)+'\n');
writeFileSync(out+'/guests.jsonl',log.map(r=>JSON.stringify(r)).join('\n')+'\n');
