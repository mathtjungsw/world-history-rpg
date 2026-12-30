import assert from 'node:assert/strict';
import { checkGuests, guestSeed, sampleSize } from './check-guests.mjs';
import { chronicles } from '../data/chronicles.js';
import { eventInfo, lifespan, noBirth } from '../src/history-time.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { bios } from '../data/bios.js';
import { signatures } from '../src/battle/signature.js';
import { heroes } from '../src/art/units.js';
import { canDrawTerrain } from '../src/art/terrain.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { SCENES } from '../src/art/scenes.js';
import { createBattle } from '../src/battle/state.js';
import { checkBonus, startEvents } from '../src/battle/events.js';
import { deploy, musterOf, joinedRoster, pickedIn, recommended, withGuests } from '../src/battle/muster.js';
import { regionOf } from '../src/ui/atlas.js';
import { SLOTS, usableBattle } from '../src/save.js';

const portraits = new Set(PORTRAITS);
const scenes = new Set(SCENES);
const selected = new Set(process.argv.slice(2));
const allGuests=selected.delete('--all-guests');
const lineups=selected.delete('--lineups');
const books = chronicles.filter(b=>!selected.size || selected.has(b.id));
const keys = new Set(['album','mine','officers','backup-before','backup-in-progress','favorites','story-large','battle-controls'].map(s=>'yeoljeon-'+s));
const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
const errors = [];
let guestSorties=0, formations=0;
let fights=0, replays=0, stories=0, lines=0, events=0;
function check(key,run) {
  try { run(); } catch(e) { errors.push(key+' · '+e.message); }
}
function unique(ids) {
  const found = new Set();
  for (const id of ids) {
    assert.ok(id && !found.has(id),'중복 또는 빈 ID '+id);
    found.add(id);
  }
}
// 출전 화면에서 고를 수 있는 원래 장수의 모든 조합을 열거한다.
// 전체 전투 생성·진행과 구별하여 배치, 좌표 중복 및 선택 복원만 검사한다.
function checkLineups(data) {
  const {choose,min,max}=musterOf(data,officers);
  const picked=[];
  function visit(index) {
    if(picked.length>=min){
      const deployed=deploy(data,officers,picked);
      const start=deployed.map(p=>({id:p.id??p.officer}));
      unique(start.map(u=>u.id));
      unique(deployed.map(p=>p.x+','+p.y));
      assert.ok(deployed.every(p=>data.rows[p.y]?.[p.x]),'전장 밖 배치');
      const restored=pickedIn(data,officers,{start});
      assert.ok(restored?.length===picked.length && restored.every((id,i)=>id===picked[i]),'출전 선택 복원');
      formations++;
    }
    if(picked.length===max) return;
    for(let i=index;i<choose.length;i++){
      picked.push(choose[i].officer);
      visit(i+1);
      picked.pop();
    }
  }
  visit(0);
}

function read(list) {
  for(const line of list) {
    lines++;
    const [type,source] = line.from;
    assert.ok(line.text?.trim() && ['기록','해설','이설','전승','소설','각색','안내'].includes(type),'대사나 출처 누락');
    assert.equal(['기록','해설','이설','전승','소설'].includes(type),Boolean(source?.trim()),line.text);
    for(const id of [line.by,line.focus]) if(id) assert.ok(people[id] && portraits.has(id),'화자·초상화 '+id);
    if(line.scene) assert.ok(scenes.has(line.scene),'배경 '+line.scene);
    for(const choice of line.choices??[]) read(choice.reply);
  }
}

unique(chronicles.map(b=>b.id));
for(const id of selected) assert.ok(books.some(b=>b.id===id),'열전 ID 확인 '+id);
for(const b of chronicles) {
  for(const suffix of ['', '-free', ...SLOTS.map(n=>'-slot'+n), '-test', '-free-test']) {
    const key=b.saveKey+suffix;
    assert.ok(b.saveKey && !keys.has(key),'저장 키 충돌 '+key);
    keys.add(key);
  }
}
for(const book of books) {
  const {id,steps,shelf=[],exercises=[]}=book;
  check(id,()=>{
    assert.ok(officers[id] && people[id] && bios[id] && signatures[id] && portraits.has(id) && heroes.includes(id),'주인공 등록 확인');
    assert.ok(book.home?.name && Number.isFinite(book.home.lat) && Number.isFinite(book.home.lon) && regionOf(book) && book.era && book.years && book.place && book.life?.length===2 && book.life.every(Number.isFinite),'지도·시대 누락');
    unique([...steps,...shelf,{id:'end'}].map(s=>s.id));
    if (noBirth(book)) {
      const time = lifespan(book);
      assert.ok(time.kind==='assumed' && time.reason && time.age>0,'출생 미상 인물의 게임상 가정 나이·이유 누락');
      assert.ok(steps.some(step=>step.history),'기준 시점이 있는 장면 누락');
      for (const step of steps.filter(s=>s.battle || s.history)) {
        const age=eventInfo(book,step)?.age;
        // 연도가 비어 있는 추모·사후 장면에는 당사자의 생전 나이를 붙이지 않는다.
        if(['trinring/toadSong','trinring/eastward','murongke/twoLeaves','ghorid/scattered','ghorid/redFlower','sonniali/todayGao','kaloyan/comb'].includes(book.id+'/'+step.id)){
          assert.ok(step.lines && !step.battle && step.history[0]===null);
          assert.equal(eventInfo(book,step).assumedYear,undefined);
          assert.equal(age,'','사후 장면에 나이 표시 '+step.id);
        }else if(book.id==='ezana' && step.id==='afterStone'){
          assert.ok(step.lines && !step.battle && step.history[0]===null && step.history[1].includes('치세 뒤'));
          assert.equal(age,'','왕이 바뀐 뒤의 장면에 에자나 나이 표시');
        }else if(!step.battle && !time.open && Number.isInteger(step.history[0]) && step.history[0]>time.end)
          assert.equal(age,'','사후 장면에 나이 표시 '+step.id);
        else assert.ok(age?.includes('게임상 가정'),'당시 나이와 가정 표시 누락 '+step.id);
      }
    }
    unique(exercises.map(s=>s.id));
    for (const s of exercises) assert.ok(s.battle && steps.some(t => t.id===s.id && !t.battle),'별도 재현과 본편 이야기 '+s.id);
    for(const s of shelf) assert.ok(steps.some(t=>t.id===s.next),'보관된 차례의 다음 ID '+s.id);
  });
  let roster={};
  for(const step of [...steps,...exercises]) check(id+'/'+step.id,()=>{
    const data=step.battle;
    if(!data) {
      stories++;
      const text=typeof step.lines==='function'?step.lines({},[]):step.lines;
      assert.ok(text[0]?.scene,'첫 장면 배경 누락');
      read(text);
      return;
    }
    if(exercises.includes(step)) { replays++; roster={}; }
    else fights++;
    assert.ok(data.rows.length<=12 && data.rows[0].length<=15,'전장 크기');
    for(const [y,row] of data.rows.entries()) {
      assert.equal(row.length,data.rows[0].length,`전장 ${y+1}행의 길이`);
      for(let x=0;x<row.length;x++)if(!canDrawTerrain(row[x]))
        assert.fail(`그릴 수 없는 지형 ${JSON.stringify(row[x])} (${x}, ${y})`);
    }
    if(lineups && data.muster) checkLineups(data);
    roster=joinedRoster(data,officers,roster);
    const state=createBattle(data,officers,roster);
    const picked=pickedIn(data,officers,state);
    assert.deepEqual([...picked].sort(),recommended(data,officers).sort(),'추천 출전 복원');
    const extended=withGuests(data,officers,owned);
    const fresh=createBattle(extended,officers,roster,picked);
    assert.ok(usableBattle(JSON.parse(JSON.stringify(state)),fresh),'추천 편성 저장 복원');
    guestSorties+=checkGuests({key:id+'/'+step.id,data,extended,officers,owned,roster,all:allGuests});
    const fixed=new Set(data.units.map(u=>u.id??u.officer));
    const ids=new Set([...fixed,...(data.muster?.choose??[]).map(u=>u.officer)]);
    if(data.muster) unique(data.muster.choose.map(o=>o.officer));
    unique((data.turns??[]).map(t=>t.turn));
    for(const event of data.turns??[]) {
      events++;
      state.turn=event.turn;
      for(const e of event.effects??[]) {
        if(e.unit) assert.ok(fixed.has(e.unit),'필수 대상 '+e.unit);
        for(const unit of e.units??[]) assert.ok((e.type==='order'?fixed:ids).has(unit),'사건 대상 '+unit);
      }
      startEvents(state,data);
      read(event.talk??[]);
    }
    for(const p of data.pickups??[]) read(p.talk??[]);
    for(const goal of data.bonus??[]) {
      if(goal.pickup) assert.ok(state.pickups.some(p=>p.id===goal.pickup),'구출 목표 '+goal.pickup);
      for(const unit of goal.units??[]) assert.ok(ids.has(unit),'도전 목표 '+unit);
    }
    checkBonus(state,data);
  });
}
console.log({books:books.length,stories,fights,replays,events,lines,guestSeed,guestLimit:allGuests?'all':sampleSize,guestSorties,formations,errors:errors.length});
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
