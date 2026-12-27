import { passageAt } from '../battle/siege.js';
import { gateClosed, wallAt } from '../battle/state.js';
import { previewSkill, warnedTarget } from '../battle/signature.js';
import { drawRank } from '../battle/promotion.js';
import { badgeName, drawArt, terrainLayer, unitName } from '../art/index.js';
import { ZOOM_MAP } from './camera.js';
import { drawEffect, drawTrail } from './effects.js';

const MARKS = {
  move: ['rgba(60, 130, 255, 0.38)', 'rgba(190, 220, 255, 0.9)'],
  danger: ['rgba(235, 120, 40, 0.34)', 'rgba(255, 210, 160, 0.9)'],
  attack: ['rgba(225, 40, 30, 0.45)', 'rgba(255, 190, 180, 1)'],
  skill: ['rgba(88,232,225,.13)', '#a8ffef'],
  secondary: ['rgba(232,145,24,.24)', '#ffce69'],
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

function troopBar(ctx, x, y, tile, share) {
  const height = Math.max(3, Math.round(tile / 14));
  const width = Math.round(tile * 0.8);
  const left = x + Math.round((tile - width) / 2);
  const top = y + tile - height - Math.max(1, Math.round(tile / 48));
  ctx.fillStyle = '#1b1210';
  ctx.fillRect(left - 1, top - 1, width + 2, height + 2);
  ctx.fillStyle = share > 0.5 ? '#7ddc5a' : share > 0.25 ? '#ffc93c' : '#ff5a43';
  ctx.fillRect(left, top, Math.max(1, Math.round(width * share)), height);
}

// 기존 성 그림의 장식용 문을 덮고 실제로 통과할 수 있는 문만 표시한다.
function rampart(ctx, x, y, tile) {
  const brick = (a,b,w,h,color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x+Math.round(a*tile/24),y+Math.round(b*tile/24),
      Math.round((a+w)*tile/24)-Math.round(a*tile/24),
      Math.round((b+h)*tile/24)-Math.round(b*tile/24));
  };
  brick(0,0,24,24,'#563e31');
  for (let row=0;row<4;row++) {
    const top = 7+row*4;
    for (let start=row%2?-4:0;start<24;start+=8) {
      const left = Math.max(0,start), width=Math.min(24,start+7)-left;
      brick(left,top,width,3,row%2?'#bd905d':'#aa794c');
      brick(left,top,width,1,'#d6ad75');
    }
  }
  brick(0,4,24,2,'#f0cf8e');
  for (let start=1;start<24;start+=8) {
    brick(start,0,5,4,'#c9955f');
    brick(start,0,5,1,'#ffe3a8');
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
  drawArt(over, name, 0, 0, tile);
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
export function drawMap(ctx, camera, battle, view, pixelRatio) {
  const { tile, originX, originY, viewW, viewH, cols, rows } = camera;
  ctx.fillStyle = '#0e1523';
  ctx.fillRect(0, 0, viewW, viewH);

  // 화면에 보이는 칸만 그린다.
  const left = Math.max(0, Math.floor(-originX / tile));
  const top = Math.max(0, Math.floor(-originY / tile));
  const right = Math.min(cols, Math.ceil((viewW - originX) / tile));
  const bottom = Math.min(rows, Math.ceil((viewH - originY) / tile));
  const px = (cell) => originX + Math.round(cell.x * tile);
  const py = (cell) => originY + Math.round(cell.y * tile);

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
        if (p.breach && locked) rampart(ctx,a,b,tile);
        else if (p.breach || battle.rows[y][x] === 'c') {
          ctx.fillStyle = '#ac9569';
          ctx.fillRect(a,b,tile,tile);
          ctx.fillStyle = '#68594b';
          for (const i of [1,3,6]) ctx.fillRect(a+i*tile/8,b+(i%3+5)*tile/8,tile/6,tile/9);
        } else if (terrain[y][x]) drawArt(ctx,terrain[y][x],a,b,tile);
        if (locked) {
          ctx.fillStyle = '#704224';
          for (const i of [1,3,5,7]) ctx.fillRect(a+i*tile/9,b+tile*.1,tile*.12,tile*.8);
          ctx.fillStyle = '#382619';
          ctx.fillRect(a,b+tile*.44,tile,tile*.12);
        }
        outline(ctx,a,b,tile,locked?'#ffbe58':'#7cffe6',64);
        const text = locked ? (p.turn ? p.turn+'턴' : '성문') : p.name==='돌파구'||p.breach ? '돌파구' : '개방';
        label(ctx,text,a+tile/2,b+tile/2,Math.round(tile*.29),locked?'#ffdc78':'#8affdb');
      } else if (battle.siege && wallAt(battle,{x,y})) {
        rampart(ctx,px({x}),py({y}),tile);
      } else if (terrain[y][x]) {
        drawArt(ctx, terrain[y][x], originX + x * tile, originY + y * tile, tile);
      }
    }
  }

  if (AIR[battle.theme]) {
    ctx.fillStyle = AIR[battle.theme];
    ctx.fillRect(originX + left * tile, originY + top * tile, (right - left) * tile, (bottom - top) * tile);
  }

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

  for (const flag of battle.flags) drawArt(ctx, flag.art ?? `flag:${flag.side}`, px(flag), py(flag), tile);

  // 탈출하는 칸은 늘 보인다.
  const goals = battle.win.flatMap(({ type, cells }) => (type === 'reach' ? cells : [])).map(([x, y]) => ({ x, y, kind: 'goal' }));
  for (const one of battle.pickups) if (!one.taken) drawArt(ctx, `person:${one.id}`, px(one), py(one), tile);

  for (const cell of view.danger ?? []) {
    const x = px(cell), y = py(cell);
    ctx.fillStyle = 'rgba(175,23,34,.32)';
    ctx.fillRect(x,y,tile,tile);
    ctx.strokeStyle = 'rgba(255,144,115,.78)';
    ctx.lineWidth = Math.max(1, tile/32);
    ctx.beginPath();
    for (let i=0; i<4; i++) {
      const d = tile*i/4;
      ctx.moveTo(x+d,y); ctx.lineTo(x,y+d);
      ctx.moveTo(x+tile,y+d); ctx.lineTo(x+d,y+tile);
    }
    ctx.stroke();
  }
  for (const mark of [...goals, ...view.marks]) {
    const [fill, edge] = MARKS[mark.kind];
    ctx.fillStyle = fill;
    ctx.fillRect(px(mark), py(mark), tile, tile);
    outline(ctx, px(mark), py(mark), tile, edge, 64);
  }

  if (view.trail) drawTrail(ctx, view.trail, battle, camera);
  const nameOf = camera.zoom === ZOOM_MAP ? badgeName : unitName;
  for (const unit of battle.units) {
    const troops = view.troops.get(unit.id) ?? unit.troops;
    if (troops <= 0) continue;
    const place = view.places.get(unit.id) ?? unit;
    const x = px(place);
    const y = py(place);
    if (x + tile < 0 || y + tile < 0 || x > viewW || y > viewH) continue;
    // 이번 차례에 행동을 마친 유닛은 흐리게 보인다. 연출이 끝날 때까지는 또렷하게 둔다.
    ctx.globalAlpha = unit.side === battle.side && unit.acted && !view.places.has(unit.id) ? 0.5 : 1;
    const named = view.names && unit.general && camera.zoom !== ZOOM_MAP && !view.places.has(unit.id);
    const inset = named && unit.name.length > 4 ? Math.round(tile * .28) : 0;
    const sprite = [nameOf(unit, battle, place.facing), x + Math.floor(inset/2), y + inset, tile - inset];
    // 발밑에 계단 모양 접지 그림자와 진영색 받침을 둔다.
    const step = Math.max(1, Math.round(tile/32));
    const base = y + Math.round(tile*.82);
    const middle = x + Math.round(tile/2);
    const span = Math.round(tile*.34);
    ctx.fillStyle = '#15142580';
    ctx.fillRect(middle-span,base-step*2,span*2,step*4);
    ctx.fillRect(middle-span-step*2,base-step,span*2+step*4,step*2);
    ctx.fillStyle = unit.side === battle.sides[0] ? '#72e4ff' : '#ff8065';
    for (const side of [-1,1]) ctx.fillRect(middle+side*span-step,base-step,step*2,step*2);
    drawArt(ctx, ...sprite);
    ctx.globalAlpha = 1;
    const hurt = view.flashes.get(unit.id);
    if (hurt) flash(ctx, ...sprite, hurt);
    drawRank(ctx, x, y, tile, unit);
    troopBar(ctx, x, y, tile, troops / unit.maxTroops);
    const done = unit.side === battle.side && unit.acted && !view.places.has(unit.id);
    if (named) {
      // 긴 이름은 두 줄로 나눠 인접한 칸을 가리지 않고 모두 표시한다.
      const letters = Array.from(unit.name);
      const split = Math.ceil(letters.length / 2);
      const rows = letters.length <= 4 ? [unit.name] :
        [letters.slice(0,split).join('').trim(), letters.slice(split).join('').trim()];
      const size = Math.round(Math.min(tile * (rows.length === 2 ? .21 : .24), 15 * pixelRatio));
      const step = Math.ceil(size * 1.12);
      const height = step * rows.length;
      ctx.fillStyle = unit.side === battle.sides[0] ? '#0d3149e6' : '#551c21e6';
      ctx.fillRect(x+line,y+line,tile-2*line,height);
      ctx.fillStyle = done ? '#b5b9c3' : '#fff5dc';
      ctx.font = `bold ${size}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      rows.forEach((text,i) => ctx.fillText(text, x+tile/2, y+line+step*(i+.5), tile-3*line));
    }
    if (done && !unit.confused) label(ctx, '✓', x+tile*.78, y+tile*.68, Math.round(tile*.32), '#fff1ab');
    if (unit.braced) label(ctx,'防',x+tile*.78,y+tile*.39,Math.round(tile*.29),'#9fe9ff');
    if (battle.siege?.guard === unit.id || unit.gateDuty) label(ctx,'성문',x+tile*.5,y+tile*.16,Math.round(tile*.28),'#ffda71');
    if (unit.bound) label(ctx,'×',x+tile*.78,y+tile*.64,Math.round(tile*.28),'#9fe9ff');
    if (unit.confused) label(ctx, '?', x + tile * 0.82, y + tile * 0.48, Math.round(tile * 0.36), POPUP_COLORS.note);
  }

  // 공격할 수 있는 적은 부대 위에도 붉은 테두리를 둘러 멀리서도 보이게 한다.
  for (const mark of view.marks) if (mark.kind === 'attack') outline(ctx, px(mark), py(mark), tile, '#ff3b2a', 12);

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
  if (view.selection) {
    const x = px(view.selection), y = py(view.selection);
    outline(ctx, x, y, tile, '#ffd45e');
    const edge = Math.max(2, Math.round(tile/16));
    for (const dx of [-1,1]) for (const dy of [-1,1]) {
      const cx = dx > 0 ? x : x+tile, cy = dy > 0 ? y : y+tile;
      ctx.fillStyle = '#fff7b0';
      ctx.fillRect(cx,cy,dx*edge*3,dy*edge);
      ctx.fillRect(cx,cy,dx*edge,dy*edge*3);
    }
  }

  for (const effect of view.effects) drawEffect(ctx, effect, camera);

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
