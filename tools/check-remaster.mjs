// 4.5단계 이후 제작·검수용. 본편에서 실제로 열리는 탐구만 센다.
import { isDeepStrictEqual } from 'node:util';
import { chronicles } from '../data/chronicles.js';
import { lives } from '../data/history/lives.js';
import { eventInfo } from '../src/history-time.js';
import { inquiryFor } from '../src/inquiry.js';
import { afterBattle } from '../src/aftermath.js';

const text=value=>typeof value==='string' && value.trim().length>0;
const source=pair=>Array.isArray(pair) && text(pair[0]) && text(pair[1]) && URL.canParse(pair[1]) && pair[1].startsWith('https://');
const ids=new Set(process.argv.slice(2));
const errors=[];
if(!ids.size)errors.push('열전 ID를 지정하세요. 예) node tools/check-remaster.mjs ismail shershah');
for(const id of ids){
  const book=chronicles.find(b=>b.id===id);
  if(!book?.steps){errors.push(id+' 열전 없음');continue;}
  const seen=new Set(), reports=[];
  let stories=0,shared=0,fights=0,questions=0;
  for(const [i,s] of book.steps.entries()){
    const fail=error=>errors.push(id+'/'+s.id+' '+error);
    const info=eventInfo(book,s);
    if(!info?.date || !info.place || !info.role || !source(info.source))fail('시점·장소·역할·근거');
    if(!text(s.history?.[3]) || s.history[3].length>16)fail('모바일 역할 문구');
    const next=book.steps[i+1];
    const battle=!!s.battle;
    const progress={step:s.id,records:{}};
    if(battle){
      fights++;
      const record={turns:3,bonus:[]};
      progress.records[s.id]=record;
      progress.aftermath=s.id;
      if(!afterBattle(book,s,record)?.lines?.length)fail('전투 뒤 대화');
      for(const t of s.battle.turns??[]){
        if(!t.title && !t.detail && !t.source)continue;
        if(!text(t.title)||!text(t.detail)||!source(t.source)||!t.talk?.some(l=>text(l.text))||!t.effects?.length)
          fail(t.turn+'턴 전황 설명·근거·효과');
        else reports.push(s.id+'@'+t.turn);
      }
    }else{
      if(s.lines?.at(-1)?.choices)fail('이야기 마지막 선택지 뒤 문장 필요');
      if(next?.battle && s.id===next.id+'Story' && info && isDeepStrictEqual(info,eventInfo(book,next))){
        shared++;
        continue;
      }
      stories++;
    }
    const q=inquiryFor({...book,progress},s,battle);
    if(!q || !text(q.question)){fail('탐구 누락');continue;}
    if(seen.has(q.question.trim()))fail('동일한 질문 반복');
    seen.add(q.question.trim());
    if(![0,1].includes(q.stronger) || q.choices.length!==2 || !q.choices.every(a=>text(a?.[0]) && text(a?.[1])) || q.choices[0][0]===q.choices[1][0])fail('두 판단·해설');
    if(!q.sources.length || !q.sources.every(source))fail('탐구 자료');
    if(battle && (!text(q.result?.[0])||!text(q.result?.[1])))fail('전투 결과·각색 구분');
    questions++;
  }
  if(fights && !reports.length)errors.push(id+' 출처를 갖춘 전황 사건 없음');
  const life=lives[id];
  if(!life?.ties?.length || life.ties.some(t=>!book.steps.some(s=>t[2]===s.id)) ||
    !life.years?.length || !life.impact || !life.question || !life.reading || !life.sources?.length ||
    !life.sources.every(source))errors.push(id+' 완독 해설·관계·근거');
  console.log(id,{stories,shared,fights,questions,reports});
}
for(const message of errors)console.error(message);
console.log('errors',errors.length);
if(errors.length)process.exitCode=1;
