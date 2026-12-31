// node tools/balance/ranged.mjs dist/b6-full/battles.jsonl
// 첫 턴의 이동 후 사격 기회와, 모든 재도전에서 실제로 한 일반 공격을 따로 센다.
import { readFileSync } from 'node:fs';
import { officers } from '../../data/officers.js';
import { canAct } from '../../src/battle/actions.js';
import { forecastAttack } from '../../src/battle/combat.js';
import { canStrike, counterRange, directOrders } from '../../src/battle/discipline.js';
import { startEvents } from '../../src/battle/events.js';
import { reachable } from '../../src/battle/movement.js';
import { withdrawalCells } from '../../src/battle/ranged.js';
import { createBattle, distance, inBattle } from '../../src/battle/state.js';
import { books,battles } from '../simulate.mjs';

const rows = new Map(readFileSync(process.argv[2],'utf8').trim().split('\n').map(line=>{
  const r=JSON.parse(line);
  return [r.book+'/'+r.id,r];
}));
const byType={},byMap={};
const bow={pairs:0,at39:0,at40:0,outside39:0,outside40:0};
const horse={targets:0,canWithdraw:0,underCounter:0};
function category(battle) {
  if (battle.siege) return '성문';
  const cells=battle.rows.join('');
  const count=ch=>cells.split(ch).length-1;
  const m=count('m'),f=count('f');
  if (Math.max(m,f)<cells.length*.1) return '평지·기타';
  return m>f ? '산길' : '숲';
}

for (const book of books) for (const {id,battle} of battles(book)) {
  const key=book.id+'/'+id;
  const row=rows.get(key);
  if (!row) throw Error('기록 누락 '+key);
  const group=row.units.filter(u=>u.general && !u.afloat &&
    ['archer','horsearcher','musket','cannon'].includes(u.type));
  if (!group.length) continue;
  const roster=Object.fromEntries(row.units.filter(u=>u.general)
    .map(u=>[u.officer,{level:u.startLevel,exp:u.startExp}]));
  const state=createBattle(battle,officers,roster);
  startEvents(state,battle);
  const enemies=state.units.filter(u=>u.side!==state.sides[0] && inBattle(u));
  const area=category(battle);
  for (const record of group) {
    const u=state.units.find(v=>v.id===record.id);
    if (!u || u.type!==record.type) throw Error('배치 불일치 '+key);
    const stats=[byMap[area]??={},byType[u.type]??={}];
    function add(metric,amount=1) {
      for(const stat of stats) stat[metric]=(stat[metric]??0)+amount;
    }
    add('attacks',record.attacks);
    add('outside',record.safe);
    add('sorties',1+row.losses);
    add('retreats',record.retreats);
    if(!canAct(state,u)) continue;
    add('deployments');
    add('pairs',enemies.length);
    for(const mode of ['basic','special','direct']) {
      directOrders(state,mode==='direct',mode!=='basic');
      const cells=[...reachable(state,u.id).values()].filter(c=>c.stop);
      for(const t of enemies) {
        const stops=cells.filter(c=>canStrike(u,t,c));
        const outside=c=>distance(t,c)>counterRange(t);
        if (stops.length) add(mode);
        if (stops.some(outside)) add(mode+'Outside');
        if(mode!=='direct') continue;
        if(u.type==='archer' && !u.corps) {
          bow.pairs++;
          for (const level of [39,40]) {
            const probe={...u,level};
            const hits=cells.filter(c=>canStrike(probe,t,c));
            if(hits.length) bow['at'+level]++;
            if(hits.some(outside)) bow['outside'+level]++;
          }
        }
        if(u.type==='horsearcher' && distance(u,t)===2) {
          horse.targets++;
          const preview=forecastAttack(state,u.id,t.id);
          if(withdrawalCells(state,u,t,preview).length) {
            horse.canWithdraw++;
            if(preview.counter) horse.underCounter++;
          }
        }
      }
    }
  }
}
console.log(JSON.stringify({byType,byMap,bow,horse},null,2));
