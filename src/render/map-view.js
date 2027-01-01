import {kits} from '../../docs/c9/kits.js';
import {styles} from '../../docs/c11/cues.js';
import {fieldFrame} from './field-frame.js';
import { motionFrame, hoofDust } from './unit-motion.js';
import {namePlate,drawRange,levelLayout,levelBadge} from './readability.js';
import { routeIcon } from './route-icon.js';
import { drawBackdrop } from './backdrop.js';
import { drawEnvironment } from './environment.js';
import { fortName } from '../art/fort.js';
import { passageAt } from '../battle/siege.js';
import { gateClosed, wallAt } from '../battle/state.js';
import { previewSkill, warnedTarget } from '../battle/signature.js';
import { drawRank } from '../battle/promotion.js';
import { badgeName, drawArt, terrainLayer } from '../art/index.js';
import { ZOOM_MAP } from './camera.js';
import { drawEffect, drawTrail } from './effects.js';

const MARKS = {
  move: ['rgba(60, 130, 255, 0.38)', 'rgba(190, 220, 255, 0.9)'],
  danger: ['rgba(235, 120, 40, 0.34)', 'rgba(255, 210, 160, 0.9)'],
  attack: ['rgba(225, 40, 30, 0.45)', 'rgba(255, 190, 180, 1)'],
  skill: ['rgba(88,232,225,.13)', '#a8ffef'],
  secondary: ['rgba(232,145,24,.24)', '#ffce69'],
  future: ['rgba(107, 188, 255, 0.14)', '#a3cce4'],
  goal: ['rgba(255, 212, 94, 0.3)', 'rgba(255, 226, 122, 1)'],
  help: ['rgba(40, 190, 110, 0.45)', 'rgba(190, 255, 215, 1)'],
};
// 땅 위에 덮는 색. 부대와 표시는 그 위에 그려 잘 보이게 한다.
const AIR = { night: 'rgba(12, 18, 62, 0.5)', fog: 'rgba(222, 230, 236, 0.42)' };
const POPUP_COLORS = { damage: '#ffffff', heal: '#9dffb8', note: '#ffe27a' };

function outline(ctx, x, y, tile, color, share = 24) {
  const width = Math.max(1, Math.round(tile / share));
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.strokeRect(x + width / 2, y + width / 2, tile - width, tile - width);
}

function troopBar(ctx, x, y, tile, share, layout) {
  const height = Math.max(3, Math.round(tile / 13));
  const { barWidth: width, barBorder: border } = layout;
  const left = x + layout.barStart;
  const top = y + tile - height - Math.max(1, Math.round(tile / 48));
  ctx.fillStyle = '#171624';
  ctx.fillRect(left - border, top - border, width + border*2, height + border*2);
  ctx.fillStyle = share > 0.5 ? '#7ddc5a' : share > 0.25 ? '#ffc93c' : '#ff5a43';
  const filled=Math.max(1, Math.round(width * share));
  ctx.fillRect(left,top,filled,height);
  ctx.fillStyle='#ffffff66';
  ctx.fillRect(left,top,filled,Math.max(1,Math.round(height/4)));
  if(tile>=42){
    ctx.fillStyle='#14202e80';
    for(let i=1;i<4;i++)ctx.fillRect(left+Math.round(width*i/4),top,Math.max(1,Math.round(tile/85)),height);
    if(share<=.25){
      ctx.fillStyle='#ffeed0';
      ctx.fillRect(left,top,Math.min(2,filled),height);
    }
  }
}

function label(ctx, text, x, y, size, color) {
  ctx.font = `700 ${size}px system-ui, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(3, size / 4);
  ctx.strokeStyle = '#1b1210';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

// 맞은 부대를 하얗게 번쩍이게 한다. 그림 모양대로 흰색을 덮는다.
let glare = null;
function flash(ctx, name, x, y, tile, share) {
  glare ??= document.createElement('canvas');
  glare.width = tile;
  glare.height = tile;
  const over = glare.getContext('2d');
  if(typeof name==='string') drawArt(over,name,0,0,tile);
  else over.drawImage(name,0,0,tile,tile);
  over.globalCompositeOperation = 'source-atop';
  over.fillStyle = '#fff6e0';
  over.fillRect(0, 0, tile, tile);
  ctx.globalAlpha = share * 0.85;
  ctx.drawImage(glare, x, y);
  ctx.globalAlpha = 1;
}

// view
//   marks     [{ x, y, kind }]           칸 표시
//   selection { x, y } | null            노란 테두리
//   places    Map(유닛 → { x, y })       움직이는 중인 위치
//   troops    Map(유닛 → 수)             아직 화면에 반영하지 않은 병력
//   popups    [{ x, y, text, kind, t }]  떠오르는 글자
//   effects   [{ kind, from, to, t }]    화살, 칼날, 책략 같은 효과
//   flashes   Map(유닛 → 0~1)            맞아서 번쩍이는 세기
export function drawMap(ctx, camera, battle, view, pixelRatio = 1) {
  const { tile, originX, originY, viewW, viewH, cols, rows } = camera;
  const levels = levelLayout(tile,pixelRatio);
  ctx.fillStyle = '#0e1523';
  ctx.fillRect(0, 0, viewW, viewH);

  // 화면에 보이는 칸만 그린다.
  const left = Math.max(0, Math.floor(-originX / tile));
  const top = Math.max(0, Math.floor(-originY / tile));
  const right = Math.min(cols, Math.ceil((viewW - originX) / tile));
  const bottom = Math.min(rows, Math.ceil((viewH - originY) / tile));
  const px = (cell) => originX + Math.round(cell.x * tile);
  const py = (cell) => originY + Math.round(cell.y * tile);

  const gates = [];
  const { ground, names: terrain } = terrainLayer(battle);
  if (ground) {
    ctx.save();
    ctx.imageSmoothingEnabled = tile < ground.width / cols;
    ctx.drawImage(ground, originX, originY, tile * cols, tile * rows);
    ctx.restore();
  }
  for (let y = top; y < bottom; y += 1) {
    for (let x = left; x < right; x += 1) {
      const p = battle.siege && passageAt(battle,{x,y});
      if (p) {
        const locked = gateClosed(battle,{x,y});
        const a = px({x}), b = py({y});
        const part = locked ? (p.breach ? '' : 'gate') : (p.breach || p.name==='돌파구' ? 'breach' : 'open');
        drawArt(ctx,fortName(battle,x,y,part),a,b,tile);
        outline(ctx,a,b,tile,locked?'#ffbe58':'#7cffe6',64);
        const text = locked ? (p.turn ? p.turn+'턴' : '성문') : p.name==='돌파구'||p.breach ? '돌파구' : '개방';
        gates.push({x,y,a,b,text,locked});
      } else if (battle.siege && wallAt(battle,{x,y})) {
        drawArt(ctx,fortName(battle,x,y),px({x}),py({y}),tile);
      } else if (terrain[y][x]) {
        drawArt(ctx, terrain[y][x], originX + x * tile, originY + y * tile, tile);
      }
    }
  }

  if (view.backdrop) drawBackdrop(ctx,camera,battle,view.backdrop);
  if (AIR[battle.theme]) {
    ctx.fillStyle = battle.theme==='fog' && view.environment && view.weather!==false
      ? 'rgba(208,224,238,.26)' : AIR[battle.theme];
    ctx.fillRect(originX + left * tile, originY + top * tile, (right - left) * tile, (bottom - top) * tile);
  }

  if(view.weather!==false && view.environment)
    drawEnvironment(ctx,camera,view.environment,view.weatherTime??0);
  const line = Math.max(1, Math.round(tile / 96));
  if (view.grid !== false) {
    ctx.fillStyle = 'rgba(30, 20, 10, 0.16)';
    for (let x = left; x <= right; x += 1) {
      ctx.fillRect(originX + x * tile, originY + top * tile, line, (bottom - top) * tile);
    }
    for (let y = top; y <= bottom; y += 1) {
      ctx.fillRect(originX + left * tile, originY + y * tile, (right - left) * tile, line);
    }
  }

  const animate=view.animating && camera.zoom!==ZOOM_MAP;
  const wind=animate ? Math.round(3*Math.sin(view.weatherTime*.006)) : 0;
  for (const flag of battle.flags) drawArt(ctx, flag.art ?? `flag:${flag.side}:${wind}`, px(flag), py(flag), tile);

  // 탈출하는 칸은 늘 보인다.
  const route = battle.route;
  const goals = route ? route.stages.flatMap(({ cells }, index) => index < route.index ? [] :
    cells.map(([x,y])=>({ x,y,kind:index===route.index ? 'goal' : 'future',number:index+1 })))
    : battle.win.flatMap(({ type, cells }) => (type === 'reach' ? cells : [])).map(([x, y]) => ({ x, y, kind: 'goal' }));
  for (const one of battle.pickups) if (!one.taken) drawArt(ctx, `person:${one.id}`, px(one), py(one), tile);

  drawRange(ctx,camera,view.marks);
  drawRange(ctx,camera,view.danger,true);
  for (const mark of [...goals, ...view.marks]) {
    if(mark.kind==='move') continue;
    const [fill, edge] = MARKS[mark.kind];
    ctx.fillStyle = fill;
    ctx.fillRect(px(mark), py(mark), tile, tile);
    outline(ctx, px(mark), py(mark), tile, edge, 64);
  }

  if (route?.index===0) {
    for (const goal of goals) if (goal.number===1 &&
      !battle.units.some(u=>u.troops && u.x===goal.x && u.y===goal.y)) {
      // 예인할 범선에는 육상 구출용 사람 아이콘을 덧그리지 않는다.
      if (route.kind==='rescue' && battle.units.some(u=>u.id===route.unit && u.afloat)
        && battle.pickups.some(p=>!p.taken && p.x===goal.x && p.y===goal.y)) continue;
      routeIcon(ctx,route.kind,px(goal),py(goal),tile);
    }
  }

  if (view.selection) {
    const x = px(view.selection), y = py(view.selection);
    outline(ctx,x,y,tile,'#472e14',13);
    outline(ctx, x, y, tile, '#ffd45e',26);
    const edge = Math.max(2, Math.round(tile/16));
    for (const dx of [-1,1]) for (const dy of [-1,1]) {
      const cx = dx > 0 ? x : x+tile, cy = dy > 0 ? y : y+tile;
      ctx.fillStyle = '#fff7b0';
      ctx.fillRect(cx,cy,dx*edge*3,dy*edge);
      ctx.fillRect(cx,cy,dx*edge,dy*edge*3);
    }
  }

  if (view.trail) drawTrail(ctx, view.trail, battle, camera);
  const casts=new Map();
  for (const unit of battle.units) {
    const troops = view.troops.get(unit.id) ?? unit.troops;
    const falling=animate && view.falls?.has(unit.id);
    if (troops <= 0 && !falling) continue;
    const place = view.places.get(unit.id) ?? unit;
    const x = px(place);
    const y = py(place);
    if (x + tile < 0 || y + tile < 0 || x > viewW || y > viewH) continue;
    // 이번 차례에 행동을 마친 유닛은 흐리게 보인다. 연출이 끝날 때까지는 또렷하게 둔다.
    const named = view.names && unit.general && camera.zoom !== ZOOM_MAP && !view.places.has(unit.id);
    const done = unit.side === battle.side && unit.acted && !view.places.has(unit.id);
    ctx.globalAlpha=done ? .52 : 1;
    const ally=unit.side===battle.sides[0];
    const plate=named && namePlate(unit,tile,pixelRatio,ally,done);
    const inset=plate ? Math.max(0,plate.height-Math.round(tile*.095)) : 0;
    const facing=place.facing ?? unit.facing ?? (unit.side===battle.sides[0]?1:-1);
    const frame=animate ? motionFrame(unit,view,place,facing) : null;
    const sprite = [camera.zoom===ZOOM_MAP ? badgeName(unit) : null,
      x+Math.floor(inset/2)+Math.round(tile*(frame?.dx??0)), y+inset+Math.round(tile*(frame?.dy??0)), tile-inset];
    if(frame) ctx.globalAlpha*=frame.alpha;
    // 발밑에 계단 모양 접지 그림자와 진영색 받침을 둔다.
    const step = Math.max(1, Math.round(tile/32));
    const base = y + Math.round(tile*.82);
    const middle = x + Math.round(tile/2);
    const span = Math.round((tile-inset)*.36);
    ctx.fillStyle=unit.afloat?'#aeeafa59':'#19162747';
    ctx.beginPath();
    ctx.ellipse(middle+step,base+step,span+step*3,step*4,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#15142580';
    ctx.fillRect(middle-span,base-step*2,span*2,step*4);
    ctx.fillRect(middle-span-step*2,base-step,span*2+step*4,step*2);
    ctx.fillStyle = unit.side === battle.sides[0] ? '#72e4ff' : '#ff8065';
    for (const side of [-1,1]) ctx.fillRect(middle+side*span-step,base-step,step*2,step*2);
    if(frame?.dust!=null) hoofDust(ctx,middle,base,tile,facing,frame.dust);
    if(camera.zoom===ZOOM_MAP) drawArt(ctx,...sprite);
    else {
      const effect=view.effects.find(e=>e.caster===unit.id);
      const {pic,origin,fx}=fieldFrame(battle,unit,view,place,facing,animate,effect);
      const [,left,top,size]=sprite;
      sprite[0]=pic;
      ctx.save();
      ctx.imageSmoothingEnabled=true;
      ctx.drawImage(pic,left,top,size,size);
      ctx.restore();
      if(effect && Object.hasOwn(styles,effect.kind)){
        const from=origin?{x:(left-originX+origin[0]*size)/tile-.5,
          y:(top-originY+origin[1]*size)/tile-.5}:effect.from;
        casts.set(effect,{...effect,from,t:fx??effect.t,clock:effect.t,crest:kits.get(unit.officer),water:unit.afloat||effect.water});
      }
    }
    ctx.globalAlpha = 1;
    if(falling) continue;
    const hurt = view.flashes.get(unit.id);
    if (hurt) flash(ctx, ...sprite, hurt);
    drawRank(ctx, x, y, tile, unit, levels, plate?.height);
    troopBar(ctx, x, y, tile, troops / unit.maxTroops, levels);
    ctx.drawImage(levelBadge(unit,levels,ally),x+levels.edge,y+levels.top);
    if(plate) ctx.drawImage(plate,x,y);
    const statusY=y+Math.max(tile*.39,(plate?.height??0)+tile*.12);
    if (done && !unit.confused) label(ctx, '✓', x+tile*.78, y+tile*.68, Math.round(tile*.32), '#fff1ab');
    if (unit.braced || unit.warded) label(ctx,'防',x+tile*.78,statusY,Math.round(tile*.29),'#9fe9ff');
    if (unit.inspired || unit.disrupted) label(ctx,unit.inspired?'↑':'↓',x+tile*.2,statusY,Math.round(tile*.32),unit.inspired?'#ffe297':'#ffa096');

    if (unit.bound) label(ctx,'×',x+tile*.78,y+tile*.64,Math.round(tile*.28),'#9fe9ff');
    if (unit.confused) label(ctx, '?', x + tile * 0.82, statusY, Math.round(tile * 0.36), POPUP_COLORS.note);
  }

  // 문지기와 개방 예정 턴이 겹칠 때도 상태를 읽을 수 있도록 부대 위에 표시한다.
  for(const gate of gates) {
    const occupied = battle.units.find(u=>u.troops>0 && u.x===gate.x && u.y===gate.y);
    const named = occupied?.general && view.names && camera.zoom!==ZOOM_MAP;
    const offset = !occupied ? .5 : named ? .56 : .16;
    label(ctx,gate.text,gate.a+tile/2,gate.b+tile*offset,Math.round(tile*(named ? .23 : .28)),gate.locked?'#ffdc78':'#8affdb');
  }

  // 공격할 수 있는 적은 부대 위에도 붉은 테두리를 둘러 멀리서도 보이게 한다.
  for (const mark of view.marks) if (mark.kind === 'attack') {
    const x=px(mark), y=py(mark);
    outline(ctx,x,y,tile,'#ff563a',32);
    const r=Math.max(2,Math.round(tile*.095));
    for(const dir of [-1,1]) {
      const edge=dir===1?x:x+tile;
      ctx.beginPath();
      ctx.moveTo(edge,y+tile/2-r);
      ctx.lineTo(edge+dir*r*1.4,y+tile/2);
      ctx.lineTo(edge,y+tile/2+r);
      ctx.closePath();
      ctx.fillStyle='#fff4ce';
      ctx.fill();
      ctx.strokeStyle='#a50f13';
      ctx.lineWidth=Math.max(1,tile/40);
      ctx.stroke();
    }
  }

  for (const mark of view.marks) if (mark.kind === 'secondary') {
    const x = px(mark), y = py(mark);
    outline(ctx, x, y, tile, '#ffd65c', 14);
    ctx.strokeStyle = 'rgba(255,211,76,.8)';
    ctx.lineWidth = Math.max(1,tile/32);
    ctx.beginPath();
    for (let i = 1; i <= 5; i++) {
      const d = i*tile/6;
      ctx.moveTo(x+d,y); ctx.lineTo(x,y+d);
      ctx.moveTo(x+tile,y+d); ctx.lineTo(x+d,y+tile);
    }
    ctx.stroke();
  }

  if (battle.side === battle.sides[0]) {
    for (const caster of battle.units) {
      const target = warnedTarget(battle,caster);
      if (!target) continue;
      for (const hit of previewSkill(battle,caster,target)) {
        outline(ctx,px(hit),py(hit),tile,'#ff5b93',10);
        label(ctx,'!',px(hit)+tile*.8,py(hit)+tile*.4,Math.round(tile*.4),'#ffd454');
      }
    }
  }
  if (route) {
    // 사거리·이동 표시와 겹쳐도 순서를 알아볼 수 있게 부대 옆에 작게 단다.
    for (const mark of goals) {
      const x=px(mark), y=py(mark), size=Math.max(11,Math.round(tile*.32));
      const color=mark.kind==='goal' ? '#ffdb66' : '#a3cce4';
      outline(ctx,x,y,tile,color,24);
      ctx.fillStyle='#192136';
      const top=y+Math.min(Math.round(tile*.25),levels.top-size-1);
      ctx.fillRect(x+1,top,size,size);
      label(ctx,String(mark.number),x+1+size/2,top+size/2,Math.round(size*.92),color);
    }
  }
  for (const effect of view.effects) {
    const current=casts.get(effect)??effect;
    drawEffect(ctx,view.compactEffects?{...current,compact:true}:current,camera);
  }

  for (const popup of view.popups) {
    const punch = popup.kind === 'damage' ? 1 + .24*Math.max(0,1-popup.t*4) : 1;
    const size = Math.round(Math.max(18 * pixelRatio, tile * 0.28)*punch);
    const rise = Math.min(1, popup.t * 2) * tile * 0.35;
    const margin = Math.min(viewW/2, size*Array.from(popup.text).length/2 + 3);
    const x = Math.max(margin, Math.min(viewW-margin, px(popup)+tile/2));
    const y = Math.max(size*.65, Math.min(viewH-size*.65, py(popup)+tile*.35-rise));
    label(ctx, popup.text, x, y, size, POPUP_COLORS[popup.kind]);
  }
}
