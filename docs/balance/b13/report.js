const byId=id=>document.getElementById(id);
const num=n=>n.toLocaleString('ko-KR');
const text=(id,value)=>{byId(id).textContent=value;};
function node(tag,value) {
  const el=document.createElement(tag);
  if (value!==undefined) el.textContent=value;
  return el;
}
function row(name,...values) {
  const tr=node('tr');
  const th=node('th',name);
  th.scope='row';
  tr.append(th,...values.map(x=>node('td',typeof x==='number'?num(x):x)));
  return tr;
}
function select(id,options,render) {
  const el=byId(id);
  el.replaceChildren(...options.map(([value,label])=>new Option(label,value)));
  el.onchange=()=>render(el.value);
  el.onchange();
}
function table(label,head,rows) {
  const el=node('table');
  el.setAttribute('aria-label',label);
  const tr=el.createTHead().insertRow();
  tr.append(...head.map(v=>node('th',v)));
  el.createTBody().append(...rows);
  return el;
}
const labels={
  losses:'패배 수',turns:'승리 턴',sorties:'누적 출전',levels:'레벨 상승',attacks:'일반 공격',
  safe:'반격권 밖 공격',damage:'준 피해',taken:'받은 피해',counters:'반격',counterDamage:'반격 피해',
  heals:'회복 횟수',healed:'회복 병력',healExp:'회복 경험치',fire:'화계',confuse:'혼란',
  signatures:'고유기',waits:'대기',exp:'얻은 경험치',retreats:'퇴각',idle:'대기 장수',index:'순서',title:'전투 이름',
};
function mainReport({b1,b13,diff,fields,moved},replays) {
  text('target',num(b13.target)+'전 · 5~9패 후 승리');
  text('attempts','총 '+num(b13.attempts)+'회 시도 · 목표 밖 '+num(b13.early+b13.late)+'전');
  const bins=[...new Set([...Object.keys(b1.distribution),...Object.keys(b13.distribution)])].sort((a,b)=>a-b);
  const max=Math.max(...Object.values(b13.distribution));
  for (const n of bins) {
    const a=b1.distribution[n]??0, b=b13.distribution[n]??0;
    const tr=row(n+'패',a,b,(b>a?'+':'')+num(b-a));
    tr.cells[2].style.setProperty('--v',100*b/max+'%');
    byId('distribution').append(tr);
  }
  const changes=new Map(diff.changed.map(r=>[r.key,r.delta]));
  text('scope','B1과 비교해 '+changes.size+'전의 기록이 달라졌습니다. 추가 '+diff.added.length+
    '전 · 순서 이동 '+moved.length+'전 · 제외 '+diff.removed.length+'전입니다. 별도 재현 '+b13.replay+'전은 본편 집계에서 뺐습니다.');
  const display=v=>Array.isArray(v)?v.join(', ')||'없음':num(v);
  function card([key,hero,title,index,losses,turns,idle]) {
    const li=node('li'), delta=changes.get(key);
    li.append(node('p',hero+' · '+index+'번째 전투'),node('h3',title),node('p',losses+'패 뒤 '+turns+'턴 승리'));
    if (idle.length) li.append(node('p','대기 장수 · '+idle.join(', ')));
    if (delta) {
      const more=node('details');
      more.append(node('summary','B1에서 달라진 항목 '+Object.keys(delta).length+'개'),
        table(title+' 전후 비교',['항목','B1','B13'],Object.entries(delta).map(([k,v])=>
          row(labels[k]??k,...v.map(display)))));
      li.append(more);
    }
    return li;
  }
  function replay({hero,title,losses,turns,end,stop,tactics}) {
    const li=node('li');
    li.append(node('p',hero+' · 별도 재현'),node('h3',title.replace(/^가상 재현 · /,'')),
      node('p',stop?losses+'패 후 측정 중단 · '+stop:'기본 자동 '+losses+'패 뒤 '+turns+'턴 승리'));
    if (end) li.append(node('p','승리 후 주인공 · 레벨 '+end.level+' · 경험치 '+end.exp));
    if (tactics) li.append(node('b',tactics.stop?'지휘 켬 · '+tactics.stop:
      '지휘 켬 · '+tactics.losses+'패 뒤 '+tactics.turns+'턴 승리'));
    return li;
  }
  let matches,shown,render;
  const more=byId('more'), results=byId('results');
  function page() {
    const batch=matches.slice(shown,shown+20);
    results.append(...batch.map(render));
    shown+=batch.length;
    more.hidden=shown===matches.length;
    text('count',matches.length ? num(matches.length)+'전 중 '+num(shown)+'전 표시' : '조건에 맞는 전투가 없습니다.');
  }
  function search() {
    const filter=byId('kind').value;
    const normalize=s=>s.toLowerCase().replace(/\s/g,'');
    const q=normalize(byId('query').value);
    const free=['replays','long','compare'].includes(filter);
    render=free ? replay : card;
    matches=free ? replays.rows.filter(r=>normalize(r.hero+r.title+r.key).includes(q) &&
      (filter!=='long' || r.losses>=10) && (filter!=='compare' || r.tactics)) : fields.filter(([key,hero,title,,,,idle])=>{
      if (!normalize(hero+title+key).includes(q)) return false;
      if (filter==='idle') return idle.length;
      if (filter==='changes') return changes.has(key);
      return filter==='all' || changes.get(key)?.[filter];
    });
    if (filter==='compare') matches.sort((a,b)=>b.losses-a.losses);
    text('hint',free?'재현은 영입 직후 레벨 1에서 각각 시작했습니다. 기본 자동으로 50패 이상 걸린 전투는 같은 조건에서 전황 → 병종별 자동 지휘를 켜고 다시 비교했습니다.':filter==='idle'?
      '재도전까지 합쳐 대기 기록은 있지만 일반 공격·반격·고유기·책략이 없었던 장수입니다. 수비와 이동도 포함합니다.' :
      '패배는 승리까지의 누적 횟수, 턴은 마지막 승리 시도 기준입니다.');
    results.replaceChildren();
    shown=0;
    page();
  }
  more.onclick=page;
  byId('query').oninput=search;
  byId('kind').onchange=search;
  function showReplays() {
    byId('kind').value='compare';
    byId('query').value='';
    search();
    byId('lookup').scrollIntoView();
  }
  byId('compare').onclick=event=>{
    event.preventDefault();
    showReplays();
  };
  if (location.hash==='#compare') showReplays();
  else search();
}
function units({b1,b13,diff}) {
  const old=new Map(b1.units.map(u=>[u.id,u]));
  select('unit',b13.units.map(u=>[u.id,u.name]),id=>{
    const pair=[old.get(id),b13.units.find(u=>u.id===id)];
    byId('figures').replaceChildren(...[
      row('추천 아군 등장',...pair.map(u=>num(u.main.ally)+'전')),
      row('아군 출전 가능',...pair.map(u=>num(u.main.available)+'전')),
      row('적 등장',...pair.map(u=>num(u.main.enemy)+'전')),
      ...Object.keys(pair[1].stats).map(k=>row(labels[k],...pair.map(u=>u.stats[k]))),
    ]);
    const changed=diff.probes.filter(key=>key.startsWith(id+'/')).length;
    text('unit-note','레벨 6단계 × 지휘 3방식의 동일 조건 실험에서 이 병종은 '+changed+
      '건, 전체 '+num(b13.probes)+'건 중 '+diff.probes.length+'건의 결과가 바뀌었습니다.');
  });
}

function retry({results,retryAt}) {
  const outcome=r=>r.losses+'패 · '+r.turns+'턴';
  select('field',results.map(f=>[f.id,f.hero+' · '+f.title]),id=>{
    const field=results.find(f=>f.id===id);
    const root=byId('retry-table');
    root.replaceChildren();
    for (const r of field.runs) {
      const box=node('div');
      box.className='panel';
      const on=r.settings.autoTactics;
      const heading='첫 전투부터 지휘 '+(on?'켬':'끔')+(r.settings.autoMedic?' · 구조 우선 켬':'')+(r.settings.autoCover?' · 엄호 켬':'');
      const rows=[row('전장 진입',outcome(r.normal),outcome(r.changed))];
      if (r.retry) rows.push(row(retryAt+'패 이후',outcome(r.retry.keep),outcome(r.retry.changed)));
      const entry=r.entry[field.book];
      box.append(node('h3',heading),node('p',field.hero+' · 레벨 '+entry.level+' · 경험치 '+entry.exp),
        table(heading,['비교 시점','설정 유지',on?'지휘 끔':'지휘 켬'],rows));
      if (r.noCover) {
        const trial='지휘를 유지하고 보병 엄호만 끄면 전장 진입 시 '+outcome(r.noCover)+'입니다.';
        box.append(node('p',trial+(r.retry?' 10패 직후 엄호만 끄면 추가 '+outcome(r.retry.noCover)+'입니다.':'')));
      }
      if (r.normal.elephant) {
        const a=r.normal.elephant,b=r.changed.elephant;
        box.append(node('p','전장 진입 시 지휘를 바꾸면 왕의 코끼리꾼의 일반 공격이 '+a.attacks+'회에서 '+b.attacks+'회로 달라집니다.'));
        const swaps=node('details');
        swaps.append(node('summary','지휘를 유지하고 한 명 바꿔 보기'),
          node('p','추천 명단의 한 명을 교체했습니다. 공격은 코끼리꾼의 일반 공격 횟수입니다.'),
          table('편성 변경 결과',['교체','패배','공격'],r.swaps.map(s=>row(s.out+' → '+s.add,s.losses,s.elephant.attacks))));
        box.append(swaps);
      }
      root.append(box);
    }
  });
}

function focus({books,rows,summary}) {
  const modes={base:'기본',focus:'집중',cover:'엄호',both:'둘 다'};
  text('focus-scope','총병 장수가 출전한 '+Object.keys(books).length+'편, '+num(rows.length)+
    '전입니다. 첫 전투부터 설정을 유지했고 병종별 자동 지휘는 껐습니다.');
  for (const [key,name] of Object.entries(modes)) {
    const s=summary[key];
    byId('modes').append(row(name,s.early,s.target,s.late));
  }
  select('hero',Object.entries(books).sort((a,b)=>a[1].localeCompare(b[1],'ko')),id=>{
    const fields=rows.filter(r=>r.key.startsWith(id+'/'));
    select('battle',fields.map(r=>[r.key,r.title]),key=>{
      const r=fields.find(f=>f.key===key);
      byId('shots').replaceChildren(...Object.entries(modes).map(([k,name])=>row(name,...r[k])));
      text('effects','이 전투의 추천 편성에는 총병 장수가 '+r.muskets+'명 있습니다.');
    });
  });
}
async function load(file) {
  const res=await fetch(file+'.json');
  if (!res.ok) throw Error(file+' '+res.status);
  return res.json();
}
try {
  const [data,replays]=await Promise.all([load('comparison'),load('replays')]);
  byId('report').hidden=false;
  byId('status').hidden=true;
  mainReport(data,replays);
  units(data);
  const tabs=[...document.querySelectorAll('nav button')];
  const loaded=new Set(['main','units']);
  for (const button of tabs) button.onclick=async()=>{
    const name=button.getAttribute('aria-controls');
    for (const item of tabs) {
      item.setAttribute('aria-pressed',String(item===button));
      byId(item.getAttribute('aria-controls')).hidden=item!==button;
    }
    if (loaded.has(name)) return;
    const area=byId(name);
    const notice=node('p','기록을 불러오는 중입니다.');
    notice.role='status';
    area.prepend(notice);
    loaded.add(name);
    try {
      (name==='retry'?retry:focus)(await load(name));
      notice.remove();
    } catch {
      notice.textContent='기록을 불러오지 못했습니다. 새로고침해 주세요.';
    }
  };
} catch {
  byId('report').hidden=true;
  byId('status').hidden=false;
  text('status','비교표를 불러오지 못했습니다. 연결을 확인한 뒤 새로고침해 주세요.');
}
