// 첫 다섯 전투 모두 같은 치료사와 동료가 출전한 열전을 추천 편성으로 연속 진행한다.
import { mkdirSync, writeFileSync } from 'node:fs';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { autoAvailable } from '../src/battle/lessons.js';
import { books, battles } from './simulate.mjs';
import { measureCampaign } from './balance/campaign.mjs';

const groups = [];
for (const book of books) {
  const steps = battles(book).slice(0,5);
  if (steps.length < 5) continue;
  const teams = steps.map(({battle:data}) => createBattle(data,officers).units.filter(u=>u.general && u.side===data.sides[0]));
  const regulars = teams[0].filter(u=>teams.every(team=>team.some(v=>v.officer===u.officer)));
  const doctors = regulars.filter(u=>u.medic).map(u=>u.officer);
  const peers = regulars.filter(u=>!u.medic).map(u=>u.officer);
  if (doctors.length && peers.length) groups.push({book,doctors,peers});
}
if (!groups.length) throw Error('치료사와 동료가 연속 출전한 열전 없음');

const sum = values => values.reduce((a,b)=>a+b,0);
const mean = list => Number((sum(list)/list.length).toFixed(3));
const dir = 'dist/b3-healers';
mkdirSync(dir,{recursive:true});
for (const autoMedic of [false,true]) {
  const growth = [], peersGrowth = [], results = [];
  let uses = 0, exhausted = 0, full = 0, totalTurns = 0;
  for (const {book,doctors,peers} of groups) {
    const rows = measureCampaign(book,{limit:5,autoMedic,onAttempt(state) {
      totalTurns += state.turn;
      for (const u of state.units) if (u.side===state.sides[0] && doctors.includes(u.officer)) {
        uses++;
        if (!autoAvailable(u,'heal',state)) exhausted++;
        if (!u.tactics.heal) full++;
      }
    }});
    for (const id of [...doctors,...peers]) {
      const troop = rows.map(r=>r.units.find(u=>u.officer===id));
      (doctors.includes(id) ? growth : peersGrowth).push(troop.at(-1).endLevel-troop[0].startLevel);
    }
    results.push(...rows.map(({book,id,losses,turns,units})=>({
      book,id,losses,turns,doctors:units.filter(u=>doctors.includes(u.officer)),
    })));
  }
  const field = key => sum(results.map(r=>r[key]));
  const medic = key => sum(results.flatMap(r=>r.doctors.map(u=>u[key])));
  const losses = results.map(r=>r.losses);
  const totals = {
    autoMedic,books:groups.length,doctors:growth.length,peers:peersGrowth.length,battles:results.length,
    doctorGrowth:mean(growth),peerGrowth:mean(peersGrowth),losses:field('losses'),winsTurns:field('turns'),totalTurns,
    early:losses.filter(n=>n<5).length,target:losses.filter(n=>n>=5 && n<=9).length,
    late:losses.filter(n=>n>9).length,max:Math.max(...losses),
    deployments:uses,autoExhausted:exhausted,empty:full,retreats:medic('retreats'),
    heals:medic('heals'),healed:medic('healed'),healExp:medic('healExp'),attacks:medic('attacks'),waits:medic('waits'),
  };
  writeFileSync(dir+'/'+(autoMedic?'rescue':'normal')+'.json',JSON.stringify({totals,results},null,2)+'\n');
  console.log(JSON.stringify(totals));
}
