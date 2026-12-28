import { ZOOM_TURN } from '../render/camera.js';
import { inBattle, terrainName, unitAt } from '../battle/state.js';
import { closed, passageAt, wallAt } from '../battle/siege.js';
import { routeHint } from '../battle/route.js';

// 전황의 작은 지도와 전체 지도는 같은 칸·통행 상태·임무 순서를 사용한다.
const colors = {
  '.':'#858959', f:'#365e47', m:'#685c59', r:'#5084a3', d:'#284e78',
  b:'#c08a50', n:'#ad9967', c:'#ab9265', s:'#2a587e', w:'#386a8c',
  wall:'#504951', locked:'#974328', open:'#2a775e',
};

export function featureAt(state,x,y) {
  const gate=passageAt(state,{x,y});
  if (gate) return closed(state,gate) ? 'locked' : 'open';
  if (wallAt(state,{x,y})) return 'wall';
  return state.rows[y][x].toLowerCase();
}

export function mapGoals(state) {
  const route=state.route;
  if (route) return route.stages.slice(route.index)
    .flatMap(({cells},i)=>cells.map(([x,y])=>({x,y,next:i>0})));
  return state.win.flatMap(goal=>{
    if (goal.type==='reach') return goal.cells.map(([x,y])=>({x,y}));
    const ids=goal.type==='defeatAll' ? goal.units : goal.type==='defeat' ? [goal.unit] : [];
    return state.units.filter(u=>ids.includes(u.id) && inBattle(u)).map(({x,y})=>({x,y}));
  });
}

// 바깥쪽 여백과 빈 공간을 누르면 화면도, 명령도 그대로 둔다.
export function mapCell(canvas,state,event) {
  const {left,top,width,height}=canvas.getBoundingClientRect();
  const x=Math.floor((event.clientX-left)*state.rows[0].length/width);
  const y=Math.floor((event.clientY-top)*state.rows.length/height);
  return state.rows[y]?.[x] ? {x,y} : null;
}

export function focusMapCell(stage,cell) {
  // 확대해서 보던 배율은 보존하고, 작은 축소 상태에서는 부대가 구분되는 배율로 돌아간다.
  stage.focus({x:cell.x,y:cell.y},Math.max(ZOOM_TURN,stage.camera.zoom));
}

function terrain(ctx,kind,x,y,n) {
  ctx.fillStyle=colors[kind];
  ctx.fillRect(x,y,n,n);
  ctx.fillStyle='#081d2c30';
  ctx.fillRect(x,y,n,1);
  ctx.fillRect(x,y,1,n);
  if (kind==='open' || kind==='locked') {
    ctx.fillStyle=kind==='open' ? '#8efede' : '#ffbc7e';
    ctx.fillRect(x+1,y+1,n-2,n/6);
    ctx.fillRect(x+1,y+n*5/6-1,n-2,n/6);
    if (kind==='locked') ctx.fillRect(x+n*5/12,y+n/6,n/6,n*2/3);
  } else if (kind==='wall') {
    ctx.fillStyle='#b6ada5';
    ctx.fillRect(x+1,y+1,n-2,n/3);
    ctx.fillRect(x+1,y+n/2,n/3,n/3);
    ctx.fillRect(x+n/2,y+n/2,n/2-1,n/3);
  } else if (kind==='b' || kind==='n') {
    ctx.fillStyle=kind==='b' ? '#ffdd92' : '#99dcf4';
    for (let i=1;i<=3;i++) ctx.fillRect(x+n*i/4,y+1,n/12,n-2);
  } else if (n>12 && (kind==='m' || kind==='f')) {
    ctx.fillStyle=kind==='f' ? '#80b278' : '#bcaf97';
    ctx.beginPath();
    ctx.moveTo(x+n/2,y+n/5);
    ctx.lineTo(x+n/5,y+n*.78);
    ctx.lineTo(x+n*.8,y+n*.78);
    ctx.fill();
  }
}

export function paintRadar(ctx,state,view,camera,lead,n) {
  const w=state.rows[0].length*n, h=state.rows.length*n;
  state.rows.forEach((row,y)=>{
    for (let x=0;x<row.length;x++) terrain(ctx,featureAt(state,x,y),x*n,y*n,n);
  });
  for (const u of state.units) {
    if (!inBattle(u)) continue;
    const point=view.places.get(u.id) ?? u;
    const x=(point.x+.5)*n, y=(point.y+.5)*n;
    const own=u.side===state.sides[0];
    ctx.beginPath();
    if (own) ctx.arc(x,y,n*.34,0,Math.PI*2);
    else {
      const r=n*.42;
      ctx.moveTo(x,y-r); ctx.lineTo(x+r,y); ctx.lineTo(x,y+r); ctx.lineTo(x-r,y); ctx.closePath();
    }
    ctx.fillStyle=own ? '#68e5ff' : '#ff7962';
    ctx.fill();
    ctx.strokeStyle='#101a2b'; ctx.lineWidth=n*.1; ctx.stroke();
    if (u.id===lead && own) {
      ctx.fillStyle='#0e395b';
      ctx.fillRect(x-n/6,y-n/6,n/3,n/3);
    }
  }
  const box=(x,y,color)=>{
    ctx.strokeStyle='#191a28';
    ctx.lineWidth=n*.19;
    ctx.strokeRect(x*n+n/10,y*n+n/10,n*.8,n*.8);
    ctx.strokeStyle=color;
    ctx.lineWidth=n*.115;
    ctx.strokeRect(x*n+n/10,y*n+n/10,n*.8,n*.8);
  };
  for (const {x,y,next} of mapGoals(state)) box(x,y,next?'#abd6ff':'#ffda52');
  for (const p of state.pickups) if (!p.taken) box(p.x,p.y,'#a3ffb4');
  const k=n/camera.tile;
  const x=Math.max(1,-camera.originX*k), y=Math.max(1,-camera.originY*k);
  const width=Math.min(w-1,(camera.viewW-camera.originX)*k)-x;
  const height=Math.min(h-1,(camera.viewH-camera.originY)*k)-y;
  ctx.save();
  ctx.setLineDash([n*.36,n*.16]);
  ctx.strokeStyle='#fffcf2'; ctx.lineWidth=Math.max(1.5,n*.065);
  ctx.strokeRect(x,y,width,height);
  ctx.restore();
}

// 별도 창에서만 다룬다. 축소 그림을 눌러도 전투의 이동·공격 명령으로 전달되지 않는다.
export function fullMap(field,stage,view) {
  const dialog=document.createElement('dialog');
  dialog.id='field-map';
  dialog.setAttribute('aria-labelledby','map-title');
  dialog.innerHTML=`
    <form method="dialog"><h2 id="map-title">전장 전체 지도</h2><button>닫기</button></form>
    <canvas tabindex="0" aria-label="전장 위치 선택" aria-describedby="map-tip"></canvas>
    <div class="map-side">
      <p class="map-task"></p>
      <p id="map-tip">보고 싶은 곳을 누르면 그 위치로 화면만 이동해요.</p>
      <div class="map-shortcuts"><button class="map-hero">지휘관</button><button class="map-goal">목표</button></div>
      <div class="map-key"></div>
      <p class="map-point" aria-live="polite"></p>
    </div>`;
  field.append(dialog);
  const el=selector=>dialog.querySelector(selector);
  const canvas=el('canvas'), ctx=canvas.getContext('2d');
  const point=el('.map-point');
  let cursor,state,lead;
  const n=48;
  function draw() {
    paintRadar(ctx,state,view,stage.camera,lead,n);
    if (!cursor) return;
    const {x,y}=cursor;
    ctx.strokeStyle='#fff'; ctx.lineWidth=4;
    ctx.strokeRect(x*n+4,y*n+4,n-8,n-8);
    const name=unitAt(state,x,y)?.name;
    const feature=featureAt(state,x,y);
    const land=({wall:'성벽',locked:'닫힌 문',open:'열린 문'})[feature] || terrainName(state,cursor);
    point.textContent=[(x+1)+'열 '+(y+1)+'행',name,land].filter(Boolean).join(' · ');
  }
  function jump(cell) {
    if (!cell || !dialog.open) return;
    dialog.close();
    focusMapCell(stage,cell);
  }
  canvas.onclick=e=>jump(mapCell(canvas,state,e));
  canvas.onkeydown=e=>{
    if (e.key==='Enter' || e.key===' ') {
      e.preventDefault();
      jump(cursor);
      return;
    }
    const step={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
    if (!step) return;
    e.preventDefault();
    const x=(cursor?.x??Math.floor(stage.camera.x))+step[0];
    const y=(cursor?.y??Math.floor(stage.camera.y))+step[1];
    if (state.rows[y]?.[x]) { cursor={x,y}; draw(); }
  };
  function open(battle,focus,goal) {
    stage.stopGlide();
    state=battle;
    lead=focus;
    const hero=state.units.find(u=>u.id===lead && inBattle(u));
    const goals=mapGoals(state);
    const target=goals.find(g=>!g.next);
    const shortcut=(name,cell)=>{
      const button=el(name);
      button.hidden=!cell;
      button.onclick=()=>jump(cell);
    };
    shortcut('.map-hero',hero);
    shortcut('.map-goal',target);
    el('.map-task').textContent=routeHint(state.route) || goal.split('\n')[0];
    const keys=[['● 아군','#68e5ff'],['◆ 적군','#ff9288'],['┄ 현재 화면','#fffcf2']];
    if (target) keys.push(['□ 목표','#ffda52']);
    if (goals.some(g=>g.next)) keys.push(['□ 다음','#abd6ff']);
    if (state.pickups.some(p=>!p.taken)) keys.push(['□ 구출','#a3ffb4']);
    if (state.siege) keys.push(['▦ 성벽','#d2c5bc'],['▥ 닫힘','#ffbc7e'],['═ 통행','#8efede']);
    if (state.rows.some(r=>/[bB]/.test(r))) keys.push(['▥ 다리','#ffdd92']);
    if (state.rows.some(r=>/[nN]/.test(r))) keys.push(['▥ 나루','#99dcf4']);
    el('.map-key').replaceChildren(...keys.map(([label,color])=>{
      const span=document.createElement('span');
      span.style.color=color;
      span.textContent=label;
      return span;
    }));
    canvas.width=state.rows[0].length*n;
    canvas.height=state.rows.length*n;
    cursor=null;
    point.textContent='';
    draw();
    dialog.showModal();
    dialog.scrollTop=0;
  }
  return {open,close:()=>dialog.close()};
}
