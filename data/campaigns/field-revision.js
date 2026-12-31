import { mobilityField } from './mobility.js';
import { history45SeventhField } from './history-45-7.js';
import { history45SixthField } from './history-45-6.js';
import { history45FifthField } from './history-45-5.js';
import { history45FourthField } from './history-45-4.js';
import { history45ThirdField } from './history-45-3.js';
import { history45SecondField } from './history-45-2.js';
import { history45FirstField } from './history-45-1.js';
import { group38Field } from './group38-fields.js';
import { group37Field } from './group37-fields.js';
import { group36Field } from './group36-fields.js';
import { group35Field } from './group35-fields.js';
import { group34Field } from './group34-fields.js';
import { group33Field } from './group33-fields.js';
import { group31Field } from './group31-fields.js';
import { group30Field } from './group30-fields.js';
import { group29Field } from './group29-fields.js';
import { group28Field } from './group28-fields.js';
import { twentyThirdGroupField } from './group23-fields.js';
import { twentySecondGroupField } from './group22-fields.js';
import { twentyFirstGroupField } from './group21-fields.js';
import { twentiethGroupField } from './group20-fields.js';
import { nineteenthGroupField } from './group19-fields.js';
import { eighteenthGroupField } from './group18-fields.js';
import { seventeenthGroupField } from './group17-fields.js';
import { sixteenthGroupField } from './group16-fields.js';
import { fifteenthGroupField } from './group15-fields.js';
import { fourteenthGroupField } from './group14-fields.js';
import { thirteenthGroupField } from './group13-fields.js';
import { twelfthGroupField } from './group12-fields.js';
import { eleventhGroupField } from './group11-fields.js';
import { tenthGroupField } from './group10-fields.js';
import { eighthGroupField } from './group8-fields.js';
import { seventhGroupField } from './group7-fields.js';
import { ninthGroupField } from './group9-fields.js';
import { sixthGroupField } from './group6-fields.js';
import { fifthGroupField } from './group5-fields.js';
import { fourthGroupField } from './group4-fields.js';
import { thirdGroupField } from './group3-fields.js';
import { secondGroupField } from './group2-fields.js';
import { frontierField } from './korea-frontiers.js';
import { officers } from '../officers.js';
import { siegeRevision } from './h14-siege.js';
import { group27Field } from './group27-fields.js';
import { group26Field } from './group26-fields.js';
import { group25Field } from './group25-fields.js';
import { group24Field } from './group24-fields.js';
import { group32Field } from './group32-fields.js';
import { fieldSettings } from './field-settings.js';
import { fieldStrength } from './field-strength.js';
import { tacticalEvents } from './tactical-events.js';

// 임시 지형 'c' 가운데 실제 성벽과 통로만 표시한다. 도시 안 거점은 점령할 수 있다.
function gates(data, passages, rampart) {
  const width=data.rows[0].length;
  const walls=[];
  data.rows.forEach((row,y)=>{
    for (let x=0;x<width;x++) if (row[x]==='c' && rampart(x,y)
      && !passages.some(p=>p.cells.some(([a,b])=>a===x && b===y))) walls.push(y*width+x);
  });
  return { ...data,siege:{ version:1, walls, passages } };
}

function reviseField(key,data) {
  switch (key) {
    case 'saladin/sicilians':
      return gates(data,[
        {name:'서쪽 출격로',cells:[[5,8],[6,8]]},
        {name:'동쪽 출격로',cells:[[9,8],[8,8]]},
      ],(_x,y)=>y===8);
    case 'richard/jaffaLanding':
      return gates(data,[
        {name:'해변 돌계단',cells:[[3,4],[3,5]]},
        {name:'성 안쪽 길',cells:[[8,4],[8,5]]},
      ],(x,y)=>x!==7 || y!==4);
    case 'lishimin/hulaoScout':
      // 정찰대와 매복 부대가 첫 교전부터 서로 도울 수 있는 간격을 둔다.
      return { ...data,units:data.units.map(u=>{
        if (u.officer==='lishimin' || u.officer==='yuchijingde') return { ...u,x:u.x-2 };
        return u;
      }) };
    case 'yuefei/nanbaRearguard':
      // 원래 3턴 명령을 따르는 양쪽 기마 궁수가 그 전에 전진하지 않게 한다.
      return { ...data,units:data.units.map(u=>
        ['horsearcher-1','horsearcher-2'].includes(u.id) ? { ...u,ai:'guard' } : u) };
    case 'xiuge/tangheRiders':
      // 적 기병이 북쪽 진입로에 걸쳐 있도록 좁힌다.
      return { ...data,units:data.units.map(p=>{
        if (p.officer==='jingsaiRider') return { ...p,y:4 };
        if (p.id==='cavalry-1') return { ...p,x:5,y:3 };
        if (p.id==='cavalry-2') return { ...p,x:7,y:3 };
        return p;
      }) };
    case 'wellington/genappe':
      // 좁은 거리에서 양쪽 전열이 한꺼번에 쏠리지 않도록 뒤쪽에 예비 기병을 둔다.
      return { ...data,units:data.units.map(p=>{
        if (p.id==='cavalry-4' || p.id==='cavalry-5') return { ...p,ai:'hold' };
        return p.officer==='marbot' ? { ...p,ai:'hold',x:9 } : p;
      }) };
    default:
      return frontierField(key,siegeRevision(key,data));
  }
}

// 앞선 전장과 저장본을 차례대로 물려준다. 등록하지 않은 키는 원래 객체를 돌려준다.
const revisions=[group32Field,group24Field,group25Field,group26Field,group27Field,group28Field,group29Field,group30Field,group31Field,group33Field,group34Field,group35Field,group36Field,group37Field,group38Field,history45FirstField,history45SecondField,history45ThirdField,history45FourthField,history45FifthField,history45SixthField,history45SeventhField,mobilityField];
function revisedField(key,data){
  for(const apply of revisions)data=apply(key,data,officers);
  return data;
}

export function installFieldRevision(book) {
  for (const [i,step] of book.steps.entries()) {
    if (!step.battle) continue;
    const key=book.id+'/'+step.id;
    let data=thirdGroupField(key,secondGroupField(key,reviseField(key,step.battle)));
    data=fifthGroupField(key,fourthGroupField(key,data));
    data=ninthGroupField(key,seventhGroupField(key,sixthGroupField(key,data)));
    data=eighthGroupField(key,data);
    data=tenthGroupField(key,data);
    data=eleventhGroupField(key,data);
    data=twelfthGroupField(key,data);
    data=thirteenthGroupField(key,data);
    data=fourteenthGroupField(key,data);
    data=fifteenthGroupField(key,data);
    data=sixteenthGroupField(key,data);
    data=seventeenthGroupField(key,data);
    data=eighteenthGroupField(key,data);
    data=nineteenthGroupField(key,data);
    data=twentiethGroupField(key,data);
    data=twentyFirstGroupField(key,data);
    data=twentySecondGroupField(key,data);
    data=twentyThirdGroupField(key,data);
    const phases=tacticalEvents[key];
    if (phases) {
      const turns=[...data.turns,...phases].sort((a,b)=>a.turn-b.turn);
      if (new Set(turns.map(t=>t.turn)).size!==turns.length) throw Error('전장 사건 중복 '+key);
      data={...data,turns};
    }
    if (fieldSettings[key]) data=fieldStrength(data,officers,fieldSettings[key]);
    if (data===step.battle) {
      const updated=revisedField(key,data);
      if(updated!==data) book.steps[i]={...step,battle:updated};
      continue;
    }
    const battle={...data,fieldVersion:1};
    Object.defineProperty(battle,'priorField',{value:step.battle});
    if (step.battle.priorRoute) Object.defineProperty(battle,'priorRoute',{value:step.battle.priorRoute});
    book.steps[i]={...step,battle:revisedField(key,battle)};
  }
}
